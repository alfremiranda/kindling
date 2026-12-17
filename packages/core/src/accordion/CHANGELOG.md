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
