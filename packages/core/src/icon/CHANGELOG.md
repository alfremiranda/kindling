## 2026-09-12 · v0.1.0 · Screen-reader QA pass completed (VoiceOver)
<!-- {"id":"icon-log-2","date":"2026-09-12","version":"0.1.0","type":"a11y","by":"designer","requestedBy":"designer","specVersion":"0.1.0","qa":"pass-with-improvements","breaking":false,"stories":["Playground"],"decisions":[],"open":["visual-matrix (Overview × light/dark × desktop/tablet/mobile screenshot matrix) still not captured"]} -->

**What changed.** `icon.qa.md`'s `manual` list drops `screen-reader` — verified directly by the designer with VoiceOver against the Playground story, both `label` states: decorative (no `label`) is correctly skipped (`aria-hidden` holds), labelled (`label` set) is correctly announced with the label as the accessible name (`role="img"`). No behavior change to the component; this is a manual-QA completion, not a code change.

**Why.** The automated pass could confirm the ARIA wiring exists (axe, the component's own tests) but not that a real screen reader actually announces it the way the spec intends — that check was left for the designer in the original QA report.

**Look at.** `packages/core/src/icon/icon.qa.md` (`manual`, new "Manual — completed by designer" section).

**QA.** pass-with-improvements — unchanged from the original run; this entry only closes one of its two manual items. `visual-matrix` is still open.

**Open.** `visual-matrix` (Overview × {light, dark} × {desktop, tablet, mobile} screenshot matrix) has not been captured.

---

## 2026-09-09 · v0.1.0 · First build: 22 Lucide glyphs, three sizes, decorative-by-default a11y
<!-- {"id":"icon-log-1","date":"2026-09-09","version":"0.1.0","type":"feature","by":"agent","requestedBy":"designer","specVersion":"0.1.0","qa":"pass-with-improvements","breaking":false,"figma":"63:560","stories":["Playground","Small","Medium","Large","Loader","Overview"],"decisions":[{"kind":"rule","status":"accepted","summary":"loader spin uses a native CSS @keyframes, not a @ds/motion preset — single-element non-orchestrated loops are native-CSS territory per 09-motion-guide.md M1/M2"},{"kind":"taste","status":"unreviewed","summary":"unknown name renders nothing + a dev console.warn rather than a fallback glyph, so a typo'd name is silent in production and loud in dev"}],"open":["Should the glyph set grow past the 22 Lucide ids already shipped, or wait for a real consumer request per name?"]} -->

**What changed.** First build of Icon: a single Lucide glyph on the 24-grid, three sizes (`size/icon/sm|md|lg`), and an optional `label` for standalone status use (decorative/`aria-hidden` when empty, `role="img"` + `aria-label` when set). Ships with the 22 glyphs in the Figma component set (`plus`, `minus`, `x`, `check`, `chevron-{down,up,left,right}`, `arrow-{left,right}`, `search`, `info`, `alert-circle`, `alert-triangle`, `check-circle`, `loader`, `eye`, `calendar`, `trash`, `external-link`, `copy`, `more-horizontal`). `loader` spins continuously and stops under *prefers-reduced-motion*. Spec version 0.1.0, Figma node 63:560 (handoff frame `64:256`).

**Why.** Icon is the Phase 4 pilot component — the first full run of the Figma → spec → build → test → QA pipeline end to end, and the atom every other v1 component (Button, Input, Badge, …) composes.

**Look at.** Storybook › `packages/core/src/icon` › *Playground*, *Small*, *Medium*, *Large*, *Loader*, *Overview* (both modes).
Figma › DS · Icon — Handoff (node `64:256`), sections `09 · Accessibility`, `10 · Content`, `11 · Do / Don't`.

**Decisions I made.** Loader animation is native CSS (`@keyframes ds-icon-spin` reading `duration/loop` + `easing/linear`) rather than a `@ds/motion` preset — a single-element, non-orchestrated loop is native-CSS territory per the motion guide, not a case for the JS-driven preset library. Unknown `name` values render nothing and log a `console.warn` rather than falling back to a placeholder glyph, so a bad name fails loud in development without breaking layout in production — *taste, unreviewed*.

**Tokens.** No new tokens added for Icon itself (`icon/foreground/default` and the `size/icon/*` / `size/border/*` tokens already existed). Fixed a pre-existing bug in `packages/tokens/scripts/build.mjs`: the dark-mode CSS pass only re-emitted changed `semantic` tokens, so a component-tier token with no mode block of its own (like `icon/foreground/default`, which just aliases `color/foreground/default`) froze at its light-mode value in dark mode — `#2e3134` on `#1e1f22` is 1.26:1, failing SC 1.4.11 outright. The dark pass now also re-emits changed `component` tokens; this affects every future component-tier color alias, not just Icon. Also added the `duration/loop` and `easing/linear` motion tokens the loader needed.

**QA.** pass-with-improvements — see `icon.qa.md`. No blockers or majors; findings are process gaps (Code Connect dry-run tooling and Figma changelog push not wired into this repo yet; the Mac's sandboxed dev shell needs a real `bun install` before its own `tsc`/`vitest` runs clean).

**Open.** Should the glyph set grow past these 22 as new components need icons not in this set, or wait for each request individually?
