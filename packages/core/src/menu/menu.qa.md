---
component: menu
specVersion: 0.1.0
run: '2026-12-25T00:21:30Z'
trigger: change
verdict: fail
automated:
  tests: 1533/1533
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
  codeConnect: pass
manual: [screen-reader, visual-matrix]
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
    ac: []
    proposedAc: "Given a ds-menu, closed or open, when it is moved in the page, then its trigger still opens and closes it by click and keyboard, with aria-haspopup and aria-expanded set, and open matches what is shown."
    status: open
  - id: menu-qa-5
    type: improvement
    category: ux
    source: "judgement; menu-a11y-3 (the same everywhere)"
    where: { file: packages/core/src/menu/ds-menu.ts }
    observed: "The one difference the re-insertion makes: a menu long enough to scroll, scrolled to 300, closed and opened from code (open = true, no row focused) starts at 0 with a Safari user agent and at 300 with Chrome's (Chromium engine, artifacts/qa-reinsert-log.txt). A person opening it focuses a row, which scrolls into view the same in both."
    expected: "The same everywhere, or the difference is accepted."
    fix: "Probably accept: starting at the top is reasonable. Otherwise reset scrollTop on every open in all browsers."
    status: open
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
