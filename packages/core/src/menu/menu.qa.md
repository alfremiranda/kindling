---
component: menu
specVersion: 0.1.0
run: '2026-12-28T19:42:23Z'
trigger: change
verdict: pass-with-improvements
automated:
  tests: 58/58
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
  - packages/core/src/menu/artifacts/overview-light-desktop.png
  - packages/core/src/menu/artifacts/overview-light-tablet.png
  - packages/core/src/menu/artifacts/overview-light-mobile.png
  - packages/core/src/menu/artifacts/overview-dark-desktop.png
  - packages/core/src/menu/artifacts/overview-dark-tablet.png
  - packages/core/src/menu/artifacts/overview-dark-mobile.png
  - packages/core/src/menu/artifacts/playground-zoom200-open.png
  - packages/core/src/menu/artifacts/playground-320-open.png
  - packages/core/src/menu/artifacts/focus-stroke-light.png
  - packages/core/src/menu/artifacts/near-the-edge.png
  - packages/core/src/menu/artifacts/rtl-open.png
  - packages/core/src/menu/artifacts/forced-colors-open.png
  - packages/core/src/menu/artifacts/open-story.png
  - packages/core/src/menu/artifacts/qa-run-log.txt
  - packages/core/src/menu/artifacts/qa-extra-battery.mjs.txt
  - packages/core/src/menu/artifacts/radius-open-light.png
  - packages/core/src/menu/artifacts/radius-open-dark.png
  - packages/core/src/menu/artifacts/safari-ua-checkable-light.png
  - packages/core/src/menu/artifacts/safari-ua-checkable-dark.png
  - packages/core/src/menu/artifacts/qa-reinsert-battery.mjs.txt
  - packages/core/src/menu/artifacts/qa-reinsert-log.txt
  - packages/core/src/menu/artifacts/qa-move-battery.mjs.txt
  - packages/core/src/menu/artifacts/qa-move-log.txt
  - packages/core/src/menu/artifacts/qa-move-edges.mjs.txt
  - packages/core/src/menu/artifacts/qa-move-typing.mjs.txt
  - packages/core/src/menu/artifacts/qa-close-focus.mjs.txt
  - packages/core/src/menu/artifacts/qa-close-focus-log.txt
  - packages/core/src/menu/artifacts/qa-focus-fixes.mjs.txt
  - packages/core/src/menu/artifacts/qa-focus-fixes-log.txt
  - packages/core/src/menu/artifacts/qa-same-tick.mjs.txt
  - packages/core/src/menu/artifacts/qa-same-tick-log.txt
  - packages/core/src/menu/artifacts/border-subtle-open-light.png
  - packages/core/src/menu/artifacts/border-subtle-open-dark.png
  - packages/core/src/menu/artifacts/border-subtle-overview-light.png
  - packages/core/src/menu/artifacts/border-subtle-overview-dark.png
  - packages/core/src/menu/artifacts/border-subtle-open-light-forced.png
  - packages/core/src/menu/artifacts/border-subtle-open-dark-forced.png
  - packages/core/src/menu/artifacts/border-subtle-log.txt
