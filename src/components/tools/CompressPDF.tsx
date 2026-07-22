"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FileUploadZone } from "./FileUploadZone";
import { ModuleIconBadge } from "@/components/dashboard/ModuleIcons";
import { downloadBlob } from "@/lib/utils";
import { describePdfProcessingError, rebuildPdfFromRenderedPages } from "@/lib/pdf-render";

type CompressionLevel = "low" | "medium" | "high";

const levels: { key: CompressionLevel; label: string; desc: string }[] = [
  { key: "low", label: "Low", desc: "Minimal compression, best quality" },
  { key: "medium", label: "Medium", desc: "Balanced size and quality" },
  { key: "high", label: "High", desc: "Maximum compression, smaller file" },
];

const levelSettings: Record<CompressionLevel, { scale: number; quality: number }> = {
  low: { scale: 1.8, quality: 0.92 },
  medium: { scale: 1.4, quality: 0.76 },
  high: { scale: 1.1, quality: 0.58 },
};

function PackageIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 8.25l-9-5.25-9 5.25m18 0l-9 5.25m9-5.25v7.5l-9 5.25m0-7.5l-9-5.25m9 5.25v7.5m-9-12.75v7.5l9 5.25" />
    </svg>
  );
}

export function CompressPDF() {
  const [files, setFiles] = useState<File[]>([]);
  const [level, setLevel] = useState<CompressionLevel>("medium");
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(false);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [error, setError] = useState<string | null>(null);

  const resetResult = () => {
    setDone(false);
    setResultBlob(null);
    setError(null);
  };

  const handleProcess = async () => {
    if (files.length === 0) return;

    setProcessing(true);
    resetResult();

    try {
      const settings = levelSettings[level];
      const arrayBuffer = await files[0].arrayBuffer();
      const blob = await rebuildPdfFromRenderedPages(arrayBuffer, {
        scale: settings.scale,
        imageType: "jpeg",
        quality: settings.quality,
      });

      setResultBlob(blob);
      setDone(true);
    } catch (err) {
      console.error("Compress failed:", err);
      setError(describePdfProcessingError(err, "Failed to compress PDF. Please upload a valid PDF and try again."));
    } finally {
      setProcessing(false);
    }
  };

  const downloadResult = () => {
    if (!resultBlob) return;
    const originalName = files[0]?.name.replace(/\.pdf$/i, "") || "document";
    downloadBlob(resultBlob, `${originalName}-compressed.pdf`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-8 space-y-6"
    >
      <div className="flex items-center gap-3">
        <ModuleIconBadge id="compress-pdf" />
        <div>
          <h2 className="text-xl font-bold text-white">Compress PDF</h2>
          <p className="text-xs text-white/40">Reduce PDF file size with adjustable quality</p>
        </div>
      </div>

      <FileUploadZone
        accept=".pdf"
        label="Upload PDF to compress"
        sublabel="Supports PDF files up to 100 MB"
        icon={<PackageIcon className="w-6 h-6 text-white" />}
        onFilesSelected={(selected) => {
          setFiles(selected);
          resetResult();
        }}
      />

      <div className="space-y-3">
        <p className="text-sm font-medium text-white/60">Compression Level</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {levels.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                setLevel(item.key);
                resetResult();
              }}
              className={`p-4 rounded-xl border text-left transition-all duration-300 ${
                level === item.key
                  ? "border-[var(--accent)] bg-[var(--accent-glow-soft)]"
                  : "border-white/10 bg-white/[0.02] hover:border-white/20"
              }`}
            >
              <p className={`text-sm font-semibold ${level === item.key ? "text-[var(--accent)]" : "text-white/70"}`}>
                {item.label}
              </p>
              <p className="text-xs text-white/30 mt-1">{item.desc}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={handleProcess}
          disabled={files.length === 0 || processing}
          className="accent-btn flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {processing ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Compressing...
            </>
          ) : (
            "Compress PDF"
          )}
        </button>

        {done && resultBlob && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={downloadResult}
            className="glass-button flex items-center gap-2 text-sm text-emerald-400"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download Result
          </motion.button>
        )}
      </div>

      {error && <p className="text-sm text-red-400/90">{error}</p>}

      {processing && (
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-white/40">
            <span>Rendering and recompressing pages...</span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: "var(--accent-gradient)" }}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
            />
          </div>
        </div>
      )}
    </motion.div>
  );
}
