# Storybook

`bun run storybook` from the repo root. Toolbar: **Mode** (light/dark → `data-theme`), **Device** (desktop/tablet/mobile → `data-device`), **Motion** (default/reduced → `data-motion`). The Foundations stories render exclusively from `packages/tokens/dist/*` — if a token is missing there, it is missing here, by design (05 F41).

Story order per component: `Docs · Playground · <variants> · Small · Medium · Large · Disabled · Loading · … · Overview` (03 §3). `bun run test:a11y` runs axe against every story with a Storybook already running on :6006.
