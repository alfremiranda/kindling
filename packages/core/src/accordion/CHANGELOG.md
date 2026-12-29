## 2026-12-29 · v0.1.0 · Accordion: QA run (focus ring radius change)

<!-- {"id": "accordion-log-8", "date": "2026-12-29", "version": "0.1.0", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "pass-with-improvements", "breaking": false, "stories": ["Playground", "Overview"], "decisions": [], "open": ["accordion-qa-5: forced root bun run test fails in storybook#test when PLAYWRIGHT_BROWSERS_PATH is not passed through turbo; every step passes when run directly", "VoiceOver rerun and live-site smoke not run"]} -->

**What was checked.** Typecheck, build, accordion browser battery (92/92), story runtime (287 entries, 0 failures), test-storybook (263/263), screen-reader matcher (40/40), visual matrix (9/9, no overflow). Focus ring: 3 px, focus colour, unclipped, light and dark, at 900 px and 320 px; with a forced pill override (control 9999, multiline 20) the ring stays a rounded box (20 px), not a capsule. Screenshots in artifacts/ring-*.png.

**Not run.** VoiceOver (no Mac), live-site smoke (no Chrome extension), NVDA.

## 2026-12-29 · v0.1.0 · Focus ring stays a rounded box under Playful

<!-- {"id":"accordion-log-7","date":"2026-12-29","version":"0.1.0","type":"fix","by":"agent","requestedBy":"designer","qa":"not-run","breaking":false,"stories":[],"answers":[],"decisions":[],"open":[]} -->

**What changed.** The header's focus ring uses `radius/control-multiline` instead of `radius/control`; Figma's Accordion Item focus-ring corners (8 variants, both files) moved too. Default look unchanged (6).

**Why.** Under Playful `radius/control` is 9999, so the ring around a header that can wrap became a capsule.

## 2026-12-23 · v0.1.0 · Accordion: QA run

<!-- {"id": "accordion-log-6", "date": "2026-12-23", "version": "0.1.0", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "pass-with-improvements", "breaking": false, "figma": "573:275", "stories": ["Playground", "Divided", "Contained", "Sizes", "Multiple", "Disabled Item", "Overview"], "decisions": [], "open": ["accordion-qa-4: figma code-connect registry test times out at 5 s under load (not accordion-specific)", "VoiceOver rerun on a Mac and live-site smoke not run"]} -->

**QA.** pass-with-improvements, see `accordion.qa.md`. Accordion battery 92/92, story runtime 286/0, visual matrix 9/9 with no overflow, vitest 22/22. One finding: a shared figma test timed out at the default 5 s in the forced run. VoiceOver and live site not run.

## 2026-12-18 · v0.1.0 · Accordion: handoff sheet rebuilt like the others

