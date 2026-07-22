"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileUploadZone } from "./FileUploadZone";
import { ModuleIconBadge } from "@/components/dashboard/ModuleIcons";
import { downloadBlob } from "@/lib/utils";
import { describePdfProcessingError, rebuildPdfFromRenderedPages } from "@/lib/pdf-render";

type PermissionKey = "print" | "edit" | "copy" | "annotate";
type JsPdfPermission = "print" | "modify" | "copy" | "annot-forms";

interface PermissionOption {
  key: PermissionKey;
  pdfKey: JsPdfPermission;
  label: string;
  desc: string;
}

const permissionOptions: PermissionOption[] = [
  { key: "print", pdfKey: "print", label: "Print", desc: "Allow printing" },
  { key: "edit", pdfKey: "modify", label: "Edit", desc: "Allow editing" },
  { key: "copy", pdfKey: "copy", label: "Copy", desc: "Allow copying" },
  { key: "annotate", pdfKey: "annot-forms", label: "Annotate", desc: "Allow notes" },
];

function LockIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 11V7a4 4 0 00-8 0v4m-2 0h12a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2v-6a2 2 0 012-2zm6 4v2" />
    </svg>
  );
}

function EyeIcon({ crossed = false }: { crossed?: boolean }) {
  return crossed ? (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 4.2A9.8 9.8 0 0112 4c5 0 8.5 4 10 8a13.4 13.4 0 01-3.2 4.8M6.5 6.5A13.5 13.5 0 002 12c1.5 4 5 8 10 8 1.4 0 2.7-.3 3.9-.9" />
    </svg>
  ) : (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2 12s3.5-8 10-8 10 8 10 8-3.5 8-10 8S2 12 2 12z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
    </svg>
  );
}

