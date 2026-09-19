## 2026-09-19 · v0.2.0 · Spec emitted from the Figma handoff frame (no code yet)
<!-- {"id":"button-log-1","date":"2026-09-19","version":"0.2.0","type":"spec","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"8:1054","stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"the 32 button tokens that alias primitive.color.transparent carry modeInvariant:true with the block's primitive-justified flag text as their justification (R1a)"},{"kind":"rule","status":"accepted","summary":"size/border/focus-outer is bound on the canvas but left out of tokens[] — the block's focus-outer-figma-only flag says code draws the ring with outline-offset"},{"kind":"taste","status":"accepted","summary":"motion[] carries only the 09 state() defaults for default→hover (duration/fast) and default→active (duration/instant, M19); no other transition is declared"},{"kind":"taste","status":"unreviewed","summary":"acOutline marks button-cnt-3 (RTL) and button-rsp-1 not applicable because the block declares no content.rtl and no per-device change"}],"open":["Figma's Size default is still Small (defaultVariant 8:2) while the block and this spec say md — Alfredo is switching it with Set as default variant; then drop the note on props[size]","The spec has no home for slots (default / leading / trailing, accepts: Icon) — schema gap logged in kickoff/CHANGELOG.md v0.1.8"]} -->

**What changed.** `button.spec.json` emitted by Read from the `DS · Button · Handoff` frame (`70:361`, master `8:1054`): 8 props, 5 parts, 90 matrix cells (5 variants × 3 sizes × 6 states), 138 token bindings, 43 acceptance-criteria outline entries, 20 stories planned. It validates against `component-spec.schema.json` with no `needsToken` and no `needsHumanReview`. No component code exists yet — Build has not run.

**Why.** Button is the second component through the Figma → spec → build pipeline; Alfredo reviews this spec before any code is generated.

**Look at.** Figma › Atoms › DS · Button · Handoff (`70:361`), section `08 · Spec`. Storybook: not applicable yet.

**Decisions I made.** See the `decisions` array above; none changes the designer's block.

**Tokens.** None added or renamed. All 90 `button/*` component tokens are referenced by the spec.

**QA.** not-run — no code to run against.

**Open.** Figma's Size default is still Small; `slots` has no schema home.
