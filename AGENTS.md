# AGENTS.md

## Project

- Next.js 15 App Router portfolio in `/home/ronan/00Next/portfolio`.
- The main product routes are in `src/app/(portfolio)`; the constelação experience is isolated in `src/app/constelacao`.
- The constelação route owns `constelacao.css` and uses React Icons and Next `Image`/`Link`.

## Development

- Install: `npm install`
- Run locally: `npm run dev` (default port 3000)
- Production build: `npm run build`
- Legacy lint script: `npm run lint` (the Next 15 project may require migration away from `next lint`)
- Validate route changes by checking desktop and mobile widths, plus Safari/WebKit behavior.

## Conventions

- Keep constelação-specific styles in `src/app/constelacao/constelacao.css`; avoid leaking variables or resets into portfolio routes.
- Preserve accessible names with `aria-hidden="true"` for decorative icons and `aria-label` for icon-only controls.
- Use `target="_blank"` plus `rel="noreferrer"` for external WhatsApp/Instagram links.
- Mobile overrides should account for iOS safe areas and `100dvh`.
- Prefer inline SVG or CSS-drawn decorative symbols over Unicode dingbats for ornamentation. Characters such as `✳` may render as emoji or with platform-specific fallback fonts on iOS/Safari, despite correct CSS on Android and desktop. This is a known risk in the final CTA ornament (`const-final-ornament`).

## Documentation

- Use `README.md` for the brief project overview; add deeper documentation under `docs/` before duplicating content in agent instructions.
