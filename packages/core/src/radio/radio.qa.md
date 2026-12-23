---
component: radio
specVersion: 0.3.0
run: "2026-12-23T18:00:00Z"
trigger: change
verdict: pass-with-improvements
automated:
  tests: 339/339
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
manual: [screen-reader, visual-matrix]
aiLook: { hits: 0, verdict: pass, codes: [] }
dod: [C8, C9, C10, C11, C13, C14, C15, C16, C18, C19, C20, C22, C26, C27, C28, C31, C32, C33]
artifacts:
  - packages/core/src/radio/artifacts/run6-overview-light-1280.png
  - packages/core/src/radio/artifacts/run6-overview-dark-1280.png
  - packages/core/src/radio/artifacts/run6-overview-light-390.png
  - packages/core/src/radio/artifacts/run6-overview-dark-390.png
  - packages/core/src/radio/artifacts/run6-overview-light-820.png
  - packages/core/src/radio/artifacts/run6-playground-320.png
  - packages/core/src/radio/artifacts/run5-aria-attributes-remove.txt
  - packages/core/src/radio/artifacts/run5-aria-attributes.txt
  - packages/core/src/radio/artifacts/run5-battery-checkbox.txt
  - packages/core/src/radio/artifacts/run5-battery-field.txt
  - packages/core/src/radio/artifacts/run5-battery-radio.txt
  - packages/core/src/radio/artifacts/run5-battery-switch.txt
  - packages/core/src/radio/artifacts/run5-cross-tree-order.txt
  - packages/core/src/radio/artifacts/run5-extender-over-neighbour.txt
  - packages/core/src/radio/artifacts/run5-field-probe-and-role.txt
  - packages/core/src/radio/artifacts/run5-field-reset.txt
  - packages/core/src/radio/artifacts/run5-field-side.txt
  - packages/core/src/radio/artifacts/run5-forced-colors.txt
  - packages/core/src/radio/artifacts/run5-fuzz-keys-long.txt
  - packages/core/src/radio/artifacts/run5-fuzz-keys-nocd.txt
  - packages/core/src/radio/artifacts/run5-fuzz-keys.txt
  - packages/core/src/radio/artifacts/run5-fuzz-mutations-nocd.txt
  - packages/core/src/radio/artifacts/run5-gaps-zoom.txt
  - packages/core/src/radio/artifacts/run5-hidden-attr.txt
  - packages/core/src/radio/artifacts/run5-hidden-family.txt
  - packages/core/src/radio/artifacts/run5-hidden-first.txt
  - packages/core/src/radio/artifacts/run5-host-click.txt
  - packages/core/src/radio/artifacts/run5-native-compare-forms.txt
  - packages/core/src/radio/artifacts/run5-native-compare-keys.txt
  - packages/core/src/radio/artifacts/run5-required-aria.txt
  - packages/core/src/radio/artifacts/run5-restore-variants-run3.txt
  - packages/core/src/radio/artifacts/run5-restore-variants.txt
  - packages/core/src/radio/artifacts/run5-setsize.txt
  - packages/core/src/radio/artifacts/run5-shadow-and-restore.txt
  - packages/core/src/radio/artifacts/run5-shift-tab-edges.txt
  - packages/core/src/radio/artifacts/run5-shift-tab-focus.txt
  - packages/core/src/radio/artifacts/run5-story-runtime.txt
  - packages/core/src/radio/artifacts/run5-story-walk.txt
  - packages/core/src/radio/artifacts/run5-tab-perf.txt
  - packages/core/src/radio/artifacts/run5-tab-stop-model.txt
  - packages/core/src/radio/artifacts/run5-tab-stop-timing.txt
  - packages/core/src/radio/artifacts/run5-targets.txt
  - packages/core/src/radio/artifacts/run5-tree-keys.txt
  - packages/core/src/radio/artifacts/run5-typecheck.txt
  - packages/core/src/radio/artifacts/run5-unit-tests.txt
  - packages/core/src/radio/artifacts/run5-validate-before.txt
  - packages/core/src/radio/artifacts/run5-visual.txt
  - packages/core/src/radio/artifacts/qa-scripts/fuzz-vs-native.mjs
  - packages/core/src/radio/artifacts/qa-scripts/tab-stop-model.mjs
  - packages/core/src/radio/artifacts/qa-scripts/tab-stop-timing.mjs
  - packages/core/src/radio/artifacts/qa-scripts/tab-perf.mjs
  - packages/core/src/radio/artifacts/qa-scripts/hidden-family.mjs
  - packages/core/src/radio/artifacts/ax-tree-and-focus-all-stories-run4.json
  - packages/core/src/radio/artifacts/run4-aria-attributes-remove.txt
  - packages/core/src/radio/artifacts/run4-aria-attributes.txt
  - packages/core/src/radio/artifacts/run4-battery-checkbox.txt
  - packages/core/src/radio/artifacts/run4-battery-field.txt
  - packages/core/src/radio/artifacts/run4-battery-radio.txt
  - packages/core/src/radio/artifacts/run4-cross-tree-order.txt
  - packages/core/src/radio/artifacts/run4-extender-over-neighbour.txt
  - packages/core/src/radio/artifacts/run4-field-probe-and-role.txt
  - packages/core/src/radio/artifacts/run4-field-reset.txt
  - packages/core/src/radio/artifacts/run4-field-side.txt
  - packages/core/src/radio/artifacts/run4-forced-colors-focus.png
  - packages/core/src/radio/artifacts/run4-forced-colors.txt
  - packages/core/src/radio/artifacts/run4-gap-zoom100-light.png
  - packages/core/src/radio/artifacts/run4-gap-zoom200-dark.png
  - packages/core/src/radio/artifacts/run4-gap-zoom200-light.png
  - packages/core/src/radio/artifacts/run4-gap-zoom400-dark.png
  - packages/core/src/radio/artifacts/run4-gap-zoom400-light.png
  - packages/core/src/radio/artifacts/run4-gaps-zoom.txt
  - packages/core/src/radio/artifacts/run4-hidden-attr.txt
  - packages/core/src/radio/artifacts/run4-hidden-first.txt
  - packages/core/src/radio/artifacts/run4-host-click.txt
  - packages/core/src/radio/artifacts/run4-native-compare-forms.txt
  - packages/core/src/radio/artifacts/run4-native-compare-keys.txt
  - packages/core/src/radio/artifacts/run4-required-aria.txt
  - packages/core/src/radio/artifacts/run4-restore-variants-run3.txt
  - packages/core/src/radio/artifacts/run4-restore-variants.txt
  - packages/core/src/radio/artifacts/run4-setsize.txt
  - packages/core/src/radio/artifacts/run4-shadow-and-restore.txt
  - packages/core/src/radio/artifacts/run4-shift-tab-edges.txt
  - packages/core/src/radio/artifacts/run4-shift-tab-focus.txt
  - packages/core/src/radio/artifacts/run4-story-runtime.txt
  - packages/core/src/radio/artifacts/run4-story-walk.txt
  - packages/core/src/radio/artifacts/run4-targets.txt
  - packages/core/src/radio/artifacts/run4-tree-keys.txt
  - packages/core/src/radio/artifacts/run4-typecheck.txt
  - packages/core/src/radio/artifacts/run4-unit-tests.txt
  - packages/core/src/radio/artifacts/run4-validate-before.txt
  - packages/core/src/radio/artifacts/run4-visual.txt
  - packages/core/src/radio/artifacts/qa-scripts/shift-tab-focus.mjs
  - packages/core/src/radio/artifacts/qa-scripts/shift-tab-edges.mjs
  - packages/core/src/radio/artifacts/qa-scripts/cross-tree-order.mjs
  - packages/core/src/radio/artifacts/qa-scripts/hidden-first.mjs
  - packages/core/src/radio/artifacts/qa-scripts/hidden-attr.mjs
  - packages/core/src/radio/artifacts/qa-scripts/story-walk.mjs
  - packages/core/src/radio/artifacts/qa-scripts/gaps-zoom.mjs
  - packages/core/src/radio/artifacts/battery-chromium.txt
  - packages/core/src/radio/artifacts/story-runtime.txt
  - packages/core/src/radio/artifacts/regression-field-battery.txt
  - packages/core/src/radio/artifacts/regression-checkbox-battery.txt
  - packages/core/src/radio/artifacts/regression-input-battery.txt
  - packages/core/src/radio/artifacts/regression-textarea-battery.txt
  - packages/core/src/radio/artifacts/regression-select-battery.txt
  - packages/core/src/radio/artifacts/regression-button-battery.txt
  - packages/core/src/radio/artifacts/ax-tree-and-focus-all-stories.json
  - packages/core/src/radio/artifacts/native-compare-keys.txt
  - packages/core/src/radio/artifacts/native-compare-forms.txt
  - packages/core/src/radio/artifacts/shadow-roots.txt
  - packages/core/src/radio/artifacts/form-state-restore.txt
  - packages/core/src/radio/artifacts/field-side.txt
  - packages/core/src/radio/artifacts/field-reset.txt
  - packages/core/src/radio/artifacts/required-aria.txt
  - packages/core/src/radio/artifacts/forced-colors.txt
  - packages/core/src/radio/artifacts/forced-colors-closeup-none.png
  - packages/core/src/radio/artifacts/forced-colors-closeup-active.png
  - packages/core/src/radio/artifacts/forced-colors-light.png
  - packages/core/src/radio/artifacts/forced-colors-dark.png
  - packages/core/src/radio/artifacts/targets.txt
  - packages/core/src/radio/artifacts/extender-over-neighbour.txt
  - packages/core/src/radio/artifacts/host-click.txt
  - packages/core/src/radio/artifacts/setsize.txt
  - packages/core/src/radio/artifacts/visual-summary.txt
  - packages/core/src/radio/artifacts/visual-summary.json
  - packages/core/src/radio/artifacts/visual-overview-light-desktop.png
  - packages/core/src/radio/artifacts/visual-overview-light-tablet.png
  - packages/core/src/radio/artifacts/visual-overview-light-mobile.png
  - packages/core/src/radio/artifacts/visual-overview-dark-desktop.png
  - packages/core/src/radio/artifacts/visual-overview-dark-tablet.png
  - packages/core/src/radio/artifacts/visual-overview-dark-mobile.png
  - packages/core/src/radio/artifacts/visual-playground-zoom200.png
  - packages/core/src/radio/artifacts/visual-playground-320.png
  - packages/core/src/radio/artifacts/visual-overview-reduced-motion.png
  - packages/core/src/radio/artifacts/story-in-a-group-light-desktop.png
  - packages/core/src/radio/artifacts/story-in-a-group-dark-mobile.png
  - packages/core/src/radio/artifacts/story-in-a-form-light-desktop.png
  - packages/core/src/radio/artifacts/story-in-a-form-error-dark-mobile.png
  - packages/core/src/radio/artifacts/story-with-description-light-desktop.png
  - packages/core/src/radio/artifacts/story-long-label-dark-mobile.png
  - packages/core/src/radio/artifacts/field-required-error-light.png
  - packages/core/src/radio/artifacts/focus-ring-closeup-light.png
  - packages/core/src/radio/artifacts/focus-ring-closeup-dark.png
  - packages/core/src/radio/artifacts/focus-ring-after-arrow-light.png
  - packages/core/src/radio/artifacts/focus-ring-after-arrow-dark.png
  - packages/core/src/radio/artifacts/rtl-light.png
  - packages/core/src/radio/artifacts/rtl-dark.png
  - packages/core/src/radio/artifacts/qa-scripts/native-compare-keys.mjs
  - packages/core/src/radio/artifacts/qa-scripts/native-compare-forms.mjs
  - packages/core/src/radio/artifacts/qa-scripts/shadow-and-restore.mjs
  - packages/core/src/radio/artifacts/qa-scripts/restore-variants.mjs
  - packages/core/src/radio/artifacts/qa-scripts/field-side.mjs
  - packages/core/src/radio/artifacts/qa-scripts/field-reset.mjs
  - packages/core/src/radio/artifacts/qa-scripts/required-aria.mjs
  - packages/core/src/radio/artifacts/qa-scripts/forced-colors.mjs
  - packages/core/src/radio/artifacts/qa-scripts/targets.mjs
  - packages/core/src/radio/artifacts/qa-scripts/extender-over-neighbour.mjs
  - packages/core/src/radio/artifacts/qa-scripts/host-click.mjs
  - packages/core/src/radio/artifacts/qa-scripts/setsize.mjs
  - packages/core/src/radio/artifacts/qa-scripts/tree-keys.mjs
  - packages/core/src/radio/artifacts/qa-scripts/shots.mjs
  - packages/core/src/radio/artifacts/qa-scripts/validate-schemas.mjs
  - packages/core/src/radio/artifacts/run2-battery-radio.txt
  - packages/core/src/radio/artifacts/run2-battery-field.txt
  - packages/core/src/radio/artifacts/run2-battery-checkbox.txt
  - packages/core/src/radio/artifacts/run2-story-runtime.txt
  - packages/core/src/radio/artifacts/run2-forced-colors.txt
  - packages/core/src/radio/artifacts/run2-required-aria.txt
  - packages/core/src/radio/artifacts/run2-restore-variants.txt
  - packages/core/src/radio/artifacts/run2-shadow-and-restore.txt
  - packages/core/src/radio/artifacts/run2-field-reset.txt
  - packages/core/src/radio/artifacts/run2-field-side.txt
  - packages/core/src/radio/artifacts/run2-native-compare-keys.txt
  - packages/core/src/radio/artifacts/run2-native-compare-forms.txt
  - packages/core/src/radio/artifacts/run2-host-click.txt
  - packages/core/src/radio/artifacts/run2-targets.txt
  - packages/core/src/radio/artifacts/run2-setsize.txt
  - packages/core/src/radio/artifacts/ax-tree-and-focus-all-stories-run1.json
  - packages/core/src/radio/artifacts/run3-battery-radio.txt
  - packages/core/src/radio/artifacts/run3-battery-field.txt
  - packages/core/src/radio/artifacts/run3-battery-checkbox.txt
  - packages/core/src/radio/artifacts/run3-story-runtime.txt
  - packages/core/src/radio/artifacts/run3-unit-tests.txt
  - packages/core/src/radio/artifacts/run3-typecheck.txt
  - packages/core/src/radio/artifacts/run3-restore-variants.txt
  - packages/core/src/radio/artifacts/run3-restore-new-cases.txt
  - packages/core/src/radio/artifacts/run3-aria-attributes.txt
  - packages/core/src/radio/artifacts/run3-aria-attributes-remove.txt
  - packages/core/src/radio/artifacts/run3-field-probe-and-role.txt
  - packages/core/src/radio/artifacts/run3-field-radio8.txt
  - packages/core/src/radio/artifacts/run3-native-compare-keys.txt
  - packages/core/src/radio/artifacts/run3-native-compare-forms.txt
  - packages/core/src/radio/artifacts/ax-tree-and-focus-all-stories-run2.json
  - packages/core/src/radio/artifacts/ax-tree-and-focus-all-stories-run3.json
  - packages/core/src/radio/artifacts/qa-scripts/restore-variants-run3.mjs
  - packages/core/src/radio/artifacts/qa-scripts/aria-attributes.mjs
  - packages/core/src/radio/artifacts/qa-scripts/aria-attributes-remove.mjs
  - packages/core/src/radio/artifacts/qa-scripts/field-probe-and-role.mjs
