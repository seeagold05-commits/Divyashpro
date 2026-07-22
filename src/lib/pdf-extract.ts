// ─── PDF text extraction (pdfjs-dist) ────────────────────────────
// Reliable client-side text extraction used by PDF → Word and
// PDF → Excel. The worker is bundled locally (via `new URL(...)`)
// so the whole thing keeps working offline.

import * as pdfjsLib from "pdfjs-dist";

let workerConfigured = false;

function ensureWorker() {
  if (workerConfigured) return;
  // Served from /public/vendor (copied from node_modules by the
  // copy-pdf-worker script). Local file — no network / CDN needed, so
  // extraction keeps working offline.
  pdfjsLib.GlobalWorkerOptions.workerSrc = "/vendor/pdf.worker.min.mjs";
  workerConfigured = true;
}

interface TextItem {
  str: string;
  x: number;
  y: number;
  width: number;
  hasEOL: boolean;
}

async function getPageItems(page: any): Promise<TextItem[]> {
  const content = await page.getTextContent();
  return content.items
    .filter((it: any) => typeof it.str === "string")
    .map((it: any) => ({
      str: it.str as string,
      x: it.transform[4] as number,
      y: it.transform[5] as number,
      width: (it.width as number) ?? 0,
      hasEOL: Boolean(it.hasEOL),
    }));
}

// Group items that share (approximately) the same baseline into rows,
// ordered top-to-bottom, then left-to-right within a row.
function groupIntoRows(items: TextItem[]): TextItem[][] {
  if (items.length === 0) return [];

  // Estimate a line tolerance from typical item heights.
  const sorted = [...items].sort((a, b) => b.y - a.y || a.x - b.x);
  const rows: TextItem[][] = [];
  const tolerance = 3; // points

  for (const item of sorted) {
    const row = rows[rows.length - 1];
    if (row && Math.abs(row[0].y - item.y) <= tolerance) {
      row.push(item);
    } else {
      rows.push([item]);
    }
  }

  for (const row of rows) row.sort((a, b) => a.x - b.x);
  return rows;
}

/**
 * Extract text as plain paragraphs/lines, one string per visual line.
 */
export async function extractPdfLines(arrayBuffer: ArrayBuffer): Promise<string[]> {
  ensureWorker();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const lines: string[] = [];

  for (let p = 1; p <= pdf.numPages; p++) {
    const page = await pdf.getPage(p);
    const items = await getPageItems(page);
    const rows = groupIntoRows(items);

    for (const row of rows) {
      let line = "";
      let prevEnd: number | null = null;
      for (const item of row) {
        if (item.str.trim() === "" && line === "") continue;
        if (prevEnd !== null) {
          const gap = item.x - prevEnd;
          const avgChar = item.width / Math.max(item.str.length, 1);
          // Insert a space when there is a visible horizontal gap.
          if (gap > (avgChar || 2) * 0.3 && !line.endsWith(" ")) line += " ";
        }
        line += item.str;
        prevEnd = item.x + item.width;
      }
      lines.push(line.replace(/\s+$/g, ""));
    }

    // Blank line between pages.
    if (p < pdf.numPages) lines.push("");
  }

  await pdf.cleanup();
  return lines;
}

/**
 * Extract text as a table (rows of cells) for spreadsheet output.
 * Columns are detected from horizontal gaps between text runs.
 */
export async function extractPdfTable(arrayBuffer: ArrayBuffer): Promise<string[][]> {
  ensureWorker();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const table: string[][] = [];

  for (let p = 1; p <= pdf.numPages; p++) {
    const page = await pdf.getPage(p);
    const items = await getPageItems(page);
    const rows = groupIntoRows(items);

    for (const row of rows) {
      const cells: string[] = [];
      let current = "";
      let prevEnd: number | null = null;
      const columnGap = 12; // points — a gap wider than this starts a new column

      const flush = () => {
        if (current.trim() !== "") cells.push(current.trim());
        current = "";
      };

      for (const item of row) {
        const isWhitespace = item.str.trim() === "";

        if (isWhitespace) {
          // pdfjs emits wide whitespace runs to represent column gaps.
          if (item.width > columnGap) {
            flush();
          } else if (current !== "") {
            current += " ";
          }
          prevEnd = item.x + item.width;
          continue;
        }

        // Fallback for PDFs that encode column gaps as position jumps
        // rather than explicit space glyphs.
        if (prevEnd !== null) {
          const gap = item.x - prevEnd;
          if (gap > columnGap) {
            flush();
          } else if (gap > 1 && current !== "") {
            current += " ";
          }
        }

        current += item.str;
        prevEnd = item.x + item.width;
      }
      flush();

      if (cells.length > 0 && cells.some((c) => c !== "")) table.push(cells);
    }
  }

  await pdf.cleanup();
  return table;
}
