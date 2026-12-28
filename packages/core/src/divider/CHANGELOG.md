## 2026-12-21 · v0.1.0 · First build of Divider

<!-- {"id": "divider-log-1", "date": "2026-12-21", "version": "0.1.0", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "600:11133", "stories": ["Playground", "Horizontal", "Vertical", "In Context", "Overview"], "tokens": {"added": ["divider/color", "divider/thickness"], "removed": [], "renamed": []}, "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "a11y.pattern points at MDN's hr element: the sheet's APG 'separator' URL does not exist (APG has Window Splitter for the focusable kind), and the schema allows MDN for a native element"}, {"kind": "rule", "status": "unreviewed", "summary": "Orientation is a structural axis, not a state: the schema's stateModel.variant is for states, so the spec has only the default state and the two orientations are the matrix (flag orientation-axis)"}, {"kind": "tradeoff", "status": "unreviewed", "summary": "role=presentation for a standalone divider is in the sheet's notes but has no prop in the spec: not built, every divider is the native hr (role separator); logged as needsHumanReview presentation-role"}, {"kind": "rule", "status": "unreviewed", "summary": "a vertical divider stretches with align-self: stretch and is width = divider/thickness; in a container with no height it collapses to its thickness (documented), because length comes from layout"}, {"kind": "rule", "status": "unreviewed", "summary": "forced colours draw the rule in CanvasText, because the background fill is replaced"}, {"kind": "tradeoff", "status": "unreviewed", "summary": "tokens: only the 21 new component variables were read from Figma and merged into component.json (divider/* and menu/*, 19 menu tokens kept for the Menu build), not a full sync of every collection; the validate and build pass, and all 19 existing code-connect recordings were compared and are unchanged"}], "open": ["QA for this build has not been run yet", "the live VoiceOver run is parked (ruling A4)", "presentation-role: add a decorative prop or keep always-separator", "menu/* tokens are in the source and CSS but unused until the Menu build (orphan warning is expected)"]} -->

**What changed.** First build of Divider: `ds-divider` (React `Divider`), a thin rule that separates groups, horizontal or vertical, as a native `hr` in the shadow root. Decorative: no name, never focusable, no events, no motion; a vertical one sets `aria-orientation="vertical"`; forced colours draw it in a system colour. Two new component tokens, `divider/color` and `divider/thickness`. Spec 0.1.0 written from the Figma 08 block (the block is kept in `tools/spec-pipeline/blocks/divider.yaml`), 13 criteria, 17 unit tests (two mutation-checked), Code Connect template and recording.

**Why.** The Menu needs a separator, and four places drew the same line four different ways.

**Look at.** The In Context story (a list with groups, a toolbar) and the Overview, in light and dark.

**QA.** Not run yet for this build. Unit tests, typecheck and the figma suite pass.

**Open.** Whether a standalone divider needs a `decorative` prop that renders `role="presentation"`; see the decisions.

## 2026-12-21 · v0.1.0 · QA run for Divider

<!-- {"id": "divider-log-2", "date": "2026-12-21", "version": "0.1.0", "type": "a11y", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "pass-with-improvements", "breaking": false, "stories": ["Playground", "Horizontal", "Vertical", "In Context", "Overview"], "decisions": [], "open": ["divider-qa-1: add verify-divider-browser.mjs and wire it into the storybook test script", "divider-qa-2: figma-properties.json recordedAt is date-only, so readAt drift cannot be compared", "VoiceOver (Guidepup) and the deployed-site smoke check not run"]} -->

**What changed.** Nothing in the component: QA run (component-qa, trigger build). Verdict pass-with-improvements: tests 1373/1373, axe 0 on 5 stories in both modes, one unnamed separator per divider in the full tree, never focusable, visual matrix, 200% zoom, 320 px, forced colours and reduced motion clear.

**Why.** The first build had `qa: not-run`.

**Look at.** `artifacts/` and `divider.qa.md`.

**QA.** pass-with-improvements; two improvements (no browser battery in the repo; Figma recording timestamp precision). VoiceOver and live-site smoke: not run.

**Open.** See the entry's open list.

## 2026-12-28 · v0.1.0 · Heard by VoiceOver

<!-- {"id":"divider-log-3","date":"2026-12-28","version":"0.1.0","type":"docs","by":"agent","requestedBy":"designer","specVersion":"0.1.0","qa":"pass-with-improvements","breaking":false,"stories":[],"answers":[{"entry":"divider-log-2","answer":"Heard by VoiceOver in Safari and Chrome on 2026-12-28."}],"decisions":[],"open":["NVDA not run"]} -->

**What changed.** Nothing in the component. Pass in both. Chrome says "horizontal splitter", Safari passes over the rule in silence; the text on both sides is read. The first try in Chrome was cut short by another app taking the focus and was repeated.

**Why.** The designer asked for the missing VoiceOver tests.