findings:
  - id: menu-qa-3
    type: improvement
    category: visual
    source: "judgement (Overview should read cleanly in the visual matrix); menu.ac.md menu-bld-4 is met"
    where: { story: Overview, mode: light, device: desktop, file: packages/core/src/menu/menu.stories.ts }
    observed: "After the menu-qa-1 fix both popups sit directly below their triggers (trigger bottom 65, popup top 67, host height 33), but the two open menus in Overview still overlap each other: Actions popup x32 w240 (to 272), Small popup x157.7 w240 (to 397.7), same top. The Small menu covers the right half of the Actions menu, so its shortcut column and the end of the Duplicate row are hidden (overview-light-desktop.png, overview-dark-mobile.png). At 390 px the Small popup also starts at x145.7 and ends at 385.7."
    expected: "A visual-matrix story shows every state legibly; two forced-open menus should not cover each other."
    repro: "Open http://127.0.0.1:6007/iframe.html?viewMode=story&id=molecules-menu--overview at 1440x900."
    fix: "Space the two Overview triggers at least a popup width apart (about 260 px, or stack them in separate columns or rows with min-block-size for the popup) so each open menu is fully visible. Story layout only; the component is right."
    status: resolved
  - id: menu-qa-4
    type: bug
    severity: major
    category: a11y
    source: "2.1.1 Keyboard; 4.1.2 Name, Role, Value; AGENTS.md R15"
    where: { story: Playground, file: packages/core/src/menu/ds-menu.ts }
    observed: "Not caused by menu-a11y-3: the same in both user agents, and this code is unchanged by commit 112640d. After a ds-menu is moved in the page, its trigger is dead: a click, Enter and Arrow Down leave open=false and the popup hidden, and aria-haspopup and aria-expanded are gone (null). Moved while open, open stays true with the popup hidden. disconnectedCallback calls unwireTrigger(), and nothing wires the trigger again on reconnect because slotchange does not fire (artifacts/qa-move-log.txt)."
    expected: "A menu that is moved (a re-sorted list or table, a keyed re-order in a framework) still opens by click and keyboard, exposes aria-haspopup and aria-expanded, and its open property matches what is shown."
    repro: "Playground: in the console run document.body.append(document.querySelector('ds-menu')), then click Actions or press Enter on it."
    fix: "In connectedCallback, when hasUpdated, wire the trigger again (onTriggerSlot). On disconnect, or on reconnect, bring open and shown back in line with the popup. Add a unit test for moved closed and moved open."
    ac: [menu-int-10]
    proposedAc: "Given a ds-menu, closed or open, when it is moved in the page, then its trigger still opens and closes it by click and keyboard, with aria-haspopup and aria-expanded set, and open matches what is shown."
    status: resolved
  - id: menu-qa-5
    type: improvement
    category: ux
    source: "judgement; menu-a11y-3 (the same everywhere)"
    where: { file: packages/core/src/menu/ds-menu.ts }
    observed: "The one difference the re-insertion makes: a menu long enough to scroll, scrolled to 300, closed and opened from code (open = true, no row focused) starts at 0 with a Safari user agent and at 300 with Chrome's (Chromium engine, artifacts/qa-reinsert-log.txt). A person opening it focuses a row, which scrolls into view the same in both."
    expected: "The same everywhere, or the difference is accepted."
    fix: "Probably accept: starting at the top is reasonable. Otherwise reset scrollTop on every open in all browsers."
    status: accepted
  - id: menu-qa-6
    type: bug
    severity: major
    category: a11y
    source: "menu-int-10 (focus back on the row that had it); menu-int-7 (only a user open moves focus to a row); 2.4.3 Focus Order"
    where: { story: Playground, file: packages/core/src/menu/ds-menu.ts }
    observed: "New in c45be1c, the same in both user agents. A menu moved or put back while open takes focus away from wherever the person is now. Two cases with real keys: (1) open the menu, the app removes it, click a text field and type 're', the app puts the menu back, type 'del' and Enter; (2) the same with the menu still in the page, a script focusing the field, then a re-sort. In both the field holds only 're', focus jumped to the Edit row, 'del' went to typeahead and Enter ran the Delete row (activated: Delete). rowFocused stays true once any row has had focus, and connectedCallback then calls focusItem without looking at where focus is (artifacts/qa-move-log.txt). It needs an open menu and focus that left it without a click outside or Tab while the menu was in the page; clicking the field while the menu is in the page closes it and is fine."
    expected: "Focus goes back to a row only if the menu lost it through the move. If something else has focus, the menu is shown again without taking it."
    repro: "node artifacts/qa-move-typing.mjs.txt (copied to an .mjs file) with storybook-static served on port 6051. By hand in Playground: open the menu, then in one console line: m = document.querySelector('ds-menu'); i = document.body.appendChild(document.createElement('input')); i.focus(); document.body.append(m); document.activeElement"
    fix: "In reconcile, use `back` only when nothing else has focus (document.activeElement is the body or null; mind a menu inside another shadow root). Add a unit test and a battery check with a focused input. Consider the same guard for a menu opened while out of the page (pendingFocus)."
    ac: [menu-int-7, menu-int-10]
    status: resolved
  - id: menu-qa-7
    type: bug
    severity: minor
    category: a11y
    source: "docs/rulings.md 2026-12-21 Menu (focus returns to the trigger on all but outside); 2.4.3 Focus Order"
    where: { story: Playground, file: packages/core/src/menu/ds-menu.ts }
    observed: "A menu moved in the same tick it closes leaves focus on the page body, not on the trigger: a row action such as 'Move up' whose ds-activate handler, on the menu or above it, re-orders the list at once. The close runs after the move, when the row has already lost focus, so hadFocus is false. The same with hide('escape') and a move in the same tick. With the listener on the row itself, or with no move, focus returns to the trigger. If every row is disabled, focus on the menu itself is also lost by a move while open. A move after the close has finished drops focus from the trigger, which is ordinary browser behaviour and the app's job."
    expected: "After a row action, focus is on the trigger."
    repro: "Playground: document.addEventListener('ds-activate', () => document.body.append(document.querySelector('ds-menu'))), then open the menu and press Enter on Edit; document.activeElement is the body."
    fix: "Remember that a row (or the menu itself) had focus when the menu left the page, and use that for hadFocus when the close runs; still leave focus alone if something else has it (menu-qa-6)."
    ac: [menu-int-10]
    status: resolved
  - id: menu-qa-8
    type: bug
    severity: minor
    category: ux
    source: "judgement; the typeahead resets after 500 ms"
    where: { story: Playground, file: packages/core/src/menu/ds-menu.ts }
    observed: "disconnectedCallback clears the typeahead timer but not the typed text. Type 'a', move the open menu within 500 ms, wait 900 ms, type 'e': the search is for 'ae', and focus stays on Alpha instead of going to Echo. Without the move it goes to Echo. One key press is lost, then it recovers."
    expected: "Typed text does not outlive its 500 ms."
    repro: "artifacts/qa-move-edges.mjs.txt, staleTypeahead and staleTypeahead_control."
    fix: "Set typed to an empty string where the timer is cleared in disconnectedCallback."
    ac: []
    proposedAc: "Given letters typed in an open menu, when the menu is moved in the page, then the typed text is forgotten and the next letter starts a new search."
    status: resolved
  - id: menu-qa-9
    type: bug
    severity: minor
    category: a11y
    source: "menu-int-1 (Enter opens with focus on the first enabled row); menu-int-10; 2.1.1 Keyboard"
    where: { story: Playground, file: packages/core/src/menu/ds-menu.ts }
    observed: "New in bc713c1, the same in both user agents. When a ds-open handler moves the menu at once, the menu shows but focus is on the page body, so Arrow Down and Escape do nothing. In c45be1c focus went to the first row (moveInOpenHandler: Alpha before, BODY now). ds-open is sent before focus moves to a row; the move runs reconcile(true) inside it, where tookFocus is still false, so no row is focused, and pendingFocus is set to none, so the outer run does not focus one either. Tab goes to the trigger, from where the menu can be closed, so the person is not stuck."
    expected: "Focus on the first enabled row, as when the menu is not moved."
    repro: "Playground: m = document.querySelector('ds-menu'); m.addEventListener('ds-open', () => document.body.append(m), { once: true }); then press Enter on Actions; document.activeElement is the body. Also moveInOpenHandler in artifacts/qa-move-edges.mjs.txt."
    fix: "In the moved branch, give focus when pendingFocus is not none or tookFocus is true (still only when focus is free), and keep pendingFocus when it was not used. Add a unit test."
    ac: [menu-int-1, menu-int-10]
    status: resolved
  - id: menu-qa-10
    type: bug
    severity: minor
    category: a11y
    source: "menu-int-4 (reasons and focus); menu-int-6; docs/rulings.md 2026-12-21 Menu (focus returns to the trigger on all but outside)"
    where: { story: Playground, file: packages/core/src/menu/ds-menu.ts }
    observed: "Not caused by bc713c1; there since the first build. Closing with open = false reuses the reason of the previous close, because closeReason is never reset. After an earlier click outside: open by click, then open = false gives reason outside and leaves focus on the body, not the trigger. After an earlier Tab: a menu opened and closed from code while a text field has focus gives reason tab and moves focus from the field to the trigger (artifacts/qa-close-focus-log.txt, outsideThen_userOpen_codeClose and tabThen_codeOpen_field_codeClose). hide() with a reason is not affected."
    expected: "Each close stands on its own: focus returns to the trigger if the menu had it, and is left alone if a field has it."
    repro: "Playground: open Actions by click, click an empty area, open it again, then run document.querySelector('ds-menu').open = false in a script; document.activeElement is the body and ds-close says outside."
    fix: "Reset closeReason to its default when the menu opens. Add a unit test for both cases."
    ac: [menu-int-4, menu-int-6]
    status: resolved
  - id: menu-qa-11
    type: bug
    severity: minor
    category: a11y
    source: "menu-int-10 (focus goes back to the row that had it); menu-int-2 (one row has tabindex 0 and DOM focus sits on it)"
    where: { story: With Checkable Rows, file: packages/core/src/menu/ds-menu.ts }
    observed: "Not caused by bc713c1. A mouse click on a checkbox row gives it focus without focusItem, so tabindex 0 stays on the first row. If the menu is then moved while open, focus goes to the first row (Alpha), not the clicked one (Gamma). In a menu opened from code, tookFocus is also never set by the click, so focus is lost to the body (artifacts/qa-close-focus-log.txt, clickedCheckboxRow_moved and codeOpen_clickedCheckboxRow_moved)."
    expected: "Focus back on the clicked row."
    repro: "artifacts/qa-close-focus.mjs.txt, the two clickedCheckboxRow cases."
    fix: "Update tabindex and tookFocus from a focusin on the rows, whatever gave them focus."
    ac: [menu-int-2, menu-int-10]
    status: resolved
  - id: menu-qa-12
    type: bug
    severity: minor
    category: a11y
    source: "menu-int-7 (open from code leaves focus where it was); menu-int-1 (Arrow Down goes to the first row); 2.1.1 Keyboard; 2.4.3 Focus Order"
    where: { story: Open, file: packages/core/src/menu/ds-menu.ts }
    observed: "There before 8c6ebc5; this commit adds one more effect. show() on a menu that is already open only stores pendingFocus: open does not change, so nothing uses or clears it. Three effects, with real keys: (1) a menu opened from code, focus on its trigger: Arrow Down does nothing, focus stays on the trigger. (2) After that key, the menu is closed and opened again from code while the person types in a field: focus leaves the field for a row and the next letters go to typeahead (typed 're' then 'del': the field holds 're', focus is on Delta). Same in 927a33c. (3) After that key, the menu is moved: focus goes to the first row; in 927a33c it went to the body. A menu moved by its ds-open handler with moveBefore ends in state (1) too, because the trigger keeps focus: Arrow Down and Escape do nothing, Enter or a click closes it (same in 927a33c)."
    expected: "Arrow Down on the trigger of an open menu goes to a row, and a request for focus never outlives the open it was made for."
    repro: "codeOpen_arrowOnTrigger, thenReopenedFromCode_fieldFocus_typing, thenMoved and openHandlerMoveBefore in artifacts/qa-focus-fixes.mjs.txt. By hand in Playground: document.querySelector('ds-menu').open = true, focus Actions, press Arrow Down."
    fix: "In show(), when the menu is already shown, focus the asked row at once instead of storing it; and set pendingFocus to none when the menu closes. Add a unit test for each."
    ac: [menu-int-1, menu-int-7]
    status: resolved
  - id: menu-qa-13
    type: improvement
    category: a11y
    source: "menu-int-10; menu.spec.json (no submenus in v1, so a menu inside a menu is not a supported use)"
    where: { file: packages/core/src/menu/ds-menu.ts }
    observed: "New in 8c6ebc5. focusin bubbles, and items also returns the rows of a ds-menu inside this one. Focus on an inner row makes it the outer menu's current row: all outer rows get tabindex -1. Open the inner menu, close it with Escape, move the outer one: focus is lost to the body, because the row it aims at is hidden. In 927a33c it went to Alpha, the first outer row."
    expected: "A menu follows only its own rows."
    repro: "nested_innerClosed_outerMoved in artifacts/qa-focus-fixes.mjs.txt."
    fix: "In onRowFocus, ignore a row whose closest ds-menu is not this one (or limit items to own rows). Or accept, as nesting is not supported."
    ac: [menu-int-10]
    status: resolved
  - id: menu-qa-14
    type: improvement
    category: ac
    source: "docs/rulings.md 2026-12-28 Popup surfaces (decorative, exempt from 1.4.11, quote the real ratio)"
    where: { story: Overview, file: packages/core/src/menu/menu.ac.md }
    observed: "menu-bld-1 still lists wcag 1.4.11 for the surface and its border (menu.ac.md lines 9 and 43, and its source tools/spec-pipeline/ac_menu.py line 3). The border is now 1.21:1 light and 1.71:1 dark against the page. No Menu criterion says it is decorative. The same tag was removed from listbox-bld-1."
    expected: "No criterion ties the decorative border to 1.4.11."
    fix: "Remove 1.4.11 from menu-bld-1 in ac_menu.py and menu.ac.md, and state the exemption with the real ratios, as listbox-a11y-2 does. Keep 1.4.11 on menu-a11y-2 (forced colours)."
    ac: [menu-bld-1]
    status: resolved
