# Castiel UI Toolkit & Skills

Reference commands from the Castiel build brief, noting what is installed in this workspace and what to run locally if exporting to a standalone repo.

## 1. shadcn/ui components
> Run only if `components.json` is missing. In this Vite SPA workspace, `components.json` does not exist yet and components are written directly with Tailwind CSS v4 + accessible HTML.

```bash
# Initialise shadcn/ui (only if components.json is missing)
npx shadcn@latest init

# Add core components
npx shadcn@latest add button card input select dialog accordion badge avatar progress scroll-area sheet
```

## 2. Animation and shader gradients
```bash
npm install motion lucide-react @paper-design/shaders-react
```
Status in this workspace:
- `motion`: installed (`^15.0.4`)
- `lucide-react`: installed (`^0.546.0`)
- `@paper-design/shaders-react`: installed (`^0.0.84`) — used for `<MeshGradient />` in the **What happens next** cards.

## 3. Design skills
```bash
npx skills add anthropics/skills --skill frontend-design
npx skills add benjitaylor/skills --skill stageshow
npx skills add pbakaus/impeccable --skill impeccable
npx skills add emilkowalski/skills --skill emil-design-eng
npx skills add vercel-labs/agent-skills --skill web-design-guidelines
```

| Skill | Use it for |
| --- | --- |
| `frontend-design` | Deciding layout and visual hierarchy |
| `stageshow` | Mock UI screens and sequenced animations |
| `emil-design-eng` | Easing curves and motion feel |
| `impeccable` | Removing generic AI styling, including request panels |
| `web-design-guidelines` | Final accessibility and interaction review |

## 4. Optional component sources
Add one component at a time only when there is a clear need (do not install whole libraries):
- Magic UI: `npx shadcn@latest add @magicui/<name>`
- Kibo UI: `npx shadcn@latest add @kibo-ui/<name>`
- Directory: `https://ui.shadcn.com/docs/directory`

Always verify each command and package against its official documentation before running it.

## 5. Saved references
- `docs/design/refs/panels-ref.png` — three-panel layout feel
- `docs/design/refs/chat-ref.png` — chat left, live tiles right
- `docs/design/refs/cards-ref.png` — gradient process cards with corner tag and floating UI
- `docs/design/refs/headline-ref.png` — centred heading and supporting text
- `docs/design/refs/pixels-ref.jpeg` — square pixel blocks dissolving downwards into the page
- `docs/design/ai-design-kit.pdf` — Unvibe house rules and finish checklist
