---
component: checkbox
specVersion: 0.2.0
run: "2026-12-23T00:00:00Z"
trigger: change
verdict: pass-with-improvements
automated:
  tests: 78/78
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
  codeConnect: pass
manual: [screen-reader, visual-matrix, live-site]
aiLook: { hits: 0, verdict: pass, codes: [] }
dod: [C8, C9, C10, C11, C13, C14, C15, C16, C18, C20, C22, C23, C24, C25, C26, C27, C28, C31, C32, C33]
artifacts:
  - packages/core/src/checkbox/artifacts/visual-overview-light-desktop.png
  - packages/core/src/checkbox/artifacts/visual-overview-light-tablet.png
  - packages/core/src/checkbox/artifacts/visual-overview-light-mobile.png
  - packages/core/src/checkbox/artifacts/visual-overview-dark-desktop.png
  - packages/core/src/checkbox/artifacts/visual-overview-dark-tablet.png
  - packages/core/src/checkbox/artifacts/visual-overview-dark-mobile.png
  - packages/core/src/checkbox/artifacts/visual-playground-zoom200.png
  - packages/core/src/checkbox/artifacts/visual-playground-320.png
  - packages/core/src/checkbox/artifacts/visual-overview-reduced-motion.png
  - packages/core/src/checkbox/artifacts/visual-summary.json
  - packages/core/src/checkbox/artifacts/battery-chromium.txt
  - packages/core/src/checkbox/artifacts/story-runtime.txt
  - packages/core/src/checkbox/artifacts/ax-tree-and-focus-all-stories.json
  - packages/core/src/checkbox/artifacts/edges-chromium.txt
  - packages/core/src/checkbox/artifacts/edges2-chromium.txt
  - packages/core/src/checkbox/artifacts/extra-probes-chromium.txt
  - packages/core/src/checkbox/artifacts/error-hover-light.png
  - packages/core/src/checkbox/artifacts/focus-ring-closeup-light.png
  - packages/core/src/checkbox/artifacts/focus-ring-closeup-dark.png
  - packages/core/src/checkbox/artifacts/focus-ring-closeup-sm-light.png
  - packages/core/src/checkbox/artifacts/focus-ring-closeup-sm-dark.png
  - packages/core/src/checkbox/artifacts/focus-ring-overflow-hidden-parent.png
  - packages/core/src/checkbox/artifacts/forced-colors-light.png
  - packages/core/src/checkbox/artifacts/forced-colors-dark.png
  - packages/core/src/checkbox/artifacts/rtl-light.png
  - packages/core/src/checkbox/artifacts/rtl-dark.png
  - packages/core/src/checkbox/artifacts/story-in-a-group-light-desktop.png
  - packages/core/src/checkbox/artifacts/story-in-a-group-dark-mobile.png
  - packages/core/src/checkbox/artifacts/story-select-all-light-desktop.png
  - packages/core/src/checkbox/artifacts/story-select-all-dark-mobile.png
  - packages/core/src/checkbox/artifacts/story-long-label-dark-mobile.png
  - packages/core/src/checkbox/artifacts/qa-scripts/tree-keys.mjs
  - packages/core/src/checkbox/artifacts/qa-scripts/edges.mjs
  - packages/core/src/checkbox/artifacts/qa-scripts/edges2.mjs
  - packages/core/src/checkbox/artifacts/battery-chromium-run2.txt
  - packages/core/src/checkbox/artifacts/story-runtime-run2.txt
  - packages/core/src/checkbox/artifacts/ax-tree-and-focus-all-stories-run2.json
  - packages/core/src/checkbox/artifacts/tree-run2.txt
  - packages/core/src/checkbox/artifacts/hover-run2.txt
  - packages/core/src/checkbox/artifacts/error-hover-run2-light.png
  - packages/core/src/checkbox/artifacts/error-hover-run2-dark.png
  - packages/core/src/checkbox/artifacts/group-run2.txt
  - packages/core/src/checkbox/artifacts/reset-run2.txt
  - packages/core/src/checkbox/artifacts/targets-run2.txt
  - packages/core/src/checkbox/artifacts/qa-scripts/hover-run2.mjs
  - packages/core/src/checkbox/artifacts/qa-scripts/tree-keys-run2.mjs
  - packages/core/src/checkbox/artifacts/qa-scripts/reset-run2.mjs
  - packages/core/src/checkbox/artifacts/forced-run3-light-forced.png
  - packages/core/src/checkbox/artifacts/forced-run3-dark-forced.png
  - packages/core/src/checkbox/artifacts/forced-run3-light-normal.png
  - packages/core/src/checkbox/artifacts/forced-run3-dark-normal.png
  - packages/core/src/checkbox/artifacts/forced-run3-focus-unchecked-light-forced.png
  - packages/core/src/checkbox/artifacts/forced-run3-focus-checked-light-forced.png
  - packages/core/src/checkbox/artifacts/forced-run3-focus-disabled-light-forced.png
  - packages/core/src/checkbox/artifacts/forced-run3-focus-unchecked-dark-forced.png
  - packages/core/src/checkbox/artifacts/forced-run3-focus-checked-dark-forced.png
  - packages/core/src/checkbox/artifacts/forced-run3-focus-disabled-dark-forced.png
  - packages/core/src/checkbox/artifacts/forced-run3-hover-checked-light.png
  - packages/core/src/checkbox/artifacts/forced-colors-run3.txt
  - packages/core/src/checkbox/artifacts/forced-probe-run3.txt
  - packages/core/src/checkbox/artifacts/regress-run3.txt
  - packages/core/src/checkbox/artifacts/battery-chromium-run3.txt
  - packages/core/src/checkbox/artifacts/story-runtime-run3.txt
  - packages/core/src/checkbox/artifacts/tree-run3.txt
  - packages/core/src/checkbox/artifacts/ax-tree-and-focus-all-stories-run3.json
  - packages/core/src/checkbox/artifacts/qa-scripts/forced-run3.mjs
  - packages/core/src/checkbox/artifacts/qa-scripts/focus-run3.mjs
  - packages/core/src/checkbox/artifacts/qa-scripts/forced-hover-run3.mjs
  - packages/core/src/checkbox/artifacts/qa-scripts/forced-probe-run3.mjs
  - packages/core/src/checkbox/artifacts/qa-scripts/regress-run3.mjs
  - packages/core/src/checkbox/artifacts/qa-scripts/tree-keys-run3.mjs
  - packages/core/src/checkbox/artifacts/attr-run4.txt
  - packages/core/src/checkbox/artifacts/history-back-run4.txt
  - packages/core/src/checkbox/artifacts/battery-chromium-run4.txt
  - packages/core/src/checkbox/artifacts/story-runtime-run4.txt
  - packages/core/src/checkbox/artifacts/tree-run4.txt
  - packages/core/src/checkbox/artifacts/ax-tree-and-focus-all-stories-run4.json
  - packages/core/src/checkbox/artifacts/unit-run4.txt
  - packages/core/src/checkbox/artifacts/qa-scripts/attr-run4.mjs
  - packages/core/src/checkbox/artifacts/qa-scripts/back-run4.mjs
  - packages/core/src/checkbox/artifacts/qa-scripts/tree-keys-run4.mjs
  - packages/core/src/checkbox/artifacts/battery-chromium-run5.txt
  - packages/core/src/checkbox/artifacts/story-runtime-run5.txt
  - packages/core/src/checkbox/artifacts/tree-run5.txt
  - packages/core/src/checkbox/artifacts/ax-tree-and-focus-all-stories-run5.json
  - packages/core/src/checkbox/artifacts/attr-run5.txt
  - packages/core/src/checkbox/artifacts/history-back-run5.txt
  - packages/core/src/checkbox/artifacts/unit-run5.txt
  - packages/core/src/checkbox/artifacts/gap-run5.txt
  - packages/core/src/checkbox/artifacts/gap-run5-focus-100.png
  - packages/core/src/checkbox/artifacts/gap-run5-focus-rtl.png
  - packages/core/src/checkbox/artifacts/gap-run5-focus-dark.png
  - packages/core/src/checkbox/artifacts/gap-run5-field-group-light.png
  - packages/core/src/checkbox/artifacts/gap-run5-long-320.png
  - packages/core/src/checkbox/artifacts/gap-run5-long-320-text200.png
  - packages/core/src/checkbox/artifacts/gap-run5-textzoom400.png
  - packages/core/src/checkbox/artifacts/gap-run5-forced-light.png
  - packages/core/src/checkbox/artifacts/gap-run5-forced-dark.png
  - packages/core/src/checkbox/artifacts/qa-scripts/gap-run5.mjs
  - packages/core/src/checkbox/artifacts/qa-scripts/tree-keys-run5.mjs
  - packages/core/src/checkbox/artifacts/qa-scripts/attr-run5.mjs
  - packages/core/src/checkbox/artifacts/qa-scripts/back-run5.mjs
