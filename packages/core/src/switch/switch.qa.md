---
component: switch
specVersion: 0.2.0
run: "2026-12-23T18:45:00Z"
trigger: change
verdict: pass-with-improvements
automated:
  tests: 342/342
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
  codeConnect: pass
manual: [screen-reader, visual-matrix]
aiLook: { hits: 0, verdict: pass, codes: [] }
dod: [C8, C13, C14, C15, C16, C18, C19, C20, C22, C23, C24, C26, C27, C28, C31, C32, C33]
artifacts:
  - packages/core/src/switch/artifacts/battery-chromium-run3.txt
  - packages/core/src/switch/artifacts/story-runtime-run3.txt
  - packages/core/src/switch/artifacts/unit-tests-run3.txt
  - packages/core/src/switch/artifacts/run3-probes.txt
  - packages/core/src/switch/artifacts/run3-visual.txt
  - packages/core/src/switch/artifacts/run3-overview-light-desktop.png
  - packages/core/src/switch/artifacts/run3-overview-light-tablet.png
  - packages/core/src/switch/artifacts/run3-overview-light-mobile.png
  - packages/core/src/switch/artifacts/run3-overview-dark-desktop.png
  - packages/core/src/switch/artifacts/run3-overview-dark-tablet.png
  - packages/core/src/switch/artifacts/run3-overview-dark-mobile.png
  - packages/core/src/switch/artifacts/run3-playground-320.png
  - packages/core/src/switch/artifacts/qa-scripts/run3.mjs
  - packages/core/src/switch/artifacts/qa-scripts/shots3.mjs
  - packages/core/src/switch/artifacts/ax-tree-and-focus-all-stories.json
  - packages/core/src/switch/artifacts/axe-compositions.txt
  - packages/core/src/switch/artifacts/battery-chromium.txt
  - packages/core/src/switch/artifacts/contrast.txt
  - packages/core/src/switch/artifacts/field.txt
  - packages/core/src/switch/artifacts/figma-tests.txt
  - packages/core/src/switch/artifacts/figma-widths.txt
  - packages/core/src/switch/artifacts/focus-ring-closeup-off-dark.png
  - packages/core/src/switch/artifacts/focus-ring-closeup-off-light.png
  - packages/core/src/switch/artifacts/focus-ring-closeup-sm-on-dark.png
  - packages/core/src/switch/artifacts/focus-ring-closeup-sm-on-light.png
  - packages/core/src/switch/artifacts/font-gap.txt
  - packages/core/src/switch/artifacts/forced-dark-all-states.png
  - packages/core/src/switch/artifacts/forced-dark-focus-disabled.png
  - packages/core/src/switch/artifacts/forced-dark-focus-off.png
  - packages/core/src/switch/artifacts/forced-dark-focus-on.png
  - packages/core/src/switch/artifacts/forced-light-all-states.png
  - packages/core/src/switch/artifacts/forced-light-focus-disabled.png
  - packages/core/src/switch/artifacts/forced-light-focus-off.png
  - packages/core/src/switch/artifacts/forced-light-focus-on.png
  - packages/core/src/switch/artifacts/geometry.txt
  - packages/core/src/switch/artifacts/host-aria-label.txt
  - packages/core/src/switch/artifacts/hover-closeup-dark.png
  - packages/core/src/switch/artifacts/hover-closeup-light.png
  - packages/core/src/switch/artifacts/hover-hit-restore.txt
  - packages/core/src/switch/artifacts/keys-form.txt
  - packages/core/src/switch/artifacts/label-start-320.png
  - packages/core/src/switch/artifacts/link-table.txt
  - packages/core/src/switch/artifacts/long-label-320.png
  - packages/core/src/switch/artifacts/long-label-zoom200.png
  - packages/core/src/switch/artifacts/normal-dark-all-states.png
  - packages/core/src/switch/artifacts/normal-light-all-states.png
  - packages/core/src/switch/artifacts/overlap.txt
  - packages/core/src/switch/artifacts/rtl-dark.png
  - packages/core/src/switch/artifacts/rtl-light.png
  - packages/core/src/switch/artifacts/schemas.txt
  - packages/core/src/switch/artifacts/settings-list-320.png
  - packages/core/src/switch/artifacts/settings-list-zoom200.png
  - packages/core/src/switch/artifacts/story-runtime.txt
  - packages/core/src/switch/artifacts/tree.txt
  - packages/core/src/switch/artifacts/unit-tests.txt
  - packages/core/src/switch/artifacts/visual-overview-dark-desktop.png
  - packages/core/src/switch/artifacts/visual-overview-dark-mobile.png
  - packages/core/src/switch/artifacts/visual-overview-dark-tablet.png
  - packages/core/src/switch/artifacts/visual-overview-light-desktop.png
  - packages/core/src/switch/artifacts/visual-overview-light-mobile.png
  - packages/core/src/switch/artifacts/visual-overview-light-tablet.png
  - packages/core/src/switch/artifacts/visual-overview-reduced-motion.png
  - packages/core/src/switch/artifacts/visual-playground-320.png
  - packages/core/src/switch/artifacts/visual-playground-zoom200.png
  - packages/core/src/switch/artifacts/visual-summary.json
  - packages/core/src/switch/artifacts/with-description-320-dark.png
  - packages/core/src/switch/artifacts/qa-scripts/axe-compositions.mjs
  - packages/core/src/switch/artifacts/qa-scripts/closeups.mjs
  - packages/core/src/switch/artifacts/qa-scripts/contrast.mjs
  - packages/core/src/switch/artifacts/qa-scripts/field.mjs
  - packages/core/src/switch/artifacts/qa-scripts/figma-widths.mjs
  - packages/core/src/switch/artifacts/qa-scripts/font-gap.mjs
  - packages/core/src/switch/artifacts/qa-scripts/geometry.mjs
  - packages/core/src/switch/artifacts/qa-scripts/host-aria-label.mjs
  - packages/core/src/switch/artifacts/qa-scripts/hover-hit-restore.mjs
  - packages/core/src/switch/artifacts/qa-scripts/keys-form.mjs
  - packages/core/src/switch/artifacts/qa-scripts/link-table.mjs
  - packages/core/src/switch/artifacts/qa-scripts/overlap.mjs
  - packages/core/src/switch/artifacts/qa-scripts/shots.mjs
  - packages/core/src/switch/artifacts/qa-scripts/tree-keys.mjs
  - packages/core/src/switch/artifacts/qa-scripts/validate-schemas.mjs
  - packages/core/src/switch/artifacts/rerun2-probes.txt
  - packages/core/src/switch/artifacts/battery-chromium-run2.txt
  - packages/core/src/switch/artifacts/tree-run2.txt
  - packages/core/src/switch/artifacts/tree-run2-stdout.txt
  - packages/core/src/switch/artifacts/ax-tree-and-focus-all-stories-run2.json
  - packages/core/src/switch/artifacts/axe-compositions-run2.txt
  - packages/core/src/switch/artifacts/unit-tests-run2.txt
  - packages/core/src/switch/artifacts/run2-overview-light-desktop.png
  - packages/core/src/switch/artifacts/qa-scripts/rerun2-probes.mjs
  - packages/core/src/switch/artifacts/qa-scripts/rerun2-shot.mjs
