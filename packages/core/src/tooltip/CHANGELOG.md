## 2026-11-26 · v0.1.1 · Tooltip: the fixes of the first QA run

<!-- {"id": "tooltip-log-3", "date": "2026-11-26", "version": "0.1.1", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.3.0", "qa": "not-run", "breaking": false, "figma": "378:7284", "stories": ["Playground", "Placement", "Without Arrow", "Icon Button", "Near The Edge", "Overview"], "answers": [{"entry": "tooltip-log-2", "answer": "Fixed the four majors and the code bugs of the first QA run. tooltip-qa-1: the mixin turns a control's aria-description string (a field's helper or error text) into a hidden element in the control's shadow root and lists it before the tooltip, so the tooltip is added to the description and never replaces it (input, textarea, select, switch, in a field or with their own aria-description). tooltip-qa-2: a trigger that is not defined yet is not wired; the tooltip waits for customElements.whenDefined. tooltip-qa-3: when the bubble fits on neither side of its own axis it goes across (above, then below) before it is shifted, in the script path and, with a data-override rule and position-try-fallbacks, with anchor positioning; 320 px no longer lets a start or end tooltip cover its trigger. tooltip-qa-4: the tooltip keeps watching its tree for as long as it has a for: a trigger that leaves closes it and takes the relationship back, one that takes the id (a React key remount) is wired. tooltip-qa-6: focus within 150 ms of a pointer press on the trigger does not open it (a text field is always focus-visible). tooltip-qa-7: while open it follows the trigger frame by frame (the script path did not), and closes when the trigger leaves the viewport (tooltip-qa-12, the viewport case). tooltip-qa-8: the Overview story uses ds-field instead of aria-label on the input host. tooltip-qa-9: ds-button's no-label warning counts ariaLabelledByElements. tooltip-qa-10: the Overview shows all eight controls and its first tooltip is open. tooltip-qa-11: Escape on a tooltip opened from code clears open. tooltip-qa-13: story paddings at 320 px. Also: the host getter answers from aria-describedby when nothing was set through it, and a for that finds nothing warns once. Not changed: tooltip-qa-5 (the arrow and the focus ring), which needs a ruling; the 240 px max-width at 400% text (tooltip-qa-12)."}], "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "A control's string description (aria-description) is kept as a hidden element in its shadow root whenever an external description is added, because the browser ignores the string once a list of elements is set"}, {"kind": "rule", "status": "unreviewed", "summary": "The tooltip closes when its trigger leaves the viewport entirely, unless it was opened from code"}], "open": ["designer: tooltip-qa-5 (the 5 px arrow notches 3 px of the 6 px focus ring: keep it and reword a11y-5, or move tooltip/offset to 8 plus the arrow in Figma); accept the visual matrix; run the VoiceOver scenarios (artifacts/qa-scripts/tooltip.sr.json)", "QA pending: second run"]} -->

**What changed.** The four majors (a field's description kept, a control defined after the tooltip, a start or end tooltip on a narrow screen, a trigger that comes and goes), the code bugs (a press that opens a text field's tooltip, a bubble that does not follow its trigger, Escape on `open`), the Overview story, the Button warning, and 17 new unit tests and 17 battery checks.

**Why.** `tooltip.qa.md`: verdict fail.

**Look at.** The Overview story (fields, all eight controls) and Near The Edge at 320 px.

**QA.** Not run yet (second run).

## 2026-11-26 · v0.1.0 · First component-qa run of Tooltip and the AriaRefs mixin: verdict fail

<!-- {"id": "tooltip-log-2", "date": "2026-11-26", "version": "0.1.0", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.3.0", "qa": "fail", "breaking": false, "figma": "378:7284", "stories": ["Playground", "Placement", "Without Arrow", "Icon Button", "Near The Edge", "Overview"], "decisions": [], "answers": [{"entry": "tooltip-log-1", "answer": "First component-qa run of Tooltip and of the AriaRefs mixin: verdict fail. Four major bugs: tooltip-qa-1 (a ds-field helper text and error is replaced by the tooltip text on ds-input, textarea, select, switch), tooltip-qa-2 (tooltip defined before the control: no description ever), tooltip-qa-3 (start or end tooltip covers its trigger and ring at 320 px and in the Overview at 390 px), tooltip-qa-4 (a removed or replaced trigger leaves a stuck tooltip or an undescribed trigger). Four minor bugs and five improvements. Passing: builder battery 45/45, story runtime 239 clean, core 1305/1305, mixin before/after identical on 195 stories, 720-case placement grid except tooltip-qa-3, React 19. VoiceOver not run (EPERM), live site not run (not pushed)."}], "open": ["tooltip-qa-1", "tooltip-qa-2", "tooltip-qa-3", "tooltip-qa-4"]} -->

**What changed.** Nothing in the component: independent QA of tooltip-log-1 (commit 53e9512, trigger `build`). Report: `tooltip.qa.md`.

**Why.** Build QA of the Tooltip and of the forwarding mixin on every ds-* control.

**Look at.** `tooltip.qa.md`, `artifacts/qa-overview-input-tooltip-390.png`, `artifacts/q15-field.txt`, `artifacts/q16-order.txt`.

**QA.** fail (4 major, 4 minor, 5 improvements). VoiceOver not run (macOS blocked Guidepup, EPERM), live site not run (commit not pushed), no live Figma comparison.

## 2026-11-26 · v0.1.0 · Tooltip: first build from the Figma 08 block (specVersion 0.3.0)

<!-- {"id": "tooltip-log-1", "date": "2026-11-26", "version": "0.1.0", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.3.0", "qa": "not-run", "breaking": false, "figma": "378:7284", "stories": ["Playground", "Placement", "Without Arrow", "Icon Button", "Near The Edge", "Overview"], "decisions": [{"kind": "rule", "status": "accepted", "summary": "Relationship in three tiers: a native trigger gets aria-describedby, a ds-* trigger gets ariaDescribedByElements (ariaLabelledByElements for purpose=label) which every ds-* control forwards to its native element through one shared mixin, and aria-description mirrors the text where element reflection is missing (Cowork, 2026-11-10)"}, {"kind": "rule", "status": "accepted", "summary": "purpose = description | label is a code-only prop; label names an icon-only trigger (Cowork, 2026-11-10)"}], "open": ["QA pending"]} -->

**What changed.** `ds-tooltip` (role tooltip, top layer, hover and focus timing, hoverable, Escape), the shared `ariaRefs` forwarding mixin on every `ds-*` control, the React wrapper, the Code Connect template and a browser battery.

**Why.** Batch C's last component; Cowork approved the three-tier proposal and a mixin on every control on 2026-11-10.

**Look at.** Placement, Near The Edge and Icon Button stories, then the Docs page for the three tiers.

**QA.** Not run yet.