findings:
  - id: checkbox-qa-1
    type: bug
    severity: minor
    category: visual
    source: "AC checkbox-bld-1 (rules follow the precedence in source order) · AC checkbox-int-10 · Input behavior[6] (error stays visible under hover)"
    link: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
    where: { story: Error, mode: light, device: desktop, file: "packages/core/src/checkbox/ds-checkbox.ts" }
    observed: "Hovering an invalid, unchecked checkbox replaces the red error border with the near-black hover border: computed border-top-color rgb(169, 19, 31) idle, rgb(14, 15, 17) with the pointer on the label (artifacts/extra-probes-chromium.txt, hovererr.mjs, and error-hover-light.png). The hover rule `.root:hover:not(.is-on):not(.is-disabled)` has specificity (0,4,0) and beats `.root.is-invalid:not(.is-on)` (0,3,0), so the order written in the stylesheet comment (default, on, hover, error, disabled) is not the order that applies."
    expected: "Error stays drawn under hover, as Input does (ds-input.ts: 'error stays visible under hover') and as the file's own precedence comment says. The red border is the only visual cue a standalone invalid checkbox has; it should not vanish when the user points at it to fix it."
    repro: "Storybook › Atoms/Checkbox › Error › move the pointer over the label text; the box border turns from red to near-black. Move away: red again."
    fix: "RESOLVED in run 2 (2026-11-06): hovering a real pointer over the label of an invalid unchecked box keeps checkbox/border/error, light rgb(169, 19, 31) idle and hovered, dark rgb(254, 191, 185) idle and hovered; invalid checked and mixed show the checked fill and darken to the checked-hover tokens as specified; a valid unchecked box still darkens (control). Battery check added (77/77). Evidence: artifacts/hover-run2.txt, error-hover-run2-light.png, -dark.png. Original suggestion: Make the error rule at least as specific as the hover rule and put it after it, for example `.root.is-invalid:not(.is-on):not(.is-disabled)`, or exclude `.is-invalid` from the hover selector. Add a real-browser check (hover on Error) to verify-checkbox-browser.mjs."
    ac: [checkbox-bld-1, checkbox-int-10]
  - id: checkbox-qa-2
    type: bug
    severity: minor
    category: responsive
    source: "SC 2.5.8 Target Size (Minimum) · AC checkbox-a11y-4"
    link: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
    where: { story: Small, mode: light, device: desktop, file: "packages/core/src/checkbox/ds-checkbox.ts" }
    observed: "At 1280 px and wider a labelled size-sm checkbox is a 95 x 20 row (artifacts/extra-probes-chromium.txt, targets.mjs: `c: row 95x20 extender=none` at 1400); the extender only exists below 1280 px. The label-less case is 24 x 24 and the md rows are 24 tall. AC checkbox-a11y-4 says no interactive target is smaller than size/touch/min (24) for every size, with and without a label; there is no test or battery check for sm with a label (the battery measures the label-less md box; the unit test checks CSS strings)."
    expected: "No target under 24 x 24 (checkbox-a11y-4, SC 2.5.8), or the spacing exception stated and tested. In a Field group (8 px apart, pitch 28) and alone the 24 px circles do not intersect, so the exception holds today, but only by the author's spacing."
    repro: "Storybook › Atoms/Checkbox › Small at a 1440 px viewport, inspect the row: 20 px tall."
    fix: "RESOLVED in run 2 (2026-11-06): the AC now says label-less 24 x 24, labelled sm row 20 tall on desktop, 44 below 1280 px; measured at 1400 / 834 / 390 px: label-less 24x24, sm labelled 95x20 (extender none at 1400, h=44 below), md labelled 52x24 (artifacts/targets-run2.txt). The wording matches what is built. Follow-up in checkbox-qa-9. Original suggestion: Either give the sm row min-block-size size/touch/min (the row grows 4 px, the box stays 16: a designer call, the Figma sm row is 20), or write the spacing exception into AC checkbox-a11y-4 and the spec's targetSize note, and add the sm-with-label measurement to the battery."
    ac: [checkbox-a11y-4]
  - id: checkbox-qa-3
    type: bug
    severity: minor
    category: rule
    source: "rule C19 / AC2 / K11 (every testable AC has a test with the same id)"
    where: { file: "packages/core/src/checkbox/checkbox.test.ts" }
    observed: "checkbox.test.ts has describe blocks for bld-1..5, int-1..11, trn-1, rsp-1..2, a11y-1, -2, -3, -5, -6. There is none keyed checkbox-a11y-4, checkbox-cmp-1 or checkbox-cmp-2 (grep over checkbox.test.ts and field.test.ts finds the ids nowhere). cmp-1 and cmp-2 are exercised by field-int-20..22 and the Checkbox battery under other names; a11y-4 only for the label-less md box in the battery and as a CSS string in the unit test."
    expected: "Each `testable: true` criterion has a test with its own id (C19), so a failure names the criterion."
    repro: "grep -n \"checkbox-a11y-4\\|checkbox-cmp\" packages/core/src/checkbox/checkbox.test.ts packages/core/src/field/field.test.ts returns nothing."
    fix: "RESOLVED in run 2 (2026-11-06): describe blocks checkbox-a11y-4 (checkbox.test.ts:524), checkbox-cmp-1 (:564) and checkbox-cmp-2 (:582) exist; Checkbox tests 72/72. Original suggestion: Add describe('checkbox-cmp-1'), ('checkbox-cmp-2') and ('checkbox-a11y-4') blocks (they may import the Field fixtures), or mark the criteria testable: false with a manual line that points at the battery."
    ac: [checkbox-a11y-4, checkbox-cmp-1, checkbox-cmp-2]
  - id: checkbox-qa-4
    type: improvement
    category: ux
    source: "judgement · 05 F28 · SC 2.5.8"
    where: { story: In A Group, device: tablet }
    observed: "The 44 px extender of each row overlaps its neighbour when rows are stacked less than 20 px apart. In In A Group and Select All (8 px apart) the last 2 px of every row but the last belong to the next option: elementFromPoint 1 px above the bottom edge of 'Orders' returns 'Offers'; 'Notify me about everything' returns 'Orders'. In a 4 px stack the overlap is 6 px: a click on the lower quarter of 'Orders' at y=73 toggled 'Offers' (artifacts/edges-chromium.txt, HIT block; extra-probes-chromium.txt, gap.mjs). Nothing overflows or toggles at the row's middle; the stolen strip is small at the group's 8 px."
    expected: "A tap on an option's own row toggles that option. Where extenders must overlap, the split falls at the middle of the gap."
    fix: "Clamp the extender to half the space to the neighbour (for example with the stack gap known by ds-field), or document that rows must be at least 20 px apart (size/touch/target minus the row), and say so in checkbox.mdx next to the stack spacing."
  - id: checkbox-qa-5
    type: improvement
    category: a11y
    source: "SC 1.4.1 Use of Color · SC 4.1.2 · judgement (forced-colors)"
    link: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
    where: { story: Overview, mode: dark, device: desktop }
    observed: "With forced-colors: active (Chromium emulation) every cell collapses to one black or white outline: disabled and enabled are identical (box border rgb(0,0,0) and label colour the same in both; artifacts/forced-colors-light.png, -dark.png), and error looks like default. Checked and mixed stay distinguishable because the mark is drawn. No component in the repo handles forced colours yet (grep forced-colors in packages/core finds only QA notes)."
    expected: "Disabled reads as disabled in Windows High Contrast (GrayText), and the error border keeps a distinct system colour."
    fix: "RESOLVED in run 3 (2026-11-06) for checked, mixed and disabled; the error part stays a documented decision (checkbox-log-5: aria-invalid and the field message carry it), see checkbox-qa-10. Evidence, forced-colors: active in Chromium: unchecked box Canvas fill, ButtonText border (light rgb(0,0,0) on rgb(255,255,255); dark rgb(255,255,255) on rgb(0,0,0)); checked and mixed Highlight fill and border (light rgba(5,0,73,0.8), dark rgba(26,235,255,0.8)) with the mark in HighlightText (white in light, black in dark, visible in forced-run3-*-forced.png); disabled GrayText border (light rgb(96,0,0), dark rgb(63,242,63)); disabled checked GrayText fill with the mark kept; hover changes nothing in forced colours; the focus ring stays drawn on every state. Forced colours off: Overview in light and dark at desktop and mobile has 0 differing pixels against the run-1 matrix (regress-run3.txt). Original suggestion: Add a `@media (forced-colors: active)` block: `GrayText` for the disabled box border and text, and a distinct system colour for the unchecked error border. It is a rule for the whole system, so a designer call, not only Checkbox's."
  - id: checkbox-qa-6
    type: improvement
    category: visual
    source: "judgement · 01 §4 · SC 2.4.11"
    where: { story: Focus, mode: light, device: desktop }
    observed: "The ring is 3 px wide with a 3 px gap, so it reaches 6 px from the box; the box sits 8 px from the label, so 2 px are left between the ring and the first letter (artifacts/focus-ring-closeup-light.png, -dark.png, and the Focus cells of the Overview): the ring nearly touches the text. In a parent with `overflow: hidden` and no padding the ring is cut on the left and top (artifacts/focus-ring-overflow-hidden-parent.png); the Focus story adds 12 px padding for this reason."
    expected: "A focus ring that does not crowd the label and is not clipped by ordinary layouts."
    fix: "RESOLVED in run 5 (2026-11-09, checkbox-log-10): the control-to-label gap is spacing/inline/md (12), so the ring (3 px + 3 px offset) ends 6 px before the label; measured in Chromium at 100 %, 200 %, 400 % zoom, text-only 200 % and 400 %, RTL and dark, both sizes: 6 CSS px everywhere (artifacts/gap-run5.txt section C, gap-run5-focus-100.png, -rtl.png, -dark.png). The overflow-hidden clipping part is unchanged (the Focus story keeps its 12 px padding). Original suggestion: Judgement for the designer: keep (it follows F13a), or note in checkbox.mdx that the ring is drawn 6 px outside the box and parents need that room. Whether Figma draws the same gap is unchecked (no Figma tools in this run)."
  - id: checkbox-qa-7
    type: improvement
    category: a11y
    source: "SC 2.5.3 Label in Name · AC checkbox-cmp-2"
    link: https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html
    where: { file: "packages/core/src/field/ds-field.ts" }
    observed: "A single checkbox inside a ds-field (field label 'Terms', message 'Required to continue.', checkbox label 'I agree', one control so no group): the tree is `checkbox|Terms|Required to continue.` The field's aria-label replaces the checkbox's own label as the name, so the visible words 'I agree' are not in the accessible name. Not a story and not documented either way; checkbox.mdx tells authors not to add aria-label on the field wrapper, but the field itself sets one."
    expected: "The name contains the visible label (SC 2.5.3), or the composition is documented as unsupported and Field's own label is the only visible text."
    repro: "Mount `<ds-field label=\"Terms\" message=\"Required to continue.\"><ds-checkbox name=\"t\" label=\"I agree\"></ds-checkbox></ds-field>` and read the accessibility tree (artifacts/qa-scripts/group.mjs, last block)."
    fix: "RESOLVED in run 2 (2026-11-06): a single checkbox in a ds-field is now `checkbox|I agree|Required to continue.` in the real accessibility tree (name = its own visible label, the field message as description); with an explicit `group` attribute it is `group|Terms` around `checkbox|I agree`; two checkboxes added later switch to a group named by the field label and removing one switches back (artifacts/group-run2.txt, reset-run2.txt). Original suggestion: Decide the single-checkbox-in-a-field case: either ds-field leaves a control that has its own visible label unnamed (name stays 'I agree', the field label becomes a heading), or the docs say a lone checkbox does not go in a ds-field. Field's owner, with Checkbox's input."
  - id: checkbox-qa-8
    type: improvement
    category: drift
    source: "checkbox-log-1 decision (2 px gap) · Figma 08 block"
    where: { story: With Description, figmaNode: "320:3003" }
    observed: "The description sits directly under the label with no gap (artifacts/story-with-description-light-desktop.png; the label's 24 px line then the description's 20 px line). The block binds a 2 px gap to the primitive spacing/2, which code may not use (R1); no semantic token has 2 px. Logged by the builder as open."
    expected: "The 2 px of the drawing, through a token (R1, R4)."
    fix: "RESOLVED in run 5 (2026-11-09, checkbox-log-10): the gap is spacing/stack/2xs (2), measured label bottom to description top 2 px at md and sm, alone and in a ds-field group (artifacts/gap-run5.txt sections A and B). Original suggestion: Needs a component token (for example checkbox/text/gap aliasing a 2 px semantic value) or a designer ruling that 0 is fine. Visually it reads as tight but not wrong."
    drift: { kind: token, figma: "spacing/2 (label to description)", code: "0", proposed: "checkbox/text/gap component token, or accept 0", breaking: false }
  - id: checkbox-qa-9
    type: improvement
    category: rule
    source: "rule C19 · AC checkbox-a11y-4"
    where: { file: "packages/core/src/checkbox/checkbox.test.ts" }
    observed: "The reworded checkbox-a11y-4 states three heights (sm labelled 20, md labelled 24, 44 below 1280 px) and the SC 2.5.8 spacing exception for the sm desktop row. Its unit test (checkbox.test.ts:524) still compares CSS strings and the battery measures the label-less box and the md extender only (battery-chromium-run2.txt lines 46, 49, 50); nothing asserts the labelled sm row height or the spacing the exception depends on (24 px circles must not intersect: pitch 28 in a group today). My own measurement (targets-run2.txt) agrees with the AC."
    expected: "The numbers an AC states are asserted, so a change to the row or to the group spacing fails by criterion id."
    fix: "Add to the battery: labelled sm row is 20 tall at 1400 and 44 at 834; two stacked sm rows in a ds-field group keep a centre pitch of at least 24."
    ac: [checkbox-a11y-4]
  - id: checkbox-qa-10
    type: improvement
    category: a11y
    source: "SC 1.4.1 Use of Color · SC 1.4.11 Non-text Contrast · judgement (forced-colors, residual of checkbox-qa-5)"
    link: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
    where: { story: Error, mode: dark, device: desktop }
    observed: "With forced-colors: active an unchecked invalid box is identical to a plain unchecked one (border rgb(0,0,0) light and rgb(255,255,255) dark in both; artifacts/forced-colors-run3.txt rows unchecked and error; forced-run3-light-forced.png, forced-run3-dark-forced.png). The label of a disabled checkbox keeps CanvasText (forced-run3-*-forced.png: the word 'disabled' is drawn like every other label); only the box says it is disabled."
    expected: "A standalone invalid checkbox keeps one non-colour cue in High Contrast (the colour cue is gone by design, checkbox-log-5); a disabled row reads as disabled in its label too (GrayText)."
    fix: "Optional. A shape cue for the invalid box that survives forced colours, for example a thicker or double border inside the forced-colors block (border-style: double, or 3 px), and `.root.is-disabled .label { color: GrayText }` there. A designer call; aria-invalid and the ds-field message already carry the error to assistive technology."
  - id: checkbox-qa-11
    type: bug
    severity: minor
    category: a11y
    source: "SC 4.1.2 Name, Role, Value · HTML attribute semantics (removeAttribute clears) · checkbox-log-7 (attributes are taken off the host)"
    link: https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
    where: { story: Hidden Label, file: "packages/core/src/checkbox/ds-checkbox.ts:376-385" }
    observed: "Since the strip, removing the attribute does nothing: the host no longer carries it, so removeAttribute fires no callback. Probe (artifacts/attr-run4.txt, section 5): setAttribute('aria-label','Third') then removeAttribute('aria-label') leaves property ariaLabel 'Third' and the native input aria-label 'Third' (accessible name still 'Third' in the tree). Only `el.ariaLabel = null` clears it. Same for aria-description. A React caller with a conditional prop (aria-label={cond ? 'x' : undefined}) is the case: React removes the attribute and the name stays stale. Before the change removeAttribute cleared the name. aria-required='false' then removeAttribute leaves the property at 'false' (harmless: the input shows no aria-required)."
    expected: "Removing the attribute removes the name, description and required, as it did, and as every other attribute does (the attribute is the documented form, checkbox-log-7)."
    repro: "Storybook › Atoms/Checkbox › Hidden Label (or any story): in the console, `const c = document.querySelector('ds-checkbox'); c.setAttribute('aria-label', 'Third'); c.removeAttribute('aria-label'); c.shadowRoot.querySelector('input').getAttribute('aria-label')` returned 'Third' before checkbox-log-9 (artifacts/attr-run4.txt, section 5). A React caller with `aria-label={cond ? 'x' : undefined}` hits it."
    ac: [checkbox-a11y-1, checkbox-int-8]
    proposedAc: "Removing the aria-label, aria-description or aria-required attribute from a ds-checkbox clears the name, the description and the required state on the native input, as setting the property to null does (no AC states the removal path today; checkbox-a11y-1 and checkbox-int-8 cover the name only while it is set)."
    fix: "RESOLVED in run 5 (2026-11-09, checkbox-log-9): after setAttribute('aria-label','Third') then removeAttribute, the property ariaLabel is null and the native input has no aria-label; aria-description and aria-required clear the same way (artifacts/attr-run5.txt, section 5, against attr-run4.txt). Original suggestion: Either watch the removal (the host cannot see it once stripped, so keep a flag per name and clear the property when the author calls removeAttribute through a MutationObserver on the three attributes), or accept the limit and state it: to clear a name set the property to null. Whichever is chosen, add a unit test for the removal and say it in checkbox.mdx."
  - id: checkbox-qa-12
    type: bug
    severity: minor
    category: a11y
    source: "SC 4.1.2 Name, Role, Value · checkbox-log-7 (Back keeps the box as the user left it)"
    link: https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
    where: { story: Indeterminate, file: "packages/core/src/checkbox/ds-checkbox.ts:499-501" }
    observed: "Real history Back (artifacts/history-back-run4.txt, qa-probe page, real clicks, navigation type back_forward): checked and unchecked are right (markup checked + user unchecked: comes back unchecked; markup unchecked + user checked: comes back checked; untouched and disabled ones unchanged; unnamed box too). But a box with `indeterminate` in the markup that the user clicked (indeterminate cleared, checked true) comes back with checked=true AND indeterminate=true, inner input checked and indeterminate, exposed as mixed (c3 and c6: 'checked=true indet=true' after Back, 'checked=true indet=false' before leaving). formStateRestoreCallback sets only `checked`; indeterminate stays as the markup parsed it."
    expected: "Back returns the box as the user left it: checked, not mixed (SC 4.1.2 state is correct)."
    repro: "Real browser: a page with `<ds-checkbox name=\"c3\" indeterminate>` in a form; click it (checked, mixed cleared); navigate to another page; history Back. Before checkbox-log-9 it came back checked=true and indeterminate=true (artifacts/history-back-run4.txt, c3 and c6)."
    ac: [checkbox-int-6, checkbox-a11y-2]
    proposedAc: "A history Back restores a checkbox as the user left it: checked, unchecked or mixed (checkbox-int-6 covers submit and reset only; checkbox-a11y-2 covers the mixed state while it is set)."
    fix: "RESOLVED in run 5 (2026-11-09, checkbox-log-9): c3 (indeterminate in the markup, clicked) and c6 (checked + indeterminate, clicked) come back checked=true indeterminate=false, inner input checked and not indeterminate, submitting name=on; c1, c2, c4, c5, c7, c8 and the native checkboxes unchanged (artifacts/history-back-run5.txt). Original suggestion: Carry the third state in the state string ('mixed' | 'on' | 'off') and in formStateRestoreCallback set `this.indeterminate = restored === 'mixed'` as well as `checked`. Add a unit test and a battery check for an indeterminate-in-markup box that was clicked."
  - id: checkbox-qa-13
    type: improvement
    category: rule
    source: "rule C19 · AC checkbox-bld-2 · checkbox-log-10"
    where: { file: "apps/storybook/scripts/verify-checkbox-browser.mjs:148" }
    observed: "The battery asserts the 12 px control-to-label gap at md only (line 148: `geo.md.gap === 12`); `geo.sm` carries a gap field but no check reads it, and the 2 px label-to-description gap is measured on one md fixture (the new check after it). The reason for the 12 px, the clearance between the focus ring and the label, is not asserted at all: nothing fails if the ring grows or the gap is changed at sm only. AC checkbox-bld-2 says every size. My own measurement (artifacts/gap-run5.txt sections A and C) found 12 at sm and md, 2 under a label at both, and 6 CSS px of clearance at 100 %, 200 %, 400 %, RTL and dark."
    expected: "The numbers an AC states are asserted at every size it names, and the ring clearance that motivated the change is a check of its own."
    fix: "In verify-checkbox-browser.mjs: assert geo.sm.gap === 12 next to the md line, measure the label-to-description gap at sm too, and add one check that, with the box focused by Tab, the label's left edge is at least 6 px beyond the ring's outer edge (outline-width + outline-offset), in LTR and RTL."
  - id: checkbox-qa-14
    status: resolved
    type: improvement
    category: rule
    source: "rule C19 · checkbox-log-12 (ariaDescribedByElements and ariaLabelledByElements forwarding)"
    where: { file: "packages/core/src/checkbox/checkbox.test.ts" }
    observed: "The forwarding added in checkbox-log-12 has no test in checkbox.test.ts, no row in checkbox.spec.json and no AC in checkbox.ac.md (grep for ariaDescribedByElements finds only CHANGELOG.md and the ds-checkbox.ts mixin). It is covered only from the other side, by tooltip.test.ts (lines 587, 607, 616). In real Chromium it works: with ariaDescribedByElements = [div 'Extra hint'] on a With Description checkbox the tree has one checkbox named 'Email me about orders' with description 'Shipping updates and receipts only. Extra hint' (artifacts/aria-refs-run6.txt)."
    expected: "A control's documented contract is asserted by its own tests and named by an AC, so a change to the shared mixin that breaks Checkbox fails in Checkbox's suite."
    fix: "Add an AC (for example checkbox-a11y-N) and a checkbox.test.ts case: external description appended after the own description, label via ariaLabelledByElements, and removal when set to null."
