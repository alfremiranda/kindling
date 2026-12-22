---
component: menu
specVersion: 0.1.0
run: '2026-12-21T23:59:00Z'
trigger: build
verdict: fail
automated:
  tests: 1402/1402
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
findings:
  - id: menu-qa-1
    type: bug
    severity: major
    category: visual
    source: "menu.ac.md menu-bld-4 (placement: below the trigger, start-aligned); designer decision menu-log-1 'the host must hug the trigger'"
    where: { story: Overview, mode: light, device: desktop, file: packages/core/src/menu/menu.stories.ts }
    observed: "In Overview both open menus sit about 390 px below their triggers and overlap each other. Triggers are at y=32; the popups are at y=454 (Actions: x32 w240; Small: x157.7 w240), so the Small menu covers the right half of the Actions menu (overview-light-desktop.png, overview-dark-mobile.png). Cause measured in the DOM: the stories wrapper is display:flex with min-block-size:420px, so each ds-menu host stretches to 420 px tall (host rect 32,32,77.7x420) and the popup anchors to the host (anchor-name is on the host), not to the 33 px trigger. The Open story, where the host is not stretched, places the popup correctly at y=67."
    expected: "Popup directly below its trigger, start-aligned, in every story (menu-bld-4); the anchor must follow the trigger whatever the parent layout does."
    repro: "Open http://127.0.0.1:6007/iframe.html?viewMode=story&id=molecules-menu--overview at 1440x900 and compare the popup top with the trigger bottom; or put a ds-menu as a child of any align-items:stretch flex or grid container taller than the trigger."
    ac: [menu-bld-4]
    fix: "Make the host hug the trigger regardless of its parent (for example :host { display: inline-block; align-self: start; justify-self: start; } or anchor-name on the slotted trigger), and fix the Overview story (align-items:flex-start). Add a stretched-parent case to verify-menu-browser.mjs."
  - id: menu-qa-2
    type: improvement
    category: ux
    source: judgement
    where: { story: Open, file: packages/core/src/menu/menu.stories.ts }
    observed: "In the Open story the menu is open at load and moves keyboard focus to the first row (document.activeElement is DS-MENU-ITEM Edit before any key). The first Tab then closes the menu (reason tab) and leaves the page. A forced-open docs story therefore steals focus on page load."
    expected: "An open attribute used for display should not move focus on load (WCAG 3.2.1 spirit); focus moves into the menu only when the user opens it."
    fix: "Skip the initial focus move when open is set before first render, or document that open is for static display only."
---

# Menu · QA

Run 2026-12-21, trigger build, headless Chrome (Google Chrome for Testing 158 through Playwright 1.63) on Linux against the built Storybook, plus an extra throwaway battery (artifacts/qa-extra-battery.mjs.txt, log in artifacts/qa-run-log.txt). No sound, no screen takeover (VoiceOver was not started). Menu and ds-menu-group covered here; ds-menu-item is QA'd separately.

**Verdict: fail.** One major bug (menu-qa-1), one improvement.

## Layers
1. Static: pass for typecheck (15/15), build (8/8) and the core unit suite (1402/1402, 29 for menu). `bun run test --force` as a whole ended red in this sandbox only because Playwright's own Chromium is not installed and port 6007 collided; I pointed the Playwright headless-shell path at /usr/bin/google-chrome and re-ran the pieces by hand: test-storybook 248/248 (32 suites), verify-story-runtime 271 entries 0 failures, verify-sr-match 31/31. Schema validation: see the run line below. Spec to Figma: spec figma.readAt 2026-12-21T23:50:00Z; figma-properties.json has only a date (recordedAt 2026-12-21), so newer-than cannot be decided, and no live Figma read was made. Not a confirmed drift.
2. Accessibility tree and behaviour: pass. verify-menu-browser.mjs 41/41 (axe zero violations on all 16 Menu and Menu Item stories in both modes; both the anchored and the script-fallback path). Full AX tree on Playground open: button "Actions", menu "Actions", four menuitems, no repeated name on an ancestor. Keyboard: Enter and Space open on the first row, ArrowUp opens on the last, arrows wrap, Home/End, typeahead (d goes to Duplicate), Escape returns focus to the trigger, Tab closes and moves on from the trigger, outside click closes, ArrowLeft/Right do nothing in a vertical menu (also in RTL). Roving tabindex: exactly one row has tabindex 0 at all times (0,-1,-1,-1 then -1,0,-1,-1); closed rows are not in the tab order (Tab lands on the trigger only). Focus move changed no row or menu rectangle (no layout shift); the inset stroke is visible (focus-stroke-light.png).
3. Visual matrix, zoom, reflow: fail because of menu-qa-1. Overview light/dark x desktop/tablet/mobile captured, no horizontal overflow at any size, at 200 % zoom (640 px wide at 2x) or at 320 px; popup stays in the viewport at 320. Near The Edge flips above and the end-edge menu opens toward the start (battery). RTL opens end-aligned and mirrors the shortcut (rtl-open.png). Forced colours: system-colour border, separators and focus stroke visible (forced-colors-open.png). Reduced motion: no running animations. Surface background equals the menu token in both modes (249,250,251 light; 46,49,52 dark); rows 32 px at md. Anti-AI look: no hits.
4. Screen reader (VoiceOver, Guidepup): not run (Linux, no macOS). NVDA, Firefox: not run (platform). Listed under manual.
5. Live site smoke: not run (branch not deployed to the live site; no storybook-deploy for this commit to wait on).

## Findings
- menu-qa-1 (major, visual): Overview popups detach from their triggers and overlap. See front matter.
- menu-qa-2 (improvement, ux): the Open story steals focus on load.

## For the designer
Accept the visual matrix once menu-qa-1 is fixed; the current Overview screenshots show the defect. Open from the build entry: group-element and trigger-aria still need a human call.