findings:
  - id: "radio-qa-25"
    type: "bug"
    severity: "minor"
    category: "a11y"
    source: "SC 2.1.1 Keyboard · AC radio-int-5 · radio.spec.json a11y.keyboard ('a hidden or disabled radio is never the stop') · precedent radio-qa-21"
    where: {"story": "In A Group", "file": "packages/core/src/radio/ds-radio.ts"}
    observed: "When the CHECKED radio of a set is not rendered (display:none, visibility:hidden, a hidden parent) it is still the set's tab stop: its inner input has tabindex 0 and the visible radios -1, so Tab skips the whole set in both directions. tab-stop-model.mjs B1 (four radios, r1 checked, then display:none): native `r0 > after || r0 > before`, ds `after > body || before > body`. Fuzz seed 8 (artifacts/run5-fuzz-keys.txt, set `g0[0 1 2ch 3h]`): native Tab lands r0, ds jumps to the next button. Cause: `tabbable` returns `checked === this` before it asks `usable`. Arrow keys still work once focus is inside, so only the entry is lost. Native Chromium does the same when the checked radio is hidden AFTER a visit (B3, SAME as native), so the native baseline is not consistent here; in the plain case (hidden at load) native enters at the first radio. The spec keyboard row now says a hidden radio is never the stop, which this contradicts. Rated minor because it needs a selected option to be hidden (a state the user cannot see); it is the same class as the closed -21 and the designer may raise it."
    expected: "Every set with a rendered, enabled radio can be entered by Tab and Shift+Tab (SC 2.1.1); the spec row as written."
    repro: "STORYBOOK_URL=http://127.0.0.1:6105 node packages/core/src/radio/artifacts/qa-scripts/tab-stop-model.mjs   (B1, B3)"
    fix: "Split `usable` into `rendered` and enabled. The checked radio is the stop when it is rendered (enabled or not, which keeps the by-design checked-and-disabled stop of -22); a checked radio that cannot be seen falls through to the visited, then the first usable radio."
    ac: ["radio-int-5"]
  - id: "radio-qa-26"
    type: "bug"
    severity: "minor"
    category: "a11y"
    source: "SC 2.1.1 Keyboard · AC radio-int-5 · native baseline"
    where: {"story": "In A Group", "file": "packages/core/src/radio/ds-radio.ts"}
    observed: "A radio that is `inert` (itself, or inside an inert subtree that does not hold the whole set) cannot take focus, but `usable` only asks `checkVisibility`. An inert FIRST radio is therefore still the stop (tabindex 0, nothing to focus) and the set is skipped: tab-stop-model.mjs A12 (first radio inert, Tab from before): native `r1 > after`, ds `after > body`; A13 (last radio inert, Shift+Tab from after): native `r2 > before`, ds `before > body`. Rare: a partly inert set. A whole set inside an inert subtree is unreachable in both, as it should be."
    expected: "An unfocusable radio is neither the tab stop nor skipped over silently (SC 2.1.1); the same rule as the hidden radio of the closed -21."
    repro: "node packages/core/src/radio/artifacts/qa-scripts/tab-stop-model.mjs   (A12, A13)"
    fix: "Treat a radio as unusable when it or an ancestor (climbing through shadow hosts with getRootNode().host) has the `inert` attribute. The arrow loop in handleKeydown has the same blind spot (it only asks `disabled` and `checkVisibility()`); add the same test there."
    ac: ["radio-int-5"]
  - id: "radio-qa-19"
    type: "improvement"
    category: "a11y"
    source: "AC radio-int-5 · native baseline (narrowed in run 5; was a minor bug)"
    where: {"story": "In A Group", "file": "packages/core/src/radio/ds-radio.ts"}
    observed: "What is left of the heuristic's limits after radio-log-11. (1) Backwards entry across a document boundary still lands on the FIRST radio, native on the last: Shift+Tab from a button inside an iframe that follows the set (run5-shift-tab-edges.txt D1: native r3, ds r0) and Shift+Tab from the parent's button into a set inside an iframe (D2: native `fr / r3`, ds `fr / r0`). `backward` is set by a keydown listener on `document`, and the keydown goes to the other document. One more Shift+Tab then leaves the set, so there is no extra stop; it is the landing from before the redirect existed. (2) Not reproducible headless: a move of focus with no Tab keydown (focus entering the page from the browser UI in headed Chrome, a VoiceOver or TalkBack swipe, the iOS keyboard Next button, caret browsing) cannot know the direction and enters an unvisited set at its first radio. (3) tab-stop-model.mjs D1: a handler later in the SAME Tab keydown that hides a radio with a style change is not seen (the stop was decided by the capture listener before it): native lands r1, ds skips the set; a change of `disabled` or `checked` from the same handler is seen (D2 SAME), because it re-renders by itself. Closed by the new model and SAME as native: no known origin (M3, M5), a thread blocked 0 to 600 ms (L1), script focus() and pointer presses right after a Shift+Tab (W1 to W3), a set in a shadow root (X1 to X3)."
    expected: "Same landing as native, or the limits written in radio.mdx."
    fix: "Accept and write one sentence in radio.mdx: Shift+Tab from another document, or a move of focus without a Tab key, enters an unvisited set at its first radio. No cheap fix for (1) (an iframe cannot see the parent's key); for (3) a handler that hides a radio should do it before the keydown reaches the document or use the `hidden` attribute path."
  - id: "radio-qa-22"
    type: "improvement"
    category: "a11y"
    source: "native baseline · radio.spec.json a11y.keyboard · radio-qa-8 (narrowed in run 5)"
    where: {"story": "In A Group", "file": "packages/core/src/radio/ds-radio.ts"}
    observed: "Only one case of the original item remains: a checked and disabled radio is a tab stop in ds and skipped natively (native-compare-keys S8, shift-tab-focus P11, tab-stop-model B2: native r0, ds r1), by design because R8 keeps a disabled radio focusable. The rest of -22 is closed and SAME as native: Tab returns to the radio focus last visited (P1, P2), a script focus() then Shift+Tab leaves the set (I4), the code-unchecked set returns to where the user was (S18)."
    expected: "judgement: all of it is keyboard-operable; parity with native is the lower-surprise choice, R8 is the rule."
    fix: "Leave, and keep the sentence in radio.mdx that a checked and disabled radio stays the stop."
  - id: "radio-qa-27"
    type: "improvement"
    category: "ux"
    source: "judgement · performance of the Tab keydown re-render"
    where: {"story": "Playground", "file": "packages/core/src/radio/ds-radio.ts"}
    observed: "Every radio re-renders on every Tab keydown, and each radio's `tabbable` filters and sorts its whole set and asks `checkVisibility` of every member, so the cost grows with the square of the SET size. tab-perf.mjs (artifacts/run5-tab-perf.txt), median from the real keydown to the end of all renders: 24 radios 0.4 ms; 300 in sets of 4 2.5 ms; 1000 in sets of 4 12.5 ms; 100 in one set 4 ms; 300 in one set 45 ms (max 56); 1000 in one set 1020 ms (max 1341). The focusin that follows pays it again (54 ms and 1.2 s). Mounting 1000 radios in one set takes 2153 ms (native 25). Every Tab press on the page pays it, wherever focus is, even in a text field. Sets of 100 or more are not a realistic UI; ordinary pages (hundreds of radios in small sets) cost 2 to 15 ms per Tab."
    expected: "judgement: a Tab press costs a frame at worst for any realistic page."
    fix: "Decide the stop once per set per keydown (the first radio of a set to render computes it into a Map keyed by set, cleared in the existing 0 ms timer) instead of once per radio; or have the keydown listener request an update only for radios of sets with no checked radio. Optional."
  - id: "radio-qa-28"
    type: "improvement"
    category: "a11y"
    source: "native baseline · judgement"
    where: {"story": "Playground", "file": "packages/core/src/radio/ds-radio.ts"}
    observed: "`lastFocusedAt` is `performance.now()`, which Chromium coarsens to 100 microseconds, so focus() calls made in one task can tie and `tabbable` then keeps the EARLIEST radio of the set (reduce takes the first on a tie). tab-stop-timing.mjs section 1: `focus(r1); focus(r3); focus(r2)` in one task, then Tab from a button before the set: native r2 (the last focused), ds r1. The two-call variant gave r2 in that run only because the calls were more than 100 microseconds apart, so the result depends on speed. Real keys and single focus() calls are unaffected."
    expected: "The remembered stop is the radio focus last visited, as native."
    fix: "Use a module-level counter incremented on every focusin instead of the time."
  - id: "radio-qa-29"
    type: "improvement"
    category: "ux"
    source: "judgement · follow-up to radio-qa-24 (the fix covers three components)"
    where: {"story": "Playground", "file": "packages/core/src/"}
    observed: "[hidden] now hides ds-radio, ds-checkbox and ds-switch (and ds-alert and ds-toast already did); a hidden one takes no Tab stop and removing the attribute shows it again (artifacts/run5-hidden-family.txt). The other components that set :host display still ignore the attribute: ds-button and ds-badge stay inline-flex, ds-input, ds-textarea, ds-select and ds-field stay block, with `hidden` set."
    expected: "The hidden attribute hides a component, as it hides an element (radio-qa-24, which asked for the family)."
    fix: "Add `:host([hidden]) { display: none }` to Button, Badge, Input, Textarea, Select and Field (or one shared host rule), and to every new component. Not Radio's to fix; for the owners of those files."
  - id: "radio-qa-30"
    type: "improvement"
    category: "ac"
    source: "judgement · AC radio-int-5 · AGENTS.md (the spec is a parse of the Figma 08 block)"
    where: {"story": "In A Group", "file": "packages/core/src/radio/radio.spec.json"}
    observed: "(a) radio.spec.json:763 says \"a hidden or disabled radio is never the stop\"; that is not true for a CHECKED radio (hidden: -25; disabled: -22, by design). (b) AC radio-int-5 (radio.ac.md:18 and :115) does not say that the visited radio is the stop once focus has been in the set, which radio-log-11 and the battery rely on; it still reads as a first-or-last rule. (c) The commit edited the spec keyboard row and the radio-bld-5 hint by hand (spec stays 0.3.0, figma.readAt 2026-11-09T15:04:22Z unchanged). This run had no Figma tools, so whether the 08 block carries the new keyboard wording is unchecked; the recording in figma/code-connect/figma-properties.json is dated 2026-11-09 with no time and cannot be ordered against readAt."
    expected: "AC, spec and docs say what the build does; the spec is a parse of the Figma block."
    fix: "After -25 is decided, reword the keyboard row; add one sentence on the visited radio to radio-int-5; re-read the 08 block (read-figma-component) and, if it does not carry the new row, push it back with push-to-figma or restore the old wording, then re-stamp readAt."
  - id: radio-qa-9
    type: improvement
    category: ux
    source: "native baseline · judgement"
    where: { story: In A Form, file: "packages/core/src/radio/ds-radio.ts" }
    observed: "Four small differences from a native radio on the platform surface. (a) host.click() does nothing: input.click() checks a native radio, ds-radio.click() does not (artifacts/host-click.txt); test code and scripts that click the element miss. Checkbox behaves the same. (b) A required attribute on ds-radio is ignored (native F19: blocks submit; ds: valid), by design, required lives on ds-field. (c) A radio inside fieldset[disabled] stays operable (native F21: not; ds: checked on click): no formDisabledCallback exists in any ds control. (d) form.elements.g.value is '' for ds radios, 'b' for native (F22), a platform limit of custom elements."
    expected: "judgement: (a) and (c) are cheap and remove surprises; (b) and (d) should be written down."
    fix: "(a) override click() to forward to the inner input. (c) implement formDisabledCallback(disabled) to behave as disabled for the whole family (system decision, not Radio's alone). (b) and (d): one sentence in radio.mdx under 'In a form'."
  - id: radio-qa-11
    type: improvement
    category: responsive
    source: "SC 2.5.8 · judgement · precedent checkbox-qa-4 · 05 F28"
    where: { story: In A Group, device: tablet }
    observed: "Below 1280 px the 44 px extender of a row overlaps what is next to it (artifacts/targets.txt, extender-over-neighbour.txt). In a Field group (8 px apart) the last 2 px of an md row, 4 px of an sm row, belong to the next option: elementFromPoint 1 px above the bottom edge of 'Medium A' returns 'Medium B'. In radios the wrong tap selects the wrong option. Against a non-radio neighbour: a button 4 px below a radio row has its top 6 px covered, the first 5 px return ds-radio (extender-over-neighbour.txt)."
    expected: "A tap on an element's own pixels reaches that element; where extenders must overlap, the split falls in the middle of the gap."
    fix: "Clamp the extender to the space actually free (half of the gap to a neighbour, or inset of at least row minus 44 only when the container is known), or document in radio.mdx that rows and the controls under them need at least 20 px between them below 1280 px. Same item as checkbox-qa-4."
  - id: radio-qa-14
    type: improvement
    category: a11y
    source: "SC 1.3.1 Info and Relationships · APG Radio Group (position in set) · unverified in this run"
    where: { story: In A Group, file: "packages/core/src/radio/ds-radio.ts" }
    observed: "Not verifiable without VoiceOver (layer 4, parked): every inner input is in its own shadow root and has no name, so the browser cannot compute 'radio button 2 of 3' from the native group the way it does for a native set. The DevTools tree shows no set size or position for either kind (artifacts/setsize.txt), so this run can neither confirm nor rule out '1 of 1'."
    expected: "Each radio announces its position and the size of its set (native does)."
    fix: "When layer 4 is unparked, listen for the position. If it is missing, set aria-posinset and aria-setsize on the inner input from `members` (both are allowed on role radio) and re-render them when the set changes."
  - id: radio-qa-15
    type: improvement
    category: a11y
    source: "SC 1.4.1 Use of Color · SC 1.4.11 Non-text Contrast · judgement (follow-up to the radio-qa-1 fix)"
    where: { story: Error, mode: light, device: desktop, file: "packages/core/src/radio/ds-radio.ts" }
    observed: "With forced-colors: active an invalid unchecked radio is drawn exactly like a valid unchecked one (border rgb(0, 0, 0) in both, artifacts/run2-forced-colors.txt and forced-colors-closeup-active.png). The error is then carried by aria-invalid and the ds-field message (icon plus text), not by the circle. The builder recorded this on purpose (radio-log-3)."
    expected: "judgement: acceptable while the message is present, since the message is text; a bare ds-radio with invalid and no field message has no visible error in High Contrast."
    fix: "Optional: a second visual step for invalid in forced colours (for example a dashed or 2px border in the system colour, which forced colours keeps), or note in radio.mdx that error text must accompany invalid."
