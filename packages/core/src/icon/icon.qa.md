---
component: icon
specVersion: 0.1.0
run: "2026-09-09T16:06:00Z"
trigger: build
verdict: pass-with-improvements
automated:
  tests: 13/13
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: skipped
  reducedMotion: pass
  codeConnect: skipped
manual: [visual-matrix]
aiLook: { hits: 0, verdict: pass, codes: [] }
dod: [C1, C2, C3, C4, C7, C9, C10, C14, C15, C17, C18, C19, C20, C21, C22, C23, C30, C31, C32, C33]
findings:
  - id: icon-qa-1
    type: improvement
    category: rule
    source: "W13-W14 Code Connect dry-run"
    observed: "As first written this finding was wrong. It said the dry-run could not be run because @figma/code-connect was absent. The truth was worse: had the tool been installed, a v1 dry-run over these files exits 0 with `[]`, passing having parsed nothing. And the mapping it would have passed was defective: icon.figma.ts keyed figma.enum('Name', ...) by the code-side kebab-case ids (`chevron-down`) while the Figma values are sentence case (`Chevron down`), so every lookup missed and every icon would have rendered name={undefined}. The tool migrated that mapping 'successfully' too. It surfaced on 2026-09-19 only because the live component set was read; no tool flagged it."
    expected: "Code Connect in CI fails on a mapping that parses but disagrees with Figma, and fails when it parses nothing (W13-W15)."
    fix: "Done 2026-09-19 (icon-log-3): a v2 template keyed by Figma's own values, and Tier 1 wired in CI: `figma connect parse` with a parsed-count assertion, plus a mutation-tested drift test against recorded Figma values, the spec and glyphs.ts (Icon's kebab keys fail it). Tier 2, `figma connect publish --dry-run`, is deliberately not wired: it needs a Figma token and a Dev/Full seat this plan does not have."
  - id: icon-qa-2
    type: improvement
    category: rule
    source: judgement
    observed: "The Mac's sandboxed device_bash VM has no bun installed and a stale hoisted @types/node@12.20.55, so `tsc`/`vitest` there report node: import errors for files that typecheck and pass cleanly (13/13) in the cloud sandbox where `bun install` correctly resolved @types/node@^26.5.0 for packages/core."
    expected: "bun install has been run against the real Mac checkout so its own tsc/vitest match the verified-clean cloud sandbox result."
    fix: "Run `bun install` from a real terminal on the Mac (not through the restricted device_bash shell) before trusting a local `bun test`/`bun typecheck` there."
  - id: icon-qa-3
    type: improvement
    category: drift
    source: "11 §5"
    observed: "Figma `12 · Changelog` on the Icon handoff frame has not been updated with this build's headline; push-to-figma / document-component has not run yet."
    expected: "The Figma changelog headline matches CHANGELOG.md's latest entry (11 §5, C35)."
    fix: "Run document-component (or the equivalent push-to-figma step) once it exists, to push the 2026-09-09 v0.1.0 headline back to node 64:256."
    drift: { kind: screen, figma: "64:256 · 12 · Changelog", code: "packages/core/src/icon/CHANGELOG.md", proposed: "Push the v0.1.0 headline to Figma once document-component is wired up.", breaking: false }
---

# Icon — QA report

**Verdict: pass-with-improvements.** No blockers or majors. Three process/tooling improvements below, all outside the component's own behavior.

## Automated

- **Tests** — 13/13 pass (`bunx vitest run src/icon/icon.test.ts`), one `it` per testable AC id in `icon.ac.md` (icon-bld-1, icon-bld-2, icon-trn-1, icon-a11y-1/2/3/4, icon-cnt-1).
- **axe** — 0 violations across a decorative and a labelled instance, in both `light` and `dark` (`data-theme`).
- **Contrast** — verified programmatically against the real generated `packages/tokens/dist/tokens.css` (not hardcoded literals): `icon/foreground/default` vs `color/background/default` is ≥ 3:1 in both modes. This test is also the regression guard for the dark-mode token bug fixed this run (see *Decisions* in `CHANGELOG.md`) — it explicitly asserts the dark value differs from the light value.
- **Tokens** — `bun run build && node scripts/validate.mjs` in `packages/tokens`: 0 failures, 1 pre-existing unrelated warning (42 unaliased primitives). Rebuilt and re-validated after the `build.mjs` fix and the new `duration/loop` / `easing/linear` motion tokens.
- **Modes** — both `light` and `dark` covered by the contrast test and both axe runs; no full visual screenshot comparison was captured (see *Manual*, `visual-matrix`).
- **Devices** — skipped. Icon has no responsive behavior (`icon-rsp-1` is `notApplicable` in `icon.ac.md`); `size` is a code-only prop with no device binding.
- **Reduced motion** — pass. `duration/loop` resolves to `0ms` under `prefers-reduced-motion: reduce` in the real generated `motion.css`, stopping the loader's `@keyframes` rotation; asserted directly rather than via a rendered animation (happy-dom does not run CSS animations).
- **Code Connect** — skipped in this run. `figma/code-connect/icon.figma.ts` existed but nothing checked it, and its mapping was wrong (icon-qa-1, reworded 2026-09-19). Since `icon-log-3` the tokenless check runs in CI (`bun run --filter @ds/figma test`); Dev Mode rendering of the snippet is not verifiable on this plan.

## Manual — completed by designer

- **screen-reader** (2026-09-12) — VoiceOver pass on the Playground story, both `label` states. Decorative (no `label`) correctly skipped by VoiceOver — `aria-hidden` on the SVG holds. Labelled (`label` set) correctly announced with the label text as the accessible name, `role="img"`. Matches icon.mdx's Accessibility section and `icon.ac.md`'s icon-a11y AC ids.

## Manual (left for the designer)

- **visual-matrix** — Overview × {light, dark} × {desktop, tablet, mobile} screenshot matrix; not captured this run (no screenshot tooling invoked).

## Anti-"AI look"

0 hits against `01-principles.md` §4. Icon is a single glyph with no layout, color-fill, or type choices of its own to trip A1–A11 — colour, size and motion are entirely token-driven.

## Kindling rule checks (08 §3)

K1 (no literal visual values), K2 (component tokens, no primitives), K5 (kebab-case attributes — `leading-icon`-style n/a, but `name`/`size`/`label` are all plain attributes), K10 (eight required files + spec validate), K11 (testable↔test mapping), K12 (story order/content), K13 (mini log entry) all verified. K3/K4/K6 (disabled/min-height/events) are not applicable — Icon has no disabled state and dispatches no custom events. K7/K8/K9 partially covered by the automated section above; the full screenshot-based K7/K8 pass is the `visual-matrix` manual item.

## Open

See `CHANGELOG.md`'s `open` field: should the 22-glyph set grow ahead of demand, or wait for each new component to request its own icon?
