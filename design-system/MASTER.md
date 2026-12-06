# Within Minutes — Design System

Pattern: **Trust & Authority + Conversion**. Every page pushes toward one of three actions: **Call**, **Text**, **Get a quote**.

## Colour tokens (`app/globals.css`)

| Token | Light | Dark | Use |
|---|---|---|---|
| `background` | `#F8FAFC` | `#020617` | Page |
| `foreground` | `#0F172A` | `#F8FAFC` | Text |
| `card` | `#FFFFFF` | `#0F172A` | Cards, form |
| `muted-foreground` | `#475569` | `#94A3B8` | Secondary text |
| `border` | `#E2E8F0` | `#1E293B` | Hairlines |
| `primary` | `#DC2626` | `#DC2626` (text: `#F87171`) | Actions, accents |
| `ink` / `ink-raised` / `ink-line` | `#0F172A` / `#1E293B` / `#334155` | darker slate | Hero & dark bands |
| `success` | `#15803D` | — | "Open now" |

Never hard-code hex in components: use the tokens (`bg-ink`, `text-primary`…). One exception: the window-tint shade swatches, which show literal film darkness.

## Typography

- **Display:** Barlow Condensed 600/700/800, uppercase, tight leading (`font-display`).
- **Body:** Barlow 400–700, 16 px base, 1.5 line-height.
- H1 `text-5xl md:text-7xl`, H2 `text-4xl md:text-5xl`, eyebrow `text-xs tracking-widest uppercase`.

## Style: flat

- No gradients, glows, blur or heavy shadows. Depth comes from `border` + contrast blocks (`bg-ink`, `bg-primary`).
- Radius: `rounded-xl` cards, `rounded-lg` buttons.
- Signature accent: `.stripe-accent` (diagonal red stripes) on the right edge of dark heroes.
- Hover: colour/border change only, `duration-150`.

## Concept: the instrument panel

The site borrows its language from the logo's gauge. Use these instead of generic cards:

- **Data labels** — `.label-mono` (JetBrains Mono, tracked, tabular) for indexes, codes and meta: `01 — Services`, `M.03`, `Stop 02`.
- **Section opener** — `SectionHeading`: ruled label row, then a 7/4 asymmetric split (huge title left, copy right). Never centred stacks.
- **Spec rows** — lists are hairline rows with mono codes and a red rule that grows on hover. No icons in tinted squares.
- **Signature pieces** (real data only): `DayGauge` + `WeekStrip` (today's hours, live needle in Virginia time), `CoverageMap` (CMS cities at real lat/long, no basemap or implied radius), `TintPreview` (illustrative VLT slider; makes no legal claims).
- **Surfaces** — slate bands carry `.eng-grid` (faint 12-column lines) and end with `.tick-rule` (gauge scale).
- **Closing** — `CtaBand`: the phone number is the headline.
- **Motion** — `.reveal` uses CSS scroll-driven animation only (no JS, no library); off under reduced motion and where unsupported.
- **Copy** — specific and checkable. No "quality work", "fast response" or invented claims.

## Interaction & accessibility checklist

- Touch targets ≥ 44 × 44 px (`min-h-11`, `size-11`, CTA buttons `h-12`).
- Visible `:focus-visible` ring (2 px red); `cursor: pointer` on all controls.
- Text contrast ≥ 4.5:1 in both themes (red text lightens to `#F87171` in dark).
- `prefers-reduced-motion` respected; no emoji as icons (lucide only).
- Responsive at 375 / 768 / 1024 / 1440, no horizontal scroll; sticky mobile Call/Text/Quote bar.

## Logo

- Mark: `brand/logo-mark.svg` (geometry in `lib/brand.ts`). Wordmark "WITHIN MINUTES" in Barlow Condensed 800 + tagline "MOBILE AUTO REPAIR".
- Red mark on light or dark; on red backgrounds use white. Minimum mark height 16 px.
- Full kit, clear space, minimum sizes and print colours: `brand/kit/README.md` and `brand/kit/guidelines.png`.
- Regenerate icons with `npm run brand`.
