---
title: Phase 2 — Repo scaffold + token pipeline
kindling_doc: P2
status: passed (cloud + linked machine)
last_reviewed: 2026-09-08
---

# Phase 2 — repo scaffold + first token sync · report

**What was built** (00 §4 Phase 2): Bun workspaces + Turborepo · `@ds/tokens` (DTCG source synced from Figma, Style Dictionary v4 build, validator per 04 §5) · `@ds/core` / `@ds/react` / `@ds/motion` stubs · Storybook 10.6 with the eight Foundations stories and Mode / Device / Motion toolbar globals · Changesets · GitHub Actions (`ci`, `release`, `storybook-deploy`; job names carry the DoD ids) · issue + PR templates · `.claude/skills/*` (sync real, seven stubs, `figma-specsheet` vendored at `ba9b0c5`) · `figma/file-structure.md` · `examples/lumen` placeholder.

**First sync:** 433 variables (157 · 120 · 91 · 53 · 12) + 11 Text Styles + 9 Effect Styles → `packages/tokens/source/*.json` → six outputs in `dist/`. Every chunk of the read was checksum-verified against Figma before conversion.

**Verify (cloud):** `bun run test` (validate + build --check) ✔ · `bun run typecheck` ✔ · `storybook build` ✔ · Foundations stories screenshot-checked in light/dark and desktop/tablet/mobile, rendered from `dist/*` only ✔.

## Findings (designer decisions taken or needed)

1. **Letter-spacing binds in px, not percent.** Once a Text Style's `letterSpacing` is bound to a Number variable, Figma applies it in **px** (`display/lg` reads `-2px` now, not `-2%`). 05 §3 says percent → em. Applied for now: the build emits `calc(var(--ds-typography-letter-spacing-*) * 1px)`. **Decide:** keep px tokens (then 05 F19/§3.2 change to "px") or unbind and keep percent in the style (then the sync reads the style's own value). Recommendation: px — it is what Figma renders.
2. **`border/muted` on `background/default` was 1.47:1 < 1.5:1 (F13).** Applied: `color/gray/300` `#ced1d6 → #c9ccd1` (1.54:1); dark side unaffected. Revert in Figma if the ramp step was deliberate.
3. **`foreground/disabled` in dark read 3.4:1** — above the F12a "still looks disabled" ceiling. Applied: dark alias `gray/600 → gray/700` (2.41:1; light is 2.06:1).
4. **`duration/stagger` was missing in Figma** (05 §10 lists it). Added: 30 ms default / 0 reduced.
5. Style Dictionary **5.x** exists; the build pins **^4.4** as the docs say. Upgrade candidate for Phase 3, not a blocker.
6. Component tokens aliasing `color/transparent` (43) are accepted as the 05 §2.5 mode-invariant exception; the validator lists them only if a new primitive appears there.

**Storybook QA pass (designer feedback, 2026-09-08):** `Foundations/Overview` is now first in the sidebar, then Colors → Primitives → Semantic, Typography, Spacing, Radius, Size, Elevation, Opacity, Motion (`storySort` in `preview.ts`). MDX docs pages never run story decorators, so `preview.ts` also listens to the globals channel (`SET_GLOBALS` / `GLOBALS_UPDATED`) — the Overview page now honours `?globals=theme:dark;device:mobile` and the toolbar. Storybook's docs chrome is re-skinned with tokens in `preview.css` (`.sbdocs-wrapper`, code, links; Device narrows the docs column to 768 / 390 px); custom MDX markup sits in `sb-unstyled` so Storybook's element reset does not override the `ds-type-*` classes. Overview is a card grid (one live token preview per section, linking to its story). All eight stories share `_helpers.ts` (`page` hero with eyebrow / display title / lead / chips, `section`, `colorCard`, ramps, tables) with every value read live via `getComputedStyle`. Fonts are registered under the family names the tokens use (`Inter`, `Geist Mono`) from the Fontsource woff2 files — Fontsource's own CSS registers `Inter Variable`, which the tokens never reference, so the fallback font was rendering.

**Verify (linked machine, session VM):** `bun install` · `bun run test` ✔ · `bun run typecheck` ✔ · `storybook build` ✔ — run from a fast local copy because the mounted folder is too slow for a full install through the bridge; the repo folder itself holds a partial `node_modules` that a native `bun install` reconciles.

**CI first run (2026-09-08):** all three workflows failed on the first push and all three were scaffold bugs, fixed in `fdc39a6`: `build -- --check` forwarded `--check` to `tsc` (now a `build:check` script); changesets `ignore` listed `lumen`, which has no package.json; `url: ${{ }}` inside a YAML flow mapping broke `storybook-deploy.yml`. Two policy changes rode along: npm publish is opt-in behind the repository variable `PUBLISH_PACKAGES=true` (the template ships the placeholder `@ds` scope), and the `a11y` job emits a notice instead of a false green until Phase 4. Second run: ci · release · storybook-deploy all green; Storybook is live at https://alfremiranda.github.io/kindling (public even while the repo is private — Pages on a personal plan has no access control).

## Designer to-do

1. ~~Native install + first commit~~ done — `0e2e3e0`, `e172f2b`, `9149a36`, `fdc39a6` on `alfremiranda/kindling` (private).
2. GitHub: flip to **public** after a last `git ls-files` glance, tick **Template repository** (Settings → General), add `NPM_TOKEN` only when a package is meant to publish.
3. Decide finding 1 (letter-spacing px vs percent) and glance at findings 2–3 in Figma.
