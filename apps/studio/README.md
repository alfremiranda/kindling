# Kindling Studio

Pick an accent, neutral, corners, shadows, scale and fonts; see them on four artboards built from real Kindling components; check 11 contrast pairs in light and dark; export `kindling-theme.css`, `tokens.json` and the React or Web Components setup.

It runs entirely in the browser on `@kindling-ds/theme` (the colour engine) and `@kindling-ds/core` (the components). Nothing is sent to a server. It is a desktop tool (1024 px and wider); below that a page asks for a larger screen and offers "Open the editor anyway".

Design: Figma `Studio · Design`, `Studio · Export`, `Studio · Small screen`, and the sheet `DS · Studio · Handoff`. Rulings: `docs/rulings.md` (Studio).

```bash
bun run --filter @kindling-ds/studio dev          # http://localhost:5174
bun run --filter @kindling-ds/studio test         # unit: contrast, theme code, share link
bun run --filter @kindling-ds/studio test:browser # build + Playwright + axe (light, dark, small screen)
```

## How it works

- `theme-state.ts`: the theme code. Copy and Paste exchange the short flat `theme/1`; the engine's full form is accepted on paste; the share link carries the short code in the URL fragment (`#theme=`); the last theme is also saved in `localStorage`.
- `css-blocks.ts`: reads the engine's `toCSS` output into custom-property maps, applied inline on each artboard. The Studio chrome keeps Kindling's own tokens and follows the OS colour scheme; the Light/Dark switch changes only the artboards.
- `contrast.ts`: WCAG ratios, alpha composited on the real surface, for the Checks panel.
- `artboards.ts`: the four artboards. `swatch-select.ts`: wraps the Kindling `ds-combobox` for Neutral, Headings and Body and adds only the preview.

## Deploy

Built into the same GitHub Pages site as Storybook, under `/studio/` (`.github/workflows/storybook-deploy.yml`). The base path is relative, so it works under any sub-path. `public/preview.png` is the decorative preview on the small-screen page; regenerate it with a 1440×900 screenshot of the running app after a visual change.

Private package (`@kindling-ds/studio`), ignored by Changesets, never published.
