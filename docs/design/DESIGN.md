# Castiel Design System

Authoritative tokens and layout guidelines for **Castiel** (recurring apartment-cleaning-as-a-service for Nigeria). Follow `ai-design-kit.pdf` (Unvibe rules) as the baseline; explicit brief overrides apply only where noted below.

## Colours (`src/index.css`)

| Token | Value | Usage |
| --- | --- | --- |
| `--bg` | `#f7f8fa` | Page canvas, sticky glass navbar base |
| `--surface` | `#ffffff` | Cards, panels, modals, inputs |
| `--section-grey` | `#eef0f3` | Soft alternating section background (Services) |
| `--line` | `#dfe4ec` | Hairline borders on inputs, cards, and panels |
| `--text` | `#0f1620` | Primary ink (17.5:1 on `#f7f8fa`) |
| `--text-muted` | `#4a5462` | Body & secondary copy (7.4:1 on `#f7f8fa`) |
| `--text-soft` | `#646e7d` | Supporting hints & empty placeholders (5.0:1 on `#f7f8fa`) |
| `--accent` / `--brand` | `#2c46d1` | Primary tactile button & visible focus ring |
| `--brand-light` | `#3d57e3` | Top stop of tactile primary button |
| `--brand-hover` | `#253dbb` | Hover state of primary button |
| `--brand-active` | `#1f34a2` | Pressed state of primary button |
| `--brand-border` | `#1e3199` | `1px` border on primary button |
| `--brand-soft` | `#d5defc` | Selection background & subtle accents |
| `--about-bg` | `#5258f2` | About section grid backdrop, hero highlight box, underline |
| `--cadence-blue` | `#2c46d1` | Step 1 / Request / Send request |
| `--cadence-indigo` | `#5258f2` | Step 2 / Review |
| `--cadence-pink` | `#ec4899` | Get matched card gradient & corner tag (swapped from green) |
| `--cadence-violet` | `#7c3aed` | Cleaner profile / auth confirmation |
| `--cadence-green` | `#16a34a` | Enjoy a cleaner home badge (swapped from pink) & payment |
| `--cadence-teal` | `#0d9488` | Arrival notification card |
| `--danger` | `#b42318` | Inline validation errors |

Note: Amber/beige grounds are excluded. Gradients are strictly scoped to the designated *How we work*, *What happens next*, and */for-cleaners* bento/step cards plus the primary tactile button depth. Everywhere else uses flat cool neutrals.

## Typography

- **Display / Headings** (`h1, h2, h3, .font-display`): `Bricolage Grotesque` (500, 600, 700), tight tracking (`-0.02em` to `-0.035em`), `text-wrap: balance`.
- **Body & UI**: `Outfit` (300, 400, 500, 600, 700), `tabular-nums` for counts, steps, dates, and times.

## Reference Notes

- `public/assets/aistudio/image_bbc605c8.png` — Castiel logo mark (blue rounded square with white C and green leaf)
- `public/assets/aistudio/image_3ea3c3d6.png` & `image_22f38b89.png` — Outdoor phone resting in grass/garden with translucent notification stack (Recent activities tab)
- `public/assets/aistudio/image_0bd15368.png` — 3D avatar cluster inspiration for the About section first beat
- `public/assets/aistudio/image_98c39de4.png` — Footer hillside treatment with large bold white **CASTIEL** wordmark behind the ridge
- `public/assets/aistudio/image_403839da.png` — `/for-cleaners` hero split: left CTA + avatar cluster + counter, right 2×3 uneven bento with portrait corner-radius tags and soft gradient cards
- `public/assets/aistudio/ai-design-kit_a9dd4857.pdf` — Unvibe house rules and finish checklist

## Routes

- `/` — Home page
- `/find-a-cleaner` — Streamlined booking intake, 16-second multi-stage match sequence, auth gate dialog, 6-card *What happens next* grid
- `/for-cleaners` — Cleaner recruitment landing page with Teamway-style bento, 4-step NIN/onboarding flow, expectations band, and application form
- `/company` — Company page (hero with floating pointer callouts, inverted Our story, founders slots, inline Cal.com Speak with us, 2-card falling pills strip)
- `/company/contact` — Dedicated contact page (inline Cal.com calendar, Email, Instagram, Phone, WhatsApp, optional message form)
- `/legal/privacy` — Privacy policy
- `/legal/terms` — Terms of service
- `/become-a-partner` — Partner/investor page (ash/white/ash crosshair bands, contour hero, dark thesis card beside bright home placeholder, 3 animated MeshGradient overview cards)

## Final Front-End Rules

### Always
- Headings in **Bricolage Grotesque** (`--font-display`); all other text in **Outfit** (`--font-sans` / `--font-body`).
- Keep the existing brand colours, spacing, radii, button styles, sticky glass navbar, and gradient footer.
- Use real photos of Nigerian or Black people stored locally in the repo with sources recorded in `docs/design/CREDITS.md`. Do not hotlink.
- Keep motion subtle and smooth, and respect `prefers-reduced-motion`.
- Verify every layout change at `390px`, `768px`, and `1440px`.

### Never
- No emojis, sparkle icons, or small eyebrow labels above headings.
- No AI-generated photos of people. Only the 3D avatars and 3D icons are generated art.
- No invented statistics, reviews, partners, or investment figures.
- No visible `[CONFIRM]` text on any page. Hide unknown details and track them in `docs/design/TODO.md`.
- Do not redesign, rename, or remove approved sections outside explicit briefs.