export function ProtectPDF() {
  const [files, setFiles] = useState<File[]>([]);
  const [ownerPassword, setOwnerPassword] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showOwnerPw, setShowOwnerPw] = useState(false);
  const [showUserPw, setShowUserPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [permissions, setPermissions] = useState<Record<PermissionKey, boolean>>({
    print: true,
    edit: false,
    copy: false,
    annotate: true,
  });
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(false);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [error, setError] = useState<string | null>(null);

  const resetResult = () => {
    setDone(false);
    setResultBlob(null);
    setError(null);
  };

  const togglePermission = (key: PermissionKey) => {
    setPermissions((prev) => ({ ...prev, [key]: !prev[key] }));
    resetResult();
  };

  const validate = () => {
    if (!ownerPassword.trim()) return "Owner password is required";
    if (ownerPassword.length < 4) return "Password must be at least 4 characters";
    if (userPassword && userPassword !== confirmPassword) return "User passwords do not match";
    return null;
  };

  const handleProcess = async () => {
    if (files.length === 0) return;

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setProcessing(true);
    resetResult();

    try {
      const arrayBuffer = await files[0].arrayBuffer();
      const userPermissions = permissionOptions
        .filter((option) => permissions[option.key])
        .map((option) => option.pdfKey);

      const blob = await rebuildPdfFromRenderedPages(arrayBuffer, {
        scale: 1.6,
        imageType: "jpeg",
        quality: 0.86,
        encryption: {
          ownerPassword,
          userPassword: userPassword || "",
          userPermissions,
        },
      });

      setResultBlob(blob);
      setDone(true);
    } catch (err) {
      console.error("Protect failed:", err);
      setError(describePdfProcessingError(err, "Failed to protect PDF. Please upload a valid PDF and try again."));
    } finally {
      setProcessing(false);
    }
  };

  const downloadResult = () => {
    if (!resultBlob) return;
    const originalName = files[0]?.name.replace(/\.pdf$/i, "") || "document";
    downloadBlob(resultBlob, `${originalName}-protected.pdf`);
  };

  const handleFilesSelected = (selected: File[]) => {
    setFiles(selected);
    resetResult();
  };

  const PasswordField = ({
    label,
    value,
    onChange,
    show,
    onToggle,
    placeholder,
    required,
  }: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    show: boolean;
    onToggle: () => void;
    placeholder: string;
    required?: boolean;
  }) => (
    <div className="space-y-1.5">
      <p className="text-xs font-medium text-white/50">
        {label}
        {required && <span className="text-red-400/70 ml-1">*</span>}
      </p>
      <div className="relative">
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={(event) => {
            onChange(event.target.value);
            resetResult();
          }}
          placeholder={placeholder}
          className="w-full pl-4 pr-12 py-3 rounded-xl text-sm text-white placeholder-white/30 transition-all duration-300 border border-white/10 bg-white/[0.05] focus:border-[var(--accent)] focus:outline-none focus:shadow-[0_0_16px_rgba(102,126,234,0.3)]"
        />
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
          aria-label={show ? `Hide ${label}` : `Show ${label}`}
        >
          <EyeIcon crossed={show} />
        </button>
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-8 space-y-6"
    >
      <div className="flex items-center gap-3">
        <ModuleIconBadge id="protect-pdf" />
        <div>
          <h2 className="text-xl font-bold text-white">Protect PDF</h2>
          <p className="text-xs text-white/40">Encrypt a rebuilt copy and set viewer permissions</p>
        </div>
      </div>

      <FileUploadZone
        accept=".pdf"
        label="Upload PDF to protect"
        sublabel="Supports PDF files up to 100 MB"
        icon={<LockIcon className="w-6 h-6 text-white" />}
        onFilesSelected={handleFilesSelected}
      />

      <AnimatePresence>
        {files.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-5"
          >
            <div className="space-y-3">
              <p className="text-sm font-medium text-white/60">Passwords</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <PasswordField
                  label="Owner Password"
                  value={ownerPassword}
                  onChange={setOwnerPassword}
                  show={showOwnerPw}
                  onToggle={() => setShowOwnerPw(!showOwnerPw)}
                  placeholder="Full control password"
                  required
                />
                <PasswordField
                  label="User Password (optional)"
                  value={userPassword}
                  onChange={setUserPassword}
                  show={showUserPw}
                  onToggle={() => setShowUserPw(!showUserPw)}
                  placeholder="Required to open PDF"
                />
              </div>

              <AnimatePresence>
                {userPassword.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:w-1/2 md:ml-auto"
                  >
                    <PasswordField
                      label="Confirm User Password"
                      value={confirmPassword}
                      onChange={setConfirmPassword}
                      show={showConfirmPw}
                      onToggle={() => setShowConfirmPw(!showConfirmPw)}
                      placeholder="Re-enter user password"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="glass-card p-4 text-xs text-white/50 leading-relaxed">
                Owner password controls restrictions. User password is optional and is required to open the PDF when set.
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-medium text-white/60">Document Permissions</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {permissionOptions.map((permission) => (
                  <button
                    key={permission.key}
                    type="button"
                    onClick={() => togglePermission(permission.key)}
                    className={`p-4 rounded-xl border text-center transition-all duration-300 ${
                      permissions[permission.key]
                        ? "border-emerald-500/40 bg-emerald-500/10"
                        : "border-white/10 bg-white/[0.02] hover:border-white/20"
                    }`}
                  >
                    <p className={`text-sm font-semibold ${permissions[permission.key] ? "text-emerald-400" : "text-white/50"}`}>
                      {permission.label}
                    </p>
                    <p className="text-[10px] text-white/30 mt-0.5">{permission.desc}</p>
                    <div className={`mt-2 mx-auto w-8 h-1 rounded-full transition-colors ${permissions[permission.key] ? "bg-emerald-400" : "bg-white/10"}`} />
                  </button>
                ))}
              </div>
            </div>

            {error && <p className="text-sm text-red-400/90">{error}</p>}
          </motion.div>
        )}
      </AnimatePresence>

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
              Encrypting...
            </>
          ) : (
            <>
              <LockIcon className="w-4 h-4" />
              Protect PDF
            </>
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
            Download Protected PDF
          </motion.button>
        )}
      </div>

      {processing && (
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-white/40">
            <span>Applying encryption and permissions...</span>
            <span>Encrypting</span>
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

      <AnimatePresence>
        {done && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="glass-card p-5 flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-emerald-500/10 text-emerald-400">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-emerald-400">PDF Protected Successfully</p>
              <p className="text-xs text-white/40 mt-0.5">
                The rebuilt PDF is encrypted. {userPassword ? "User password required to open." : "Owner password controls restrictions."}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
