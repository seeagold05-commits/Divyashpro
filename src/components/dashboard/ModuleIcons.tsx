import type { ReactNode } from "react";

// ─────────────────────────────────────────────────────────────────
// Premium module icons — ported from "MCA Icon System v4.5".
// Each entry pairs a hand-drawn SVG glyph with its unique gradient
// face + coloured drop-shadow. Keyed by DashboardModule.id.
// ─────────────────────────────────────────────────────────────────

export interface ModuleIcon {
  gradient: string;
  shadow: string;
  svg: ReactNode;
}

// Shared badge — renders a module's premium gradient face + glyph.
// Used by the dashboard cards and every tool/calculator header so the
// icon set is identical everywhere in the app. Renders as an inline
// element so it is valid inside a heading as well as standalone.
export function ModuleIconBadge({
  id,
  className = "w-10 h-10 rounded-xl",
  iconClassName = "w-6 h-6",
}: {
  id: string;
  className?: string;
  iconClassName?: string;
}) {
  const icon = moduleIcons[id];
  if (!icon) return null;
  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden shrink-0 ${className}`}
      style={{ background: icon.gradient, boxShadow: icon.shadow }}
    >
      <svg viewBox="0 0 40 40" fill="none" className={`relative z-10 ${iconClassName}`}>
        {icon.svg}
      </svg>
    </span>
  );
}

export const moduleIcons: Record<string, ModuleIcon> = {
  // ─── CA Tools ──────────────────────────────────────────────────
  gst: {
    gradient: "linear-gradient(145deg, #064e3b 0%, #047857 50%, #34d399 100%)",
    shadow: "0 6px 24px rgba(4,120,87,0.45)",
    svg: (
      <>
        <path d="M20 3l14 8v18L20 37 6 29V11L20 3z" fill="rgba(255,255,255,0.88)" />
        <line x1="13" y1="14" x2="27" y2="14" stroke="#047857" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="13" y1="19" x2="27" y2="19" stroke="#047857" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="13" y1="14" x2="13" y2="31" stroke="#047857" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M13 19l10 12" stroke="#047857" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="32" cy="10" r="6" fill="#047857" />
        <text x="32" y="13.5" fontSize="8" fill="white" textAnchor="middle">★</text>
      </>
    ),
  },

  "income-tax": {
    gradient: "linear-gradient(145deg, #78350f 0%, #d97706 50%, #fcd34d 100%)",
    shadow: "0 6px 24px rgba(217,119,6,0.4)",
    svg: (
      <>
        <rect x="4" y="8" width="32" height="28" rx="5" fill="rgba(255,255,255,0.88)" />
        <rect x="4" y="8" width="32" height="11" rx="5" fill="rgba(217,119,6,0.45)" />
        <rect x="4" y="15" width="32" height="4" fill="rgba(217,119,6,0.45)" />
        <line x1="13" y1="4" x2="13" y2="12" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="27" y1="4" x2="27" y2="12" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
        <text x="20" y="27" fontSize="8" fill="#d97706" textAnchor="middle" fontFamily="sans-serif" fontWeight="800">26-27</text>
        <text x="20" y="34" fontSize="5.5" fill="rgba(217,119,6,0.55)" textAnchor="middle" fontFamily="sans-serif" fontWeight="600">AY</text>
      </>
    ),
  },

  "audit-tape": {
    gradient: "linear-gradient(145deg, #1e3a5f 0%, #1d4ed8 50%, #93c5fd 100%)",
    shadow: "0 6px 24px rgba(29,78,216,0.45)",
    svg: (
      <>
        <rect x="8" y="2" width="22" height="28" rx="4" fill="rgba(255,255,255,0.88)" />
        <rect x="12" y="5" width="14" height="7" rx="2" fill="#1d4ed8" />
        <text x="19" y="10.5" fontSize="5.5" fill="white" textAnchor="middle" fontFamily="monospace" fontWeight="700">₹0.00</text>
        <circle cx="14" cy="17" r="1.5" fill="rgba(29,78,216,0.4)" />
        <circle cx="20" cy="17" r="1.5" fill="rgba(29,78,216,0.4)" />
        <circle cx="26" cy="17" r="1.5" fill="rgba(29,78,216,0.6)" />
        <circle cx="14" cy="22" r="1.5" fill="rgba(29,78,216,0.4)" />
        <circle cx="20" cy="22" r="1.5" fill="rgba(29,78,216,0.4)" />
        <circle cx="26" cy="22" r="1.5" fill="rgba(29,78,216,0.6)" />
        <rect x="13" y="28" width="12" height="10" rx="1" fill="rgba(255,255,255,0.6)" stroke="rgba(29,78,216,0.2)" strokeWidth="0.8" />
        <line x1="14" y1="31" x2="24" y2="31" stroke="rgba(29,78,216,0.3)" strokeWidth="0.8" />
        <line x1="14" y1="33.5" x2="22" y2="33.5" stroke="rgba(29,78,216,0.2)" strokeWidth="0.8" />
      </>
    ),
  },

  "tds-tcs": {
    gradient: "linear-gradient(145deg, #3b0764 0%, #7e22ce 50%, #c084fc 100%)",
    shadow: "0 6px 24px rgba(126,34,206,0.5)",
    svg: (
      <>
        <circle cx="20" cy="20" r="16" fill="rgba(255,255,255,0.88)" />
        <text x="20" y="16" fontSize="12" fill="#7e22ce" textAnchor="middle" fontFamily="serif" fontWeight="700">§</text>
        <rect x="7" y="24" width="11" height="6" rx="2" fill="rgba(126,34,206,0.25)" />
        <text x="12.5" y="28.5" fontSize="5" fill="#7e22ce" textAnchor="middle" fontFamily="sans-serif" fontWeight="700">TDS</text>
        <rect x="22" y="24" width="11" height="6" rx="2" fill="rgba(126,34,206,0.15)" />
        <text x="27.5" y="28.5" fontSize="5" fill="#7e22ce" textAnchor="middle" fontFamily="sans-serif" fontWeight="700">TCS</text>
      </>
    ),
  },

  gratuity: {
    gradient: "linear-gradient(145deg, #0c4a6e 0%, #0284c7 50%, #38bdf8 100%)",
    shadow: "0 6px 24px rgba(2,132,199,0.4)",
    svg: (
      <>
        <rect x="4" y="8" width="32" height="24" rx="5" fill="rgba(255,255,255,0.88)" />
        <text x="20" y="20" fontSize="7" fill="#0284c7" textAnchor="middle" fontFamily="monospace" fontWeight="700">15×S×N</text>
        <line x1="10" y1="22" x2="30" y2="22" stroke="rgba(2,132,199,0.4)" strokeWidth="1.5" />
        <text x="20" y="28" fontSize="7.5" fill="#0284c7" textAnchor="middle" fontFamily="monospace" fontWeight="700">26</text>
        <circle cx="20" cy="4" r="3.5" fill="rgba(255,255,255,0.7)" />
      </>
    ),
  },

  "capital-gains": {
    gradient: "linear-gradient(145deg, #881337 0%, #e11d48 50%, #fda4af 100%)",
    shadow: "0 6px 24px rgba(225,29,72,0.4)",
    svg: (
      <>
        <path d="M20 6L36 20H30v14H22v-9h-4v9H10V20H4L20 6z" fill="rgba(255,255,255,0.88)" />
        <circle cx="32" cy="10" r="7" fill="#e11d48" />
        <path d="M32 14.5v-7M29 10.5l3-3 3 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="20" y="26" fontSize="5" fill="#e11d48" textAnchor="middle" fontFamily="sans-serif" fontWeight="700">LTCG</text>
      </>
    ),
  },

  emi: {
    gradient: "linear-gradient(145deg, #365314 0%, #4d7c0f 50%, #a3e635 100%)",
    shadow: "0 6px 24px rgba(77,124,15,0.4)",
    svg: (
      <>
        <rect x="4" y="8" width="7" height="28" rx="2" fill="rgba(255,255,255,0.88)" />
        <rect x="13" y="13" width="7" height="23" rx="2" fill="rgba(255,255,255,0.75)" />
        <rect x="22" y="18" width="7" height="18" rx="2" fill="rgba(255,255,255,0.6)" />
        <rect x="31" y="24" width="7" height="12" rx="2" fill="rgba(255,255,255,0.45)" />
        <polyline points="7,10 16,15 25,20 34,26" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="12" y="2" width="16" height="7" rx="2.5" fill="#4d7c0f" />
        <text x="20" y="7.5" fontSize="5.5" fill="white" textAnchor="middle" fontFamily="sans-serif" fontWeight="700">EMI</text>
      </>
    ),
  },

  "share-market": {
    gradient: "linear-gradient(145deg, #0f172a 0%, #334155 50%, #94a3b8 100%)",
    shadow: "0 6px 24px rgba(51,65,85,0.6)",
    svg: (
      <>
        <line x1="9" y1="5" x2="9" y2="35" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
        <rect x="6" y="10" width="6" height="18" rx="1.5" fill="rgba(255,255,255,0.55)" />
        <line x1="18" y1="8" x2="18" y2="32" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
        <rect x="15" y="13" width="6" height="14" rx="1.5" fill="rgba(255,255,255,0.75)" />
        <line x1="27" y1="6" x2="27" y2="30" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
        <rect x="24" y="9" width="6" height="16" rx="1.5" fill="rgba(255,255,255,0.88)" />
        <line x1="36" y1="10" x2="36" y2="34" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
        <rect x="33" y="14" width="6" height="12" rx="1.5" fill="rgba(255,255,255,0.65)" />
        <rect x="0" y="33" width="18" height="7" rx="2" fill="rgba(255,255,255,0.15)" />
        <text x="9" y="38.5" fontSize="5" fill="rgba(255,255,255,0.7)" textAnchor="middle" fontFamily="sans-serif" fontWeight="700">STT·SEBI</text>
      </>
    ),
  },

  inventory: {
    gradient: "linear-gradient(145deg, #7c2d12 0%, #c2410c 50%, #fdba74 100%)",
    shadow: "0 6px 24px rgba(194,65,12,0.4)",
    svg: (
      <>
        <rect x="4" y="20" width="32" height="16" rx="4" fill="rgba(255,255,255,0.88)" />
        <rect x="8" y="12" width="24" height="10" rx="3" fill="rgba(255,255,255,0.65)" />
        <rect x="12" y="6" width="16" height="8" rx="2.5" fill="rgba(255,255,255,0.45)" />
        <line x1="8" y1="26" x2="32" y2="26" stroke="rgba(194,65,12,0.3)" strokeWidth="1.2" />
        <line x1="10" y1="30" x2="25" y2="30" stroke="rgba(194,65,12,0.2)" strokeWidth="1.2" />
        <rect x="25" y="22" width="10" height="6" rx="2" fill="#c2410c" />
        <text x="30" y="26.5" fontSize="4.5" fill="white" textAnchor="middle" fontFamily="sans-serif" fontWeight="700">MIS</text>
      </>
    ),
  },

  "gt-memory": {
    gradient: "linear-gradient(145deg, #14532d 0%, #15803d 50%, #4ade80 100%)",
    shadow: "0 6px 24px rgba(21,128,61,0.4)",
    svg: (
      <>
        <rect x="4" y="4" width="32" height="32" rx="6" fill="rgba(255,255,255,0.12)" />
        <text x="20" y="28" fontSize="28" fill="rgba(255,255,255,0.88)" textAnchor="middle" fontFamily="serif" fontWeight="700">Σ</text>
        <rect x="27" y="3" width="12" height="8" rx="2" fill="#15803d" />
        <text x="33" y="9" fontSize="5" fill="white" textAnchor="middle" fontFamily="sans-serif" fontWeight="700">M+</text>
      </>
    ),
  },

  // ─── File Converter ────────────────────────────────────────────
  "word-to-pdf": {
    gradient: "linear-gradient(145deg, #1e3a8a 0%, #2563eb 55%, #93c5fd 100%)",
    shadow: "0 6px 24px rgba(37,99,235,0.45)",
    svg: (
      <>
        <rect x="3" y="5" width="16" height="20" rx="3" fill="rgba(255,255,255,0.88)" />
        <text x="11" y="19" fontSize="11" fill="#2563eb" textAnchor="middle" fontFamily="sans-serif" fontWeight="800">W</text>
        <path d="M19 15l4 0M20 12l3 3-3 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="23" y="5" width="14" height="20" rx="3" fill="rgba(255,255,255,0.65)" />
        <text x="30" y="19" fontSize="7" fill="#1d4ed8" textAnchor="middle" fontFamily="sans-serif" fontWeight="800">PDF</text>
        <path d="M20 30v6M17 33l3 3 3-3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },

  "pdf-to-word": {
    gradient: "linear-gradient(145deg, #4c1d95 0%, #6d28d9 55%, #c4b5fd 100%)",
    shadow: "0 6px 24px rgba(109,40,217,0.45)",
    svg: (
      <>
        <rect x="3" y="5" width="14" height="20" rx="3" fill="rgba(255,255,255,0.65)" />
        <text x="10" y="19" fontSize="6.5" fill="#6d28d9" textAnchor="middle" fontFamily="sans-serif" fontWeight="800">PDF</text>
        <path d="M17 15l6 0M20 12l3 3-3 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="23" y="5" width="14" height="20" rx="3" fill="rgba(255,255,255,0.88)" />
        <text x="30" y="19" fontSize="11" fill="#6d28d9" textAnchor="middle" fontFamily="sans-serif" fontWeight="800">W</text>
        <path d="M20 30v6M17 33l3 3 3-3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },

  "excel-to-pdf": {
    gradient: "linear-gradient(145deg, #064e3b 0%, #059669 55%, #6ee7b7 100%)",
    shadow: "0 6px 24px rgba(5,150,105,0.4)",
    svg: (
      <>
        <rect x="3" y="5" width="16" height="20" rx="3" fill="rgba(255,255,255,0.88)" />
        <line x1="3" y1="12" x2="19" y2="12" stroke="rgba(5,150,105,0.35)" strokeWidth="1" />
        <line x1="3" y1="18" x2="19" y2="18" stroke="rgba(5,150,105,0.25)" strokeWidth="1" />
        <line x1="11" y1="5" x2="11" y2="25" stroke="rgba(5,150,105,0.25)" strokeWidth="1" />
        <text x="7" y="10.5" fontSize="5" fill="#059669" textAnchor="middle" fontFamily="sans-serif" fontWeight="700">XL</text>
        <path d="M19 15l4 0M20 12l3 3-3 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="23" y="5" width="14" height="20" rx="3" fill="rgba(255,255,255,0.65)" />
        <text x="30" y="19" fontSize="7" fill="#059669" textAnchor="middle" fontFamily="sans-serif" fontWeight="800">PDF</text>
        <path d="M20 30v6M17 33l3 3 3-3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },

  "pdf-to-excel": {
    gradient: "linear-gradient(145deg, #14532d 0%, #16a34a 55%, #86efac 100%)",
    shadow: "0 6px 24px rgba(22,163,74,0.4)",
    svg: (
      <>
        <rect x="3" y="5" width="14" height="20" rx="3" fill="rgba(255,255,255,0.65)" />
        <text x="10" y="19" fontSize="6.5" fill="#15803d" textAnchor="middle" fontFamily="sans-serif" fontWeight="800">PDF</text>
        <path d="M17 15l6 0M20 12l3 3-3 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="23" y="5" width="16" height="20" rx="3" fill="rgba(255,255,255,0.88)" />
        <line x1="23" y1="12" x2="39" y2="12" stroke="rgba(21,128,61,0.35)" strokeWidth="1" />
        <line x1="23" y1="18" x2="39" y2="18" stroke="rgba(21,128,61,0.25)" strokeWidth="1" />
        <line x1="31" y1="5" x2="31" y2="25" stroke="rgba(21,128,61,0.25)" strokeWidth="1" />
        <path d="M20 30v6M17 33l3 3 3-3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },

  // ─── PDF & Image Tools ─────────────────────────────────────────
  "compress-pdf": {
    gradient: "linear-gradient(145deg, #78350f 0%, #f59e0b 55%, #fde68a 100%)",
    shadow: "0 6px 24px rgba(245,158,11,0.45)",
    svg: (
      <>
        <rect x="8" y="3" width="20" height="26" rx="4" fill="rgba(255,255,255,0.88)" />
        <path d="M21 3v9h7" stroke="rgba(245,158,11,0.4)" strokeWidth="1.4" strokeLinejoin="round" fill="none" />
        <path d="M14 26l-4 4M10 26h4v4" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 26l4 4M30 26h-4v4" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="10" y="14" width="16" height="6" rx="2" fill="rgba(245,158,11,0.25)" />
        <text x="18" y="19.5" fontSize="5.5" fill="#b45309" textAnchor="middle" fontFamily="sans-serif" fontWeight="700">PDF</text>
      </>
    ),
  },

  "merge-pdf": {
    gradient: "linear-gradient(145deg, #9a3412 0%, #ea580c 55%, #fdba74 100%)",
    shadow: "0 6px 24px rgba(234,88,12,0.4)",
    svg: (
      <>
        <rect x="3" y="4" width="14" height="18" rx="3" fill="rgba(255,255,255,0.65)" />
        <rect x="23" y="4" width="14" height="18" rx="3" fill="rgba(255,255,255,0.65)" />
        <path d="M17 13l6 0M19 10l4 3-4 3" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="11" y="24" width="18" height="14" rx="3.5" fill="rgba(255,255,255,0.88)" />
        <line x1="14" y1="29" x2="25" y2="29" stroke="rgba(234,88,12,0.4)" strokeWidth="1.3" strokeLinecap="round" />
        <line x1="14" y1="33" x2="22" y2="33" stroke="rgba(234,88,12,0.25)" strokeWidth="1.3" strokeLinecap="round" />
      </>
    ),
  },

  "compress-image": {
    gradient: "linear-gradient(145deg, #701a75 0%, #c026d3 55%, #f0abfc 100%)",
    shadow: "0 6px 24px rgba(192,38,211,0.45)",
    svg: (
      <>
        <rect x="4" y="4" width="26" height="26" rx="4" fill="rgba(255,255,255,0.88)" />
        <path d="M4 24l8-8 6 6 4-4 8 8H4z" fill="rgba(192,38,211,0.2)" />
        <circle cx="24" cy="11" r="3.5" fill="rgba(192,38,211,0.35)" />
        <path d="M28 28l6 6M34 28h-6v6" stroke="#c026d3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },

  "unlock-pdf": {
    gradient: "linear-gradient(145deg, #713f12 0%, #ca8a04 55%, #fef08a 100%)",
    shadow: "0 6px 24px rgba(202,138,4,0.4)",
    svg: (
      <>
        <path d="M12 18V13a8 8 0 0116 0" stroke="rgba(255,255,255,0.55)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <rect x="6" y="18" width="28" height="19" rx="5" fill="rgba(255,255,255,0.88)" />
        <circle cx="20" cy="27" r="4" fill="#ca8a04" />
        <rect x="18.5" y="27" width="3" height="5" rx="1.5" fill="#ca8a04" />
      </>
    ),
  },

  "protect-pdf": {
    gradient: "linear-gradient(145deg, #7f1d1d 0%, #dc2626 55%, #fca5a5 100%)",
    shadow: "0 6px 24px rgba(220,38,38,0.45)",
    svg: (
      <>
        <path d="M12 18V13a8 8 0 0116 0v5" stroke="rgba(255,255,255,0.6)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <rect x="6" y="18" width="28" height="19" rx="5" fill="rgba(255,255,255,0.88)" />
        <circle cx="20" cy="27" r="4" fill="#dc2626" />
        <rect x="18.5" y="27" width="3" height="5" rx="1.5" fill="#dc2626" />
      </>
    ),
  },
};
