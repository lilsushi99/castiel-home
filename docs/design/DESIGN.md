# Castiel Design System

Extracted directly from the existing Castiel codebase (`src/index.css`, `index.html`, and approved home page components). Read this file, `TOOLKIT.md`, and `ai-design-kit.pdf` (Unvibe section) before any UI work. Written user briefs override these defaults.

## Brand & Voice
- Cleaning-as-a-service platform connecting customers with vetted cleaners.
- Plain, calm, human copy. Sentence case by default. Concrete actions (“Request a cleaner”, “Confirm booking”, “Log in”).
- No AI clichés, sparkles, robot icons, eyebrow labels above headings, middot pill rows, thick side borders, or decorative `01 / 02 / 03` numbering.

## Colours (`src/index.css`)
| Token | Value | Usage |
| --- | --- | --- |
| `--bg` | `#f7f8fa` | Page background, navbar glass base |
| `--surface` | `#ffffff` | Cards, panels, modals, inputs |
| `--section-grey` | `#eef0f3` | Soft alternating section background (Services) |
| `--line` | `#dfe4ec` | Hairline borders on inputs, cards, and panels |
| `--text` | `#0f1620` | Primary ink (17.5:1 on `#f7f8fa`) |
| `--text-muted` | `#4a5462` | Body & secondary text (7.4:1 on `#f7f8fa`) |
| `--text-soft` | `#646e7d` | Supporting hints & disabled/empty states (5.0:1 on `#f7f8fa`) |
| `--brand` | `#2c46d1` | Primary tactile CTA & active focus ring |
| `--brand-light` | `#3d57e3` | Top stop of tactile primary button |
| `--brand-hover` | `#253dbb` | Hover state of primary button |
| `--brand-active` | `#1f34a2` | Pressed state of primary button |
| `--brand-border` | `#1e3199` | 1px outline on primary button |
| `--brand-soft` | `#d5defc` | Selection background & subtle accents |
| Brand violet (accent) | `#5258f2` | About section grid backdrop, hero highlight pill, underline |
| `--star` | `#d99014` | Google review stars |
| `--danger` | `#b42318` | Inline validation errors |

## Typography
- **Display / Headings** (`h1, h2, h3, .font-display`): `Bricolage Grotesque` (weights 500, 600, 700), tight tracking (`-0.02em` to `-0.035em`), `font-stretch: 100%`.
- **Body & UI**: `Outfit` (weights 300, 400, 500, 600, 700).
- Use `tabular-nums` for progress counts, review counts, times, and dates.
- Note: loaded via Google Fonts in `index.html` (React + Vite SPA).

## Layout & Spacing
- Container max-width: `1180px`, horizontal padding `px-5 sm:px-8`.
- Grid gaps: `24px` (`gap-6`) between cards.
- Minimum tap target: `44px × 44px` on interactive controls.
- Avoid horizontal overflow at `390px`.

## Radii
- Small chips & tags: `3px–6px`
- Primary tactile buttons & inputs: `9px`
- Inner tiles / accordion rows: `12px–14px`
- Cards / panels: `18px–22px`
- Large showcase stages & FAQ container: `24px–26px`

## Buttons
- Primary action uses `.castiel-btn`: vertical cobalt gradient (`#3d57e3` → `#2c46d1`), `1px solid #1e3199`, subtle inner top highlight, bottom depth edge, `9px` radius, lifts `-1px` on hover and presses `+1.5px` on active.
- Secondary buttons: `bg-white border border-[#dfe4ec] rounded-[9px] text-[#0f1620] hover:bg-[#eef0f3]`.

## Navbar
- Sticky top (`sticky top-0 z-40`), translucent glass: `rgba(247, 248, 250, 0.65)` with `backdrop-filter: blur(16px) saturate(160%)` and faint bottom border (`border-[#0f1620]/[0.07]`).

## Cards & Stages
- Process / gradient cards (`cards-ref.png`): pale grey top (`#f4f5f7`) with title, short sentence, and small square coloured corner tag (`12px × 12px`, `rounded-[3px]`). Lower visual area carries the gradient (or photo) with a floating crisp white UI piece.
- `AboutSection`: full-width `#5258f2` with faint `48px` white grid (`8%` opacity) and soft center radial glow.

## Motion & Accessibility
- Subtle eased motion (`150–400ms` transitions), no gratuitous bouncing.
- Always honour `prefers-reduced-motion: reduce`.
- Visible `:focus-visible` ring (`2px solid #2c46d1`, `offset: 2px`).
- Keep form errors inline beside fields and preserve typed values.
