# AGENTS.md

Before any UI work, read `docs/design/DESIGN.md`, `docs/design/TOOLKIT.md`, and the Unvibe rules in `docs/design/ai-design-kit.pdf` (`public/assets/aistudio/ai-design-kit_a9dd4857.pdf`). The user's explicit written brief overrides them where specified.

## Commands

- `npm run dev` — Start the Vite dev server on `http://0.0.0.0:3000`
- `npm run build` — Build the production bundle to `dist/`
- `npm run lint` — Run TypeScript typechecking (`tsc --noEmit`)
- `npm run typecheck` — Explicit TypeScript check (`tsc --noEmit`)
- `npm run preview` — Preview the production build

## Integrity & Grounding Rules

- Keep dummy/preview bookings, sample cleaner names (`Mary`, `James`, `Titi`, `Lola`, `Dominion`, `Tammy`), and review count display gated behind internal configuration flags in `src/lib/config.ts` until connected to a live database and verified Google reviews.
- Never render visible "simulated", "demo", "mock", or "sample" labels or badges anywhere in the UI.
- Never render emojis as UI icons or sparkle icons (`Sparkles`, `✨`) for matching/AI states.
- Never reveal a cleaner identity before real assignment/auth confirmation.
- Gate the hero 3D spray bottle and sun icons behind `SHOW_HERO_3D_CHARACTERS` (commented/disabled by default).
