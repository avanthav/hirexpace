# HireXpace — Component spec for the home page (index)

Visual reference: `docs/design/HireXpace-Home.png` (desktop, 1440px) and `docs/design/home-reference.html`.
The reference HTML is for looks only. Do not copy its CSS. Rebuild everything with Tailwind utilities and the tokens in `src/app/globals.css`.

Legend: **[S]** Server Component, **[C]** Client Component (`"use client"`).

---

## 1. UI primitives — `src/components/ui/`

| Component | Props / variants | Key classes (token-based) |
|---|---|---|
| **Container** [S] | `as?`, `className` | `mx-auto w-full max-w-page page-gutter` |
| **Section** [S] | `as?`, `className` | vertical rhythm wrapper: `py-10 lg:py-14` |
| **Logo** [S] | `variant: "dark" \| "light"` | `next/image`, height via `h-7 w-auto`; file in `/public/brand/` |
| **Button** [S] | cva `variant`: `primary` (teal, navy text) · `secondary` (navy, white text) · `outline-inverse` (white border on navy) · `outline` · `ghost` · `link`; `size`: `sm` 32px · `md` 40px · `lg` 48px; `shape`: `pill` (default) · `rounded`; `asChild` via `href` (renders `next/link`) ; `leftIcon` / `rightIcon` (LucideIcon) | primary: `bg-primary text-primary-fg hover:bg-primary-hover`; secondary: `bg-inverse text-inverse-fg`; pill: `rounded-full` |
| **IconButton** [S] | `icon`, `label` (aria-label), `variant`, `size` | 44px touch target on mobile, 32px visual on desktop |
| **Pill** [S] | `tone: "eyebrow-dark" \| "count" \| "status"`, optional leading dot | eyebrow on navy: `border border-teal-900 bg-teal-950 text-mint` |
| **Tag** [S] | `children` | job-card tag: `rounded-full border border-navy-900/15 px-2.5 py-1 text-micro` |
| **Chip** [C] | `selected`, `count?`, `onClick` → `aria-pressed` | default `bg-surface border-line`; selected `bg-inverse text-inverse-fg border-inverse` |
| **RemovableChip** [C] | `label`, `onRemove` | active filter chip with `X` icon (lucide) |
| **Monogram** [S] | `initials`, `tone: MonogramTone`, `size: "sm" \| "md" \| "lg"`, `shape: "square" \| "circle"` | tones map to `bg-teal-600 text-navy-900`, `bg-navy-900 text-white`, `bg-navy-900 text-mint`, `bg-mint text-navy-900`, `bg-teal-100 text-teal-800`, `bg-surface border border-line` |
| **Checkbox** [C] | `label`, `count?`, `checked`, `onCheckedChange` | native input + label, custom box `size-4.5 rounded-sm`, checked `bg-inverse` |
| **SegmentedControl** [C] | `options`, `value`, `onChange` | track `bg-subtle rounded-lg p-1`; active `bg-surface shadow-xs font-medium` |
| **RangeSlider** [C] | `min`, `max`, `step`, `value: [n, n]`, `onChange`, `formatValue` | two native range inputs layered, track `bg-line`, fill `bg-primary`, thumbs `border-2 border-primary bg-surface`; two read-only value boxes under it |
| **Select** [C] | `label`, `options`, `value` | used for "Sort by"; native `<select>` styled with tokens + `ChevronDown` |
| **ViewToggle** [C] | `value: "grid" \| "list"` | `LayoutGrid` / `List` icons, `aria-pressed` |
| **Pagination** [S] | `current`, `total`, `hrefFor(page)` | prev/next outline buttons, current `bg-inverse text-inverse-fg rounded-lg`, ellipsis |
| **Card** [S] | `as?`, `interactive?` | `rounded-card border border-line bg-surface p-2`; interactive hover `hover:border-primary hover:shadow-card-hover` |

