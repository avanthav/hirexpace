# HireXpace

Where job seekers and recruiters meet.

HireXpace is a recruitment platform: an applicant tracking system for companies plus a public job board for candidates. This repository contains the public job board home page.

## Tech stack

- Next.js (App Router, TypeScript)
- React
- Tailwind CSS v4
- lucide-react icons
- clsx, tailwind-merge and class-variance-authority

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project structure

| Path | Purpose |
|---|---|
| `src/app/globals.css` | Design tokens (colours, fonts, text styles, radius, shadows, easing, breakpoints, container widths) in Tailwind v4 `@theme` |
| `src/components/ui/` | Reusable primitives (Button, Badge, Chip, Card, Select…) |
| `src/components/layout/` | Site header, mobile navigation and footer |
| `src/components/features/` | Home page and job board sections |
| `src/data/` | Copy and demo data (fictional companies) |
| `src/lib/` | `cn()` helper and formatters |
| `src/types/` | Shared TypeScript types |
| `docs/COMPONENTS.md` | Component inventory, variants and accessibility notes |
| `docs/design/` | Design references and brand files |

## Styling rules

- Design tokens live only in `globals.css`. Components use Tailwind utilities only: no inline styles, hex values or arbitrary `[...]` values.
- Need a new colour, size or shadow? Add a token to `globals.css` first.
- Repeating UI is a reusable component fed from `src/data`.
