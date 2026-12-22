---
component: menu-item
specVersion: 0.1.0
run: '2026-12-22T00:55:00Z'
trigger: build
verdict: pass-with-improvements
automated:
  tests: 1409/1409
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
  codeConnect: pass
manual: [screen-reader, visual-matrix, live-site-smoke]
aiLook:
  hits: 0
  verdict: pass
dod: []
artifacts:
  - packages/core/src/menu-item/artifacts/overview-light-desktop.png
  - packages/core/src/menu-item/artifacts/overview-light-tablet.png
  - packages/core/src/menu-item/artifacts/overview-light-mobile.png
  - packages/core/src/menu-item/artifacts/overview-dark-desktop.png
  - packages/core/src/menu-item/artifacts/overview-dark-tablet.png
  - packages/core/src/menu-item/artifacts/overview-dark-mobile.png
  - packages/core/src/menu-item/artifacts/overview-320.png
  - packages/core/src/menu-item/artifacts/playground-zoom200.png
  - packages/core/src/menu-item/artifacts/long-label-320.png
  - packages/core/src/menu-item/artifacts/focus-overview-light.png
  - packages/core/src/menu-item/artifacts/focus-overview-dark.png
  - packages/core/src/menu-item/artifacts/focus-states-light.png
  - packages/core/src/menu-item/artifacts/focus-states-dark.png
  - packages/core/src/menu-item/artifacts/forced-colors-states.png
  - packages/core/src/menu-item/artifacts/qa-run-log.txt
  - packages/core/src/menu-item/artifacts/qa-battery.mjs.txt
findings:
  - id: menu-item-qa-1
    type: bug
    severity: minor
    category: a11y
    source: "menu-item-a11y-3 (forced colours: a disabled row uses GrayText); WCAG 1.4.11"
    where: { story: States, mode: light, device: desktop, file: packages/core/src/menu-item/ds-menu-item.ts }
    observed: "With forced-colors emulated, the 'Disabled and checked' row has a GrayText label (rgb(96, 0, 0) in Chromium's emulation) but its check mark is drawn black, like an enabled row (forced-colors-states.png). The forced-colors block only sets `:host([disabled]) { color: GrayText }`; the indicator takes its colour from `:host([disabled]) .indicator { color: var(--ds-menu-item-foreground-disabled) }`, which the forced palette does not override."
    expected: "menu-item-a11y-3: a disabled row uses GrayText; the indicator should follow, so the checked state does not read as enabled."
    repro: "Open http://127.0.0.1:6007/iframe.html?viewMode=story&id=molecules-menu-item--states with forced-colors: active."
    fix: "In the forced-colors block add `:host([disabled]) .indicator { color: GrayText; }` (or let the indicator use currentColor there)."
  - id: menu-item-qa-2
    type: improvement
    category: visual
    source: "judgement (Overview should read cleanly in the visual matrix)"
    where: { story: Overview, mode: dark, device: mobile, file: packages/core/src/menu-item/menu-item.stories.ts }
    observed: "On desktop and tablet the Small menu surface stretches to the height of the Medium one (flex-row default align-items: stretch), leaving an empty band under 'Delete' (overview-light-desktop.png, x296 to 536, rows end at y190, border at y243)."
    expected: "Each surface hugs its rows so the two sizes can be compared by height (AC menu-item-bld-2)."
    repro: "Open http://127.0.0.1:6007/iframe.html?viewMode=story&id=molecules-menu-item--overview at 1440x900."
    fix: "Add `align-items:flex-start` to the Overview wrapper (story layout only)."
  - id: menu-item-qa-3
    type: improvement
    category: ac
    source: "menu-item-int-3 ('shows no hover or pressed fill') against menu-item-int-4 and the 2026-12-21 ruling (focus = hover fill + inset stroke)"
    where: { story: States, mode: light, device: desktop, file: packages/core/src/menu-item/ds-menu-item.ts }
    observed: "A disabled row that is keyboard-focused takes the hover fill: `:host(:focus-visible) { --_bg: hover }` has no `:not([disabled])`. Measured: disabled row focused, background rgba(0, 0, 0, 0.04) with the 3 px inset stroke. Pointer hover and pressed on a disabled row stay transparent (checked)."
    expected: "The AC text for disabled rows and the focus rule disagree for a focused disabled row; one of them needs to say which wins."
    repro: "Programmatic focus or arrow-key onto the disabled row in a menu."
    fix: "Designer to rule. Either keep the fill (focus needs it for visibility) and reword menu-item-int-3 to 'no hover or pressed fill from the pointer', or add `:not([disabled])` to the focus-visible fill and keep only the stroke."
---

# Menu Item · QA

Run 2026-12-22, trigger build, commit 6eb323a, headless Chromium (Playwright) on Linux against the freshly built Storybook served on 127.0.0.1:6007, plus the throwaway battery kept in artifacts/qa-battery.mjs.txt (log: artifacts/qa-run-log.txt). No sound, no screen takeover: VoiceOver was not started. Menu Item has no `verify-menu-item-browser.mjs`; `verify-menu-browser.mjs` covers its stories and was run.

**Verdict: pass-with-improvements.** One minor bug (forced-colours indicator on a disabled row) and two improvements. No blocker, no major.