---

# Checkbox — QA run 6 (change)

Run `2026-12-23`, trigger `change`, after checkbox-log-12 (v0.1.6, ariaDescribedByElements / ariaLabelledByElements forwarding). Independent of the builder; no component file touched. Linux headless Chrome 159 (Playwright pointed at the system Chrome by a symlink outside the repo, since no Playwright browser was installed).

**Verdict: pass-with-improvements.** One improvement (`checkbox-qa-14`, no Checkbox-side test or AC for the forwarding). No bug.

| Layer | Result |
| --- | --- |
| 1 Static | typecheck 15/15 forced pass; build pass; Checkbox tests 78/78, core 1448/1448. Root `bun run test` fails only at the Storybook step because Playwright's browser is not installed here (environment, not a finding); the batteries were then run by hand. Spec/AC/schema validation and the Figma drift check (readAt 2026-11-09T15:04:22Z) were not re-run: no Figma access in this run. |
| 2 Tree and behaviour | Checkbox battery 80/80, story runtime 286 entries 0 failures, axe 0 on 16 stories both modes (inside the battery). New forwarding probe: one named checkbox, own description kept and the external one appended; Tab focuses it. |
| 3 Visual | 9/9 clear (no overflow, no running animation under reduced motion); Overview light desktop, dark mobile and Playground 320 looked at: no clipping, rings intact, error/disabled/mixed distinct. |
| 4 Screen reader | not run (no macOS/Guidepup on Linux) |
| 5 Live site | not run (no chrome tools used; not deployed check skipped) |