---

# Radio — QA run 6 (change)

Run 2026-12-23 after radio-log-14 (2026-11-26, aria-refs forwarding, ruling R7a). No new findings; findings from run 5 keep their status. Headless Chromium only; no VoiceOver spoke in this run.

- Static: typecheck 15/15 pass; `bun run build` failed once on the first cold run (storybook build, no error text kept), passed on the rerun; Radio, Field and Checkbox unit tests 287/287; figma suite 92/92 on a standalone run (two mutation tests timed out in the full forced `bun run test` after 9 min on this slow machine, and the same suite passed alone). The full forced root test did not finish green here: treat as environment, re-check in CI.
- Layer 2: Radio battery 82/82 (tree, aria-label/aria-description attributes name the radio once, axe 0 on 13 stories both modes, Shift+Tab model); story runtime 286 entries, 0 failures.
- Layer 3: Overview light/dark at 1280, 390 and 820 (light) viewed: nothing clipped, focus rings whole, checked-error keeps its fill as radio-int-9 says. Playground at 320 px: scrollWidth 320, no sideways scroll. The 200 % zoom and dark tablet cell were not re-shot; reduced motion asserted by the battery (0.12 s to 0 s).
- Layers 4 and 5: not run (no macOS/Guidepup; no Chrome tools in this run).
- Spec figma.readAt 2026-11-09T15:04:22Z; recording in figma-properties.json not compared (no radio entry found by grep); schemas not re-validated by a script.