## 2. Layout — `src/components/layout/`

| Component | Behaviour |
|---|---|
| **SiteHeader** [S] | Navy bar inside the hero. Logo · nav links (from `navLinks`) · right: "For recruiters" link with `Building2` icon, Log in (`outline-inverse`), Sign up free (`primary`). Bottom border `border-inverse-line`. Below `lg`: nav + right links collapse into **MobileNav**. |
| **MobileNav** [C] | Menu `IconButton` opens a full-height sheet (navy) with the nav links stacked and both auth buttons full width. Closes on Escape, link click and backdrop click; focus is trapped while open; body scroll locked. |
| **SiteFooter** [S] | White, top border. Copyright left, link list right. Stacks below `md`. |

## 3. Home features — `src/components/features/home/`

| Component | Content and behaviour |
|---|---|
| **Hero** [S] | `bg-inverse text-inverse-fg`, contains SiteHeader, then a 2-column grid: `lg:grid lg:grid-cols-12 lg:gap-12`, copy in `lg:col-span-7`, stack in `lg:col-span-5 lg:justify-self-end` with `w-full max-w-hero-aside`. Eyebrow Pill, h1 (`text-display-sm lg:text-display`, highlight word `text-mint`), subtitle `text-lead text-inverse-muted max-w-hero-sub`, then **HeroStats**. JobSearchBar sits at the bottom, overlapping the navy edge (`relative translate-y-1/2` or negative margin into the next section). |
| **HeroStats** [S] | Maps `heroStats`. Value `text-stat`, label `text-caption text-inverse-muted`. `flex gap-8 lg:gap-12`, wraps on small screens. |
| **ApplicationStatusStack** [C] | Five stacked cards cycle every `intervalMs`. Each card gets a depth `d = (index - active + N) % N` set as `data-depth`. Styles via data variants only: d0 front `translate-y-9 scale-100 bg-gray-50 shadow-stack z-30`; d1 `translate-y-4.5 scale-90 bg-stack-1 z-20`; d2 `translate-y-0 scale-75 bg-stack-2 z-10`; d3 waiting behind `-translate-y-3 scale-75 opacity-0`; d4 leaving `translate-y-16 scale-95 opacity-0 z-20` (slides under the new front card). Write these as `data-[depth=0]:…` variants on one card component, `origin-top`. Content only visible on d0. `transition duration-700 ease-standard`. `aria-live="polite"`. With `prefers-reduced-motion` the interval does not start (use `matchMedia`). Hidden below `lg` (`hidden lg:flex`). Front card content: circle Monogram "LG" (`bg-teal-600`), role + company left, status + date right; status colour by `tone`. |
| **RecruiterBand** [S] | Full-width navy block in a Container: `rounded-3xl bg-inverse p-8 lg:p-12`, 2 columns at `lg` (copy, then 3 **StepCard**s). Primary + link CTA. |
| **StepCard** [S] | `rounded-2xl border border-inverse-line bg-inverse-raised p-5`, number circle `bg-primary text-primary-fg`, title, description `text-caption text-inverse-muted`. |

## 4. Job features — `src/components/features/jobs/`

