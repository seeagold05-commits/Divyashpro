"use client";

import * as pdfjsLib from "pdfjs-dist";

let workerConfigured = false;

function ensureWorker() {
  if (workerConfigured) return;
  pdfjsLib.GlobalWorkerOptions.workerSrc = "/vendor/pdf.worker.min.mjs";
  workerConfigured = true;
}

type PdfImageType = "jpeg" | "png";

interface RenderOptions {
  password?: string;
  scale?: number;
  imageType?: PdfImageType;
  quality?: number;
  maxCanvasPixels?: number;
}

interface RenderedPage {
  dataUrl: string;
  imageFormat: "JPEG" | "PNG";
  widthMm: number;
  heightMm: number;
  orientation: "portrait" | "landscape";
}

interface RebuildOptions extends RenderOptions {
  encryption?: {
    userPassword?: string;
    ownerPassword: string;
    userPermissions?: ("print" | "modify" | "copy" | "annot-forms")[];
  };
}

function clampScale(viewportWidth: number, viewportHeight: number, scale: number, maxPixels: number) {
  const pixels = viewportWidth * viewportHeight;
  if (pixels <= maxPixels) return scale;
  return Math.max(0.75, scale * Math.sqrt(maxPixels / pixels));
}

export function describePdfProcessingError(error: unknown, fallback: string) {
  const err = error as { name?: string; message?: string; code?: number };
  const text = `${err.name ?? ""} ${err.message ?? ""}`.toLowerCase();

  if (text.includes("password") || err.code === 1 || err.code === 2) {
    return "The PDF password is missing or incorrect. Please check it and try again.";
  }

  if (text.includes("encrypted")) {
    return "This encrypted PDF could not be processed in the browser. Try unlocking it first.";
  }

  return fallback;
}

export async function renderPdfPages(arrayBuffer: ArrayBuffer, options: RenderOptions = {}) {
  ensureWorker();

  const {
    password,
    scale = 1.6,
    imageType = "jpeg",
    quality = 0.82,
    maxCanvasPixels = 6_000_000,
  } = options;

  const pdf = await pdfjsLib.getDocument({
    data: arrayBuffer,
    password: password || undefined,
  }).promise;
  const pages: RenderedPage[] = [];

  try {
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      const page = await pdf.getPage(pageNumber);
      const baseViewport = page.getViewport({ scale: 1 });
      const safeScale = clampScale(baseViewport.width * scale, baseViewport.height * scale, scale, maxCanvasPixels);
      const viewport = page.getViewport({ scale: safeScale });

      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");
      if (!context) {
        throw new Error("Could not create a canvas for PDF rendering.");
      }

      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);

      await page.render({ canvasContext: context, viewport }).promise;

      const mimeType = imageType === "png" ? "image/png" : "image/jpeg";
      const dataUrl = canvas.toDataURL(mimeType, imageType === "jpeg" ? quality : undefined);
      const widthMm = (baseViewport.width * 25.4) / 72;
      const heightMm = (baseViewport.height * 25.4) / 72;

      pages.push({
        dataUrl,
        imageFormat: imageType === "png" ? "PNG" : "JPEG",
        widthMm,
        heightMm,
        orientation: widthMm > heightMm ? "landscape" : "portrait",
      });

      page.cleanup();
      canvas.width = 0;
      canvas.height = 0;
    }
  } finally {
    await pdf.cleanup();
  }

  return pages;
}

export async function rebuildPdfFromRenderedPages(arrayBuffer: ArrayBuffer, options: RebuildOptions = {}) {
  const { jsPDF } = await import("jspdf");
  const pages = await renderPdfPages(arrayBuffer, options);

  if (pages.length === 0) {
    throw new Error("The PDF does not contain any pages.");
  }

  let doc: any = null;

  pages.forEach((page, index) => {
    if (!doc) {
      doc = new jsPDF({
        orientation: page.orientation,
        unit: "mm",
        format: [page.widthMm, page.heightMm],
        compress: true,
        encryption: options.encryption,
      });
    } else {
      doc.addPage([page.widthMm, page.heightMm], page.orientation);
    }

    doc.addImage(page.dataUrl, page.imageFormat, 0, 0, page.widthMm, page.heightMm, undefined, "FAST");
  });

  return doc.output("blob") as Blob;
}