# Radio — QA run 5 (change)

Run `2026-11-09T16:30:00Z`, trigger `change`, against commit `f5a5c11` (radio-log-11; the Radio, Checkbox, Switch and Field sources are identical at HEAD `1c825f6`, which only touches Toast). Independent of the builder; no component, story, test, spec or token file was touched. Chromium headless (Playwright) only. The `storybook-static` built from exactly this tree (index.json 10:51, newer than ds-radio.ts 10:49 and ds-checkbox.ts / ds-switch.ts 10:48; the built chunk contains `lastFocusedAt` and `visibilityProperty`) was served on QA's own port 6105 and stopped at the end. The root `bun run test`, `bun run build` and a Storybook rebuild were not run, by instruction. **VoiceOver was not run (parked); nothing spoke aloud and the screen was not taken.**

**Verdict: pass-with-improvements.** `radio-qa-17` and `radio-qa-21` (the two majors) are fixed and closed, together with `-18`, `-20`, `-23` and `-24`; `-19` and `-22` are narrowed to what is left. The Shift+Tab redirect is gone and the new model matches a native set in every ordinary case: 37 of 38 scenarios of `shift-tab-focus.mjs` SAME (the one DIFF is the known checked-and-disabled radio, R8), the iframe-free half of `shift-tab-edges.mjs` SAME, and 700 random walks of Tab, Shift+Tab, arrows, Space, `focus()` and pointer presses against a native set (12 to 20 steps each, seeded) with no divergence. New and open: two minor bugs (`-25` a hidden CHECKED radio makes the set unreachable by Tab; `-26` an `inert` radio is treated as usable) and improvements (`-27` to `-30`, plus `-19`, `-22` narrowed). The `-25` call (minor, not major) is a judgement the designer can overrule.

| Layer | Result |
|---|---|
| 1 Static | **pass.** Typecheck 14/14 (`bun run typecheck --force`). Radio, Field, Checkbox and Switch unit tests 339/339 (vitest in `packages/core`, 4 files). Spec, AC front-matter, radio-log-1..11 and the previous qa.md validate (`validate-schemas.mjs`); this file is re-validated below. Figma drift: **not re-read** (no Figma tools in this run); the commit hand-edited the spec keyboard row, see `-30`. |
| 2 Tree and behaviour | **pass.** Battery Radio 82/82, Field 61/61, Checkbox 80/80, Switch 58/58; story runtime 187 entries, 0 failures; axe 0 on every story, both modes (in the batteries). Real-key walk of the stories (`run5-story-walk.txt`): In A Group Tab path `Standard(checked) > Standard > None(checked)`, Shift+Tab path `None(checked) > Standard > Standard(checked)`: one stop per set both ways; In A Form: `Standard > Save > Reset` and back. Keys against native (`native-compare-keys.mjs`): 22 SAME, 1 DIFF (S8, checked and disabled, R8); run 4 had 4 DIFF. Forms against native: 22 SAME, 6 DIFF, all the known ones (F9, F19, F21, F22, F24, F28 timing), identical to run 4. Restore, shadow roots, required, field side and reset, host click, targets, setsize, aria attributes, tree keys: line for line the same as run 4 (`diff` of the run4 and run5 outputs: 0 lines, except one timing number). |
| 3 Visual, zoom, reflow | **pass.** `verify-visual.mjs radio` 9/9 clear (0 px sideways scroll, no running animation under reduced motion); gaps 12 and 2 px with 6 px of ring clearance at 100, 200 and 400 % in both modes unchanged (`run5-gaps-zoom.txt`); forced colours unchanged (`run5-forced-colors.txt`). The six matrix PNGs were re-shot; I looked at the overview in light desktop and dark mobile and the 200 % playground: nothing clipped, ring complete, no overlap; the only CSS change in this commit is `:host([hidden])`. Anti-'AI look': 0 hits. |
| 4 Screen reader | **not run (parked, ruling A4).** The redirect, whose focus/blur pair was the open question in run 4, no longer exists: one Shift+Tab now gives exactly `blur:after focusout:after focus:r3 focusin:r3` (`run5-shift-tab-edges.txt`, E1). What VoiceOver and NVDA say is still unverified. |
| 5 Live site | **not run (nothing pushed; no Chrome extension in this run).** |

## Challenging the new model against a native set

Method. Every scenario builds the same markup natively and as ds-radio, drives both with the same real keys, and compares which element has focus and which radios are checked after each step. Output files are in `artifacts/run5-*.txt`; scripts in `artifacts/qa-scripts/`.