| Component | Content and behaviour |
|---|---|
| **JobSearchBar** [C] | White bar `rounded-2xl bg-surface p-2 shadow-search`, same width as the header content (it lives in the same Container). Desktop: `lg:grid lg:grid-cols-12 lg:items-center`: What `lg:col-span-5`, Where `lg:col-span-3`, Type `lg:col-span-2`, button `lg:col-span-2`. Fields separated by `lg:border-r border-line`. Each field = **SearchField** (icon `Search` / `MapPin` / `Briefcase`, micro label, input). Button: primary, `rounded-xl h-14`, `Search` icon, "Search jobs". Below `lg`: fields stack, separated by `border-b`, button full width. Form submit handled in script (`preventDefault`) for now. |
| **SearchField** [C] | `icon`, `label`, `placeholder`, `defaultValue`, `as: "input" \| "select"` |
| **CategoryChips** [C] | "Popular:" label + Chip list from `categories` with counts; single select; horizontally scrollable on mobile (`overflow-x-auto snap-x`). |
| **JobListHeader** [C] | h2 "Recommended jobs" + count Pill, Sort Select, ViewToggle. Wraps on mobile. |
| **ActiveFilters** [C] | RemovableChip list from `activeFilters`. |
| **JobFilters** [C] | White panel `rounded-2xl border border-line bg-surface p-5`. Header "Filters" + "Clear all" link. Work mode SegmentedControl, FilterGroup × n, RangeSlider for salary. Desktop: sidebar column. Below `lg`: hidden, opened from a "Filters" Button as a bottom sheet with an "Show 386 jobs" primary button. |
| **FilterGroup** [C] | Title (`text-caption text-fg-muted`) + Checkbox list with counts; groups separated by `border-t border-line`. |
| **RecruiterPromoCard** [S] | Navy card at the top of the sidebar: title, text, "Post a job" primary sm button, decorative X mark (inline SVG from `/public/brand/x-mark.svg` via next/image, `opacity-10`). Hidden below `lg`. |
| **JobCard** [S + C leaf] | Card (`interactive`). Top panel `rounded-xl p-4` tinted by `tint` (`teal` → `bg-teal-50`, `gray` → `bg-subtle`, `navy` → `bg-navy-50`) with: date Pill (white), **BookmarkButton** [C] (circle, `aria-pressed`, filled when saved), company name `text-caption text-fg-secondary`, title `text-h3`, Monogram (square, md) right, Tags at the bottom (`mt-auto`). Footer row: salary `text-body font-medium` + "/month" `text-caption text-fg-muted`, location `text-caption text-fg-muted`, "Details" Button (`secondary`, sm). Card is `flex flex-col h-full` so all cards in a row align. |
| **JobGrid** [S] | `grid gap-5 md:grid-cols-2 xl:grid-cols-3`, maps `jobs` → JobCard. |

## 5. Page composition — `src/app/page.tsx` [S]

```
<Hero>                      (navy; SiteHeader, copy + HeroStats, ApplicationStatusStack, JobSearchBar overlapping bottom)
<Container> CategoryChips
<Container> grid lg:grid-cols-12 gap-8
   aside lg:col-span-3   → RecruiterPromoCard, JobFilters
   section lg:col-span-9 → JobListHeader, ActiveFilters, JobGrid, Pagination
<Container> RecruiterBand
<SiteFooter>
```

## 6. Responsive summary

| Width | Behaviour |
|---|---|
| < 768 (base, sm) | Header: logo + menu button. Hero: headline `text-display-sm`, stats wrap, stack hidden. Search: stacked fields, full-width button. Chips scroll sideways. Filters: "Filters" button opens bottom sheet. Grid: 1 column. Band: stacked, steps 1 column. |
| 768–1023 (md) | Grid: 2 columns. Steps: 3 columns. Filters still in sheet. |
| ≥ 1024 (lg) | Full nav. Hero 2 columns with stack. Search in one row. Sidebar visible. Grid: 2 columns. |
| ≥ 1280 (xl) | Grid: 3 columns (matches the design). |

## 7. Accessibility checklist

- Landmarks: `header`, `main`, `aside` (filters), `footer`, `nav` with `aria-label`.
- One `h1` (hero). Section titles `h2`. Job titles `h3`.
- Every input has a `<label>` (visually hidden where the design shows none).
- Toggle buttons use `aria-pressed`; bookmark label "Save Senior Product Designer".
- Stack: `aria-live="polite"`, decorative back cards `aria-hidden`.
- Colour contrast: body text on white ≥ 4.5:1 (navy, gray-500 minimum); never white text on teal-600.
- Touch targets ≥ 44px below `lg`.