## Layers
1. Static: pass. typecheck 15/15, build 8/8 (Storybook included), core unit suite 1409/1409 (22 files; menu-item.test.ts included). `bun run test --force` as a whole is red in this sandbox for infrastructure reasons: the figma package timed out in the 270 s forced run (re-run alone 92/92) and the Storybook test script's Playwright launch died under load. Run by hand against the built site: test-storybook 248/248 (32 suites), verify-story-runtime 271 entries 0 failures, verify-sr-match 31/31. Spec to Figma: figma.readAt 2026-12-22T00:10:54Z; figma-properties.json carries only a date (2026-12-22), so newer-than cannot be decided and there was no live Figma read. Not a confirmed drift. Spec, ACs and mini log were not re-validated against JSON schema by a script in this run (read by eye; fields match).
2. Accessibility tree and behaviour: pass. verify-menu-browser 46/46. axe on all 7 stories, light and dark: no component violation; only the Storybook iframe page rules (landmark-one-main, page-has-heading-one, region) appear on an unscoped run, as for the other components. Full AX tree from the story root: `menu "Preview"` then one node per row, no named ancestor repeating a name. Types: menuitem Edit, Duplicate, Delete (danger); menuitemcheckbox Show grid (checked), Show rulers (unchecked); menuitemradio Compact (checked), Comfortable (unchecked). No `checked` on action or danger rows. Role comes from ElementInternals (no `role` or `aria-*` attributes on the host). Disabled rows: `aria-disabled=true` and focusable, activation by click and Enter fires nothing, checked stays, pointer hover and pressed fills stay transparent (R8 met). Shortcut span is `aria-hidden=true` and absent unless both `show-shortcut` and `shortcut` are set; the indicator is `aria-hidden=true`. Activation: click, Enter and Space fire `ds-activate` ({value, checked}); Space `defaultPrevented`; checkbox toggles; radio selects and clears its sibling. Standalone rows are tabindex -1 (the menu owns roving); the States story makes the first row tabbable, Tab path DS-MENU-ITEM:Default, then out of the page. Arrow, Home, End and typeahead are Menu's and are covered in menu.qa.md. Not applicable: an invalid or required state.
3. Visual matrix, zoom, reflow: pass-with-improvements. Overview light and dark x desktop, tablet, mobile captured; horizontal overflow 0 at all six, at 200 % zoom (640 px wide) and at 320 px; Long Label at 320 px ends in an ellipsis, one line, row height 32, shortcut kept. Measured: md rows 32 high, 14 px label; sm rows 24 high, 12 px; padding 12, gap 8, radius 6. Reserve indicator space: Edit with the attribute and Show grid both start the label at x337; without it 49 versus 73. Focus (Tab, both modes): hover fill plus a 3 px inset stroke (light rgb(17,90,169), dark rgb(179,212,255)); width, height and label position unchanged (0 px shift in x and y), stroke fully visible inside the row, not clipped by the menu. Fills: hover rgba(0,0,0,.04) light, rgba(255,255,255,.08) dark; pressed .08 and .12. Looked at: overview-light-desktop.png, overview-dark-mobile.png, focus-states-dark.png, forced-colors-states.png, long-label-320.png. Findings menu-item-qa-2 (visual) and menu-item-qa-3 (AC wording). Anti-AI look: no hits. Reduced motion: no running animations, transition-duration 0s (nothing animates by design). Forced colours: focus outline solid 2 px with -2 px offset (Highlight), disabled label GrayText; see menu-item-qa-1 for the indicator.
   Contrast (composited over the menu surface, computed here, not by axe alone): label on surface/hover/pressed light 12.52/11.47/10.47, dark 11.65/9.12/7.95; danger light 7.18/6.57/6.00, dark 8.33/6.52/5.68; shortcut on surface 6.54 light, 8.13 dark and above 4.5 on hover (about 6.0 and 6.4); focus stroke against the hover fill 6.02 light, 6.72 dark (needs 3:1); stroke against the surface 6.57 and 8.58.
4. Screen reader (VoiceOver, Guidepup): not run (Linux, no macOS). NVDA, Firefox: not run (platform). menu-item has no `.sr.json`; the scenarios would live with Menu.
5. Live site smoke: not run (the branch is not confirmed deployed to GitHub Pages, so a check there would test another commit).

## Findings
- menu-item-qa-1 (minor bug, a11y) FIXED 2026-12-22: in forced colours a disabled checked row keeps a black check next to a GrayText label.
- menu-item-qa-2 (improvement, visual) FIXED 2026-12-22: the Small menu surface in Overview stretches to the Medium one's height.
- menu-item-qa-3 (improvement, AC) FIXED 2026-12-22 (builder ruling, design-reviewer pending: a focused disabled row keeps the focus fill and stroke; AC reworded to pointer fills only): AC menu-item-int-3 says no hover fill on a disabled row, but a keyboard-focused disabled row takes the hover fill as the focus rule requires. Needs a designer ruling on wording.

## For the designer
Confirm the menu-item-qa-3 ruling (docs/rulings.md, 2026-12-22). Glance at the visual matrix in artifacts/. VoiceOver and the live-site check remain.