---

# Menu · QA

Run 2026-12-22, trigger change (re-run after eebb301 and e3ea657), headless Chrome (Playwright 1.63 Chromium) on Linux against the freshly built Storybook, plus the throwaway battery kept in artifacts/qa-extra-battery.mjs.txt (log in artifacts/qa-run-log.txt). No sound, no screen takeover (VoiceOver was not started). Menu and ds-menu-group covered here; ds-menu-item is QA'd separately.

**Verdict: pass-with-improvements.** Both earlier findings are fixed and verified. The story-layout improvement menu-qa-3 is fixed too (Overview now uses a grid with a 280px column and 260px row per menu; verify-menu-browser checks that the popups do not intersect at 1200, 768 and 390px, 46/46 pass). Remaining: VoiceOver and the live-site smoke check, which need a Mac and a deploy.

## Earlier findings
- menu-qa-1 (host stretched, popups detach): fixed. Measured in Overview, light and dark, desktop and mobile: host height 33 (was 420), popup top 67 on desktop and 55 on mobile, trigger bottom 65 and 53, so a 2 px gap in all four. The new battery case "in a stretching flex parent the host still hugs the trigger" passes (hostH 22, triggerH 21, gap 2).
- menu-qa-2 (Open story steals focus): fixed. On load document.activeElement is BODY, the first Tab lands on the Actions trigger (tab path BUTTON:Actions), the battery check "a story with the menu forced open does not move focus into it" passes. A user open (Enter, Space) still focuses the first row.

