// Copies the pdfjs-dist worker into public/vendor so it is served as a
// static asset (avoids webpack/Terser re-processing the ESM worker) and
// stays version-matched with the installed pdfjs-dist package.
const fs = require("fs");
const path = require("path");

const src = path.join(
  __dirname,
  "..",
  "node_modules",
  "pdfjs-dist",
  "build",
  "pdf.worker.min.mjs"
);
const destDir = path.join(__dirname, "..", "public", "vendor");
const dest = path.join(destDir, "pdf.worker.min.mjs");

try {
  if (!fs.existsSync(src)) {
    console.warn("[copy-pdf-worker] pdfjs-dist worker not found, skipping.");
    process.exit(0);
  }
  fs.mkdirSync(destDir, { recursive: true });
  fs.copyFileSync(src, dest);
  console.log("[copy-pdf-worker] Copied worker -> public/vendor/pdf.worker.min.mjs");
} catch (err) {
  console.warn("[copy-pdf-worker] Failed to copy worker:", err.message);
  // Non-fatal: don't break install/build if copy fails.
  process.exit(0);
}