findings:
  - id: switch-qa-6
    type: improvement
    category: a11y
    source: "SC 1.4.1 Use of Color · judgement (forced colours) · checkbox-qa-10"
    link: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
    where: { story: Disabled, mode: dark, device: desktop }
    observed: "With forced-colors: active the track and thumb are right in all 8 states (off outlined with a ButtonText thumb, on Highlight with a HighlightText thumb, disabled GrayText, disabled on GrayText fill with a Canvas thumb; forced-light-all-states.png, forced-dark-all-states.png, battery check) and the focus ring stays drawn on a disabled switch (forced-dark-focus-disabled.png). The label of a disabled switch keeps CanvasText: 'Disabled off' and 'Disabled on' read like every other label, only the track says disabled (the log says forced colours were built in from the start after the Checkbox finding; this residue is the same one)."
    expected: "A disabled row reads as disabled in its label too (GrayText)."
    fix: "Inside the forced-colors block add `.root.is-disabled .label, .root.is-disabled .description { color: GrayText; }`. Optional; a designer call across Checkbox, Radio and Switch."
  - id: switch-qa-7
    type: improvement
    category: visual
    source: "judgement · 01 §4 · SC 2.4.11 · checkbox-qa-6"
    where: { story: Focus, mode: dark, device: desktop }
    observed: "The ring is 3 px wide with a 3 px gap, so it reaches 6 px from the track. Run 2: the track-to-label gap is now 12 (switch-qa-5 fixed), which leaves 6 px between ring and label (artifacts/run2-overview-light-desktop.png, ring clear of the text at both sizes); run 1 had 2 px. What stays: the ring is cut by a parent with overflow hidden and no padding (as for Checkbox)."
    expected: "A ring that is not clipped by ordinary layouts."
    fix: "Note in switch.mdx that the ring is drawn 6 px outside the track and parents need that room (designer judgement, F13a)."
  - id: switch-qa-8
    type: improvement
    category: responsive
    source: "SC 2.5.8 Target Size · 05 F28 · judgement · checkbox-qa-4"
    where: { story: Settings List, mode: light, device: mobile }
    observed: "At 390 px the 44 extenders of two stacked 24 px rows 16 px apart overlap by 4 px; the lower row wins from 5 px below the upper row (elementFromPoint at x+20: y 104 to 108 upper, 109 onward lower; artifacts/overlap.txt). Two 20 px sm rows 20 px apart: 8 px below the upper row already belongs to the lower one (hover-hit-restore.txt, block 3). A tap there toggles the neighbour; in Settings List the neighbour of 'Email notifications' is the disabled 'Sounds', so the tap does nothing."
    expected: "A tap on a row toggles that row, or the split falls at the middle of the gap."
    fix: "Clamp the extender to half the space to the neighbour, or document that stacked rows need at least 20 px between them."
  - id: switch-qa-9
    type: improvement
    category: a11y
    source: "SC 1.3.1 · switch-log-1 decision 5 (ds-field does not mark a switch) · AC switch-int-7"
    where: { story: In A Form, file: "packages/core/src/field/ds-field.ts:wire" }
    observed: "A single switch in a ds-field (artifacts/field.txt). (a) `required` on the field sets `required=\"\"` and `aria-required=\"true\"` on the switch host and shows the asterisk, although the log says the field does not mark a switch; the inner switch exposes no required state (req undefined), so the attribute is only noise on a generic host. (b) The switch's own description is replaced by the field message: `<ds-field label=\"Privacy\"><ds-switch label=\"Share data\" description=\"Helps us improve.\">` gives `switch|Share data|Helper text` (the field's default message), and the inner input carries both aria-describedby=description and aria-description=Helper text. Name stays the label alone, one focusable node, no invalid exposed (checks pass)."
    expected: "A switch inside a field is not marked required (nothing to require), and keeps its own description or the docs say which wins."
    fix: "ds-field: skip `required`/`aria-required` for ds-switch (add it to the set with the SELF_LABELLED exception), and document in switch.mdx that a switch should not carry its own description inside a field with a message."
  - id: switch-qa-10
    type: improvement
    category: rule
    source: "rule C19 · AC switch-a11y-4 · SC 2.5.8 · checkbox-qa-9"
    where: { file: "packages/core/src/switch/switch.test.ts:431" }
    observed: "switch-a11y-4 states the sm track is 32 by 20 (under 24) and relies on the SC 2.5.8 spacing exception; its unit test asserts CSS strings only and nothing asserts the spacing the exception depends on. My measurement agrees with the AC: label-less sm 32 x 20 at 1400, 834 and 390 px, labelled sm row 20 tall at 1400 and extender 44 below 1280 (artifacts/geometry.txt, items 1 and 2)."
    expected: "The numbers an AC states are asserted, so a change fails by criterion id."
    fix: "Add to the battery: label-less sm track 32 x 20 at 1400; labelled sm row 20 at 1400 and 44 at 834; two stacked sm rows in a settings list keep a centre pitch of at least 24."
    ac: [switch-a11y-4]
  - id: switch-qa-11
    type: improvement
    category: ux
    source: "judgement · switch-log-3 (the value stays in the property after the attribute is stripped) · SC 4.1.2 Name, Role, Value (a name must not go stale)"
    where: { story: Hidden Label, mode: light, device: desktop, file: "packages/core/src/switch/ds-switch.ts:attributeChangedCallback" }
    observed: "After the fix the host never keeps `aria-label` or `aria-description`, so removing the attribute is a no-op: `createElement`, `setAttribute('aria-label','React style')`, append, then `removeAttribute('aria-label')` leaves `switch|React style|Rdesc` and the property still `React style` (artifacts/rerun2-probes.txt A7). A framework that drops the prop on a re-render (React with `aria-label={undefined}`) removes the attribute and so leaves the old name. Changing the value (A8) and setting the property (A11) work."
    expected: "Dropping the attribute clears the name, or the docs say that clearing needs `el.ariaLabel = null`."
    fix: "Either keep the attribute on the host with the value mirrored and remove it only when the browser exposes it (not possible without the generic node), or document in switch.mdx and the React wrapper that a name is cleared with the property. Edge case; no AC covers it."
