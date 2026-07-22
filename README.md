# DivyashPro — CA & Document Toolkit

A free, open-source web app bundling **Chartered Accountant / finance calculators** and a **document toolkit** (PDF, Office & image utilities) into a single fast, privacy-friendly interface.

All calculations and file conversions run **in your browser** — your documents and financial data never leave your device.

![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

> _Add a screenshot or GIF here — e.g. `docs/screenshot.png` — it's the single biggest thing a reviewer or new user looks for._

---

## ✨ Features

The app has two modes, toggled from the header.

### 🧮 CA Tools (Finance & Audit)
- **GST Calculator** — inclusive/exclusive GST across all slabs
- **Income Tax Calculator** — old vs. new regime comparison
- **TDS / TCS Calculator** — section-wise deduction
- **Capital Gains** — short- and long-term with indexation
- **Gratuity Calculator**
- **EMI Calculator** — loan amortization
- **Share Market Calculator** — brokerage & P/L
- **Inventory MIS**
- **Audit Trail** — paper-tape style running log of calculations
- **Standard & scientific calculator**

### 📄 Document Toolkit
- **Compress PDF** · **Merge PDF**
- **Word → PDF** · **PDF → Word**
- **Excel → PDF** · **PDF → Excel**
- **Unlock PDF** · **Protect PDF**
- **Compress Image**

---

## 🚀 Getting Started

**Prerequisites:** [Node.js](https://nodejs.org/) 18+ and npm.

```bash
# 1. Clone the repo
git clone https://github.com/seeagold05-commits/DivyashPro-Ca-and-Engineer-Tools.git
cd DivyashPro-Ca-and-Engineer-Tools

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. That's it — no database or API keys required for the tools to work.

### Production build

```bash
npm run build
npm run start
```

### Optional: database (cloud sync / history)

A [Prisma](https://www.prisma.io/) schema is included for future cloud-sync, history and favorites features. It is **not required** to run the app. To enable it, set `DATABASE_URL` in a `.env` file and run:

```bash
npm run db:push      # apply the schema to your database
npm run db:studio    # browse data in Prisma Studio
```

---

## 🛠 Tech Stack

| Area | Technology |
|------|------------|
| Framework | [Next.js 14](https://nextjs.org/) (App Router) |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS](https://tailwindcss.com/) |
| Animation | [Framer Motion](https://www.framer.com/motion/) |
| State | [Zustand](https://zustand-demo.pmnd.rs/) |
| PDF | [pdf-lib](https://pdf-lib.js.org/), [pdf.js](https://mozilla.github.io/pdf.js/), [jsPDF](https://github.com/parallax/jsPDF) |
| Spreadsheets | [SheetJS (xlsx)](https://sheetjs.com/) |
| Math | [math.js](https://mathjs.org/), [decimal.js](https://mikemcl.github.io/decimal.js/) |
| Database (optional) | [Prisma](https://www.prisma.io/) + PostgreSQL |

---

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages & layout
├── components/
│   ├── dashboard/          # Master dashboard & module grid
│   ├── financial/          # CA / finance calculators
│   ├── tools/              # PDF, Office & image utilities
│   ├── calculator/         # Standard calculator
│   └── ui/                 # Shared UI (audit trail, etc.)
└── lib/                    # Calculation engines & utilities
prisma/                     # Optional database schema
scripts/                    # Build helpers (pdf worker copy)
```

---

## 🔒 Privacy

Every calculator and file conversion runs entirely client-side in the browser. No documents, financial figures, or personal data are uploaded to any server.

---

## 🤝 Contributing

Contributions are welcome! To get started:

1. Fork the repo and create a branch: `git checkout -b feature/my-feature`
2. Make your changes and run `npm run lint`
3. Commit and open a pull request

For larger changes, please open an issue first to discuss what you'd like to change.

---

## 📄 License

Released under the [MIT License](LICENSE).