1. **The probes from run 4, re-run** (`shift-tab-focus.mjs`, `shift-tab-edges.mjs`, `cross-tree-order.mjs`, `hidden-first.mjs`, `hidden-attr.mjs`, `story-walk.mjs`).
   - `shift-tab-focus.mjs`: **37 SAME, 0 with an extra first-radio focusin, 1 DIFF** (P11, a checked and disabled radio, R8). Every scenario that failed in run 4 passes: P1 to P3 and I3 (walk out in one press, Tab back to the visited radio), T1 to T3 (two unchecked sets in a row, both directions), F1, F2 (forms), G1 to G3 (ds-field group), S1 to S3 (shadow roots, previous focus in the light DOM, which was `-18`), M3 and M5 (no known origin, `-19`), P12, P13 (hidden last / first radio, `-21`).
   - `shift-tab-edges.mjs`: W1 to W3 (script `focus()` and pointer press 0 to 260 ms after a Shift+Tab, `-20`) all SAME; X1 to X3 (set in a shadow root, two components, a ds-field group in a shadow root) SAME; L1 (keydown handler blocking 0, 120, 250 and 600 ms) all four SAME. Remaining: D1 and D2 (an iframe on either side of the set), see `-19`. D2 needed its chunk file name updated (`ds-toaster-BIG6jbvq.js`, QA script only).
   - `hidden-first.mjs`: the first radio hidden by `display:none`, `visibility:hidden`, `[hidden]` or a hidden parent: `r1 > after > body` in both native and ds (run 4: ds skipped the set). `hidden-attr.mjs`: `ds-radio[hidden]` is `display: none`, 0 x 0 (run 4: block, 40.7 x 24).
   - `cross-tree-order.mjs` still prints `35` (DISCONNECTED) across trees, but nothing in the component asks it any more.
