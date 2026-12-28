---
component: listbox
specVersion: 0.1.0
run: '2026-12-28T19:42:23Z'
trigger: change
verdict: pass-with-improvements
automated:
  tests: 56/56
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: skipped
  reducedMotion: pass
  codeConnect: skipped
manual: [visual-matrix]
aiLook:
  hits: 0
  verdict: pass
dod: []
artifacts:
  - packages/core/src/listbox/artifacts/border-subtle-open-light.png
  - packages/core/src/listbox/artifacts/border-subtle-open-dark.png
  - packages/core/src/listbox/artifacts/border-subtle-overview-light.png
  - packages/core/src/listbox/artifacts/border-subtle-overview-dark.png
  - packages/core/src/listbox/artifacts/border-subtle-open-light-forced.png
  - packages/core/src/listbox/artifacts/border-subtle-open-dark-forced.png
  - packages/core/src/listbox/artifacts/border-subtle-log.txt
  - packages/core/src/listbox/artifacts/border-subtle-groups-light.png
  - packages/core/src/listbox/artifacts/border-subtle-groups-dark.png
findings:
  - id: listbox-qa-1
    type: improvement
    category: ac
    source: "listbox-a11y-2"
    where: { story: Groups, file: packages/core/src/listbox/listbox.ac.md }
    observed: "listbox-a11y-2 is about the group label but names the story Overview, which has no group. The Combobox Groups story has them, but its list is closed on load, so the axe pass in verify-combobox-browser.mjs never measures a listbox group label. Older than this change. Measured by hand with the list open: 4.84:1 light, 6.07:1 dark, zero axe violations, so the criterion is met."
    expected: "The criterion names a story that shows a group label, and an automated check measures it."
    fix: "Point listbox-a11y-2 at Groups, and run axe in the battery with that list open, in both modes."
    ac: [listbox-a11y-2]
    status: resolved # the criterion names Groups; the battery opens the list and axe measures the labels
---

# Listbox · QA

## 2026-12-28 · First QA report, for the lighter border (trigger change, commit 7515cd1)

**Verdict: pass-with-improvements.** The border is right everywhere it was checked. One improvement, listbox-qa-1, not caused by this change. Scope: the border change only, not a full first-build QA. Listbox has no stories of its own; it was checked as the open list of the Combobox stories. `tests` above is the Combobox browser battery. Headless Chromium on Linux.

1. Static: partial pass. Token build check up to date, tokens validate with 0 failures; in tokens.css only `listbox/border` and `menu/border` differ from the previous commit. Spec, criteria, this report and the mini log validate. Not run (nothing they cover changed): typecheck, build, core unit tests. Figma not read.
2. Tree and behaviour: pass. verify-combobox-browser 56/56, axe zero violations on 14 stories in both modes, and on the Groups story with the list open.
   - listbox-bld-1: border 1px, #e2e5e8 light and #42454a dark, on all four sides, in Open, Groups and Overview; radius 12, elevation/3 shadow. Row gap, padding and minimum width were not re-measured.
   - listbox-a11y-2: 1.21:1 light and 1.71:1 dark against the page, as quoted. Against its own fill the dark border is 1.36:1. Group label 4.84:1 light, 6.07:1 dark.
   - combobox-a11y-3: the trigger border is unchanged and keeps 3:1 on its fill: default 4.64 light, 7.66 dark; filled 9.21 and 10.23; open 6.57 and 10.81; error 7.18 and 10.49. Select's borders are unchanged too.
   - Forced colours: 1px system-colour border, no shadow, 21:1 in light and dark.
3. Visual: pass for open popups, light, dark and forced colours, all looked at. In light the fill equals the page, so the shadow and the thin line mark the edge; it still reads as a panel. In dark the lighter fill carries it. Nothing clipped. Not run (no size or layout changed): tablet and mobile, 200 % zoom.
4. Screen reader (VoiceOver): not run (no name, role or text changed; Linux). NVDA, Firefox: not run (platform).
5. Live site: not run (the commit is not deployed).