Artifacts: `artifacts/battery-chromium-run6.txt`, `story-runtime-run6.txt`, `aria-refs-run6.txt`, `qa-scripts/aria-refs-run6.mjs`, `visual-*.png`. The artifacts of runs 1 to 5 listed above were not present in the working tree.

# Checkbox — QA run 5 (change)

Run `2026-11-09T15:34:00Z`, trigger `change`, against the committed tree at `7b37fae` (checkbox-log-10: control-to-label gap 12, label-to-description gap 2). Independent of the builder; no component file was touched. Chromium headless only. `storybook-static` (built from exactly this tree) was served on QA's own port 6110 and stopped at the end; no rebuild, no root `bun run build` or `bun run test`. No Figma tools. **VoiceOver was not run; nothing spoke aloud.**

**Verdict: pass-with-improvements.** The change does what Cowork asked, at both sizes, in both modes, in LTR and RTL, at every zoom I tried. No bug, no regression. `checkbox-qa-6` (ring crowds the label) and `-8` (2 px description gap) are resolved by this change; `-11` and `-12` (the two minor bugs of run 4, fixed in checkbox-log-9) are verified resolved. One new improvement, `-13` (the battery checks the new numbers at md only). Still open: `-4`, `-9`, `-10`, `-13`.

| Layer | Result |
|---|---|
| 1 Static | **pass** for what ran: Checkbox unit tests 78/78 and Field 121 more (199/199 together; vitest in `packages/core`), `tsc --noEmit` clean in `packages/core` and `packages/react`, Figma/Code Connect suite 67/67. Spec, AC front-matter and all 11 mini-log entries validate (ajv, `qa-scripts/validate-schemas.mjs`); `checkbox.qa.md` did not (see below) and now does. Tokens: `--ds-spacing-inline-md: 12` and `--ds-spacing-stack-2xs: 2` exist in `packages/tokens/dist/tokens.css`; the spec rows are `spacing/inline/md` (aliasOf spacing/12) and `spacing/stack/2xs` (aliasOf spacing/2), `figma.readAt` 2026-11-09T15:04:22Z. Figma drift: `figma-properties.json` is recorded 2026-11-09 with no time, so a newer `readAt` cannot be ruled in or out; the spec was not re-read from the block (no Figma tools). Root `bun run typecheck`/`build`/`test` not run (instruction: they rebuild). |
| 2 Tree and behaviour | **pass.** Battery 80/80 (`battery-chromium-run5.txt`: includes the 12 px md gap and the 2 px description gap, axe 0 on 16 stories in light and dark, console clean). Story runtime 187 entries, 0 failures. Tree sweep of the 17 Checkbox stories plus Field Group: one focusable named checkbox per control, no ancestor repeats a name or description, nothing invalid early; identical to run 4 apart from the required Field group, whose name is now `group|Notify me about required|...` (Field's own ruling of 2026-11-09, "required" for assistive technology; not Checkbox's change). Real keys (Space toggles, Enter does not, disabled keeps focus), form value, reset, `ds-change`, mixed to checked: in the battery, all green. |
| 3 Visual, zoom, reflow | **pass.** `verify-visual.mjs checkbox` 9/9 clear (0 px sideways scroll at 1440, 834, 390, 320 and the 200 % equivalent; no running animation under reduced motion). Retaken matrix; I looked at every Overview capture and the Playground ones. |
| 4 Screen reader | **not run (parked, ruling A4).** |
| 5 Live site | **not run (nothing pushed; no Chrome extension in this run).** |