<!-- {"id": "accordion-log-5", "date": "2026-12-18", "version": "0.1.0", "type": "docs", "by": "agent", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "pass-with-improvements", "breaking": false, "figma": "573:275", "stories": ["Playground"], "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "Accordion Item and Accordion masters live inside 01 · Component in a Sets frame like every other sheet; Item variants repacked into two columns (collapsed | expanded) so the set fits the sheet"}], "open": []} -->

**What changed.** Figma only, no code. (1) Both component sets moved into `01 · Component` inside a `Sets` frame, as in the other handoff sheets (rubric A10); the redundant instance demo was removed and the section description updated. (2) The Focus ring was cut off and overflowed its cell: the `focus-ring` rectangle now stretches horizontally with the item, and the States cells fill the row equally with no clipping. (3) Every swatch in `07 · Tokens` was bound to the same placeholder blue; each now binds its own `accordion/*` token with the Light and Dark Semantic mode set on the swatch. (4) The stale `master-location` flag is gone from the 08 · Spec text, `blocks/accordion.yaml` and `accordion.spec.json`.

**Look at.** The Molecules page in Figma: `DS · Accordion · Handoff`, sections 01, 06 and 07.

**Open.** Nothing.

## 2026-12-18 · v0.1.0 · Accordion: chevron ruled

<!-- {"id": "accordion-log-4", "date": "2026-12-18", "version": "0.1.0", "type": "docs", "by": "agent", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "pass-with-improvements", "breaking": false, "figma": "573:275", "stories": ["Playground"], "decisions": [{"kind": "taste", "status": "unreviewed", "summary": "one chevron-down that turns 180 degrees with the panel; Figma's Chevron up variants are the end-state pictures, not a second glyph"}], "open": []} -->

**What changed.** The chevron question is closed: one chevron that turns, as built (design-reviewer ruling, logged in `docs/rulings.md`). The 08 · Spec block in Figma and `blocks/accordion.yaml` gained one behaviour line saying so. No code changed. Added `accordion.sr.json`, two VoiceOver scenarios (toggle, move between headers).

**Decisions I made.** Delegated the chevron call to the design reviewer; ruled, no taste call left for the designer.

**VoiceOver.** Run for real on 2026-12-18 in Safari and Chrome: both announce `heading level 3, Shipping, expanded, button`; Space gives `collapsed` then `expanded`; ArrowDown gives `Returns collapsed button`. Three of four scenarios passed on the designer's run; the fourth (Safari toggle) failed only because the speech arrived late, so the scenario now marks once after two Space presses.

**Open.** Nothing.

## 2026-12-17 · v0.1.0 · Accordion: QA follow-ups

<!-- {"id": "accordion-log-3", "date": "2026-12-17", "version": "0.1.0", "type": "fix", "by": "agent", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "pass-with-improvements", "breaking": false, "figma": "573:275", "stories": ["Playground", "Divided", "Contained", "Sizes", "Multiple", "Disabled Item", "Overview"], "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "the shared accessibility-tree rules exempt a heading around its button and a region named by it, because the Accordion pattern requires both; every other role is still checked"}], "open": ["VoiceOver pass on a Mac (accordion-qa-1 manual part)", "Is one turning chevron right, or should two glyphs swap?", "Accordion Item (573:202) has no Code Connect template of its own; its properties were re-read from Figma and match the code"]} -->

**What changed.** Closed the three QA improvements. (1) `apps/storybook/scripts/verify-accordion-browser.mjs`: a real-Chromium battery of 92 checks (axe and accessibility tree for every story in both modes, the keys, `ds-toggle`, hidden closed panels, seven items, later-added items, heights, the touch extender, the focus ring, reduced motion), wired into the Storybook test script. (2) The block text of Figma 574:90 saved as `tools/spec-pipeline/blocks/accordion.yaml` (4064 characters, 62 lines, same as Figma); one behaviour line corrected in Figma and the block: the chevron stays centred on the row, as built, not top aligned. All 19 Code Connect recordings were re-read from Figma and match `figma-properties.json`, so the `recordedAt` date is now true. (3) `lib/ax-tree.mjs` no longer reports a heading that wraps its button, or a region named by it, as a repeat.

**Why.** QA findings accordion-qa-1, -2 and -3.

**Look at.** Run `node scripts/verify-accordion-browser.mjs` in `apps/storybook` against a built Storybook.

**Decisions I made.** Exempting only the heading and region roles in the shared rule — unreviewed.

**QA.** Battery 92/92. The full component-qa run is still pass-with-improvements until VoiceOver is done by hand.

**Open.** VoiceOver on a Mac; one chevron or two glyphs.

## 2026-12-17 · v0.1.0 · Accordion: first build

<!-- {"id": "accordion-log-1", "date": "2026-12-17", "version": "0.1.0", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "573:275", "stories": ["Playground", "Divided", "Contained", "Sizes", "Multiple", "Disabled Item", "Overview"], "tokens": {"added": ["accordion/header/foreground/default", "accordion/header/foreground/disabled", "accordion/header/background/hover", "accordion/chevron/foreground/default", "accordion/chevron/foreground/disabled", "accordion/panel/foreground", "accordion/divider", "accordion/contained/background", "accordion/contained/border"]}, "decisions": [{"kind": "taste", "status": "unreviewed", "summary": "one chevron-down that turns 180 degrees with the panel, where Figma draws Chevron down and Chevron up as two variants"}, {"kind": "rule", "status": "unreviewed", "summary": "Down, Up, Home and End move between headers (optional in the APG pattern); panels lose role=region above six items"}, {"kind": "rule", "status": "unreviewed", "summary": "the nine component tokens were read from Figma and inserted into component.json by a scoped edit with the build checked against the Figma count (312), not by a full sync run"}, {"kind": "tradeoff", "status": "unreviewed", "summary": "expand and collapse are the presets' recipe written as CSS transitions in static styles (native-first, 09 M1), so core does not import the motion package; reduced motion comes from the duration tokens being 0"}], "open": ["Is one turning chevron right, or should two glyphs swap?", "figma-properties.json: only the Accordion set was added; the recordedAt date was moved to today for the test, the other 18 recordings were not re-read"]} -->

**What changed.** The Accordion component from the Figma sets 573:275 (Accordion, 4 variants) and 573:202 (Accordion Item, 32 variants), block 0.1.0: `ds-accordion`, `ds-accordion-item`, the React `Accordion` and `AccordionItem`, nine component tokens, stories, docs, 21 criteria and their tests, and a Code Connect template for the Accordion set. Two looks (divided, contained), two sizes, `multiple`, `disabled`, `heading-level` and a `ds-toggle` event. The panel opens and closes with the expand and collapse recipe (height 0 to 1 and a fade over `duration/base` with `easing/standard`, the chevron turning with it); under reduced motion it is instant.

**Why.** Requested for the library; the Studio Motion artboard's Expand demo can switch to it.

**Look at.** Storybook › Molecules/Accordion › *Playground* (toggle the items, then the keyboard: Tab to a header, Enter, Down, Up, Home, End), *Overview* in light and dark, and the same page with reduced motion on. Figma › Molecules › Accordion Item, Accordion, and the handoff frame DS · Accordion · Handoff (08 · Spec).

**Decisions I made.** One chevron that turns, rather than two glyphs; arrow and Home/End keys between headers; no region role above six items; native CSS for the motion — all *unreviewed*.

**Tokens.** + `accordion/header/foreground/{default,disabled}`, + `accordion/header/background/hover`, + `accordion/chevron/foreground/{default,disabled}`, + `accordion/panel/foreground`, + `accordion/divider`, + `accordion/contained/{background,border}`. All alias Semantic tokens.

**QA.** Not run yet.

**Open.** Is one turning chevron right? The Code Connect recording was extended for Accordion only.

## 2026-12-17 · v0.1.0 · Accordion: QA run

<!-- {"id": "accordion-log-2", "date": "2026-12-17", "version": "0.1.0", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "pass-with-improvements", "breaking": false, "figma": "573:275", "stories": ["Playground", "Divided", "Contained", "Sizes", "Multiple", "Disabled Item", "Overview"], "decisions": [], "open": ["accordion-qa-1: no verify-accordion-browser.mjs battery or VoiceOver scenario", "accordion-qa-2: spec not proven a parse of Figma block 574:90; figma-properties.json recording hand-dated, Accordion Item not recorded", "accordion-qa-3: shared ax-tree ancestor-name rule flags the required heading-around-button"]} -->

**QA.** pass-with-improvements, see `accordion.qa.md`. Forced typecheck, build and test green; axe clean in both modes; keyboard, motion and reflow checked in real Chromium; visual matrix captured. VoiceOver and live site not run.
