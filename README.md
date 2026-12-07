# HireXpace — Starter kit for Claude Code (Antigravity)

This kit sets up the rules, design tokens, data and prompt to build the HireXpace job board home page with Next.js, React, Tailwind CSS v4 and lucide-react, using Claude Code inside Antigravity.

## What's inside

| Path | Purpose |
|---|---|
| `CLAUDE.md` | Project rules Claude Code reads automatically: stack, strict Tailwind-only styling, component architecture, no auto commits, no full test runs |
| `.claude/settings.json` | Enforces the rules: blocks `git commit/push/add/reset…`, asks before installs, tests, builds and the dev server; allows type-check, ESLint and Prettier |
| `src/app/globals.css` | All design tokens (colours, fonts, text styles, radius, shadows, easing, breakpoints, container widths) in Tailwind v4 `@theme`, plus semantic light/dark tokens |
| `src/lib/cn.ts` | `cn()` = clsx + tailwind-merge, taught about the custom text sizes, radii and shadows |
| `src/lib/format.ts` | Salary, date and count formatters |
| `src/types/job.ts` | Shared TypeScript types |
| `src/data/home.ts` | All copy and demo data for the home page (fictional companies) |
| `docs/COMPONENTS.md` | Component inventory, variants, token classes, responsive and accessibility rules |
| `docs/PROMPT-01-home.md` | The prompt to paste into Claude Code (7 phases, stops after each) |
| `docs/design/` | Target design PNG, reference HTML (looks only), style guide PNG and brand files |
| `.prettierrc` | Prettier with Tailwind class sorting |

## Setup (once)

1. **Create the app** in an empty folder (open its terminal in Antigravity):

   ```bash
   npx create-next-app@latest hirexpace --ts --tailwind --eslint --app --src-dir --import-alias "@/*"
   cd hirexpace
   ```

   Recent versions of create-next-app set up Tailwind CSS v4 (no `tailwind.config.js`). If yours created a `tailwind.config.*` file, you're on v3: upgrade with `npx @tailwindcss/upgrade` before continuing.

2. **Install the extra packages:**

   ```bash
   npm i lucide-react clsx tailwind-merge class-variance-authority
   npm i -D prettier prettier-plugin-tailwindcss
   ```

3. **Copy this kit into the project root**, overwriting `src/app/globals.css`. Keep the folder structure (`CLAUDE.md`, `.claude/`, `src/…`, `docs/…`, `.prettierrc` all go in the root of `hirexpace/`).

4. **Make the first commit yourself** (so you can review every change Claude makes from a clean baseline):

   ```bash
   git add -A && git commit -m "chore: project setup and design tokens"
   ```

5. **Start Claude Code** from the project root, in Antigravity's terminal (`claude`) or with the Claude Code extension. Run `/status` and check that both "Project settings" and `CLAUDE.md` are loaded.

## Build the home page

1. Open `docs/PROMPT-01-home.md`, copy the prompt under the line, and paste it into Claude Code.
2. Claude works in 7 phases and stops after each with a summary. Review the diff (`git diff`), run the app yourself (`npm run dev`), then reply **continue**.
3. Test and commit manually when you're happy with a phase.

## Rules in one minute

- Tokens only in `globals.css`. Components use Tailwind utilities only. No inline styles, hex values or arbitrary `[...]` values.
- Need a new colour, size or shadow? Add a token to `globals.css` first.
- Repeating UI = a reusable component fed from `src/data`.
- Claude never commits. You test and commit.