2. **Random walks** (`fuzz-vs-native.mjs`, seeded, reproducible by seed). Configurations of one to three sets of one to five radios, some in forms, some separated by a button, with random checked, disabled and hidden members; random keys Tab (24 %), Shift+Tab (24 %), arrows, Space, script `focus()`, pointer click; and in the second family runtime changes (hide, disable, remove, check from code, form reset).
   - Keys only, no checked-and-disabled or checked-and-hidden radio: **300 runs of 12 steps and 400 runs of 20 steps, 0 divergences** (`run5-fuzz-keys-nocd.txt`, `run5-fuzz-keys-long.txt`).
   - Same without the exclusion (150 runs): 11 divergences, ten of them a checked and disabled radio (R8, known) and one a checked and HIDDEN radio (`-25`, new) (`run5-fuzz-keys.txt`).
   - With runtime changes (300 runs of 16 steps): 7 divergences, **all the same shape**: a radio that was visited and is then hidden, disabled or removed. Native Chromium then skips the whole set with Tab (it keeps the dead radio as the set's stop); ds keeps the set reachable and goes to the next usable radio. These are native quirks and ds is better, not a defect (`run5-fuzz-mutations-nocd.txt`; same in `tab-stop-model.mjs` A1; A4 to A6 where native and ds agree).
3. **Targeted cases** (`tab-stop-model.mjs`): a radio shown or hidden between keys (A2, A3: SAME); visited radio then disabled, hidden or removed (A4 to A6: SAME; A1 native skips the set, ds does not); a checked radio unchecked from code (A7); `form.reset()` after a visit, with and without a pre-checked radio (A8, A9: SAME); a set in a container hidden at load and shown later, and in a closed `<details>` opened later (A10, A11: SAME, the Tab keydown re-evaluates); one usable radio of four (C1), RTL (C2), two sets in a row (C3), key repeat with Shift held and not (C4, C5): all SAME. Arrow keys still wrap and select (native-compare-keys S3 to S6, fuzz arrows, tab-stop-model C2). The DIFFs are the findings: `-25` (B1), `-26` (A12, A13), the same-keydown limit in `-19` (D1).
4. **Is the re-render done before the browser moves focus?** (`tab-stop-timing.mjs`, section 2.) A later keydown listener on the previous control reads the inner inputs' `tabindex` during the same Tab keydown: with no load and with an earlier handler that blocks the thread 150 ms, forward and backward, the values already are `0,-1,-1,-1` (Tab) and `-1,-1,-1,0` (Shift+Tab), and focus lands there. Twenty keydowns 2 ms apart with Shift held for ten (section 3, and tab-stop-model C4, C5) are identical to native. A key that is not Tab causes no re-render (section 4: 0 updates after `a` and ArrowDown; 2 after one Tab). So the microtask always ran first in every case I could produce; its limit is a change made by a later handler of the same keydown without a property that re-renders (`-19` (3)).
5. **Performance** (`tab-perf.mjs`): see `-27`. 24 radios 0.4 ms per Tab; 1000 radios in sets of 4 12.5 ms; 300 in one set 45 ms; 1000 in one set 1 s.
6. **Same-task focus ties** (`tab-stop-timing.mjs`, section 1): `-28`.
7. **[hidden] on the family** (`hidden-family.mjs`, `run5-hidden-family.txt`): ds-radio, ds-checkbox and ds-switch are `display: none` with the attribute, take no Tab stop, and come back when it is removed; `el.hidden = true` the same. Also hidden: Alert and Toast. Not hidden: Button, Badge, Input, Textarea, Select, Field (`-29`).

## What was verified from radio-log-11

- **radio-qa-17 (major): closed.** One Shift+Tab from the element after an unchecked set lands on the last enabled radio and the next one leaves; Tab from before returns to the visited radio. In the real stories 3 presses cross the three sets of In A Group, not 4.
- **radio-qa-21 (major): closed.** A hidden first or last radio (all three ways of hiding it) no longer takes the stop or the landing.
- **radio-qa-18, -20: closed.** **radio-qa-19** narrowed to the iframe boundary, keyless focus moves and a same-keydown style change (improvement). **radio-qa-22** narrowed to the checked and disabled radio (R8). **radio-qa-23 closed**: AC radio-bld-5, the spec keyboard row, the mdx and the Playground arg now say `on` and describe Shift+Tab (the one text that is wrong is in `-30`). **radio-qa-24 closed for Radio, Checkbox and Switch** (`-29` for the rest).
- Nothing regressed: value `on`, gaps 12 and 2, grouping, forms, restore, required and the field group, aria attributes, forced colours, axe, targets and the extender (see the table).

## Looking at the pictures

`visual-overview-light-desktop.png`: two sizes by ten cells, circle to label 12 px, label to description 2 px, hover darker, a complete double ring in focus (unchecked and checked), disabled dim, error red when unchecked and normal when checked; nothing clipped. `visual-overview-dark-mobile.png`: one column, ring and text clear on the dark surface, the ring is not cut. `visual-playground-zoom200.png`: the circle and label at 200 %, whole. Paths: `artifacts/visual-overview-*.png`, `visual-playground-*.png`.

## Not checked

VoiceOver, NVDA, Firefox, Safari, the live site, a fresh Figma read (so the spec drift in `-30`), the native validation bubble, the React wrapper at runtime, text spacing (SC 1.4.12), a real touch device, a real headed Chrome (the first Shift+Tab from the browser UI into the page sends the page no key; headless wraps within the page), focus moves with no Tab keydown (screen reader swipe, iOS Next), `prefers-contrast`, contrast ratios recomputed, and the full tree sweep of the 13 Radio stories from the root down (the battery's 82 checks and the story walks stand in; the tree outputs the earlier sweep used are unchanged in the re-run `tree-keys.mjs` and `field-probe-and-role.mjs`).

## For the designer

- No blocker or major remains; the push can go ahead from Radio's side. Please accept the re-shot visual matrix (`artifacts/visual-overview-*.png`).
- `-25` (a selected radio that is hidden makes the set unreachable by Tab): I rated it minor because it needs a hidden selected option; say if you want it major. It is a four-line fix.
- `-29` is not Radio's: Button, Badge, Input, Textarea, Select and Field still ignore `[hidden]`.
- `-30`: the 08 block in Figma should be re-read to see whether it carries the new keyboard row; I had no Figma tools.
- Still pending as before: `-9`, `-11` (accepted), `-14` (needs VoiceOver), `-15` (accepted for launch).

# Radio — QA run 4 (change)

Run `2026-11-09T15:45:00Z`, trigger `change`, against commit `7b37fae` (radio-log-9, spec 0.3.0). Independent of the builder; no component, story, test, spec or token file was touched. Chromium headless (Playwright) only. The `storybook-static` built from exactly this tree (index.json 10:20, newer than ds-radio.ts 10:03 and ds-field.ts 10:05; the built chunk contains the Shift+Tab tracker, `value="on"` and `--ds-spacing-stack-2xs`) was served on QA's own port 6105 and stopped at the end. The root `bun run test`, `bun run build` and a Storybook rebuild were not run, by instruction. **VoiceOver was not run (parked); nothing spoke aloud and the screen was not taken.**

**Verdict: fail.** Two majors. `radio-qa-17`: the new Shift+Tab landing adds a stop on the first radio when walking back out of the set (3 presses to cross a 4-radio set, native takes 2). `radio-qa-21`: a set whose first radio is not rendered cannot be entered by Tab at all (predates this commit, never probed before). Three minors on the redirect heuristic (`-18` shadow roots, `-19` no known origin / iframe / slow thread, `-20` a quick script focus or click misfires) and three improvements (`-22`, `-23`, `-24`). Closed: `-7`, `-12`, `-13`, `-16`; `-8` is closed for the landing and succeeded by `-17`. Open as before: `-9`, `-11` (accepted by Cowork), `-14`, `-15` (accepted for launch).

| Layer | Result |
|---|---|
| 1 Static | **pass.** Typecheck 14/14 (`bun run typecheck --force`). Radio, Field and Checkbox unit tests 280/280 (vitest in `packages/core`, 3 files). Spec, AC front-matter, radio-log-1..9 and the previous qa.md validate (`validate-schemas.mjs`); this file is re-validated below. Tokens `spacing/inline/md` (12) and `spacing/stack/2xs` (2) exist in `tokens.css`. Figma drift: **not re-read** (no Figma tools in this run); `figma.readAt` is 2026-11-09T15:04:22Z and the recording is dated 2026-11-09 with no time, so the two cannot be ordered. |
| 2 Tree and behaviour | **fail** (`-17`, `-21`). Battery Radio 81/81, Field 61/61, Checkbox 80/80; story runtime 187 entries, 0 failures; sr-match 17/17; axe 0 on every story, both modes (in the batteries). Tree sweep of the 13 Radio stories from the root down: identical to run 3 (`ax-tree-and-focus-all-stories-run4.json`); the only change in the file is the Checkbox group legend now reading `Notify me about required` (the Field change in this commit). Keys against native: 19 SAME, 4 DIFF of 23 (S2, S7 are the walk-out of `-17`, S8 is the known R8 case, S18 is `-22`). Forms against native: 22 SAME, 6 DIFF, all known (F9, F19, F21, F22, F24, F28 timing); F1 and F23 are SAME now. Field group: radiogroup with `aria-required=true`, radios `invalid=false`, nothing invalid before submit (`run4-required-aria.txt`); failed submit blocks, shows the browser's text, clears on choice and on reset (`run4-field-reset.txt`). |
| 3 Visual, zoom, reflow | **pass.** `verify-visual.mjs radio` 9/9 clear (no sideways scroll at 1440, 834, 390, 320 or the 200 % width; no running animation under reduced motion). I looked at the overview in light and dark (desktop, tablet, mobile), the focus ring at 200 % and 400 %, and forced colours (below). The six matrix PNGs were re-shot on this tree. |
| 4 Screen reader | **not run (parked, ruling A4).** The redirect fires a focus/blur on the first radio before the last (`-20`); what VoiceOver and NVDA say for that is unknown. |
| 5 Live site | **not run (nothing pushed; no Chrome extension in this run).** |

## The new focus logic against a native set

`shift-tab-focus.mjs` builds the same markup natively and as ds-radio and drives both with real keys: 38 scenarios, trace after every key (focus, checked, focusin sequence). `shift-tab-edges.mjs` covers the timing, shadow-root, iframe and slow-thread cases. Output: `run4-shift-tab-focus.txt`, `run4-shift-tab-edges.txt`. Read the first Shift+Tab (the landing) and the later keys apart, because they behave differently.

**The landing (first Shift+Tab) matches native** with the previous focus on a button after the set: plain set (r3), a disabled last radio or last two (last enabled), a disabled first, a disabled middle, one enabled of three, one radio only, two radios, inside a native `<form>`, two forms with one name, a ds-field group (native: fieldset), a required group with a disabled last, two unchecked sets in a row (each entered at its last), a checked radio (lands on the checked one, SAME as native), RTL page, after a pointer click on the button, after Space/arrows (checked: lands on the checked radio). Tab from before still lands on the first. The arrow keys, Space and wrap-around are unchanged and identical to native, including from the radio the redirect chose (I6, I7: `ArrowDown` r3 to r0 selects it, `ArrowUp` goes back; Space selects).

**Not matching** (ids in brackets):
1. Walking out: Shift+Tab from the redirected radio lands on the first radio (`-17`, major).
2. The set inside a shadow root with the previous focus outside it: no redirect, `compareDocumentPosition` is DISCONNECTED across trees (`-18`).
3. No known previous focus, a different document, or a thread blocked 250 ms: no redirect (`-19`).
4. A script `focus()` or a pointer press on the first radio within 150 ms of a Shift+Tab that landed elsewhere: focus is sent on to the last radio (`-20`). Freshness window answered: yes, it misfires; at 260 ms it does not.
5. A hidden first radio: the set is skipped by Tab; a hidden last radio: the redirect lands nowhere (`-21`).
6. A set split by another control (`a b [button] c d`, T4): native treats it as one group, ds jumps over the button. Edge, not filed.
7. A pointer click on a radio then Shift+Tab (M2) and a shift-click (M4) are SAME as native.

## What was verified from radio-log-9

- **Gap 12 and 2** (`run4-gaps-zoom.txt`): control to label is exactly 12 px and label to description exactly 2 px at 100 %, 200 % and 400 % in light and dark; the focus ring is 3 px plus a 3 px gap, so 6 px clear of the label (was 2). Closed: `radio-qa-12`, `radio-qa-13`. Pictures `run4-gap-zoom{100,200,400}-*.png`: at 400 % the long small label wraps beside the circle, the ring is whole, nothing clipped, 0 px sideways scroll; dark mode ring and text clear. Forced colours (`run4-forced-colors-focus.png`): the ring is kept in a system colour and the checked dot reads; border colours as run 2 (`run4-forced-colors.txt`).
- **value defaults to "on"** (`run4-native-compare-forms.txt`): F1 `a=on | b= | c=v` is SAME as native (a radio with no `value` submits `on`, an explicit empty one submits empty), F23 `.value` `on` SAME. Closed: `radio-qa-7`. The unit test and the built chunk agree; Playground arg and docs text still say empty (`-23`).
- **Shift+Tab landing**: as above; the `radio-qa-8` complaint (lands on a, native on d) is fixed for the first press.
- **radio-qa-16** (removeAttribute clears the name) is fixed: `run4-aria-attributes-remove.txt` `removeAttribute -> prop=null inner=null`; parse time, setAttribute twice, inside a group, the property: all one named radio, no problems (`run4-aria-attributes.txt`). Closed.
- **Nothing regressed in grouping**: restore variants 16/16 restored, new restore cases 6/6 SAME as native, shadow-roots grouping, rename, one-checked-per-set, hit area, host click, target sizes (`run4-restore-variants*.txt`, `run4-shadow-and-restore.txt`, `run4-host-click.txt`, `run4-targets.txt`). The scripts that load the component chunk by file name needed `ds-toaster-*` now (the component code moved chunk); QA scripts patched, no product file touched.

## Looking at the pictures

Overview light and dark, desktop, tablet and mobile: 20 cells, unchecked and checked, hover, the complete double focus ring, disabled, error. The 12 px gap reads comfortably; the ring no longer crowds the first letter. The small and medium rows keep their own text start (the 16 px circle puts small text 4 px left of medium text, by design). Description sits 2 px under the label. Nothing clipped, nothing overlapping, no horizontal scroll. Anti-'AI look' (01 §4): 0 hits. Paths: `artifacts/visual-overview-*.png`, `visual-playground-zoom200.png`, `run4-gap-zoom*.png`.

## Not checked

VoiceOver, NVDA, Firefox, Safari, the live site, the native validation bubble, a fresh Figma read, the Figma/Code Connect suite (not run), the React wrapper at runtime, text spacing (SC 1.4.12), a real touch device, a real headed Chrome (in headed Chrome the first Shift+Tab from the page start goes to the browser UI; headless wraps), key repeat (holding Shift+Tab), `prefers-contrast`, and contrast ratios recomputed (the battery proves the computed colours equal the tokens).

## For the designer

- The landing you asked for works, but it ships with `radio-qa-17`: after landing on the last radio the next Shift+Tab goes up to the first one. The fix is a small state change in the set (the last-focused radio is its stop, as Chromium does). Do not push until it is fixed.
- `-21` (set with a hidden first radio is unreachable by Tab) is older than this change; please confirm it is a major.
- Accept the re-shot visual matrix (gap 12 and 2).
- Still pending as before: `-9`, `-14` (position in set, needs VoiceOver), `-15` (accepted for launch).


# Radio — QA run 3 (change)

Run `2026-11-06T18:10:00Z`, trigger `change`, against the uncommitted tree on top of `e1a0334` (radio-log-5 and -6, field-log-22). Independent of the builder; no component, story, test, spec or token file was touched. Chromium headless (Playwright). The existing `storybook-static` (index.json 12:56, newer than ds-radio.ts 12:55 and ds-field.ts 12:21; the built chunk contains the strip and the `on`/`off` state) was served on QA's own port 6103 and stopped at the end. The root `bun run test`, `@ds/storybook test` and a Storybook rebuild were not run, by rule (unit tests: vitest in `packages/core` for radio, field and checkbox only). **VoiceOver was not run; nothing spoke aloud and the screen was not taken.**

**Verdict: pass-with-improvements.** `radio-qa-3` and `radio-qa-4` are fixed and closed. Both Switch-found fixes work for the cases the builder tested. New: `radio-qa-16` (minor bug): removing an aria attribute that the strip has already taken off the host does not remove the label. Open as before: `-7` to `-9`, `-11` to `-15`.

| Layer | Result |
|---|---|
| 1 Static | **pass.** Typecheck 14/14 (turbo `--force`). Radio, Field, Checkbox unit tests 271/271 (3 files). Spec, AC front-matter, radio-log-1..6 and this file validate (`validate-schemas.mjs`). Figma drift: not re-read (no Figma change in this run). |
| 2 Tree and behaviour | **pass.** Battery Radio 79/79, Field 61/61, Checkbox 79/79; story runtime 145 entries, 0 failures; axe 0 on the 13 Radio stories, both modes (in the battery). Tree sweep of 13 Radio stories plus Field Group from the root down: identical to run 2 line by line (`ax-tree-and-focus-all-stories-run3.json` against `-run2.json`); the same two flagged lines as in run 2 (the Checkbox group story and the form story count buttons and checkboxes, as in run 1). Keys against native: 20 SAME, 3 DIFF (S2, S7, S8, all `-8`), identical to run 2. |
| 3 Visual | **not re-run.** No style or markup change; run 1 matrix and the run 2 forced-colours close-up stand. |
| 4 Screen reader | **not run (parked, ruling A4).** |
| 5 Live site | **not run (not deployed).** |

**Fix 1: aria attributes not mirrored twice (switch-qa-1).** `run3-aria-attributes.txt`, real AX tree from the root, `ax-tree.mjs` problems list empty in every case:
1. Parse time `aria-label="Spoken A" aria-description="Described A" aria-required="true"`: tree `radio|Spoken A|Described A|focusable=true` then `radio|Visible B`; host attributes all null; inner input has all three; the host property reads `Spoken A`.
2. `setAttribute` after mount, and a second `setAttribute` with a new value: `Spoken late|Late description`, then `Spoken changed|Late description`. The order-independent strip catches the second set (the callback of the removal is ignored by name, not by count).
3. Inside `<ds-field group required>`: `radiogroup|Delivery|Pick one`, `radio|Spoken A|Described A`, `radio|Visible B`; no extra named node.
4. The `ariaLabel` property still names it once.
5. **Removed: fails, see `radio-qa-16`.**

**Fix 2: Back keeps an unchecked radio unchecked (switch-qa-3).** Real Back navigation, no-store page, native as the baseline.
- `restore-variants.mjs` (all eight cases, picking c and picking a, each with none, first, middle or last pre-checked): native 8 restored, ds 8 restored (`run3-restore-variants.txt`). Run 2 failed two of them (pick a with b or c pre-checked); now `afterBack=100` in both. `radio-qa-3` is closed.
- New cases (`restore-variants-run3.mjs`, `run3-restore-new-cases.txt`), all SAME as native: a set with none checked, nothing touched, stays `00000`; **pre-checked a, script unchecks it (none checked), Back: stays `00000`** (the case the 'off' state exists for); none pre-checked, user picks b, script unchecks b, Back: `00000`; two sets, user picks c and y, Back: `g=c&h=y`; pre-checked a, user picks b, reload: both return to a (native also, a reload does not keep the pick); pick b, Back, pick c, Back again: `g=c`.
- `radio-qa-4`: native-compare F13 (rename a checked radio into a set that has one) is now SAME as native (`[001] g=c`). Forms: 19 SAME, 9 DIFF, all known (F1, F9 reset, F19, F21, F22, F23, F24, F25 and timing F28).

**Field items (field-qa-37, -39), confirmed from the Radio side.**
- `-37`: with a detached named probe, Chromium's text and the carried Error are the same string; to prove it is the browser's text and not the English fallback I replaced the engine's message for named required radios before the page ran, and the Error line read that text (`run3-field-probe-and-role.txt`: `Delivery* Seleccione una de estas opciones (stub)`). Fixed.
- `-39`: a required group of two checkboxes starts `role=null`; appending a ds-radio gives `role=radiogroup aria-required=true` after 500 ms with no manual update; removing it returns to `role=null aria-required=null`. Fixed, both modes. Field's own `radio8.mjs` against my port: 124 pass, 2 fail; both failures are the script's check that a nameless Chromium probe returns text, which is exactly the behaviour field-log-22 stopped depending on (the check is stale, not the component).

**Not checked.** VoiceOver, NVDA, Firefox, Safari, position in set (`-14`), the live site, a fresh Figma read, the React wrapper at runtime (`radio-qa-16` is expected there but not run), 400 % zoom, text spacing, touch. The visual matrix was not re-shot.

**For the designer.** Nothing new to decide. Pending from before: `-7`, `-8`, `-12`, `-13`, accept the visual matrix, and whether `-15` needs a second step for invalid in High Contrast.

# Radio — QA run 2 (change)

Run `2026-11-06T17:20:00Z`, trigger `change`, against the uncommitted tree on top of `fcf48e6` (radio-log-3). Independent of the builder; no component, story, test, spec or token file was touched. Chromium headless (Playwright). The existing `storybook-static` (index.json 12:07, newer than ds-radio.ts 12:04 and ds-field.ts 12:05) was served on QA's own port 6102 and stopped at the end. The root `bun run test`, `@ds/storybook test` and a Storybook rebuild were not run, by rule. **VoiceOver was not run; nothing spoke aloud and the screen was not taken.**

**Verdict: pass-with-improvements.** Both majors are fixed. Resolved: `radio-qa-1`, `-2`, `-5`, `-6`, `-10`. Not fully resolved: `-3` (one failing pair traded for another: picking the first radio loses the choice when a later radio was pre-checked) and `-4` (rename into a checked set still leaves two checked). New: `-15` (improvement). Still open as the builder said: `-7` to `-9`, `-11` to `-14`.

| Layer | Result |
|---|---|
| 1 Static | **pass.** Typecheck 14/14 forced. Radio, Field and Checkbox unit tests 264/264 (vitest in `packages/core`, alone; Radio 71). Figma suite 47/47. Spec, AC front-matter, radio-log-1..3 and this file validate. |
| 2 Tree and behaviour | **pass.** Battery Radio 78/78, Field 61/61, Checkbox 78/78; story runtime 130 entries, 0 failures; axe 0 on 13 Radio stories, 14 Field and 16 Checkbox stories, both modes (inside the batteries). Tree sweep of the 13 Radio stories from the root down (`ax-tree-and-focus-all-stories.json`; run 1 kept as `-run1.json`): one focusable named radio per control, no ancestor repeating a name or description, nothing invalid early; groups are now `radiogroup|Delivery speed|<message>`; the Checkbox Field Group story is still a plain `group` (the two flagged lines are my counting of buttons and checkboxes, as in run 1). |
| 3 Visual | **not re-run** except the forced-colours close-up (no visual change outside the new media block); run 1 matrix stands. |
| 4 Screen reader | **not run (parked, ruling A4).** |
| 5 Live site | **not run (not deployed).** |

**Resolved, with evidence.**
- `radio-qa-1` (forced colours): `run2-forced-colors.txt`, `forced-colors-closeup-active.png`. Unchecked border rgb(0,0,0) no dot; checked border and dot rgba(5,0,73,0.8) (Highlight); disabled unchecked border rgb(96,0,0), disabled checked border and dot rgb(96,0,0). Checked and unchecked, and disabled and enabled, are now visibly different; I looked at the picture. Not-forced values still equal the tokens. Residual: `radio-qa-15`.
- `radio-qa-2` (required): `run2-required-aria.txt`. The fieldset is `role=radiogroup`, `aria-required=true`; tree `radiogroup "Delivery speed" invalid=false required=true`, radios `invalid=false`, nothing invalid before submit. The checkbox group stays a plain `group` (Checkbox battery 78/78, tree sweep).
- `radio-qa-5` (hidden radio): `run2-native-compare-keys.txt` S13 is now SAME as native (ArrowDown goes to c, focus 2, then wraps to a). The remaining keys DIFFs are S2, S7, S8 (`-8`, by design).
- `radio-qa-6`: AC radio-a11y-3 reads label-less 24 x 24, labelled sm row 20 on desktop, 44 below 1280; `run2-targets.txt` matches (sm 74x20 at 1400, extender 44 at 834 and 390).
- `radio-qa-10`: `run2-field-side.txt` D: after `b checked from code` the group is no longer invalid, message back to 'Choose one.', radios clear, second submit passes. A user choice and a form reset still clear it (`run2-field-reset.txt`).

**Not resolved.**
- `radio-qa-3`: `run2-restore-variants.txt`. Picking c restores in all four pre-checked variants now (was 2 of 4 failing). But picking a with b or c pre-checked in the markup: `afterBack=010` and `afterBack=001`, NOT RESTORED (run 1 restored these). Native restores all eight. The fix reordered the failure. `shadow-and-restore.mjs` (restore with a pre-checked) passes.
- `radio-qa-4`: F9 (markup, last wins) is fixed, submit g=c as native. F13 (rename a checked radio into a set that has one) still gives `[101] g=a&g=c`.

**Regression check.** Field 61/61, Checkbox 78/78 batteries; Radio and Checkbox required-group flows, reset and the one-set-per-name cases unchanged in `run2-native-compare-forms.txt` (18 SAME; 11 DIFFs, all known: F1 `-7`, F9 reset and F13 `-4`, F19, F21, F22, F23, F24, F25 `-9`, F28 timing noise only).

**Not checked.** As in run 1: VoiceOver, NVDA, Firefox, Safari, position in set (`-14`), the live site, a fresh Figma read, the native bubble, the React wrapper at runtime, 400 % zoom, text spacing, a real touch device; the visual matrix was not re-shot.

**For the designer.** Same rulings as run 1 (`-7`, `-8`, `-12`, `-13`) plus: accept the visual matrix; whether `-15` needs a second step for invalid in High Contrast.


# Radio — QA run 1 (build)

Run `2026-11-06T17:00:46Z`, trigger `build`, against the uncommitted tree on top of `fcf48e6` (radio-log-1). Independent of the builder; no component, story, test, spec or token file was touched. Chromium headless (Playwright). The existing `storybook-static` (index.json 11:42, newer than every changed source) was served on QA's own port 6102 and stopped at the end. Neither the root `bun run test` nor `@ds/storybook test` nor a Storybook rebuild was run, by rule. **VoiceOver was not run; nothing spoke aloud and the screen was not taken.**

**Verdict: fail.** Two major bugs: the selected radio disappears in forced-colors mode (`radio-qa-1`) and a required radio set is not exposed as required to assistive technology (`radio-qa-2`, in `ds-field.ts`). Four minor bugs (`-3` to `-6`) and eight improvements (`-7` to `-14`).

## Layers

| Layer | Result |
|---|---|
| 1 Static | **pass.** `bun run typecheck --force` 14/14. Radio unit tests 65/65, plus Field and Checkbox (257 together) run on their own with vitest in `packages/core`. Figma suite (Code Connect, drift) 47/47. `radio.spec.json`, the `.ac.md` front-matter and `radio-log-1` validate against their schemas (`qa-scripts/validate-schemas.mjs`); this file validates too. Every `testable: true` AC has a `describe` with its id (21 of 21); the two manual ones without a describe are a11y-2 and cnt-1 (int-4 and int-5 have one as well). Figma drift not re-checked: `figma.readAt` is 2026-11-06T16:36:13Z and the recording is dated 2026-11-06 (same day, no time); I did not re-read Figma. |
| 2 Tree and behaviour | **pass for the battery, with findings from my own probes.** `verify-radio-browser.mjs` 76/76, `verify-story-runtime.mjs` 130 entries 0 failures; axe 0 on 13 stories in light and dark (inside the battery). My tree sweep of the 13 Radio stories from the root down (`ax-tree-and-focus-all-stories.json`): one focusable named radio per control, no ancestor repeating a name or description, name = label alone, description separate, nothing invalid before its state; groups are `group` named by the legend with the message as description; the In A Group story has three tab stops for three sets. (The sweep's two 'problems' lines are my counting: In A Form includes two buttons, and the Checkbox Field Group story is not a Radio story.) |
| 3 Visual, zoom, reflow | **pass for layout, with visual findings.** `verify-visual.mjs radio` 9/9 clear: 0 px sideways scroll at 1440, 834, 390, at 320 and at the 200 % equivalent, no running animation under reduced motion. I looked at every capture (below). |
| 4 Screen reader | **not run (parked, ruling A4).** |
| 5 Live site | **not run (not deployed).** |

## Does ds-radio match a native radio group?

I built the same set natively and as ds-radio and drove both with real keys and clicks in Chromium (`qa-scripts/native-compare-keys.mjs`: 23 scenarios; `native-compare-forms.mjs`: 28; `shadow-and-restore.mjs`, `restore-variants.mjs`). Traces side by side are in `artifacts/native-compare-*.txt`.

**Identical to native** (same checked state, same focus, same events after every step): Tab into an unchecked set (first radio) and into a checked one (the checked radio); Tab out; Shift+Tab back to the checked radio; ArrowDown/Right/Up/Left with wrap-around, from unchecked and from checked; Space on an unchecked radio selects, on a checked one does nothing; Enter does nothing; Alt/Ctrl/Meta plus arrow do nothing while Shift plus arrow moves (both); Home, End, PageDown do nothing; disabled radios skipped by arrows, an all-disabled-but-one set, a single radio; right-to-left mirroring; click on the label text and on the circle; a click on the checked radio changes nothing and fires nothing; the set is one tab stop and a click moves it; one `change` per selection on the newly checked radio only. Forms: submission of the checked radio, nothing for unchecked, disabled and unnamed ones; reset back to the written defaults (and none when none was written); `setCustomValidity` blocks and clears; radios in different forms with one name are separate sets, radios with no form form one set apart from the form's; the `form` attribute; moving radios between forms; removing the checked radio (none checked, Tab lands on the first); appending a checked radio to a set (it wins); `checked` set from code clears the rest with no event; renaming an unchecked radio into a set; renaming a checked radio out of its set; two shadow roots: separate sets exactly as native, and a set wholly inside one shadow root groups and roves like native. 300 radios in 30 sets mount and select in about 40 ms each way.

**Differences found** (ids in brackets):
1. Hidden radio in a set: arrows select it while focus stays (`radio-qa-5`).
2. Two checked in one set after a rename into a checked set, and first-wins instead of last-wins for two `checked` attributes in markup (`radio-qa-4`).
3. History restore loses the user's choice when another radio is pre-checked (`radio-qa-3`).
4. No `value` submits an empty string, native submits `on` (`radio-qa-7`).
5. Shift+Tab into an unchecked set lands on the first radio, native on the last; a checked-and-disabled radio is a tab stop in ds (R8, by design) and skipped natively (`radio-qa-8`).
6. `host.click()` does nothing, `required` attribute ignored (by design), `fieldset[disabled]` ignored, `RadioNodeList.value` empty (`radio-qa-9`).
7. Not comparable in this run: position in set ('2 of 3') for assistive technology (`radio-qa-14`).

**The decision itself (ds-radio does the grouping): sound.** Native radios in separate shadow roots really do not group, and ds-radio now reproduces the platform in every ordinary case; the rest are edge cases above, none needing another approach. It also keeps the native input inside, so the rest of the platform behaviour (focus ring, Space, form value) is inherited. One consequence to know: in two shadow roots the two sets stay separate, as native, so a Lit app that renders radios of one name from two components gets two sets.

## Other decisions judged

- **Circle fill and border transition** (block silent, flagged motion-undefined): fine. `duration/fast` with `easing/standard`, the same as Checkbox, Input and Button; the battery shows 0.12 s normally and 0 s under reduced motion; the dot has no animation of its own. A captured mid-transition frame (`rtl-light.png`, taken right after an arrow key) shows the outgoing and incoming fills fading together, which reads clearly. Awaiting the designer's tick.
- **2 px label-to-description gap, 0 in code:** confirmed, no semantic spacing token is 2 px (`radio-qa-13`). Reads tight, not wrong.
- **Accessible name = label alone (aria-labelledby):** correct in the tree: `radio|Standard · 5–7 days|Free on orders over $50.`, the description is the description, the host carries no ARIA; an `aria-label` replaces the name.
- **Field side:** a radio set in a ds-field group is `group|<legend>|<message>` with named radios (`field-side.txt`, `required-aria.txt`). Required: an empty submit is blocked, the group shows the browser's own text 'Please select one of these options.', every radio gets `aria-invalid`, focus lands on the first enabled radio (also when the first is disabled: it lands on the second and the disabled one carries nothing); no browser popup appeared (`invalid` is handled in ds-field and no dialog opened; the native bubble itself cannot be seen headless); an arrow-key or Space choice clears the error and puts the helper text back; a form reset clears it; the carrier moves if the first radio is removed; a single radio in a field is a group of one; the same explicit name in two fields is one set (as native), unnamed radios in two fields get two generated names and stay separate. Gaps: the set is not exposed as required (`radio-qa-2`), a code-set choice leaves the error up (`radio-qa-10`).
- **Regression of the Field change:** none found. Field battery 61/61, Checkbox 77/77, Input 56/56, Textarea 73/73, Select 60/60, Button 85/85 (`regression-*-battery.txt`); checkbox group behaviour (the other half of the rewritten `applyGroupValidity`) is covered by the Checkbox battery.

## Looking at the pictures

Overview, light and dark, desktop, tablet, mobile: 20 cells (10 per size), captioned. Unchecked and checked read clearly; hover darker and checked-hover darker blue; the focus ring is a complete double ring in both modes; disabled is dim with a lighter dot; error is red only when unchecked, a checked error radio shows the normal fill, as specified; mobile is one column, tablet three. In A Group: legend, three options, the second set red with the icon and message, the small set follows the field. In A Form dark mobile: the failed-submit state with the first radio focused and the browser's text in the message. Long Label and the 320 px and 200 % zoom captures: the label wraps beside the circle, nothing clipped or overlapping, no sideways scroll. RTL (`rtl-light.png`): circle on the right, text and description right-aligned, asterisk on the left of the legend, ring complete. Forced colours: `radio-qa-1`. Ring clearance: `radio-qa-12`. Anti-'AI look' (01 §4): 0 hits (flat, no gradient, glow, glass, emoji or decorative motion).

## Not checked

VoiceOver (Safari and Chrome), NVDA, Firefox, Safari (parked or platform), and with them position-in-set announcement; the live site; the spec and the drawing against a fresh read of the Figma block (no Figma read in this run); the native validation bubble itself (headless); the React wrapper at runtime (types and build only); text-spacing override (SC 1.4.12) and 400 % zoom; a real touch device; contrast ratios (the battery proves the computed colours equal the tokens; I did not recompute the ratios); radios inside a `ds-field` whose controls are added from a framework after first render beyond the cases listed.

## For the designer

- Accept or reopen the visual matrix (20 cells, light and dark, three devices): `artifacts/visual-overview-*.png`.
- Rule on: the motion line, the 2 px description gap (`-13`, also closes `checkbox-qa-8`), the ring-to-label gap (`-12`), `value` defaulting to `on` (`-7`), the Shift+Tab landing (`-8`), and forced colours for the whole system (`-1` needs at least the dot).
- The two majors (`-1`, `-2`) block the push; both are small fixes.