## The new gaps, measured (artifacts/gap-run5.txt, `qa-scripts/gap-run5.mjs`, 0 failures)

- **Gaps.** Box right edge to label left edge is 12 at md and sm, with and without a description, at 1400, 834 (tablet) and 320 px (mobile): the token is the same in every Layout mode. Label bottom to description top is 2 at both sizes (`.text` row-gap 2px). A label-only row is still 24 tall at md and 20 at sm (the gap adds width, not height); a row with a description is 46 (md) tall.
- **Hide-label.** Root 24 x 24, text not displayed, so the 12 px gap adds no width (SC 2.5.8 target intact). (`hide-label` with a description still shows the description, as before; unchanged.)
- **Inside a ds-field group and a lone checkbox in a ds-field.** 12 and 2 hold; the three rows sit 8 px apart (pitch 54, 32 with a description above, `gap-run5-field-group-light.png`); no overflow.
- **Focus ring clearance** (outer edge of the ring, outline 3 px + offset 3 px = 6, to the label's left edge in LTR or right edge in RTL): **6 CSS px at 100 %, 200 % (700 px @2x), 400 % (350 px @4x), text-only 200 % and 400 % (root font-size), RTL and dark, md and sm.** It was about 2 before. The box stays 20 or 16 square and the ring stays inside the row vertically when the text grows to 96 or 288 px tall; at 400 % text-only the box is small beside the huge text, as before (the box is a px token, SC 1.4.4 does not ask it to scale).
- **F28 extender (834 px).** A click on the label, the 12 px gap, the box and 10 px above the row all toggle; 25 px above does not; a row with a description (46 tall) needs no extender and a click 9 px above does not toggle it. The extender is `inset-inline: 0`, so the wider gap adds no horizontal reach: a point between two side-by-side checkboxes 8 px apart hits neither. Vertical overlap with a neighbour is exactly what `checkbox-qa-4` records (stacked 8 px apart: 1 px above the bottom edge of the row returns the next row) and is unchanged. In a group a click in the middle of the second row toggles only the second.
- **Long labels at 320 px.** A long sentence label with a long description, a 76-character unbroken word and a short label: the 12 px gap holds on every wrapped line's box, the box stays on line one at its size, the right edge is 276 or less, 0 px sideways scroll; also at 320 css px with 200 % text. (`gap-run5-long-320.png`, `-long-320-text200.png`; I looked at both: wraps cleanly, no clipping.)
- **Forced colours.** Gap 12 and 2 and the 6 px ring clearance unchanged; the ring is drawn (`gap-run5-forced-light.png`, `-dark.png`).
- **Dark mode.** Same geometry (clearance 6 in `gap-run5.txt` section C, dark rows); the dark ring is clear of the label in `gap-run5-focus-dark.png` and the dark Overview captures. Ring colour not re-measured (unchanged since run 1).
- **What I saw.** In every Overview capture the focus ring now has clear space before "Email me about orders", at both sizes and all three devices; the description sits just under the label with a small gap, not glued to it. Nothing clipped, nothing overlapping, nothing anti-"AI look" (0 hits, 01 section 4). Checked, mixed, disabled, error and hover cells are as before.

## Nothing else regressed

- Attribute removal (`checkbox-qa-11`): resolved. `removeAttribute('aria-label')` after `setAttribute` now leaves the property null and the native input with no aria-label; `aria-description` and `aria-required` clear the same way (`attr-run5.txt` against `attr-run4.txt`: only those two lines differ, plus the Field group name above).
- Back (`checkbox-qa-12`): resolved. A box that was indeterminate in the markup and clicked comes back checked and not mixed (c3, c6); c1, c2, c4, c5, c7, c8 and the native checkboxes unchanged (`history-back-run5.txt`).
- Hover/error border (`-1`), forced colours (`-5`), single checkbox in a field (`-7`): their battery checks pass.

## The qa-report schema repair

`checkbox.qa.md` failed `kickoff/schemas/qa-report.schema.json` on two findings only: `checkbox-qa-11` and `checkbox-qa-12` are `type: bug`, which requires `repro` and `ac`, and had neither (all other bugs, -1, -2, -3, had both; improvements need neither). Changes, front-matter only, no finding re-judged:
- `checkbox-qa-11`: added `repro` (the console steps and the attr-run4 evidence), `ac: [checkbox-a11y-1, checkbox-int-8]` and a `proposedAc` (Q9: no AC states the attribute-removal path).
- `checkbox-qa-12`: added `repro` (the history-Back path), `ac: [checkbox-int-6, checkbox-a11y-2]` and a `proposedAc`.
- `checkbox-qa-10` is an improvement and carried `severity: minor`, which the schema allows but its description reserves for bugs (Q7): removed.
- Both bugs, plus `-6` and `-8`, got a "RESOLVED in run 5" line in `fix` with the evidence; `-13` is new.
- Header: `run`, `tests` 78/78, `manual` now `[screen-reader, visual-matrix]` (see below), run-5 artifacts added.
Validated with ajv (draft 2020-12, formats off, as in `validate-schemas.mjs`): spec, ACs, all mini-log entries and `checkbox.qa.md` OK. The run-1 to run-4 body text is untouched.

**Not checked.** A real VoiceOver, NVDA, Safari or Firefox; the live site; the spec against a fresh read of the Figma block; a real Windows High Contrast theme; a real touch device; real browser zoom (I used viewport plus device scale factor, which is the same CSS width and pixel density, and root font-size for text-only zoom).

**For the designer.** Nothing to rule. Cowork's 2026-11-09 relay accepts the visual matrix "with the two fixes"; the fixes are what is built, so `visual-matrix` is left in `manual` only as a glance at the retaken captures (`artifacts/visual-overview-*.png`); drop it if the relay already covers that. `-4` (extender overlap) and `-10` (forced-colours shape cue) stay open as improvements.

# Checkbox — QA run 4 (change)

Run `2026-11-06T18:05:00Z`, trigger `change`, against the uncommitted tree on top of `e1a0334` (checkbox-log-7: attributes taken off the host, Back state). Focused run, independent of the builder; no component file was touched. Chromium headless. `storybook-static` (built after the change: its bundle matches the source, confirmed by behaviour) was served on QA's own port 6101 and stopped at the end; no rebuild, no root `bun run test`. **VoiceOver was not run; nothing spoke aloud.**

**Verdict: pass-with-improvements.** Both bugs from the Switch QA are resolved. Two new minor findings: `-11` (removing the attribute no longer clears the name) and `-12` (Back restores a clicked indeterminate box as mixed again). Still open from before: `-4`, `-6`, `-8`, `-9`, `-10`.

| Layer | Result |
|---|---|
| 1 Static | **pass** for what ran: Checkbox unit tests 75/75 and Field 120/120 (vitest in `packages/core`, `unit-run4.txt`). Typecheck, build, root test and Figma drift not re-run (rule / scope). |
| 2 Tree and behaviour | **pass.** Battery 79/79 (`battery-chromium-run4.txt`); story runtime 145 entries, 0 failures; tree sweep of 17 Checkbox stories plus Field Group: identical to run 3, console clean; axe 0 on 16 stories, light and dark. |
| 3 Visual | **not re-run** (nothing visual changed; the diff is attribute handling and form state). |
| 4 Screen reader | **not run (parked, ruling A4).** |
| 5 Live site | **not run (not deployed).** |

**switch-qa-1 shape (aria attributes on the host): resolved.** `attr-run4.txt` reads the real Chromium accessibility tree. In every case the host carries no `aria-*` attribute, the property and the native input hold the value, and the tree has one node, `checkbox|name|description|focusable`, with no named generic or group above it:
- parse time (`<ds-checkbox hide-label aria-label aria-description aria-required>`): `checkbox|Parse label|Parse desc`.
- `setAttribute` after mount, React-style (attribute set before append), changed twice, same value twice: all clean, the input follows each change.
- the property form is still clean.
- in a `ds-field` (single, with label and description): `checkbox|I agree|Helper text`, no aria attribute on the field or the host. With an author `aria-label` attribute on it: `checkbox|Author name|Helper text`.
- in a `ds-field group` with options named by attribute: `group|Pick|Helper text` (the legitimate group) over `checkbox|One`, `checkbox|Two|Second`, `checkbox|Three`; empty submit gives the group description `Choose at least one`; a real click on Two clears it. No attribute leaks on any host. The Field group flows are unchanged.
- the hidden-label console warning does not fire when the name arrives as an attribute at parse time.

**switch-qa-3 (Back): resolved for checked and unchecked.** `history-back-run4.txt` (real clicks, `goto` another page, `goBack`, navigation type `back_forward`): checked in markup then unchecked comes back unchecked; unchecked then checked comes back checked; untouched, disabled-checked and nameless boxes unchanged; the native checkboxes in the same page behave the same. Residue: `checkbox-qa-12` (indeterminate).

**Not checked.** Real Windows/macOS screen readers; Safari and Firefox Back restoration; bfcache restores (Chromium headless with CDP does not use it); the visual matrix.

**For the designer.** Nothing new to rule on; `-11` may be settled by documenting "clear a name with the property".

# Checkbox — QA run 3 (change)

Run `2026-11-06T17:20:00Z`, trigger `change`, against the uncommitted tree on top of `fcf48e6` (checkbox-log-5: forced colours). Focused run, independent of the builder; no component file was touched. Chromium headless. The existing `storybook-static` was served on QA's own port 6103 (stopped at the end); no rebuild, no root `bun run test`. **VoiceOver was not run; nothing spoke aloud.**

**Verdict: pass-with-improvements.** `checkbox-qa-5` is resolved for checked, mixed and disabled. One new improvement, `-10` (the residue: invalid box and disabled label in forced colours). Still open from before: `-4`, `-6`, `-8`, `-9`.

| Layer | Result |
|---|---|
| 1 Static | **pass** for what ran: Checkbox unit tests 73/73 (vitest in `packages/core`, alone). `git diff HEAD` of `ds-checkbox.ts` is only the 22-line forced-colors block. Typecheck, build, root test and Figma drift not re-run (rule / scope). |
| 2 Tree and behaviour | **pass.** Battery 78/78 (incl. the new forced-colours check, line 44); story runtime 130 entries, 0 failures; tree sweep of 17 Checkbox stories plus Field Group: 0 differences from run 2, no ancestor repeats a name or description, console clean; axe 0 on 16 stories, light and dark. |
| 3 Visual | **pass** for this change: forced-colours close-ups below; forced colours off, Overview light and dark at desktop and mobile: 0 differing pixels against the run-1 matrix. Tablet, 200 %, 320 px and reduced motion not retaken (nothing there can change; the block is inside `@media (forced-colors: active)`). |
| 4 Screen reader | **not run (parked, ruling A4).** |
| 5 Live site | **not run (not deployed).** |

**Forced colours, Chromium `forcedColors: active`, light and dark (I looked at every screenshot).**
- Unchecked: Canvas fill, ButtonText border. Checked and mixed: Highlight fill and border, the check or dash drawn in HighlightText, clearly visible. Disabled: GrayText border, visibly different from enabled; disabled checked: GrayText fill with the mark. All seven states are pairwise distinguishable except the two below. Values in `forced-colors-run3.txt`; picture in `forced-run3-light-forced.png`, `-dark-forced.png`.
- Chromium's emulated palette is unusual (Highlight is rgba with 0.8 alpha, GrayText is dark red in light and green in dark); the block uses the keywords, so a real Windows theme takes its own values. Contrast of the mark follows the theme's HighlightText on Highlight.
- Hover changes nothing in forced colours (14 of 14 SAME; a control with forced colours off does change). Focus ring: 3 px outline, light rgb(17,90,169), dark rgb(179,212,255), on all five states tried, visible against Canvas (`forced-run3-focus-*-forced.png`).
- Residue (`checkbox-qa-10`): invalid unchecked looks like plain unchecked; a disabled label keeps CanvasText.

**Not checked.** A real Windows High Contrast theme; Firefox and Safari forced colours; tablet, zoom and reflow retake; everything listed under run 1.

**For the designer.** Rule on `-10` (a shape cue for invalid in forced colours is optional), and on `-4`, `-6`, `-8` as before.

# Checkbox — QA run 2 (change)

Run `2026-11-06T17:02:00Z`, trigger `change`, against the uncommitted tree on top of `bce0195` (checkbox-log-3). Independent of the builder; no component file was touched. Chromium headless. The existing `storybook-static` was served on QA's own port 6102 (stopped at the end). Neither the root `bun run test` nor a Storybook rebuild was run, by rule. **VoiceOver was not run; nothing spoke aloud.**

**Verdict: pass-with-improvements.** `checkbox-qa-1`, `-2`, `-3` and `-7` are resolved. Open, as the builder said: `-4`, `-5`, `-6`, `-8`. One new improvement, `-9`. No bug, no blocker, no major.

| Layer | Result |
|---|---|
| 1 Static | **pass** for what ran. Checkbox unit tests 72/72 (vitest in `packages/core`, alone). Typecheck, root build and test were not re-run (rule). Figma drift not re-checked (no Figma tools in this run). |
| 2 Tree and behaviour | **pass.** Battery 77/77; story runtime 116 entries, 0 failures; my tree sweep of the 16 Checkbox stories plus Field Group: every story identical to run 1 (0 differing), no ancestor repeats a name or description (the In A Form "4 focusable, expected 2" line is my count including its two buttons), console clean. axe 0 on 16 stories, light and dark (inside the battery). |
| 3 Visual | **not re-run** (no visual change; run 1 matrix stands). Only the hover close-ups were retaken. |
| 4 Screen reader | **not run (parked, ruling A4).** |
| 5 Live site | **not run (not deployed).** |

**Resolved, with evidence.**
- `checkbox-qa-1`: real pointer on the label. Invalid unchecked: light rgb(169, 19, 31) idle and hovered, dark rgb(254, 191, 185) idle and hovered. Invalid checked and invalid mixed: checked fill, darker on hover as specified. Valid unchecked still darkens (light rgb(109,114,121) to rgb(14,15,17)). `hover-run2.txt`, `error-hover-run2-light.png`, `-dark.png`.
- `checkbox-qa-2`: the AC now matches measurement: label-less 24x24; sm labelled 95x20 at 1400, extender 44 at 834 and 390; md labelled 52x24 (`targets-run2.txt`). Not a size change; the 20 px sm desktop row rests on the spacing exception.
- `checkbox-qa-3`: describe blocks for `checkbox-a11y-4`, `-cmp-1`, `-cmp-2` exist (`checkbox.test.ts:524, 564, 582`). The a11y-4 test is still CSS strings: `checkbox-qa-9`.
- `checkbox-qa-7`: single checkbox in a ds-field is `checkbox|I agree|Required to continue.` (field label stays visible, no longer renames the control). Explicit `group` with one box: `group|Terms` around `checkbox|I agree`.

**Regressions from the Field changes: none found.** Group tree `group|Notify me about|Pick at least one.` with plain named checkboxes (Field Group story identical to run 1). Required group: empty submit blocks, "Choose at least one", every option invalid, focus on the first; Space clears it. Reset restores the written state and clears the error. Adding a second checkbox to a field with one turns it into a named group; removing it turns it back. All-disabled required group still submits (as in run 1).

**Not checked.** Everything listed under run 1 "Not checked", plus the visual matrix retake.

**For the designer.** Same as run 1: accept the visual matrix; rule on `-5` (forced colours), `-6` (ring gap), `-8` (2 px description gap), `-4` (extender overlap).


# Checkbox — QA run 1 (build)

Run `2026-11-06T16:13:04Z` against the uncommitted tree on top of `bce0195`. Independent of the builder; no component file was touched. Chromium headless (Playwright 1.63) and one real Chrome 157 smoke through Claude in Chrome. The existing `storybook-static` (not rebuilt) was served on QA's own port 6102. **VoiceOver was not run, so nothing spoke aloud and the screen was not taken.**

**Verdict: pass-with-improvements.** No blocker, no major. Three minor bugs (`checkbox-qa-1`, `-2`, `-3`) and five improvements.

## Layers

| Layer | Result |
|---|---|
| 1 Static | **pass.** `bun run typecheck` forced, 14/14 (it runs the `@ds/core` and `@ds/react` builds). Root `bun run build` and `bun run test` not run, by rule: they rebuild Storybook. Checkbox unit tests run on their own through vitest in `packages/core`: 65/65. Figma suite 43/43 (Code Connect drift). `checkbox.spec.json`, the `.ac.md` front-matter and the `checkbox-log-1` entry validate against their schemas (ajv, `qa-scripts/validate-schemas.mjs`). Figma drift: the recording in `figma-properties.json` is dated 2026-11-06 and `figma.readAt` is 2026-11-06T15:41:21Z, same day; the recording has no time, so a newer `readAt` cannot be ruled in or out. No Figma tools in this run: the spec was not re-read from the block. |
| 2 Tree and behaviour | **pass.** Battery 75/75, story runtime 116 entries 0 failures. My own sweep of the full tree from the root down for the 16 stories and the Field Group story (`ax-tree-and-focus-all-stories.json`): one focusable named checkbox per control, no ancestor repeating a name or description, name = label only, description separate, nothing invalid before its state; mixed is `checked=mixed` (also when `checked` and `indeterminate` are both set); disabled is `disabled=true` and focusable. The group is `group|Notify me about|Pick at least one.` with the checkboxes as plain named children. The In A Form line "4 focusable, expected 2" in the sweep is my count not including its two buttons. Real keys: Tab, Shift+Tab (reverse order in the group), Space toggles, Enter does nothing; disabled takes focus and ignores Space and click. axe 0 on 16 stories in both modes. |
| 3 Visual, zoom, reflow | **pass.** `verify-visual.mjs checkbox` 9/9 clear: 0 px sideways scroll at 1440, 834, 390, at 320 and at the 200 % equivalent, no running animation under reduced motion. I looked at every capture (below). |
| 4 Screen reader | **not run (parked, ruling A4).** |
| 5 Live site | **not run (not deployed).** Instead one smoke of the built Storybook in real Chrome 157 (localhost): Tab, Space (toggled the checked box off), Tab to the required box (ring 3 px solid rgb(17,90,169), `aria-required=true`, name from `label`), Tab to Save + Enter: the form blocked, focus went to the required box, `validationMessage` "Please check this box if you want to proceed.", `invalid` attribute stayed off; Space then checked it, FormData `terms=agreed`. The native bubble is not visible through the extension's screenshots. Tab closed. |

## What I checked, and what I found

**Name, description, state.** Name is the label alone (the `aria-labelledby` decision holds in Chromium); with a link in the slot the name is "I agree to the terms of service" and the link is its own node. A hidden label takes its name from `aria-label`. Host carries no ARIA. `aria-required` is on the inner input and never native `required`; Chromium does not print a `required` property for any checkbox in its tree, native or ARIA, so this is checked on the DOM, not in the tree.

**Keys and hit area.** Space toggles, Enter does not. The whole label row toggles (box, text, description). A click on a link in the label slot did not toggle and fired no `ds-change`; keyboard path checkbox → link → next link; Enter on the link followed it. Below 1280 px the row is 44 tall around a 24 px row (`inset-block -10px`), on desktop no extender; a click 9 px above a row toggled it and one 25 px above did not. Overlap of neighbours: `checkbox-qa-4`. Label-less boxes are 24 x 24; sm with a label is 20 tall at desktop (`checkbox-qa-2`).

**Focus ring.** Keyboard focus draws solid 3 px, offset 3 px, `rgb(17, 90, 169)` (6.6:1 on the light page) around the box only, and stays after Space; a mouse click draws none (`outline-style none`). Dark ring `rgb(179, 212, 255)` 10.8:1. Clearance to the label and clipping: `checkbox-qa-6`.

**Forms.** `name` without `value` submits `a=on`; `value=""` submits `b=`; `name` absent submits nothing; checked+disabled submits nothing; indeterminate unchecked submits nothing; reset goes back to the written attributes (checked, mixed) and the inner input follows; required unchecked blocks `requestSubmit` and focuses the box; checking it makes the form valid. 500 boxes mount and toggle in about 10 ms. Group: Required group: an empty submit blocks, shows "Choose at least one", marks every option, focuses the first; Space on the first clears it; unchecking again is not an error until the next submit; an all-disabled required group does not block (disabled controls are barred from validation; arguably right).

**Edge cases.** Both `checked` and `indeterminate` set: minus mark, `mixed`; first activation checks and clears mixed, second unchecks. Very long label and an unbroken word wrap at 320 px with the box on line one (`story-long-label-dark-mobile.png`). RTL: box on the right, text and description right-aligned, ring complete (`rtl-light.png`, `rtl-dark.png`); the extender and clicks work mirrored. Reduced motion: transition 0 s, no animations, no transforms. Normal motion: a toggle starts no CSS animation in the sampled instant (the 0.12 s transition is asserted by the battery).

**Contrast.** Computed by hand from the computed colours against the page colours read off the screenshots (light rgb(249,250,251), dark rgb(30,31,34)). Light: border 4.6:1, error border 7.2:1, checked fill 4.7:1, mark on fill 4.7:1. Dark: border 7.7:1, error 10.5:1, fill 7.7:1, mark 7.7:1. Hover borders stronger than default. Disabled is exempt and carries `aria-disabled`.

**Looking at the pictures.** Overview, light and dark, desktop, tablet, mobile: 30 cells (15 per size), captioned; unchecked, checked and mixed all read; hover darker; focus ring complete; disabled dim; error red only when unchecked; checked and mixed error show no red, as specified. Select All: mixed parent, children indented by box plus gap. In A Group: legend, three options 32 px apart, one message; the second group shows the red options with the icon and "Choose at least one." Nothing clipped or overlapping at 320 px or at 200 %. Anti-"AI look" (01 §4): 0 hits (flat, no gradient, glow or decoration).

**Decisions judged.** (1) Motion over `duration/fast` + `easing/standard`: consistent with Input, Select and Button; fine, awaiting the designer's tick on the `needsHumanReview`. (2) The 2 px gap at 0: `checkbox-qa-8`. (3) Name by `aria-labelledby`: correct, and the battery's reason is real. (4) Checked+disabled stroke on `border/disabled`: same colour as the Figma binding; accepted. (5) Field group side: a fieldset named by the legend with the message as its description, options invalid together, required means at least one, listed in the artifacts; one open point for the Field owner in `checkbox-qa-7`.

## Not checked

VoiceOver (Safari and Chrome), NVDA, Firefox, Safari (parked or platform); the live site; the spec against a fresh read of the Figma block and the drawing against the Figma screenshot (no Figma tools); the React wrapper at runtime (types only); text-spacing override (SC 1.4.12) and 400 % zoom; a real touch device; `formStateRestoreCallback`; the full `@ds/core` suite and the other batteries (not requested).

## For the designer

- Accept or reopen the visual matrix (30 cells, light and dark, three devices): `artifacts/visual-overview-*.png`.
- Rule on the ring-to-label gap (`checkbox-qa-6`), the 2 px description gap (`-8`), the sm desktop row height (`-2`) and the motion line.
- Forced colours (`checkbox-qa-5`) is a system decision, not Checkbox's alone.