---

# Switch — QA run 3 (change)

Run `2026-12-23`, trigger `change`, covering switch-log-5 (switch-qa-11 fix), -6 (gap, hover track) and -7 (2026-11-26, `ariaDescribedByElements` / `ariaLabelledByElements` forwarding). Independent of the builder; no component file was touched. Headless Chromium on a static Storybook served on QA's own port 6112 (stopped). **VoiceOver was not run; nothing spoke aloud.** Run 1 and 2 artefacts from the earlier runs are no longer on disk; run 3's carry `run3` in the name.

**Verdict: pass-with-improvements.** No new finding. `switch-qa-11` is fixed (switch-log-5; probe `afterRemove: null`). `switch-qa-6` to `-10` stay open as improvements, none re-examined beyond what the sweeps touched.

| Layer | Result |
|---|---|
| 1 Static | **pass** for Switch. `bun run typecheck` and `bun run build` green (15/15, 8/8). Core unit tests for Switch, Checkbox, Radio, Field 342/342. Tokens test passes when run alone. The root `bun run test --force` did not finish cleanly: the first run printed 5674 token "not declared" failures while the build was still writing dist (not reproduced, tokens test passes alone: 0 failures, dist up to date), and the second run's storybook step hit ERR_CONNECTION_REFUSED on 6007 for every story, so it is an environment/server-lifecycle failure I did not chase; I ran the Switch battery and story-runtime myself against a static build instead. Spec, AC and mini-log schema validation: see the run line below. Figma drift: `figma.readAt` 2026-11-09 is older than the recording 2026-12-22, no drift; no Figma tools were used. |
| 2 Tree and behaviour | **pass**. Battery 58/58 (includes axe with contrast on 14 stories, both themes, 0 violations). Story runtime 286 entries, 0 failures. Full-tree sweep of 14 stories, both modes (`run3-probes.txt`): one `switch` per control, focusable named nodes equal the switches (In A Form: 2 switches plus Save and Reset), no host `aria-*`, nothing invalid, no ancestor repeat, console 0 errors. Keys: Space toggles, Enter toggles, Shift+Enter and Ctrl+Enter do nothing, held Enter toggles once; Tab path recorded per story. |
| aria-refs (log-7) | **pass**. On With Description, `ariaDescribedByElements=[extra]` gives the native input both refs (own description, then the extra); `ariaLabelledByElements` likewise; tree `switch|Dark mode Extra name|Applies to this device only. Extra hint`, one node, no problems; host keeps no attributes. |
| 3 Visual | **pass**. Overview light and dark at desktop, tablet, mobile looked at (dark desktop, light mobile viewed): 32 cells, states distinct, labels legible, focus ring clear of the label, label-start rows right-aligned, no clipping or overlap, scrollWidth equals clientWidth in all six. Playground at 320 px: no horizontal scroll. Reduced motion: 0 running animations, thumb transition 0s. Anti-AI look: 0 hits. Limit: my 200 % capture (`settings-list-zoom200`) was over-scaled (CSS zoom 2 plus page scale 2, ~4x) and shows only clipped large text, so it proves nothing; the 200 % check relies on the CSS-zoom scrollWidth equal to clientWidth (700/700) and on run 1's captures, which are gone. Re-shoot with a real browser zoom if wanted. |
| 4 Screen reader | **not run (Linux; VoiceOver/Guidepup is macOS only)**. |
| 5 Live site | **not run (no chrome tools used; not checked whether the deploy for this commit is green)**. |

