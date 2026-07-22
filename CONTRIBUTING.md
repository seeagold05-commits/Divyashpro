# Contributing to DivyashPro

Thanks for your interest in contributing! This project is a free, open-source toolkit for Chartered Accountants and everyday document tasks, and contributions of all sizes are welcome — bug fixes, new calculators, new document tools, docs, or design polish.

## Ways to Contribute

- 🐛 **Report a bug** — open an issue with steps to reproduce, expected vs. actual behavior, and your browser/OS.
- 💡 **Suggest a feature** — open an issue describing the tool or improvement and who it helps.
- 🔧 **Fix or build something** — see the workflow below.
- 📖 **Improve docs** — even fixing a typo in this README is a valid PR.

## Development Setup

**Prerequisites:** [Node.js](https://nodejs.org/) 18+ and npm.

```bash
git clone https://github.com/seeagold05-commits/DivyashPro-Ca-and-Engineer-Tools.git
cd DivyashPro-Ca-and-Engineer-Tools
npm install
npm run dev
```

The app runs at [http://localhost:3000](http://localhost:3000). No database or API keys are required.

## Pull Request Workflow

1. **Fork** the repository and clone your fork.
2. **Create a branch** off `main`:
   ```bash
   git checkout -b feature/short-description
   ```
3. **Make your changes.** Keep them focused — one feature or fix per PR.
4. **Lint** before committing:
   ```bash
   npm run lint
   ```
5. **Verify** the app still builds and the affected tool works in the browser:
   ```bash
   npm run build
   ```
6. **Commit** with a clear message (see below) and **push** to your fork.
7. **Open a pull request** against `main`. Describe what changed and why, and link any related issue.

For anything larger than a small fix, please **open an issue first** so we can align on the approach before you invest time.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages & layout
├── components/
│   ├── dashboard/          # Master dashboard & module grid
│   ├── financial/          # CA / finance calculators
│   ├── tools/              # PDF, Office & image utilities
│   ├── calculator/         # Standard calculator
│   └── ui/                 # Shared UI
└── lib/                    # Calculation engines & utilities
```

### Adding a new tool

1. Build the component under `src/components/financial/` (a calculator) or `src/components/tools/` (a document utility).
2. Put pure calculation logic in a `*-engine.ts` file under `src/lib/` where it makes sense — keep UI and math separate.
3. Register the component in the `moduleMap` in `src/app/page.tsx`.
4. Add it to the dashboard grid so it's discoverable.

## Coding Guidelines

- **TypeScript** — keep it typed; avoid `any` where a real type is practical.
- **Match the surrounding style** — naming, formatting, and component patterns already in the file.
- **Client-side first** — calculations and file processing should run in the browser. Don't send user documents or financial data to a server.
- **Money math** — use `decimal.js` for currency to avoid floating-point rounding errors.
- Run `npm run lint` and fix warnings before opening a PR.

## Commit Messages

Write short, descriptive commit messages in the imperative mood:

```
Add HRA exemption calculator
Fix GST rounding on inclusive amounts
Update README setup instructions
```

## Code of Conduct

By participating, you agree to uphold our [Code of Conduct](CODE_OF_CONDUCT.md). Please be respectful and constructive.

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE) that covers this project.
