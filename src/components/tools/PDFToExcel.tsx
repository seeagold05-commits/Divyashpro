"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FileUploadZone } from "./FileUploadZone";
import { ModuleIconBadge } from "@/components/dashboard/ModuleIcons";
import { downloadBlob } from "@/lib/utils";

export function PDFToExcel() {
  const [files, setFiles] = useState<File[]>([]);
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(false);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleProcess = async () => {
    if (files.length === 0) return;
    setProcessing(true);
    setDone(false);
    setResultBlob(null);
    setError(null);

    try {
      const file = files[0];
      const arrayBuffer = await file.arrayBuffer();

      // Extract tabular data from PDF with pdfjs (position-aware columns)
      const { extractPdfTable } = await import("@/lib/pdf-extract");
      const allRows = await extractPdfTable(arrayBuffer.slice(0));

      const XLSX = await import("xlsx");
      const workbook = XLSX.utils.book_new();

      const rows = allRows.length > 0
        ? allRows
        : [["No selectable text/tables found. This PDF may contain only scanned images."]];

      const worksheet = XLSX.utils.aoa_to_sheet(rows);
      XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

      const xlsxBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
      const blob = new Blob([xlsxBuffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      setResultBlob(blob);
      setDone(true);
    } catch (err) {
      console.error("PDF to Excel conversion failed:", err);
      setError("Extraction failed. Please make sure the file is a valid PDF and try again.");
    } finally {
      setProcessing(false);
    }
  };

  const downloadResult = () => {
    if (!resultBlob) return;
    const originalName = files[0]?.name.replace(/\.pdf$/i, "") || "document";
    downloadBlob(resultBlob, `${originalName}.xlsx`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-8 space-y-6"
    >
      <div className="flex items-center gap-3">
        <ModuleIconBadge id="pdf-to-excel" />
        <div>
          <h2 className="text-xl font-bold text-white">PDF to Excel</h2>
          <p className="text-xs text-white/40">Extract tables from PDF into editable spreadsheets</p>
        </div>
      </div>

      <FileUploadZone
        accept=".pdf"
        label="Upload PDF with tables"
        sublabel="Best results with structured/tabular PDFs"
        icon={<span>📋</span>}
        onFilesSelected={(f) => { setFiles(f); setDone(false); setResultBlob(null); setError(null); }}
      />

      <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3">
        <p className="text-sm font-medium text-white/50">Table Extraction</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.02]">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/5 text-sm mt-0.5">
              🔍
            </div>
            <div>
              <p className="text-xs font-medium text-white/60">Smart Detection</p>
              <p className="text-xs text-white/30">Auto-detects table boundaries and column headers</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.02]">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/5 text-sm mt-0.5">
              📐
            </div>
            <div>
              <p className="text-xs font-medium text-white/60">Structure Preserved</p>
              <p className="text-xs text-white/30">Maintains row/column structure and merged cells</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={handleProcess}
          disabled={files.length === 0 || processing}
          className="accent-btn flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {processing ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Extracting...
            </>
          ) : (
            "Extract to Excel"
          )}
        </button>

        {done && resultBlob && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={downloadResult}
            className="glass-button flex items-center gap-2 text-sm text-emerald-400"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download .xlsx
          </motion.button>
        )}
      </div>

      {error && (
        <p className="text-sm text-red-400/90">{error}</p>
      )}

      {processing && (
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-white/40">
            <span>Scanning tables &amp; extracting data...</span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: "var(--accent-gradient)" }}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 3, ease: "easeInOut" }}
            />
          </div>
        </div>
      )}
    </motion.div>
  );
}