## Layers
1. Static: pass. typecheck 15/15, build 8/8 (storybook build included), core unit suite 1409/1409 (22 files). `bun run test --force` as a whole is red in this sandbox for infrastructure reasons only: the Storybook test script's Playwright launch died once under load, and the figma package had 3 timeouts in the 246 s forced run; re-run alone the figma suite passed 92/92. I ran the Storybook pieces by hand against the built static site: test-storybook 248/248 (32 suites), verify-story-runtime 271 entries 0 failures, verify-sr-match 31/31. Spec to Figma: unchanged from the previous run (figma.readAt 2026-12-21T23:50:00Z; figma-properties.json has only a date, so newer-than cannot be decided; no live Figma read). Not a confirmed drift.
2. Accessibility tree and behaviour: pass. verify-menu-browser.mjs 43/43 (axe zero violations on all Menu and Menu Item stories in both modes, anchored and script-fallback paths, no console errors). Full AX tree on Playground open: button "Actions", menu "Actions", menuitems Edit, Duplicate, Archive, Delete; no repeated name on an ancestor. Keyboard: Space opens on the first row, Home/End, arrows, typeahead (d goes to Duplicate), ArrowLeft no-op, Escape returns to the trigger, Tab closes and moves on, outside click closes; exactly one row has tabindex 0 at all times; no layout shift on focus move. Tab paths recorded for all eight stories (only the trigger is tabbable; closed rows are not).
3. Visual matrix, zoom, reflow: pass-with-improvements. Overview light/dark x desktop/tablet/mobile re-captured; no horizontal overflow at any size, at 200 % zoom (640 px at 2x) or at 320 px. Popups now sit under their triggers. Looked at: overview-light-desktop.png, overview-dark-mobile.png, playground-zoom200-open.png (focus ring complete, not clipped), rtl-open.png (menu aligned to the trigger's end edge, shortcut mirrored), forced-colors-open.png (system-colour border, separator and rows visible; the disabled row uses the forced-colours GrayText, which Chrome renders dark red in its emulation). The two Overview popups overlapped each other (menu-qa-3); fixed afterwards, see the note below. Near The Edge: the flip above and end-edge behaviour pass in the battery; the screenshot near-the-edge.png shows only the closed triggers because the stories open on user action. Reduced motion: no running animations. Anti-AI look: no hits.
4. Screen reader (VoiceOver, Guidepup): not run (Linux, no macOS). NVDA, Firefox: not run (platform). Menu has no .sr.json scenario file yet; listed under manual.
5. Live site smoke: not run (Claude in Chrome tools not used for this run; branch not confirmed deployed).

## Findings
- menu-qa-3 (improvement, visual): the two forced-open Overview menus overlapped each other. Fixed in the Overview story layout; guarded by a battery check.

## For the designer
Glance at the visual matrix (menu-qa-3 is tidied: the popups attach to their triggers and no longer overlap). Still open from the build entry: group-element and trigger-aria were ruled by design-reviewer on 2026-12-21; screen-reader pass with VoiceOver and a live-site check remain.

## 2026-12-22 · QA run for the popup radius change (trigger change, commit a303f36)

Verdict unchanged: pass-with-improvements (menu-qa-3 only, already fixed; no new findings). No new findings. Headless Chromium on Linux; no VoiceOver started.

- Static: typecheck pass, build pass (forced), storybook:build pass. Forced `bun run test`: all unit suites pass; in the full parallel run `figma#test` failed (timeout under load; passes alone, 92/92) and two `no console or page errors` checks failed on a 404 in the input/textarea batteries, which pass when run alone against the rebuilt storybook-static. Not related to this change.
- Tree and behaviour: pass. verify-menu-browser 50/50, verify-story-runtime 285 entries, 0 failures (axe in both modes included).
- Radius (computed, open story, light and dark): div.menu border-radius 12px (overflow clip auto); ds-menu-item 6px. Rows and field unchanged.
- Visual: verify-visual 9/9 clear, no overflow, reduced motion clean. Viewed radius-open-light (combobox) and radius-open-dark (menu): the 12px corners are clean, the inset active-row stroke on the first row is not clipped, the last row sits inside the clip with no cut corner.
- Not checked: the other matrix images individually, Figma variable re-alias (not read from Figma), VoiceOver, live site.

## 2026-12-24 · VoiceOver run

VoiceOver on macOS 27.0.1, driven by Guidepup 0.39 (`verify-sr.mjs`), Safari 27.0.1 and Chrome 159.0.8154.113, on the designer's Mac.

- Chrome: 2 of 2 scenarios pass ("Edit menu item (1 of 5) menu Actions", "Duplicate menu item (2 of 5)").
- Safari, checkable rows: pass ("Show grid selected checked menu item (4 of 8)").
- Safari, open, move and close: **not confirmed**. It failed twice: Edit and Duplicate were never heard. The cause is not known; the checkable-rows scenario moves through the same rows and passes. To be repeated on its own in the next run.
- NVDA and Firefox: not run (platform).

## 2026-12-24 · VoiceOver re-run after the fixes

VoiceOver on macOS 27.0.1, Guidepup 0.39 (`verify-sr.mjs`), Safari 27.0.1 and Chrome 159.0.8154.113, commit 91a7ee7 (merged as PR 39).

- Chrome: open, move and close passes.
- **Open: Safari does not read the first rows after opening.** Third miss of this scenario: after Enter and one Arrow Down it only repeats "Actions menu pop up button". The earlier checkable-rows scenario, which presses Arrow Down twice, was read, so rows are readable once the menu has been open for a moment. The cause is not known; it may be the same as the Combobox's option on open.

## 2026-12-24 · VoiceOver runs 5 to 7, Safari and the silent menu

Safari 27.0.1, macOS 27.0.1, Guidepup 0.39. Run 6 also logged the page's own events; run 7 (commit baa8d87) compared throwaway versions.

- The menu did open and focus did move to Edit and Duplicate while VoiceOver said only the trigger: a real gap, not the test.
- Read: a menu with a labelled group ("Edit selected menu item (1 of 6) menu Actions"), a plain-HTML menu with none of our code, and **the popup put into the page again just before it is shown** ("Edit selected menu item (1 of 4) menu Actions", "Duplicate selected menu item (2 of 4)").
- Not read: the menu as built without a group, focus moved 50 to 800 ms later, no popover, the role as an attribute on the rows. A live region said only the second row, without its position.
- Applied: the re-insertion, on WebKit only (menu-a11y-3). Why Safari needs it is not known.
- Still to do: hear the built component itself with `verify-sr.mjs menu`.

## 2026-12-25 · QA run for the Safari re-insertion (trigger change, commit 112640d)

**Verdict: fail**, on one major bug that was there before this change (menu-qa-4: a menu moved in the page has a dead trigger). The re-insertion itself showed no functional regression; its one difference is minor (menu-qa-5). Headless Chromium on Linux, with a Safari user agent to switch the WebKit path on. **This is not the WebKit engine:** Playwright's WebKit is not installed here.

1. Static: pass. Typecheck, forced build and forced unit suites pass (core 1533/1533); test-storybook 262/262. Spec, criteria, this report and the mini log validate. Figma was not read live.
2. Tree and behaviour: pass on the existing checks (verify-menu-browser 52/52, axe zero violations in both modes, verify-story-runtime 286 entries, 0 failures, verify-sr-match 34/34); menu-qa-4 found by the extra checks. 27 scenarios and all 9 stories compared between the two user agents: 35 of 36 identical. Covered: slotchange and trigger wiring over repeated opens, changed trigger, ds-button trigger, name, size changes and re-render, rows added, open from code and initially, focus elsewhere, page and popup scroll, fade, move and remove, several and nested menus, groups and radio scope, dialog, script placement, keyboard path and tree. slotchange fires once per open and only re-syncs the rows; the rows are not reconnected.
3. Visual, zoom, reflow: pass, 9/9, no overflow, no running animation with reduced motion. All images looked at, plus the menu open with a Safari user agent in light and dark, at 200 % and at 320 px: focus stroke complete, nothing clipped.
4. Screen reader: not run (needs a Mac). The history above stands; the built component has still to be heard with `verify-sr.mjs menu`. NVDA, Firefox: not run (platform).
5. Live site: not run (not applicable, the commit is not deployed).

## 2026-12-25 · QA re-run for the moved menu (trigger change, commit c45be1c)

**Verdict: fail**, on menu-qa-6 (major, new in this commit): a menu that is moved or put back while open takes focus from a text field, and the keys typed next go to its rows. menu-qa-4 is fixed. menu-qa-5 is accepted (menu-log-9, the builder's call). Two minor findings: menu-qa-7 and menu-qa-8. Only what this commit can affect was checked. Headless Chromium on Linux with a Safari and a Chrome user agent; **not the WebKit engine**.

1. Static: pass. Typecheck 15/15, core unit tests 1537/1537. Not repeated: forced build of everything, test-storybook. Figma not read.
2. Tree and behaviour: **fail** (menu-qa-6). verify-menu-browser 53/53, with axe zero violations on 16 stories in both modes. The move battery passes in both user agents, moved closed and moved open. Reinsert battery: 35 of 36 the same, the one difference is menu-qa-5. The 36 edge cases gave the same result in both user agents, with no page errors. Working: 30 moves in one tick and 10 over frames, a move in the same tick as opening, in the ds-open and ds-close handlers, removed and put back a second later, opened, closed and re-opened while out of the page, never in the page before, a ds-button trigger (inner button included), a trigger swapped while out, a moved wrapper, nested menus, a re-sorted list, script placement, moveBefore. Every ds-open has one ds-close, listeners are not doubled, and a menu opened from code does not take focus. Not repeated: verify-story-runtime.
3. Visual, zoom, reflow: not repeated, no style changed; the results for 112640d stand.
4. Screen reader: not run (needs a Mac). The built component has still to be heard with `verify-sr.mjs menu`. NVDA, Firefox: not run (platform).
5. Live site: not run (not applicable, the commit is not deployed).

## 2026-12-25 · QA third check for the moved menu (trigger change, commit bc713c1)

**Verdict: pass-with-improvements.** menu-qa-6 (major), menu-qa-7 and menu-qa-8 are fixed. Three minor findings: menu-qa-9 is new in this commit; menu-qa-10 and menu-qa-11 were there before. Only what this commit can affect was checked. Headless Chromium on Linux with a Safari and a Chrome user agent; **not the WebKit engine**.

1. Static: pass. Typecheck 15/15 (forced), core unit tests 1541/1541. This report and the mini log validate. Not repeated: storybook build (the served build holds this code), test-storybook. Figma not read.
2. Tree and behaviour: pass, with menu-qa-9 to menu-qa-11. verify-menu-browser 55/55, axe zero violations on 16 stories in both modes. Typing battery: the field keeps "redel" and no row runs, in all six runs. Move battery: all states right. Edge battery: 36 cases, no difference between user agents, no page errors; moveInOpenHandler got worse (menu-qa-9). Reinsert battery: 35 of 36 the same, the one difference is the accepted menu-qa-5. Not repeated: verify-story-runtime.
   - Normal closing, 28 cases with real mouse and keys, compared with the old focus rule: escape, tab, shift+tab, select, trigger and outside give the same focus and reason as before. A click on an empty area leaves focus on the body, also when code closes the menu afterwards. A menu opened from code and never entered does not give focus to the trigger. A row that opens a dialog or focuses a field, in a shadow root too, keeps that focus.
   - The new rule changes the result only where the menu had focus and it was dropped: a blurred row, a focused row removed from the page, or an outside click the page hid from the menu. Focus then goes to the trigger, which agrees with the 2026-12-21 ruling.
   - The changed mutation test is sound. Its mutant reports exactly one mismatch, "Escape returns focus". The old mutant now reports none, because the component recovers a blurred focus, so it no longer stood for a fault. Four mutants of the component in a scratch copy (no recovery on close, no guard on a move, focus never returned, typed text kept) are each caught.
3. Visual, zoom, reflow: not repeated, no style changed; the results for 112640d stand.
4. Screen reader: not run (needs a Mac). The built component has still to be heard with `verify-sr.mjs menu`. NVDA, Firefox: not run (platform).
5. Live site: not run (not applicable, the commit is not deployed).

## 2026-12-28 · QA run for the three focus fixes (trigger change, commit 8c6ebc5)

**Verdict: pass-with-improvements.** menu-qa-9, menu-qa-10 and menu-qa-11 are fixed. One minor finding, menu-qa-12, mostly older than this commit, and one improvement, menu-qa-13, new in it but only for a menu inside a menu, which v1 does not support. Only what this commit can affect was checked. Headless Chromium on Linux with a Safari and a Chrome user agent; **not the WebKit engine**.

1. Static: pass. Typecheck 15/15 (forced), core unit tests 1545/1545. This report and the mini log validate. Not repeated: storybook build (the served build holds this code), test-storybook, the other packages' tests. Figma not read.
2. Tree and behaviour: pass, with menu-qa-12 and menu-qa-13. verify-menu-browser 57/57, axe zero violations on 16 stories in both modes. Not repeated: verify-story-runtime.
   - Earlier batteries: move, all states right. Edges, 36 cases, no difference between user agents, no page errors; moveInOpenHandler now ends on Alpha. Typing, the field keeps "redel" in all six runs. Close-focus, the only changes are the intended ones: the reason is select, and focus is right, after an earlier outside, Tab or Escape; the clicked row gets focus back. Reinsert, 35 of 36 the same, the one difference is the accepted menu-qa-5.
   - New cases, 31, the same in both user agents, no page errors (artifacts/qa-focus-fixes-log.txt). Right: a disabled row clicked, then arrows or a move; a row focused from code; a row focused in the moment of closing and in a ds-close handler (focus still ends on the trigger); a ds-open handler that focuses a row, moves the menu once or twice, removes it for a while, or closes it; a field in use is not robbed by a move.
   - Not raised: hide('outside') and show() in the same tick, from code, keep the reason outside for the next open = false, because the menu never closed in between. No click or key does this.
3. Visual, zoom, reflow: not repeated, no style changed; the results for 112640d stand.
4. Screen reader: not run (needs a Mac). The built component has still to be heard with `verify-sr.mjs menu`. NVDA, Firefox: not run (platform).
5. Live site: not run (not applicable, the commit is not deployed).

## 2026-12-28 · QA run for show() on an open menu (trigger change, commit 64036c2)

**Verdict: pass.** menu-qa-12 and menu-qa-13 are fixed, no new finding. Only what this commit can affect was checked. Headless Chromium on Linux with a Safari and a Chrome user agent; **not the WebKit engine**.

1. Static: pass. Typecheck 15/15 (forced). Core unit tests 1548/1548 when run alone; in a first run, in parallel with the browser batteries, one Alert axe test ran over its 5 s limit. This report and the mini log validate. Not repeated: storybook build (the served build holds this code), test-storybook, the other packages' tests. Figma not read.
2. Tree and behaviour: pass. verify-menu-browser 58/58, axe zero violations in both modes. Not repeated: verify-story-runtime.
   - Earlier batteries, compared with the logs of 8c6ebc5: move, typing and close-focus the same. Focus-fixes and edges differ only in the show() and nested cases. Reinsert 35 of 36 the same, the one difference is the accepted menu-qa-5; run in parallel with others, the count of animation ends also differed once, not in two runs alone.
   - New: every order of one to three calls of show(), show('last'), hide(), open = true and open = false in one tick, from five starting states, outside any handler, in ds-open, in ds-close, out of the page, and out and back in the same tick: 3875 cases per user agent, the same in both, no page errors (artifacts/qa-same-tick-log.txt). open, popup, aria-expanded and the order of events are right in all. 1022 cases break one of the battery's focus rules, 1474 in 8c6ebc5; none is new. They are the cases below.
   - With real keys: Arrow Down and Arrow Up on the trigger of a menu opened from code, then Escape, Tab, Enter or a move; all rows disabled; a ds-button trigger; an app button that calls show(); a ds-open handler that moves the menu with moveBefore. All right.
   - By design: a menu out of the page leaves focus where the person is when it comes back (menu-qa-6), and cannot give focus to a trigger that is out of the page.
   - Not raised, no click or key does these: show() and a close in the same tick on a closed menu (or while it is out of the page) never opens it, but the request stays, and the next open from code moves focus to a row (older than this commit). show('last') on an open menu that is out of the page goes back to the row that had focus, not the last one (older too). Open menus inside each other, moved: focus goes to the outer menu's row, before to the inner's (nesting is not supported).
3. Visual, zoom, reflow: not repeated, no style changed; the results for 112640d stand.
4. Screen reader: not run (needs a Mac). The built component has still to be heard with `verify-sr.mjs menu`. NVDA, Firefox: not run (platform).
5. Live site: not run (not applicable, the commit is not deployed).

## 2026-12-28 · VoiceOver run

VoiceOver on macOS, driven by Guidepup (`verify-sr.mjs`), in Safari and Chrome on the designer's Mac.

- Pass 3/3 in both browsers: open, move and close; checkable rows; open with VoiceOver's own click. Safari reads "Edit selected menu item (1 of 5) menu Actions" and "Show grid selected checked menu item (4 of 8)", Chrome the same without "selected". The Safari fix of menu-a11y-3 is heard on the built component, and Menu Item is covered here.
- NVDA and Firefox: not run (platform).

## 2026-12-28 · QA run for the lighter border (trigger change, commit 7515cd1)

**Verdict: pass-with-improvements.** The border is right; one improvement in the criteria, menu-qa-14. Only the border change was checked. `tests` in the front matter is now the browser battery, as the unit tests were not run. Headless Chromium on Linux.

1. Static: partial pass. Token build check up to date, tokens validate with 0 failures; in tokens.css only `menu/border` and `listbox/border` differ from the previous commit. Spec, criteria, this report and the mini log validate. Not run (nothing they cover changed): typecheck, build, core unit tests. Figma not read.
2. Tree and behaviour: pass. verify-menu-browser 58/58, axe zero violations on 16 Menu and Menu Item stories in both modes, and on Groups with the menu open. Border 1px, #e2e5e8 light and #42454a dark, in Open and Overview; 1.21:1 and 1.71:1 against the page; radius 12 and elevation/3 as before. Forced colours: 1px system-colour border, no shadow, 21:1 in light and dark.
3. Visual: pass for open menus in light, dark and forced colours (both). In light the shadow and the thin line mark the edge, in dark the lighter fill does; nothing clipped. The separator inside the menu is now slightly stronger than the outer edge, in both modes; not a finding. Not run (no size or layout changed): tablet and mobile, 200 % zoom. Older pictures in artifacts/ show the previous border.
4. Screen reader (VoiceOver): not run (no name, role or text changed; Linux). NVDA, Firefox: not run (platform).
5. Live site: not run (the commit is not deployed).