**Manual.** `screen-reader`, `visual-matrix` (designer glance; the label-to-description gap moved to 2 px in switch-log-6, so the matrix is new), live site.

# Switch — QA run 2 (change)

Run `2026-11-06T18:04:14Z`, trigger `change`, against the uncommitted tree on top of `e1a0334` (switch-log-3, the fixes for run 1). Independent of the builder; no component file was touched. Chromium headless only. The existing `storybook-static` was served on QA's own port 6102 (stopped at the end); no Storybook rebuild, no root `bun run test`. **VoiceOver was not run; nothing spoke aloud.** Run 1's artefacts are kept; run 2's carry `run2` in the name.

**Verdict: pass-with-improvements.** `switch-qa-1` to `-5` are resolved. `-6` to `-10` are open as the builder said. One new improvement, `-11`. No bug, no blocker, no major.

| Layer | Result |
|---|---|
| 1 Static | **pass** for what ran: Switch, Checkbox and Radio unit tests 204/204 (vitest in `packages/core`, alone; Switch 53), `tsc --noEmit` clean for core and react. Spec, AC and mini-log schemas were validated in run 1 and not re-run beyond the log shape; Figma drift read: not run (no Figma tools in this run). |
| 2 Tree and behaviour | **pass**. Battery 57/57, story runtime 145 entries 0 failures, 14-story tree sweep: one `switch` per control, no ARIA on any host, nothing invalid, console clean (the sweep's "4 focusable, expected 2" on In A Form is its own counter missing the two `ds-button`s, as in run 1: two switches and two buttons). axe 0 on 14 stories (battery, light and dark); compositions only `page-has-heading-one`, the fixture page having no h1, as in run 1. |
| 3 Visual | **pass** for what was re-looked at: Overview light desktop, the 12 px gap reads right and the focus ring no longer crowds the label at sm (`run2-overview-light-desktop.png`). The 32-cell matrix from run 1 was not re-shot; it is the designer's to accept (the label moved 4 px). |
| 4 Screen reader | **not run (parked, ruling A4).** |
| 5 Live site | **not run (not deployed).** |

**Resolved, with evidence (artifacts/rerun2-probes.txt).**

- `switch-qa-1`: attribute in markup (A1), aria-description (A2), label plus aria-label plus description (A3), property form (A4), `setAttribute` after mount (A5), `createElement` plus `setAttribute` plus append, React-style (A6), value changed (A8), toggled on and off (A9, A10), attributes present before the element is upgraded (A12), inside a `ds-field` (A14): every time one `switch|name|description|focusable=true`, no problems from the single-announcement rule, host `aria-*` attributes empty, the native input carrying the name. Previously `generic|Sound effects` sat above the switch. New residue only as `-11`.
- `switch-qa-2`: real held Enter, 4 keydowns with `repeat` flags `[false,true,true,true]`: one `ds-change`, ends on; six keydowns the same; the next single Enter toggles once more. Space held still toggles once.
- `switch-qa-4`: Shift, Ctrl, Meta and Alt plus Enter: no change, no event, `defaultPrevented` false (left to the page); plain Enter still prevented and toggles once.
- `switch-qa-3`: a real `goBack`: default-on turned off comes back off, default-off turned on comes back on, untouched ones keep their state, text restored; a second Forward and Back the same; `form.reset()` returns to the markup state; a disabled-on switch stays on and out of the form data.
- `switch-qa-5`: measured gap 12 px at md and sm (`column-gap` 12px, token `--ds-spacing-inline-md`=12); row widths 134.83 and 116.47 against the drawing's 135 and 117 (run 1: 130.83, 112.47). I had no Figma tools in this run, so the auto-layout was not read again; the widths now agree with it to 0.6 px, and the log says it was read from Figma.

**Open.** `-6` to `-10` as in run 1 (`-7` re-worded: ring to label is now 6 px). New `-11`: removing the `aria-label` attribute no longer clears the name, because the attribute is stripped from the host (A7).

**Manual.** `screen-reader` (parked), `visual-matrix` (designer glance, label moved 4 px), live site once deployed.

# Switch — QA run 1 (build)

Run `2026-11-06T17:46:20Z`, trigger `build`, against the uncommitted tree on top of `e1a0334` (switch-log-1). Independent of the builder; no component file was touched. Chromium headless only. The existing `storybook-static` was served on QA's own port 6102 (stopped at the end); no Storybook rebuild, no root `bun run test`. **VoiceOver was not run; nothing spoke aloud.**

**Verdict: fail.** One major bug, `switch-qa-1` (the attribute form of `aria-label` leaves a second named node, the Field duplicate-group class); two minor bugs, `-2` (held Enter) and `-3` (a default-on switch turned off is restored on); seven improvements.

| Layer | Result |
|---|---|
| 1 Static | **pass** for what ran: Switch unit tests 49/49 (vitest in `packages/core`, alone), typecheck of core and react clean, spec, AC and switch-log-1 validate against their schemas (`schemas.txt`), figma suite 52/52, every testable AC has a same-id test (`switch-cnt-1` is manual). Root build, root test, Figma drift read: not run (rule / no Figma tools). The recording's `recordedAt` is a date without a time, so the 17:27:59Z `readAt` cannot be compared; the Switch entry in `figma-properties.json` matches the 08 block's properties. |
| 2 Tree and behaviour | **fail** on `-1`. Battery 56/56, story runtime 145 entries 0 failures, my 14-story tree sweep: one `switch` per control, name = label alone, description only when given, checked and disabled state exposed, no ARIA on the host, nothing invalid, console clean. axe 0 on 14 stories and 6 compositions, both modes. |
| 3 Visual | **pass**, matrix looked at (below). 9 visual captures, 0 overflow; extra captures at 320 and 200 %, RTL, forced colours. |
| 4 Screen reader | **not run (parked, ruling A4).** |
| 5 Live site | **not run (not deployed).** |

**Accessibility tree, from the story root.** Playground `switch|Dark mode||checked=false`; On `checked=true`; Disabled `checked=true disabled=true`, still focusable; With Description and Label Start `switch|Dark mode|Applies to this device only.`; Hidden Label `switch|Dark mode` (property form); Long Label two switches each named by its text; Settings List three; In A Form two switches and the two buttons. Inside ds-field: single `switch|Email me|<field message>`, group `group|Notify me by` around two switches. Link in the label slot: `switch|I accept the terms` with `link|terms` its own node and clicking the link follows it without toggling. Table cell: `cell|Dark mode`, `switch|Dark mode`. The only failure is `-1`.

**Keys, real, Chromium.** Tab lands on the inner `input[role=switch]`; Space and Enter toggle once per press and fire one `ds-change` each; in a form with a submit button Enter on the switch toggles it and does not submit; a text field beside it still submits with Enter (`t=x&a=on`); a native checkbox with a submit button submits on Enter and does not toggle (reference), so decision 1 does differ from native, as the log says. Disabled keeps focus and ignores Space, Enter and click. 30 fast clicks and 20 alternating Space/Enter keep events and state consistent. Held Enter fails `-2`; modified Enter is `-4`.

**Decisions judged.** (1) Enter toggles and never submits from the switch: acceptable and consistent with the block; the cost is that a form with only switches has no Enter-to-submit from them (D1), which is the price of the designer's keyboard map. I would tick "as built" with `-2` and `-4` fixed; the C9 ruling (qa-14) is about text inputs. (2) `inset-inline-start`: verified, RTL off at the right end and on at the left (inset 18/2 off, 2/18 on; `rtl-light.png`, `rtl-dark.png`); transition 120 ms `cubic-bezier(0.2,0,0,1)` on `inset-inline-start` and `background-color`, thumb at 12.5 px after 50 ms, a reversal mid-way continues smoothly, a checked set from code animates with no event; reduced motion 0 s on both. (3) the gap: `-5`. Label to description 0: as Checkbox and Radio. (4) No invalid, required or error state: nothing exposed as invalid before or after submit; the field-side residue is `-9`. (5) Heights verified: sm track 32 x 20, md 40 x 24, thumb 16 and 20 inset 2, round; labelled row is the label line (24 md, 20 sm), 44 extender below 1280 and none from 1280 up, label-less rows keep the track size; `-10`, `-8`.

**Geometry and layout.** Label start fills its container and the track sits at the far end at 200, 360 and 900 px; a long label wraps beside the track, which stays on line one; no sideways scroll at 320 px or at 200 % zoom (`long-label-320.png`, `long-label-zoom200.png`, `settings-list-320.png`, `settings-list-zoom200.png`). Hover works over the label text, the gap and the track, and the click lands anywhere on the row (2b). 500 switches mount and render in 17 ms. A switch in a table cell is 40 x 24 in a 26 px cell. Contrast: off track 4.64 against the light page and 7.66 dark, thumb against track the same, on track 4.67 and 7.68; all above 3:1.

**Form.** `a=on` submits; `c value=yes` submits `c=yes`; off and disabled submit nothing; `form.reset()` returns to the attributes as written; enabling and disabling a checked switch changes the submitted data; the restore callback with a string checks it. History restore of an off state: `-3`.

**Visual matrix, what I saw.** Overview light and dark at desktop, tablet and mobile: 32 cells each, every state distinct (off grey, hover darker, on blue, disabled washed, focus a double ring), thumb inset 2, labels and descriptions legible, dark mode tracks and thumbs inverted as tokens say, label-start cells aligned on one right edge, nothing clipped, no overlap. Anti-"AI look": 0 hits. Reduced motion: no running animations. Forced colours light and dark: see `-6`.

**Not checked.** Figma comparison (no Figma tools; `-5` is arithmetic), real VoiceOver, Safari, Firefox, NVDA, a real Windows High Contrast theme, the live site, the Enter decision with a real screen reader (`aria-checked` announcement), root build and root test.

**For the designer.** Tick or change decision 1 (Enter); confirm the Figma gap (`-5`); rule on `-6`, `-7`, `-8`; accept the visual matrix.
