## 2026-12-22 · v0.1.0 · First build of Listbox Option

<!-- {"id": "listbox-option-log-1", "date": "2026-12-22", "version": "0.1.0", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "654:2668", "stories": ["Overview"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "the option never takes DOM focus; active is an attribute set by the combobox"}, {"kind": "rule", "status": "unreviewed", "summary": "a keyboard-active disabled option keeps the fill and stroke with the disabled label"}], "open": ["QA not run", "screen-reader and live-site layers not run"]} -->

**What changed.** First build of `ds-listbox-option` (React `ListboxOption`): role option through ElementInternals, aria-selected with a trailing check, disabled reachable by arrows, active drawn as hover fill plus inset stroke, `ds-activate`.

**Why.** The Listbox Option sheet (654:2668) was reviewed.

**Look at.** The Overview and Open stories, light and dark, and RTL.

**QA.** Not run yet for this build (component-qa is run by the parent session).

**Open.** See the entry's open list.

## 2026-12-22 · v0.2.0 · Listbox Option: optional preview

<!-- {"id": "listbox-option-log-2", "date": "2026-12-22", "version": "0.2.0", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "647:1900", "stories": ["Preview"], "tokens": {"added": ["size/12", "size/36", "listbox/option/preview/width", "listbox/option/preview/height"], "removed": [], "renamed": []}, "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "optional decorative Preview area 36x12, reserved whenever on, aria-hidden, consumer content via slot=preview, mirrored into the trigger; gap is the control's own gap (md 8, sm 4) so no gap token (design-reviewer 2026-12-22)"}], "open": ["QA not run for this change yet"]} -->

**What changed.** New boolean `preview` and a `preview` slot: a 36 by 12 decorative area before the label, reserved even when empty; the label never includes the preview content.

**Why.** Studio's Neutral picker needs a colour preview in the field and the list; it drew the trigger's with a styling workaround. Approved by the designer on 2026-12-22 from the Figma draft.

**Look at.** The Preview story, light and dark.

**QA.** Browser battery 48/48; component-qa run after this entry.

**Open.** None.

## 2026-12-22 · v0.2.0 · QA run for Preview

<!-- {"id": "listbox-option-log-3", "date": "2026-12-22", "version": "0.2.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "fail", "breaking": false, "figma": "647:1900", "stories": ["Preview"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["label getter includes Lit comment markers (combobox-qa-5, see combobox.qa.md)", "Kindling swatch uses non-existent tokens (combobox-qa-6, story)", "screen-reader and live-site layers not run"]} -->

**What changed.** Nothing in the component (its label getter, ds-listbox-option.ts:186-193, is the bug site); QA run only on f4f67a9.

**Why.** Trigger change: optional preview.

**Look at.** artifacts/preview-open-light.png (trigger reads '?lit$...$Slate').

**QA.** fail: battery 48/48, axe 0, tests green, but the option label picks up Lit comment markers: trigger text and combobox AX value are wrong in the Preview story (combobox-qa-5, major); Kindling swatch is empty (combobox-qa-6, minor).

**Open.** Fix the label getter; VoiceOver and live-site layers not run.
