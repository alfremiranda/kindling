---
component: toast
specVersion: 0.2.0
run: '2026-12-28T19:18:39Z'
trigger: change
verdict: pass-with-improvements
automated:
  tests: 152/152
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
  codeConnect: pass
manual:
  - screen-reader
  - visual-matrix
aiLook:
  hits: 0
  verdict: pass
  codes: []
artifacts:
  - packages/core/src/toast/artifacts/visual-overview-light-desktop.png
  - packages/core/src/toast/artifacts/visual-overview-light-tablet.png
  - packages/core/src/toast/artifacts/visual-overview-light-mobile.png
  - packages/core/src/toast/artifacts/visual-overview-dark-desktop.png
  - packages/core/src/toast/artifacts/visual-overview-dark-tablet.png
  - packages/core/src/toast/artifacts/visual-overview-dark-mobile.png
  - packages/core/src/toast/artifacts/visual-playground-zoom200.png
  - packages/core/src/toast/artifacts/visual-playground-320.png
  - packages/core/src/toast/artifacts/visual-overview-reduced-motion.png
  - packages/core/src/toast/artifacts/visual-summary.json
  - packages/core/src/toast/artifacts/run6-battery-toast.txt
  - packages/core/src/toast/artifacts/run6-battery-dialog.txt
  - packages/core/src/toast/artifacts/run6-announce-probe.txt
  - packages/core/src/toast/artifacts/run6-announce-probe.mjs
  - packages/core/src/toast/artifacts/run6-inert-tree.txt
  - packages/core/src/toast/artifacts/run6-inert-tree.mjs
  - packages/core/src/toast/artifacts/run6-dialog-light-1200.png
  - packages/core/src/toast/artifacts/run6-dialog-light-320.png
  - packages/core/src/toast/artifacts/run6-dialog-dark-1200.png
  - packages/core/src/toast/artifacts/run6-dialog-dark-320.png
  - packages/core/src/toast/artifacts/run7-announce-probe.txt
  - packages/core/src/toast/artifacts/run7-edge-probe.mjs
  - packages/core/src/toast/artifacts/run7-edge-probe.txt
  - packages/core/src/toast/artifacts/run8-t8-probe.mjs
  - packages/core/src/toast/artifacts/run8-t8-probe.txt
  - packages/core/src/toast/artifacts/run8-battery-toast.txt
  - packages/core/src/toast/artifacts/run8-battery-dialog.txt
  - packages/core/src/toast/artifacts/run9-alert-probe.mjs
  - packages/core/src/toast/artifacts/run9-alert-probe.txt
  - packages/core/src/toast/artifacts/run9-alert-probe-before.txt
  - packages/core/src/toast/artifacts/run10-run9-repros.txt
  - packages/core/src/toast/artifacts/run10-alert-probe.mjs
  - packages/core/src/toast/artifacts/run10-alert-probe.txt
  - packages/core/src/toast/artifacts/run10-alert-probe-before.txt
  - packages/core/src/toast/artifacts/run11-run9-repros.txt
  - packages/core/src/toast/artifacts/run11-run10-repros.txt
  - packages/core/src/toast/artifacts/run11-alert-probe.mjs
  - packages/core/src/toast/artifacts/run11-alert-probe.txt
  - packages/core/src/toast/artifacts/run11-alert-probe-before.txt
  - packages/core/src/toast/artifacts/run11-ssr.txt
  - packages/core/src/toast/artifacts/run12-run11-repros.txt
  - packages/core/src/toast/artifacts/run12-move-probe.mjs
  - packages/core/src/toast/artifacts/run12-move-probe.txt
  - packages/core/src/toast/artifacts/run12-move-probe-before.txt
dod:
  - C8
  - C10
  - C13
  - C14
  - C15
  - C16
  - C17
  - C18
  - C19
  - C20
  - C21
  - C22
  - C23
  - C26
  - C27
  - C28
  - C31
  - C32
  - C33
findings:
  - id: toast-qa-1
    type: bug
    severity: minor
    category: a11y
    source: SC 4.1.3 Status Messages · SC 2.1.1 Keyboard · toast.mdx ("above everything else (z/toast)") · spec behavior[2]
    link: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
    where:
      story: Toaster
      mode: light
      device: desktop
      file: packages/core/src/toast/ds-toaster.ts
    observed: 'RE-RATED MINOR (run 3, Cowork ruling 2026-11-09 (a): launch = documentation plus the documented pattern). The docs say it: toast.mdx (The toaster) says a toast from the page''s toaster is drawn under a modal dialog''s backdrop, dimmed and out of reach, and tells the reader to place a <ds-toaster> inside the dialog and call its show(); the JSDoc of ds-toaster says the same. The pattern works (artifacts/run3-modal8.txt A, light and dark, qa3-modal-pattern-light.png and -dark.png, looked at): the card is at 816,711 360x65 above the backdrop (elementFromPoint at the card and at Undo = ds-toast / ds-button), a real mouse click on Undo runs the action and dismisses it with the dialog still open, Tab path from #second: ds-button > button | ds-toast > button | body, the AX tree has region "Dialog notifications" with the toast, Undo and Dismiss, axe 0 in both modes, Escape in the toast dismisses only the toast and hands focus back to #second, the next Escape closes the dialog (B). The battery''s step 8b (verify-toast-browser.mjs:277, 106/106 in run 3) asserts the same with a real dialog. toast() while the modal is open still uses the page''s toaster and the toast sits dimmed under the backdrop (C, qa3-modal-toast-fn-under.png), as documented. What the docs leave out is toast-qa-24. Run 2 text follows.  RESOLVED for its stated case (run 2, toast-log-3): with a native modal dialog in the document''s light DOM, toast() puts the toast in a toaster inside it; it is drawn above the backdrop (elementFromPoint at the toast and at Undo is ds-toast / ds-button), a real mouse click on Undo dismisses it (events ["dismiss:action"]) with the dialog still open, Tab reaches it (Tab path from #first: second | ds-toast > button | ds-button > button | ds-toast > button | body), the AX tree has region "Notifications" [live=polite] inside the dialog with the toast, its action and Dismiss, axe 0 in both modes with a five-tone stack, light and dark screenshots looked at (artifacts/run2-modal3.txt A, A2; run2-modal7.txt; qa2-modal-toast-light.png, qa2-modal-toast-dark.png, qa2-modal-stack-dark.png). What is left of the contract is in toast-qa-14 to -19, -22 and -23. Run 1 text follows. A toast shown while a native modal dialog (dialog.showModal()) is open is drawn UNDER the dialog backdrop and cannot be used (artifacts/run1-modal.txt, qa-modal-dialog-toast.png and qa-modal-dialog-toast-first.png, looked at). M1 (toast shown with the dialog open): the card is dimmed grey in the bottom-right corner; document.elementFromPoint at its centre is dialog#dlg; Playwright could not click the Undo action (timeout) and a real mouse click at it left the toast in place and the dialog open; Tab inside the dialog cycles "button#dclose | body | button#inside" and never reaches the toast; the AX tree has no Notifications region, no Undo and no title while the dialog is open (the page is inert), so a polite live region in an inert subtree is not announced either. M2 (toast first, then the modal opens): same. A non-modal dialog.show() (M3) is fine (z-index 1400 wins); a popover in the top layer (M4) covers the toast. The toaster is position:fixed with z-index 1400 (ds-toaster.ts:59-60); the top layer is above every z-index. A popover=manual toaster shown after the modal is NOT enough: it is outside the dialog, so it is inert too (run1-modal2.txt (a): elementFromPoint = dialog, click lands on the dialog); a toaster INSIDE the dialog works (run1-modal2.txt (b)). A "Saved" or "Could not save" confirmation of a dialog''s own submit is the canonical toast, and Dialog is the next batch.'
    expected: 'The toast is visible, reachable and announced whatever is open: toast.mdx says the toaster sits "above everything else"; SC 4.1.3 (a status message is exposed without a focus move) and SC 2.1.1 (the action and Dismiss work by keyboard) hold while a modal dialog is open.'
    repro: 'node packages/core/src/toast/artifacts/qa-scripts/modal.mjs and modal2.mjs; or in any Toast story: document.body.insertAdjacentHTML("beforeend", "<dialog id=d><button>x</button></dialog>"); d.showModal(); then press a Toaster-story button via the console (toast({ title: "Hi", action: { label: "Undo" } })).'
    fix: 'Designer ruling first (it is a cross-component contract with Dialog, batch C): (a) toast() puts the toast in a toaster inside the topmost open modal (document.querySelector("dialog:modal"), also [role=dialog][aria-modal=true] with inert siblings), creating one there if needed, and Dialog hosts a ds-toaster of its own; (b) say in toast.mdx that the toaster is below the top layer and that modal flows must mount a toaster inside the modal. A popover or top-layer toaster alone does not fix it (inert). If the designer rules that documentation is enough for launch, QA lowers this to minor on the next run; as it stands it is the only finding that holds the verdict at fail.'
    ac:
      - toast-cmp-2
      - toast-a11y-1
    proposedAc: A toast shown while a native modal dialog is open is visible above the backdrop, reachable by keyboard inside the modal, and exposed in the accessibility tree.
  - id: toast-qa-2
    type: bug
    status: resolved
    severity: minor
    category: a11y
    source: SC 2.4.3 Focus Order · AC toast-cmp-1 · ruling (max three visible, a fourth pushes the oldest visible one back)
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html
    where:
      story: Toaster
      mode: light
      device: desktop
      file: packages/core/src/toast/ds-toaster.ts
    observed: 'RESOLVED, verified in run 5 (artifacts/run5-fix-repros.txt): with the oldest toast''s action focused and a fourth toast shown, the visible set was D, C and A (B held back), focus stayed on A''s action, and the next Tab went on to A''s close button; with C in the middle focused and E and F shown, C stayed visible and focus stayed on it, three visible.  Earlier text follows.  OPEN, unchanged in run 3 (artifacts/run3-focus.txt and run3-focus2.txt are identical to run 2 apart from timing).  OPEN, unchanged in run 2 (artifacts/run2-focus2.txt, run2-focus.txt F7: focus on body, hidden = Toast A:true). A fourth toast holds back the oldest visible one even when that toast holds keyboard focus; focus is then lost to <body> and the next Tab starts from nowhere (artifacts/run1-focus.txt F7: focus on the oldest visible toast''s action, a fourth toast is shown, "focus on body | hidden = Toast D:false, Toast C:false, Toast B:false, Toast A:true", next Tab goes to body). Nothing hands focus back, because the toast did not leave: queue(true) just sets hidden (ds-toast.ts:335-339). The held toast''s clock is fine afterwards (run1-focus2.txt F7b: it comes back and leaves with the time it had left).'
    expected: 'A toast that holds focus is not taken out from under the person (SC 2.4.3: focus order preserved; the ruling "focus returns to where it was" applies to the toast that held it).'
    repro: node packages/core/src/toast/artifacts/qa-scripts/focus.mjs (F7) and focus2.mjs (F7b).
    fix: In reflow(), choose the toast to hold back among those that do not contain focus (skip a toast matching :focus-within), or, when queue(true) hides a toast with focus inside, give focus back to the toaster's returnTo first. Add a test with a focused toast and a fourth.
    ac:
      - toast-cmp-1
      - toast-int-5
  - id: toast-qa-3
    type: bug
    status: resolved
    severity: minor
    category: a11y
    source: SC 2.4.3 Focus Order · AC toast-int-5 ("focus returns to where it was before it entered the toaster") · ruling 5
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html
    where:
      story: Toaster
      file: packages/core/src/toast/ds-toaster.ts
    observed: 'RESOLVED, verified in run 5 (artifacts/run5-fix-repros.txt): (a) a non-delegating open-shadow host with focus on its second button: Escape ends on x-nd#h > button#m2; (b) the delegating host: x-del#h > button#m2 (not the first); ds-button neighbour: ds-button#h > button; (c) focus entering from nowhere (p1 focused, blurred, a click on the empty page) then Escape ends on body, not on p3.  Earlier text follows.  OPEN, unchanged in run 3 (artifacts/run3-focus.txt, run3-focus2.txt, run3-focus3.txt identical to run 2).  OPEN, unchanged in run 2 (artifacts/run2-focus.txt F4 and F4b end on body; run2-focus2.txt F4d; run2-focus3.txt). The return target is event.relatedTarget of the toaster''s focusin (ds-toaster.ts:105-108), which the browser retargets to the outermost shadow host, and it is only updated when relatedTarget is an Element. Measured (artifacts/run1-focus.txt, run1-focus2.txt): ds-button, ds-input, ds-field > ds-input and ds-select neighbours return correctly (F1 to F3b, F4c). (a) F4: focus was on the second button of an open-shadow custom element that does not delegate focus: Escape ends on body (host.focus() does nothing). (b) F4d: the same host with delegatesFocus and two buttons, focus was on the second one: Escape returns to the FIRST (x-del#nb > button#m1). (c) run1-focus3.txt: visit 1 entered from p3 and Escape returned to p3; the person then focused p1, blurred it and clicked the empty page, and focus entered the next toast from nowhere (relatedTarget null, here by a script focus() because headless has no browser UI to Shift+Tab from); the old target is kept and Escape jumps to button#p3, an element the person left long before.'
    expected: 'AC toast-int-5 and ruling 5: focus returns to the element that had it, and not to a different element or to <body>, whatever component hosted it.'
    repro: node packages/core/src/toast/artifacts/qa-scripts/focus.mjs (F4), focus2.mjs (F4d) and focus3.mjs (c).
    fix: 'Record the deep focused element instead of the retargeted one: on document focusout (or in the toaster''s focusin, read the previous activeElement from a document-level focusin listener that keeps event.composedPath()[0]) and call focus() on that node; clear the target when relatedTarget is null so the stale element is not used.'
    ac:
      - toast-int-5
  - id: toast-qa-4
    type: bug
    severity: minor
    category: rule
    source: AC toast-cmp-1 (newest on top, oldest held back) · ds-toaster.ts @slot ("newest first") · ruling 4
    where:
      story: Toaster
      mode: light
      device: desktop
      file: packages/core/src/toast/ds-toaster.ts
    observed: 'PARTLY RESOLVED (run 3, Cowork ruling of 2026-11-09: rank by arrival). Which three show is now right for an appending list: e1..e4 appended one per task, e1 held, e2 e3 e4 shown; a React 19 <Toaster> whose state appends shows e4, the newest, and holds one back (artifacts/run3-arrival.txt A, run3-react.txt E: ["e1","e2(hidden)","e3","e4"]); show() prepends and works (B); markup keeps first = newest (C); mixed markup, append and show() ranks by arrival (D); a toast moved in the DOM keeps its age (F); the held toast keeps its clock and comes back (H). Two things are left. (1) Where they sit: the stack is still laid out in DOM order, so for an appended list the newest toast is at the BOTTOM and the oldest visible one on top (A: e2@y710 e3@y768 e4@y826; qa3-arrival-append.png), against AC toast-cmp-1 "newest on top" (show() puts the newest on top, B: s4@y710). (2) Toasts that arrive in the same task rank first-in-DOM as newest, as the docs say for markup, but a framework that appends two in one render (React batch) gets the wrong pair: four appended in one task b1..b4 hold back b4, the newest (E); in React E the initial pair e1, e2 mount together (e1 ranks newer) and the batch e3, e4 ranks e3 over e4, so e2 is the one held back, not e1. Run 2 text follows.  OPEN, unchanged in run 2 (artifacts/run2-react.txt E: ["e1","e2","e3","e4(hidden)"], rebuilt React 19 bundle of the current @ds/react). The toaster treats DOM order as age: the first three children show, the rest are held back (reflow, ds-toaster.ts:127-132). toast() prepends, so it works. A React <Toaster> whose state APPENDS (the natural way to write a list) holds back the NEWEST toast and shows the oldest three (artifacts/run1-react.txt E: DOM ["e1","e2","e3","e4(hidden)"], visible e1 to e3, e4 is the newest; qa-react-toaster-append.png). With persistent toasts (duration 0) the new one never appears until a visible one is dismissed. The "newest first" rule appears only in the @slot JSDoc; toast.mdx says "You can also place a ds-toast yourself inside a ds-toaster" without it. The reverse order (state prepends) behaves (D).'
    expected: 'Ruling 4 and AC toast-cmp-1: the newest three show, newest on top; a fourth pushes the OLDEST visible one back.'
    repro: node packages/core/src/toast/artifacts/qa-scripts/react.mjs (D and E; the bundle recipe is in qa-scripts/README.txt).
    fix: 'Decide age by when a toast connected, not by its position: stamp each ds-toast at connectedCallback (a counter), have reflow() sort by it and set the visual order with CSS order (or flex-direction column-reverse), or say in toast.mdx (React section) that children must be newest first and warn in development when the last child is newer than the first.'
    ac:
      - toast-cmp-1
  - id: toast-qa-5
    type: bug
    severity: minor
    category: ac
    source: AC toast-int-3 ("a duration of 0 or less never leaves by itself") · SC 2.2.1 Timing Adjustable · judgement
    link: https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html
    where:
      story: Playground
      file: packages/core/src/toast/ds-toast.ts
    observed: '(run 3) still resolved; the undefined and null neighbour is fixed (toast-qa-20).  RESOLVED (run 2, toast-log-3): Infinity, MAX_SAFE_INTEGER, 2^31 and, as attributes, "Infinity" and "3000000000" now stay; NaN and the attribute "abc" fall back to the default (leave at 5.0 s, 8.0 s with an action); 2^31 - 1 stays as a timer value; toast({ duration: Infinity }) has effective 0, NaN 5000, 1e12 0 (artifacts/run2-timer3.txt, run2-timer2.txt T8, run2-timer.txt T8). One neighbour is not covered: duration = undefined, see toast-qa-20. Run 1 text follows. schedule() hands `remaining` straight to setTimeout (ds-toast.ts:346-351). Values the timer cannot hold fire at once: duration = Infinity, NaN, Number.MAX_SAFE_INTEGER and 2 ** 31 all leave after about 4 ms with reason timeout; 2 ** 31 - 1 is fine (artifacts/run1-timer2.txt T8; as attributes duration="Infinity", "abc" and "3000000000" also leave at 0 ms, run1-timer.txt T8). "Infinity" is what a developer writes for "stay"; NaN is what Number(undefined) gives. In React the handler then fires "timeout" and the controlled toast unmounts at once.'
    expected: 'A duration that is not a finite number up to 2 147 483 647 does not make the toast vanish instantly: at the least Infinity stays, like 0 (AC toast-int-3), and NaN falls back to the default.'
    repro: node packages/core/src/toast/artifacts/qa-scripts/timer2.mjs (T8).
    fix: In effectiveDuration (or schedule), treat !Number.isFinite(d) with d > 0 and d > 2147483647 as "stays", NaN as the default, and clamp the rest to 2147483647. Add a unit test per value.
    ac:
      - toast-int-3
  - id: toast-qa-6
    type: bug
    severity: minor
    category: responsive
    source: SC 1.4.4 Resize Text · SC 1.4.10 Reflow · AC toast-rsp-1
    link: https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
    where:
      story: Long Content
      mode: light
      device: mobile
      file: packages/core/src/toast/ds-toast.ts
    observed: 'PARTLY RESOLVED (run 3, toast-rsp-3). On a phone the problem is gone: at a 320 px viewport (device mobile, card 288) every action label, "Retry payment now" included, sits on its own row under a 186 px text column, height 125, nothing off-screen, and at root font 200 % height 260 with the top at 524 (artifacts/run3-narrow.txt, run3-narrow-old.txt; run 2 had a 31 px column and 852 px for the long label). Still open where the card is 360 wide (every viewport from 392 px up, because the container query only looks at the card''s width): at 1200 px with "Retry payment now" the text column is 70 px (h 162, the title breaks mid-word, as run 1); with root font 200 % "View details" is 906 px tall with its top at -130 and "Retry payment now" 1676 px at -900, off-screen (run3-narrow-old.txt, same numbers as run 2); the card width is fixed px so larger text gets no wider card. And the stack is still cut off with no scroll at 400 % page zoom (320 x 200 css px): three toasts with actions have tops -172, -74 and 59 (run3-zoom400.txt, qa3-zoom400-actions.png, looked at: the top two are partly or entirely above the viewport and cannot be reached). Run 2 text follows.  OPEN, unchanged in run 2 (artifacts/run2-narrow.txt is identical to run 1). The card has a fixed width (toast/width 360, clamped to the viewport) and the action is flex:none, so the action takes its width out of the text column and a long label, a narrow viewport or larger text leaves the text a sliver. The toaster is position:fixed with no max height and no scroll, so a toast taller than the viewport is cut off above it and cannot be scrolled to. Measured (artifacts/run1-narrow.txt, title + one-line message): 1200 px, "Retry payment now": text column 70 px, 162 px tall (qa-long-desktop.png: the title breaks mid-word, "subscripti on", a 629 px card with a longer message); 375 px, "View details": 86 px column; 320 px, "View details": 31 px column, 313 px tall, "Retry payment now": 0 px column, 852 px tall with its top at -76 (off-screen). Text-only enlargement (root font 200 %): 1200 px with "Retry": 296 px tall, "connecti on and"; 320 px with "Undo" or "Retry": 906 px tall, top at -130, the title is off-screen (qa-rootfont-200.png; qa-rootfont-400.png shows the 400 % case with the icon and the close icon staying tiny). 400 % page zoom on a 1280 x 800 window (320 x 200 css px): the three-toast stack is 277 px tall, the info toast is entirely above the viewport (y -117) and the Retry toast is cut (qa-zoom-400.png). The standard Long Content story (280 px, "Retry") is fine and the AC toast-rsp-1 text ("the action keeps its size") is met: the outcome is the problem.'
    expected: 'SC 1.4.4: text enlarged to 200 % without loss of content; SC 1.4.10: no loss of information at 320 css px; toast-rsp-1: the text wraps inside its column.'
    repro: node packages/core/src/toast/artifacts/qa-scripts/narrow.mjs and visual2.mjs.
    fix: 'Let the action drop under the text when the column gets narrow (flex-wrap on .root with a min-inline-size on .content such as 12ch, the action then takes its own row), let the card grow with the root font (max(360px, …rem) or ch based), and give the toaster max-block-size: calc(100dvh - 2 * offset) with overflow-y: auto so a tall stack stays reachable. Add a battery check at 320 px with a long action label and at root font 200 %.'
    ac:
      - toast-rsp-1
  - id: toast-qa-7
    type: improvement
    category: a11y
    source: SC 2.4.3 Focus Order · ruling 5 ("focus returns to where it was for ANY exit") · same kind as alert-qa-17
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html
    where:
      story: Toaster
      file: packages/core/src/toast/ds-toaster.ts
    observed: 'CLOSED BY RULING (run 3): Cowork ruled 2026-11-09 (b) item 3 that focus returns only on ds-dismiss exits; toast.spec.json:487 now says "only <prefix>-dismiss exits return focus; removing a toast from code (remove(), an unmount) does not" and artifacts/run3-focus.txt F8 is unchanged (handle.dismiss() hands back, remove() and innerHTML give body). toast.mdx does not say it yet (low value, no new finding). Run 2 text follows.  OPEN, unchanged in run 2 (artifacts/run2-focus.txt F8, run2-react.txt H1: focus ends on body). The hand-off runs only from ds-dismiss (ds-toaster.ts:110-119). A toast that leaves WITHOUT ds-dismiss while focus is inside it ends on <body>: element.remove(), toaster.innerHTML = "", and in React an app-driven unmount, the only way a controlled React toast leaves other than through its own close, action and Escape (artifacts/run1-focus.txt F8: handle.dismiss() hands back, element.remove() and innerHTML give body; run1-react.txt H1: the app unmounts the toast while focus is inside, focus body). With a toast in a React <Toaster>, Escape and close hand focus back correctly (run1-react2.txt). A one-line example: a Retry action succeeds, the app unmounts the toast, the keyboard user loses their place.'
    expected: 'Ruling 5: focus returns to where it was for any exit when focus was inside the toast.'
    fix: 'In the toaster, watch the slot (slotchange or a MutationObserver on childList): when a toast that contained focus is removed and document.activeElement is body, focus returnTo (guard as in alert-qa-14: only when focus is lost). Needs a decision on whether "any exit" includes consumer removal; if not, say it in toast.mdx.'
    ac:
      - toast-int-5
  - id: toast-qa-8
    type: improvement
    category: a11y
    source: SC 2.4.11 Focus Not Obscured (Minimum) · judgement
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
    where:
      story: Toaster
      mode: light
      device: desktop
      file: packages/core/src/toast/ds-toaster.ts
    observed: 'ACCEPTED AS AN IMPROVEMENT (run 3, ruling 2026-11-09 (b) item 2: Escape belongs to whatever has focus; log it, leave it for launch). artifacts/run3-hit.txt is unchanged. Run 2 text follows.  OPEN, unchanged in run 2 (artifacts/run2-hit.txt identical to run 1). Worse in one place: the same corner overlap now also hits the actions of a dialog on mobile, see toast-qa-19. The toaster sits fixed at the bottom-end corner and its toasts take the pointer, so a page control in that corner is covered while the toast is up. Measured (artifacts/run1-hit.txt, qa-focus-obscured.png, looked at): a "Save" button fixed 24 px from the bottom-right, focused by Tab under a persistent danger toast: all five probe points of the focused button hit the toast (ds-toast, ds-button) and only a corner of its focus ring shows. A transient toast goes within 5 to 8 s, but a persistent one (duration 0, the Error With Retry pattern) stays, Escape works only with focus inside the toast, and the toaster is the last thing in the tab order, so the keyboard user reaches the covered control first.'
    expected: 'SC 2.4.11: a focused control is not entirely hidden by author-created content. Page layout is the consumer''s, but the component that overlays it can make this a non-event.'
    fix: 'Options (designer): Escape anywhere on the page dismisses the newest toast when nothing in the page handles it (a common pattern, a change to the keyboard contract); or the toaster adds scroll-padding or a CSS custom property apps can use to reserve the corner; or at least say in toast.mdx that persistent toasts cover the corner and apps must keep controls out of it.'
  - id: toast-qa-9
    type: improvement
    category: a11y
    source: SC 3.1.2 Language of Parts · SC 2.4.6 Headings and Labels · decision (dismiss-label open) · judgement
    link: https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html
    where:
      story: Toaster
      file: packages/core/src/toast/ds-toaster.ts
    observed: '(run 3) still resolved on the elements; the part toast() cannot reach is toast-qa-21, now partly fixed.  RESOLVED (run 2, toast-log-3): dismiss-label on ds-toast and label on ds-toaster name the close button and the region in the AX tree ("Cerrar", "Notificaciones", a Japanese label read as the button name); an empty, whitespace-only or removed value falls back to Dismiss / Notifications, also when changed at runtime; React dismissLabel and label reach the elements (artifacts/run2-label.txt L1 to L4, run2-react3.txt R1). Not covered: toast() has no option for either, so a toast from toast() and a toaster that toast() creates are always English (toast-qa-21). Run 1 text follows. Two perceivable strings are fixed English: the close button''s aria-label="Dismiss" (ds-toast.ts:413, known open in toast-log-1: no dismiss-label as on Alert) and the toaster''s region name aria-label="Notifications" (ds-toaster.ts:163), which has no attribute or property at all, so a page in another language has an English landmark in the rotor, always present even when empty (AX tree: region "Notifications" [live=polite] with no children, run1-tree.txt 1). Everything else is slotted or consumer text; both icons and the glyphs are aria-hidden with no title. toast() cannot translate either.'
    expected: A name the integrator can set in the page language (as Alert's dismiss-label, alert-qa-8 resolved).
    fix: Add dismiss-label to ds-toast (and the React prop) and a label attribute to ds-toaster (default Notifications), both with a trimmed fallback (alert-qa-20), and let toast() read a dismissLabel option.
  - id: toast-qa-10
    type: improvement
    status: resolved
    category: ux
    source: AC toast-int-3 · AC toast-int-4 · judgement
    where:
      story: Playground
      file: packages/core/src/toast/ds-toast.ts
    observed: 'RESOLVED, verified in run 5 (artifacts/run5-fix-repros.txt): (a) duration 5000 with an action is gone at 5.8 s while an unset duration with an action is still alive then and gone by 8.4 s; (b) a 3 s toast moved in the DOM at 2.0 s left at 3004 ms. (c) was a synthetic case with no real source and stays unchanged.  Earlier text follows.  OPEN, unchanged in run 3 (artifacts/run3-timer.txt, run3-timer2.txt: T7, T9, T10 as before).  OPEN, unchanged in run 2 (artifacts/run2-timer.txt T7, T9, T10). Timer edges (artifacts/run1-timer.txt, run1-timer2.txt). (a) An explicit duration of 5000 with an action becomes 8000, because 5000 is the "not set" value (effectiveDuration, ds-toast.ts:280-282): T7, exists at 6.5 s; a consumer cannot ask for exactly 5 s with an action. (b) Moving a toast to another parent or position (disconnect and connect) restarts the full duration and clears nothing else: a 3 s toast moved at 2 s leaves at 5.0 s (T9); it matters for a keyed React reorder. (c) pointerleave with no earlier pointerenter restarts the clock from a stale remaining (T10, synthetic; no real source found, the paused set tracks the real ones). What works and is asserted: defaults 5, 8, 3 s and 0 stays; hover and focus pause and keep the time left (5.5 s for a 3 s toast hovered 2.5 s at 1 s); hover plus focus released one at a time; duration set after connect, later (restarts), to 0 (stops) and from 0 (starts); an action slotted at 0.5 s restarts at 8 s; simulated hidden tab (headless cannot hide a tab, see qa-scripts/README.txt) pauses, resumes, and holds across a hide and show with the pointer still down.'
    expected: The clock does what the author set and keeps its time when the node moves.
    fix: Default duration to undefined/null so an explicit 5000 stays 5000; keep `remaining` on disconnect and resume it on connect when the toast is moved within the same tick (or document that moving restarts it).
    ac:
      - toast-int-3
  - id: toast-qa-11
    type: improvement
    status: accepted
    category: ux
    source: judgement · ruling 4 (never first-in-first-out) · toast.mdx do/don't ("show more than three at once")
    where:
      story: Toaster
      file: packages/core/src/toast/ds-toaster.ts
    observed: 'OPEN, unchanged in run 3 (artifacts/run3-stack.txt: S2 60 toasts, 3 visible).  OPEN, unchanged in run 2 (artifacts/run2-stack.txt S2: 60 toasts, 3 visible). The queue has no cap and no de-duplication (artifacts/run1-stack.txt). 60 toasts of 1 s each, shown in one task: 3 visible, 57 held, the stack drains after 20 s, so the last one reaches the screen some 19 s after it was requested and long after what it says is stale; five identical "Could not save" toasts are five toasts. The stacking itself is right: A held back at 3 s with 1 s left comes back when B leaves and goes at 8.0 s (S1: B 7006, A 8001, C 8006, D 9010 ms). A closable="false", duration 0, action-free toast has no focusable control and no timer, so nothing but code can dismiss it (the docs ask closable=false only for brief, action-free confirmations that expire; nothing warns about the combination).'
    expected: A queue a consumer cannot flood and a toast that can always be dismissed.
    fix: 'Optional: a maximum queue length (drop the oldest held toast) or a dedupe key option on toast(); a one-time development warning for closable=false with duration 0 and no action.'
  - id: toast-qa-12
    type: improvement
    status: resolved # 2026-12-24: heard once in Safari and Chrome, see the re-run at the end
    category: a11y
    source: SC 4.1.3 Status Messages · judgement · same as alert-qa-11
    link: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
    where:
      story: Toaster
      file: packages/core/src/toast/ds-toaster.ts
    observed: 'OPEN (run 6). VoiceOver was heard on the designer''s Mac on 2026-12-24 (macOS 27.0.1, Safari 27.0.1, Chrome 159, Guidepup 0.39), BEFORE the fix of toast-log-13: the playground read and "danger that stays" pass in both browsers; "message sent" (the first toast of the page) was silent in Chrome in 2 of 2 tries and was not reached in Safari (a problem of the test, not a result); a toast in a Dialog was heard in Chrome as "Link copied Dismiss Dismiss" and was silent in Safari in 2 of 2 tries. toast-log-13 replaces the live region with a hidden announcer. In Chromium the mechanism is right (artifacts/run6-announce-probe.txt: the text goes in about 150 ms after arrival, into a rendered announcer, on the page and in the Dialog popover), but nobody has heard it yet: it closes only when the planned Mac re-run hears it. Worth adding to that run: a dialog that closes just after the 150 ms (B2 at 160 ms: the text was in the page for about 7 ms before the dialog''s announcer was hidden, and it is not said again on the page), which Chromium cannot judge.  Earlier text follows.  OPEN, unchanged in run 3 (artifacts/run3-tree.txt identical to run 2; VoiceOver not run).  OPEN, unchanged in run 2 (artifacts/run2-tree.txt identical to run 1; VoiceOver still parked). A toaster that toast() creates inside a dialog is created holding its first toast, the same late-live-region case; see toast-qa-23. The accessibility tree is right (artifacts/run1-tree.txt): an early toaster is region "Notifications" [live=polite] with no children; toasts are plain nodes (title, message, "Dismiss", the action) with no role; a held-back toast is out of the tree (display:none) and a fourth is in; the danger duration-0 toast is alert [live=assertive], set to alert at runtime when duration becomes 0 (6a, 6b) and back to no role for another tone (6c). What QA cannot say is how it is spoken: (1) toast() with no toaster in the page creates the toaster and the toast in one task, so the live region is created already holding its content (run1-tree.txt 4: "region created; slotted toasts at that moment: 1"), the pattern screen readers announce least reliably; the docs say mount a toaster early. (2) A held-back toast that returns goes from display:none to visible inside a polite region, which some screen readers read as a new addition: it may be announced a second time (S4). (3) The alert sits inside the polite region, so a danger toast that stays may be announced by both. (4) The announced subtree includes the action and Dismiss buttons.'
    expected: Each toast is announced once by VoiceOver in Safari and Chrome (and NVDA).
    fix: 'When the VoiceOver run is un-parked (A4): add toast.sr.json with Toaster-story scenarios (message sent, item deleted with Undo, danger that stays, four toasts and the return of the first) in Safari and Chrome. If the held-back toast is read twice, hold it back with visibility/inert and a different mechanism than display:none, or put aria-live="off" on it until it returns.'
    ac:
      - toast-a11y-1
      - toast-a11y-2
  - id: toast-qa-13
    type: improvement
    category: rule
    source: AGENTS.md R6/R13/R23 · AC toast-cmp-4 · judgement · same family as alert-qa-21
    where:
      story: Playground
      file: packages/core/src/toast/toast.mdx
    observed: 'PARTLY RESOLVED (run 3). (a) done: the spec keyboard row now reads "landmark navigation (screen reader rotor/regions)" (toast.spec.json:420) and the F6 claim is gone; (c) done for toast-cmp-5 (test title at toast.test.ts:805). Still open: (b) the spec''s a11y.reducedMotion still says "it only fades" (toast.spec.json:442), although the 2026-11-09 ruling is recorded at :516; (d) figma/code-connect/toast.figma.ts has no onDsDismiss; (e) packages/react/dist/Toast/Toast.test.js ships; (f) the Overview still breaks 2 + 2 + 1 at 1440 and 834 (visual-overview-light-desktop.png, visual-overview-dark-tablet.png, looked at). New: toast-rsp-3 is in no test title: the unit test that covers it is named toast-rsp-2 (toast.test.ts:846, a check of the CSS source) and the real checks are three battery lines with no id. Run 2 text follows.  PARTLY RESOLVED (run 2, toast-log-3): (a) toast.mdx no longer says F6 reaches the region, but toast.spec.json:420 still has a keyboard row "F6 / landmark navigation" (the Figma block''s wording, Cowork''s); (c) the React test is now named toast-cmp-4, but toast-cmp-5 (new) is in no test title: the unit test is named toast-qa-1 and the battery check carries no id (grep of packages/core/src, packages/react/src, apps/storybook/scripts finds toast-cmp-5 nowhere but the docs); still open and unchanged: (b) spec reducedMotion "it only fades" (toast.spec.json:442) against the ruling and AC toast-trn-1; (d) figma/code-connect/toast.figma.ts has no onDsDismiss; (e) packages/react/dist/Toast/Toast.test.js ships; (f) the Overview grid breaks 2 + 2 + 1 (visual-overview-light-desktop.png, looked at again). Run 1 text follows: Loose ends, none of them runtime. (a) toast.mdx:93 and spec a11y.keyboard say "F6 or the Notifications landmark reaches it": in browsers F6 moves between browser panes (address bar, page), not to page landmarks; headless Chromium has no browser UI so QA could not test it, but the claim is not a page feature (landmark navigation in a screen reader is). (b) toast.spec.json a11y.reducedMotion says "under reduced motion it only fades", the ruling and AC toast-trn-1 say it appears with no animation (the battery asserts animation-duration 0s and my capture shows the enter animation finished at once, qa-reduced-motion.png); the spec text comes from the Figma block ("fades or appears"), so the block wording is Cowork''s. (c) toast-cmp-4 is the only one of 27 testable ids that appears in no test (the four React tests cover it by content). (d) figma/code-connect/toast.figma.ts writes <Toast tone=...> with no onDsDismiss: the snippet a developer copies is a toast that warns in development and never leaves. (e) packages/react/dist/Toast/Toast.test.js ships (compiled test file, as alert-qa-21e). (f) The Overview grid breaks 2 + 2 + 1 at 1440 and 834 (danger alone on the third row, visual-overview-light-desktop.png), as alert-qa-12. (g) A React build with no bundler define (a native-ESM page) has no process, so the guarded read returns false and the warning prints: acceptable and expected; production bundles do not warn (run1-react-production.txt).'
    expected: Docs, spec, snippet and test ids agree with the rulings.
    fix: (a) say "landmark navigation (a screen reader's landmarks list)" and drop F6, in the mdx and in the Figma block; (b) align the block and the spec text; (c) name toast-cmp-4 in the React test titles; (d) add onDsDismiss to the snippet or a comment; (e) exclude **/*.test.tsx from packages/react/tsconfig.json; (f) one tone per row or two columns with a caption row.
    ac:
      - toast-cmp-4
      - toast-trn-1
  - id: toast-qa-14
    type: bug
    severity: minor
    category: a11y
    source: SC 4.1.3 Status Messages · toast.mdx ("it leaves with the dialog") · toast-qa-1 ("A Saved or Could not save confirmation of a dialog's own submit is the canonical toast")
    link: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
    where:
      story: Toaster
      mode: light
      device: desktop
      file: packages/core/src/toast/ds-toaster.ts
    observed: 'RE-RATED MINOR AND CARRIED TO BATCH C (run 3). The toast() lookup that dropped toasts is gone (toast-log-5) and Cowork put the hand-over in the Dialog registry (Batch C). For the documented pattern the behaviour is as run 2 measured: a toast shown in the dialog''s own toaster is hidden with the dialog; show() then close() in one task never shows it and it runs out unseen after 4 s (artifacts/run3-modal8.txt D1: visible 0, in the DOM 1, then 0), and two persistent toasts shown across a close and reopen are both still there, stale, on the next open (D2: "Round 2, Round 1"). The docs do not say so (toast-qa-24). Run 2 text follows.  A toast that lives in a dialog''s toaster is lost, or shown again later, when the dialog closes. (1) The natural order of a dialog''s submit handler, toast() then dialog.close() in the same task: the toast goes into the dialog, the dialog becomes display:none, nothing is visible on the page (qa2-modal-toast-then-close.png is a blank page), the toast is still in the DOM and leaves by its timer 4 s later without ever having been seen (artifacts/run2-modal3.txt F2: "visible on page = 0 | toast in DOM = 1", then "after its 4 s: toasts in DOM = 0"). The reverse order, close() then toast(), shows it (F2: visible 1). (2) Four toasts shown in the dialog (A persistent, B, C, D 3 s each), dialog closed: 0 visible, B, C and D expire unseen while it is closed, only the persistent A is left and comes back when the dialog is reopened (F1: "4 s later: Toast A", "dialog reopened: visible toasts = Toast A"). A toast that was queued behind the first three is lost the same way. (3) Persistent toasts pile up in the closed dialog''s toaster and appear again, stale, on every later open: three open/close rounds with one duration-0 toast each, the third open holds "Round 3, Round 2, Round 1" (D). The next toast() after the dialog closes does find the right toaster (the page''s: D "toasters dialog#dlg:3, body#:1", F1) and a dialog removed from the DOM takes its toasts with it (F3).'
    expected: A status message the person was meant to read is not dropped because the thing it was shown in closed (SC 4.1.3); toast.mdx says the toast "leaves with the dialog", which is only acceptable if the toasts that are still live are handed on, not dropped; a toast does not reappear a session later.
    repro: 'node packages/core/src/toast/artifacts/qa-scripts/modal3.mjs F (and D); or showModal(), toast({ title: "Saved" }), close() in one handler.'
    fix: When the dialog that hosts a toaster closes (its close event, which fires after close() returns, so toast() then close() is covered), move the toaster's live toasts to the next host up (the next open modal's toaster, else the page's toaster) with the time they had left, and drop what has expired; on the way back in, an empty toaster. Best done by the same registry as toast-qa-15, so Dialog owns the hand-off. Add a unit test for toast() then close() and for four toasts then close().
    ac:
      - toast-cmp-5
    proposedAc: When the modal dialog that hosts a toast closes, every toast still alive (visible or queued) moves to the page's toaster with the time it had left; none is dropped unseen and none is shown again when the dialog reopens.
  - id: toast-qa-15
    type: bug
    severity: minor
    category: a11y
    source: SC 4.1.3 Status Messages · SC 2.1.1 Keyboard · toast-qa-1 · toast.mdx ("While a modal dialog is open ... toast() puts its toast ... inside that dialog")
    link: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
    where:
      story: Toaster
      mode: light
      device: desktop
      file: packages/core/src/toast/ds-toaster.ts
    observed: 'RESOLVED BY REMOVAL (run 3): toast() no longer looks for a modal at all (ds-toaster.ts:200-206, the page''s toaster = one not inside a dialog), so a dialog in a shadow root or a custom aria-modal modal is not mis-detected; the contract is explicit placement, a <ds-toaster> inside the modal, which works wherever the modal is built (a shadow-root dialog hosts its own toaster). The registry for Dialog is Batch C. Severity lowered with it. Run 2 text follows.  toast() finds a modal with document.querySelectorAll("dialog[open]") filtered by :modal, which sees only native dialogs in the document''s light DOM. (a) A showModal() <dialog> inside a shadow root is not seen: toast() reports 0 open dialogs, uses the body toaster, and the toast is drawn dimmed under the backdrop with elementFromPoint = x-dialog (artifacts/run2-modal4.txt M, qa2-shadow-modal.png, looked at). Dialog (batch C) is specified as "Native <dialog> + showModal()" (.bus/to-code.md, 2026-11-04) in a Lit component whose styles live in its shadow root (R7, R9), so its inner dialog will be in a shadow root: the contract does not cover the component it was written for. Every third-party web-component dialog is the same. (b) A custom modal (role=dialog aria-modal=true with the rest of the page inert, what Radix, Headless UI and MUI do) is not seen either; with the early page toaster the docs ask for, the toast lands in an inert subtree: inert = true, elementFromPoint at Undo = the scrim, the AX tree has neither Undo nor Notifications (artifacts/run2-modal6.txt, qa2-custom-modal.png). This is toast-qa-1 again for those modals.'
    expected: The toast is visible, reachable and announced whatever modal is open (toast-qa-1; SC 4.1.3, SC 2.1.1).
    repro: node packages/core/src/toast/artifacts/qa-scripts/modal4.mjs M; modal6.mjs.
    fix: 'Stop looking for modals in the DOM. Give toast() a registry of hosts that a modal pushes when it opens and pops when it closes: ds-dialog (and any custom modal, through a small exported function or a composed ds-toast-host event) registers the toaster it owns, toast() uses the last registered host (which is also the topmost in the top layer, see toast-qa-16) and falls back to the page''s toaster. Keep the native light-DOM lookup as a convenience for plain HTML. Say in toast.mdx which modals are covered.'
    ac:
      - toast-cmp-5
    proposedAc: toast() uses the toaster of the topmost open modal, whether it is a native dialog in the light DOM, a dialog inside a shadow root (Dialog) or a modal that registers itself.
  - id: toast-qa-16
    type: bug
    severity: minor
    category: a11y
    source: SC 4.1.3 Status Messages · AC toast-cmp-5 ("the topmost open modal dialog")
    where:
      story: Toaster
      mode: light
      device: desktop
      file: packages/core/src/toast/ds-toaster.ts
    observed: 'RESOLVED BY REMOVAL (run 3): there is no topmost-modal lookup any more; each modal uses its own toaster. Run 2 text follows.  With two open modals, "topmost" is the last one in DOM order, but the top layer is ordered by when showModal() ran. B before A in the DOM, A opened first and B second (B on top): toast() goes to #a, and elementFromPoint at the toast is dialog#b, so the toast is under B''s backdrop (artifacts/run2-modal4.txt H2, qa2-nested-modal-wrong.png, looked at: the toast is dimmed behind the second dialog). The usual cases work: B after A in the DOM (H1) and B nested in A (H3) go to B; when B closes the next toast() goes to A (H4).'
    expected: The toast goes to the modal that is actually on top.
    repro: node packages/core/src/toast/artifacts/qa-scripts/modal4.mjs H.
    fix: The registry in toast-qa-15 gives the order for free (last pushed = last opened). Without it, pick the modal whose box contains document.elementFromPoint at its own centre, or the one holding document.activeElement.
    ac:
      - toast-cmp-5
    proposedAc: With two modals open, toast() goes to the one that was opened last, whatever the DOM order.
  - id: toast-qa-17
    type: bug
    severity: minor
    category: rule
    source: AC toast-cmp-5 · AC toast-cmp-1 (newest on top) · judgement
    where:
      story: Toaster
      mode: light
      device: desktop
      file: packages/core/src/toast/ds-toaster.ts
    observed: 'RESOLVED BY REMOVAL (run 3): toast() no longer creates a toaster in a dialog; with a React <Toaster> nested in a native modal and toast() called, one toast box shows at the corner (the React one), the toast() toast goes to a toaster on the body (artifacts/run3-react3.txt R2: toasters rt@div:1 | rt2@dialog:0 | (created)@body:1, boxes: React toast only; run 2 had two boxes on the same spot). Run 2 text follows.  toast() reuses a toaster that is a direct child of the modal (Array.from(modal.children)), not one nested deeper. A ds-toaster mounted inside a wrapper, which is the usual shape of a dialog (<dialog><form><div>...<ds-toaster/>), is ignored: toast() creates a second toaster as a child of the dialog, and the two fixed toasters stack their toasts at the same place, 816,726 360x50 both, so one hides the other (artifacts/run2-modal4.txt K, qa2-modal-two-toasters.png, looked at: only "From toast()" is visible, "From the mounted toaster" never). Same with a React <Toaster> nested in the dialog: React toasts and toast() toasts overlap exactly (artifacts/run2-react3.txt R2, qa2-react-toaster-in-dialog.png); a React <Toaster> that is a direct child of the dialog works (R5). Also on the page side: a toaster inside any dialog, open or not, is skipped as a page toaster (closest("dialog")), and one inside a shadow root is not found, so toast() adds a second one to body (N).'
    expected: One toaster per modal; the newest three on top, newest first, wherever the toaster sits inside it (AC toast-cmp-1).
    repro: node packages/core/src/toast/artifacts/qa-scripts/modal4.mjs K; react3.mjs.
    fix: modal.querySelector("ds-toaster") (a descendant, not a child), excluding toasters of a nested dialog; or the registry of toast-qa-15, where the mounted toaster registers itself.
    ac:
      - toast-cmp-5
      - toast-cmp-1
    proposedAc: A toaster mounted anywhere inside the open modal is the one toast() uses; no second toaster is created next to it.
  - id: toast-qa-18
    type: bug
    status: resolved
    severity: minor
    category: responsive
    source: toast.mdx ("above everything else") · spec toaster placement (bottom-end corner of the viewport) · SC 1.4.10 Reflow · judgement
    link: https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
    where:
      story: Toaster
      mode: light
      device: desktop
      file: packages/core/src/toast/ds-toaster.ts
    observed: 'RESOLVED, verified in run 5 (artifacts/run5-fix-repros.txt, run5-dialog-transform-corner.png, looked at): a <ds-toaster> in a showModal() dialog with transform: scale(1), filter, will-change: transform, contain: paint and plain: popover=manual, popover-open, the 360 x 58 card 24 px from the right and bottom of the viewport, outside the dialog box, elementFromPoint = ds-toast, Tab reaches the toast, a click on Undo dismisses it and the dialog stays open, close and reopen keep it on top, a closed dialog renders no toast, removing the dialog leaves no :popover-open and no page errors.  Earlier text follows.  OPEN for the documented pattern, carried to Batch C (run 3). A plain <ds-toaster> inside a dialog is placed against the dialog when the dialog has a transform: with transform: translateY(0) a 360x65 toast lands at 450,372 inside the 474x128 dialog at 363,336 instead of the viewport corner (artifacts/run3-modal8.txt E, qa3-modal-transform.png). The Dialog block''s popover=manual toaster (Batch C) is the fix; until then the docs should warn (toast-qa-24). Run 2 text follows.  A toaster inside a dialog is position:fixed, so it is placed against the viewport only while no ancestor creates a containing block. When the dialog has transform (an enter animation left at translateY(0) or scale(1) with fill-mode forwards), filter, will-change: transform or contain: paint, the toaster is placed against the dialog''s box: a 360 x 105 toast lands at 450,332 inside a 474 x 128 dialog, sits on its content, and its top (332) is above the dialog''s top (336), so the card is cut by the dialog''s overflow (artifacts/run2-modal4.txt I, qa2-modal-transform.png, looked at: the Undo, the text and the close icon sit on top of the dialog''s own text and the card''s top edge is cropped). Plain, margin-only (a side sheet) and no-transform dialogs are fine (viewport corner). Dialog enter animations are in the motion guide (09, overlay()), so the transform case is the likely one.'
    expected: The toast is at the viewport corner, whole, whatever styling the dialog has (spec placement; toast.mdx).
    repro: node packages/core/src/toast/artifacts/qa-scripts/modal4.mjs I.
    fix: 'Make the toaster inside a dialog a popover (popover="manual", showPopover() on connect, with the UA popover styles reset: inset auto, margin 0, border 0, padding 0, background transparent, overflow visible, height auto). The top layer is placed against the viewport whatever the dialog''s transform, a descendant of the dialog stays interactive (the page outside is the inert part), and nothing clips it. Verified in a sketch: in a transformed, overflow:hidden dialog the card is at 816,691 360x85 (the viewport corner), elementFromPoint = ds-toast, a real click on Undo dismisses it and the dialog stays open (artifacts/run2-modal5.txt, qa2-modal-popover-toaster-sketch.png). Add a battery check with transform: scale(1) on the dialog.'
    ac:
      - toast-cmp-5
    proposedAc: A toast in a modal is at the viewport's bottom-end corner and whole when the dialog has a transform, filter or will-change.
  - id: toast-qa-19
    type: bug
    severity: minor
    category: responsive
    source: SC 2.4.11 Focus Not Obscured (Minimum) · SC 2.5.8 Target Size · toast-qa-8 (same family) · judgement
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
    where:
      story: Toaster
      mode: light
      device: mobile
      file: packages/core/src/toast/ds-toaster.ts
    observed: 'RESOLVED BY RULING (run 3): Dialog is never a bottom sheet in v1, so toasts keep their normal placement above it. At 390 px with a dialog and a persistent danger toast with an action the toast is at 24,715 342x105 and the dialog at 0,358 406x128: clear (artifacts/run3-modal8.txt F, qa3-modal-mobile.png). Run 2 text follows.  On mobile the toaster is bottom-centre, and a dialog becomes a bottom sheet (10-multidevice: Dialog is a bottom sheet, full width, from the bottom), so a toast shown in the dialog sits on the sheet''s footer actions. A persistent "Could not delete" danger toast (the Error With Retry pattern, the likeliest toast in a dialog: a failed submit) over a 390 px bottom-sheet dialog covers 71 % of the focused Delete button and the point at its centre hits the toast: Delete 314,804 55x21, toast 24,735 342x85, elementFromPoint at Delete = ds-toast (artifacts/run2-modal4.txt J, qa2-modal-footer-390.png, looked at). At 1200 px the dialog is centred and the toast is clear of it (J, qa2-modal-footer-1200.png). The button is not entirely hidden, so SC 2.4.11 is met at AA, but a click lands on the toast and the toast persists until dismissed. The page-level version is toast-qa-8; in a dialog the covered controls are the dialog''s own primary actions.'
    expected: A toast in a dialog does not sit on top of the dialog's own actions.
    repro: node packages/core/src/toast/artifacts/qa-scripts/modal4.mjs J.
    fix: 'Designer''s choice: a toaster inside a dialog anchors to the top of the viewport on mobile (below the status bar); or it sits above the sheet''s top edge (offset by the dialog''s height, for example through a CSS custom property the Dialog sets); or the sheet''s footer reserves the space while a toast is up. Decide with the Dialog design in batch C.'
    ac:
      - toast-cmp-5
    proposedAc: At mobile width a toast in a dialog does not cover the dialog's footer actions.
  - id: toast-qa-20
    type: bug
    severity: minor
    category: ac
    source: AC toast-int-3 · toast-qa-5 (the same family; toast-qa-5 fixed Infinity and NaN) · SC 2.2.1 Timing Adjustable
    link: https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html
    where:
      story: Playground
      file: packages/core/src/toast/ds-toast.ts
    observed: 'RESOLVED (run 3): duration undefined, null and NaN are the default. Real React 19: [["undef","timeout",5008],["none","timeout",5008],["null","timeout",5008]], nothing left mounted (artifacts/run3-react4.txt); as properties and attributes p-undef leaves at 5006 ms, p-null at 5006, p-nan at 5004, a-abc at 5007, act-nan at 8002 (run3-timer3.txt). A side effect to know: duration = null used to stay forever and now takes the default; Infinity, 0 and negatives still stay. Run 2 text follows.  effectiveDuration handles NaN but not undefined: duration = undefined gives effectiveDuration undefined and setTimeout(undefined-valued delay) fires at once. In real React 19, <Toast duration={undefined} onDsDismiss={...}> (the usual way to write an optional duration, duration={options.duration}) leaves with reason timeout 9 ms after it mounts and the controlled toast unmounts; the same toast with no duration prop leaves at 5.0 s (artifacts/run2-react4.txt: ["undef","timeout",9], ["none","timeout",5007]; run2-timer3.txt: p-undef leaves at 2 ms). duration = null stays forever (effective null). toast({ duration: undefined }) is fine (the option is only applied when defined).'
    expected: 'No value that means "not set" makes the toast vanish at once: undefined (and null) fall back to the default, like NaN does.'
    repro: node packages/core/src/toast/artifacts/qa-scripts/timer3.mjs and react4.mjs.
    fix: In effectiveDuration, treat anything that is not a number (undefined, null, NaN) as TOAST_DURATION; add a unit test and a React test with duration={undefined}.
    ac:
      - toast-int-3
    proposedAc: A duration of undefined or null is the default duration.
  - id: toast-qa-21
    type: improvement
    category: a11y
    source: SC 3.1.2 Language of Parts · toast-qa-9 (the part that is not fixed) · judgement
    link: https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html
    where:
      story: Toaster
      file: packages/core/src/toast/ds-toaster.ts
    observed: 'PARTLY RESOLVED (run 3): toast({ dismissLabel: "Fermer" }) now names the close button "Fermer" (artifacts/run3-label.txt L5: close name = Fermer). Still open: a toaster that toast() creates is always named "Notifications" (L5: region name = Notifications), and a toaster''s label does not reach the toasts it holds. Run 2 text follows.  dismiss-label and label exist on the elements, but toast() has no option for either (ToastOptions: tone, title, message, action, duration, icon, closable). A toast from toast() always has a button named Dismiss, and a toaster that toast() creates is always named Notifications, so a page in another language that uses the helper gets the English names (artifacts/run2-label.txt L5: toast({ dismissLabel: "Fermer", label: "Avis" }) gives "Dismiss" and "Notifications"). Mounting its own <ds-toaster label="..."> fixes the region, not the button.'
    expected: The helper can name its parts for the page's language, or the toaster can set the language once for its toasts.
    fix: Add dismissLabel to ToastOptions, and either let a toaster's dismiss-label default apply to the toasts it holds (a CSS-free property the toaster pushes to its children) or document that translated pages mount their own toaster and pass the label per toast.
  - id: toast-qa-22
    type: improvement
    category: ux
    source: toast.mdx ("above everything else (z/toast)") · judgement
    where:
      story: Toaster
      file: packages/core/src/toast/toast.mdx
    observed: 'PARTLY RESOLVED (run 3): the toaster section of toast.mdx now says a modal dialog needs its own toaster, but its first sentence still says the toaster sits "above everything else (z/toast)" (toast.mdx:90), and (a) a toast shown just before a modal opens (it stays under the backdrop), (b) a popover covering the corner and (c) which Escape wins are still undocumented. Run 2 text follows.  Top-layer limits that are true after the fix and undocumented (toast.mdx still says the toaster is above everything else). (a) A toast shown just before a modal opens stays in the page''s toaster, under the backdrop: dimmed, inert, its clock still running (artifacts/run2-modal3.txt E: elementFromPoint at the toast = dialog#dlg, qa2-modal-toast-before-modal.png, looked at); the next toast() goes into the dialog, so two toasters show side by side. (b) A popover in the top layer (popover=manual or auto) that reaches the toast corner covers the toast: elementFromPoint = div#pop (G, qa2-popover-over-toast.png, as run 1); a non-modal dialog.show() does not (z-index 1400 wins; the toast is on top, G). (c) Escape: with focus in the toast it dismisses only the toast, and the dialog stays open and takes focus back to the control that had it; the next Escape closes the dialog (B: log ["dismiss:escape"], then ["dismiss:escape","cancel:dlg","close:dlg"]); with focus in the dialog Escape closes the dialog and the toast goes with it (B, and see toast-qa-14). This is the right order (the innermost thing first) but it is not written down.'
    expected: The docs say where the toaster is and is not above, and which Escape wins.
    fix: Say it in toast.mdx (focus section and the toaster section). For (a), with the registry of toast-qa-15, the toaster of a modal that opens could take over the live toasts of the page toaster; otherwise document it.
  - id: toast-qa-23
    type: improvement
    status: resolved
    category: a11y
    source: SC 4.1.3 Status Messages · SC 2.4.3 Focus Order · toast-qa-12 · judgement
    link: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
    where:
      story: Toaster
      file: packages/core/src/toast/ds-toaster.ts
    observed: 'OPEN, unchanged in run 3, for Batch C (the Dialog registry, a toaster hosted from the start, the focus trap, Dialog scenarios in toast.sr.json).  Notes for the Dialog contract that could not be tested without a Dialog. (a) Native showModal() has no focus trap: Tab from the last dialog control goes to the toast (action, Dismiss), then leaves the page (body), then wraps to the first control; the toast is the last stop in the dialog (artifacts/run2-modal3.txt A2, C). A Dialog that adds its own trap by listing focusables at open time will not know a toast that arrives later, and a toast control could end up as the "last" stop. QA''s own trap probe (L) excludes the toaster by construction and is not evidence. (b) The toaster is created by the first toast() inside the dialog, so its live region is created already holding the toast, the case toast-qa-12 says screen readers announce least reliably; a Dialog that hosts a toaster from the start avoids it. (c) A dialog that closes while the toast holds focus returns focus to its opener (native), and the toast does not run its own hand-off (artifacts/run2-modal7.txt: focus = button#opener). (d) The Notifications region is now part of the dialog''s accessible content, read after the dialog''s own content.'
    expected: The Dialog build and the toast contract agree on the trap, the early live region and the order.
    fix: 'In Batch C: Dialog hosts a ds-toaster from the start and registers it (toast-qa-15); its focus trap uses the live set of tabbable nodes, toaster included; add Dialog scenarios to toast.sr.json (VoiceOver, Safari and Chrome) when A4 lifts: toast shown while the dialog is open, once.'
    ac:
      - toast-a11y-1
    # 2026-12-24: (a) the Dialog adds no trap, Tab is left to the browser so a later toast is in the order (dialog.test.ts guard); (b) ds-dialog renders its own ds-toaster from the start, registered while open (dialog-cmp-1); (c) native focus return to the opener, accepted; (d) the region reads after the dialog content, accepted. Dialog scenarios in toast.sr.json need VoiceOver on a Mac and stay with toast-qa-12.
  - id: toast-qa-24
    type: improvement
    category: content
    source: toast.mdx · toast-qa-1 ruling (documentation is the launch contract) · judgement
    where:
      story: Toaster
      file: packages/core/src/toast/toast.mdx
    observed: 'The docs give the pattern (a <ds-toaster> inside the dialog and its show()) but not what it costs, and these are the things a developer will hit first. (1) A toast shown in a dialog''s toaster is hidden with the dialog: show() then close() in one submit handler never shows it and it runs out unseen after its duration (artifacts/run3-modal8.txt D1: visible on page 0, in the DOM 1, then 0 after 4 s); persistent toasts stay in the closed dialog and come back, stale, on the next open (D2: "Round 2, Round 1"). So the confirmation of a dialog''s own submit ("Saved") has to be shown from the page''s toaster after close(), which the docs do not say. (2) A dialog with a transform, filter or will-change (an enter animation left at translateY(0)) places the toaster against the dialog, not the viewport corner, and clips it (E, qa3-modal-transform.png: toast at 450,372 inside the dialog at 363,336). (3) toast() while a modal is open still puts the toast under the backdrop without a warning. (4) toast.mdx:90 still opens the toaster section with "above everything else".'
    expected: 'The launch contract is documentation (ruling 2026-11-09 (a)), so the page lists the pattern with its limits: the dialog toaster leaves with the dialog (show it after close() for a submit confirmation), avoid transform on the dialog until Dialog hosts a popover toaster, and the first sentence says "above the page, below an open modal".'
    fix: 'Add three sentences and one example to the toaster section of toast.mdx (a dialog''s own toaster; the submit confirmation after close(); no transform on a dialog that hosts a toaster) and reword "above everything else".'
  - id: toast-qa-25
    type: bug
    severity: minor
    category: a11y
    source: 'SC 2.4.3 Focus Order · SC 1.3.2 Meaningful Sequence · AC toast-rsp-3 · AC toast-int-5 ("Tab: action, then close")'
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html
    where:
      story: Long Content
      mode: light
      device: mobile
      file: packages/core/src/toast/ds-toast.ts
    observed: 'In the narrow layout the close button is moved up with CSS order (ds-toast.ts:233-247: .close order 2, .action order 3) but the DOM order stays action, then close, so Tab goes to the action on the bottom row first and then jumps up to the close button in the top-right corner. Measured at a 320 px mobile viewport (artifacts/run3-focus-narrow.txt): Tab 1 = Retry at 65,739 82x32, Tab 2 = Dismiss at 263,672 24x24; at a 360 px card (414 px viewport) the order matches the picture (Retry 252,726 then Dismiss 346,730). qa3-focus-narrow-320-light-close.png and -dark-action.png, looked at: the ring is whole and clear in both, the move is upward.'
    expected: 'The keyboard order follows the visual order (SC 2.4.3): top-right close before the action under the text, or the other way round with the close button laid out after the action.'
    repro: node packages/core/src/toast/artifacts/qa-scripts/focus-narrow.mjs
    fix: 'Designer''s choice, because the wide layout has the ruled order (action, then close). In the narrow layout either lay the close button out after the action (the end of the action row, not top-right), or make the DOM order close first and let the wide layout use CSS order to keep the action before the close button.'
    ac:
      - toast-rsp-3
      - toast-int-5
  - id: toast-qa-26
    type: improvement
    category: visual
    source: AC toast-rsp-3 ("start-aligned with it") · 01 principles · judgement
    where:
      story: Overview
      mode: light
      device: mobile
      file: packages/core/src/toast/ds-toast.ts
    observed: 'In the narrow layout the action BOX is start-aligned with the text (artifacts/run3-narrow.txt: actionStart = textStart = 49 with the icon, 17 without; run3-labeloffset.txt: host, inner button and content all at x = 65), as the battery asserts. The ghost button has no visible box, so the eye reads its label, and the label starts 23 px in from the text edge: "Undo" at x = 88 under a title at x = 65, "Retry payment now" also at 88, because the 82 px wide button centres its label (qa3-narrow-320-icon.png, qa3-narrow-320-longaction.png, visual-overview-light-mobile.png, looked at). Labels of different widths therefore start at different x. The focus ring shows the box edge at the text edge (qa3-focus-narrow-320-dark-action.png).'
    expected: 'To the eye the action is "start-aligned with the text" (the ruling): the label, or a ring-less button with the label at the text edge.'
    fix: 'Designer to say which: align the label (a negative inline-start margin equal to the ghost button''s own inline padding, with the focus ring then reaching 12 px left of the text edge, still inside the card) or accept the box alignment.'
  - id: toast-qa-27
    type: improvement
    category: responsive
    source: AC toast-rsp-3 · ruling 2026-11-09 (b) ("when the card is under 360 px wide") · judgement
    where:
      story: Overview
      mode: light
      device: mobile
      file: packages/core/src/toast/ds-toast.ts
    observed: 'For the designer to confirm, not a defect against the ruling. The card is min(360, viewport - 32) on mobile, so the narrow layout (action under the text, 20 px taller) applies at every viewport under 392 px, not only at 320: card 358 at 390 px (iPhone 12 to 15), 343 at 375 (SE, mini), 328 at 360 (most Android), 288 at 320; at 414 px the card is 360 and the action stays beside the text (artifacts/run3-narrow.txt: viewport 390 icon h 105 "under", viewport 414 h 85 "beside"; the Overview at 390 puts the action under the text in all five tones, visual-overview-light-mobile.png, looked at). The ruling text gave 320 px as the example. At 360 the card is 2 px short at a 390 px phone.'
    expected: 'The designer confirms that the action goes under the text on common phones (360 to 391 px), or moves the threshold (for example a narrower breakpoint such as 320 px cards) so only very narrow cards wrap.'
    fix: 'If only the narrowest phones should wrap, lower the container query width (for example to 300 px); no other change is needed because the layout is a pure container query.'
  - id: toast-qa-28
    status: resolved
    type: improvement
    category: content
    source: 'AGENTS.md R23 (the mini log records what was decided) · docs/rulings.md 2026-11-10 Toast'
    where:
      story: Toaster
      mode: light
      device: desktop
      file: packages/core/src/toast/CHANGELOG.md
    observed: 'Mini-log entry toast-log-8 (2026-11-26) says "the forced-colours ring (qa-26) is accepted" and "Tab order stays ... (qa-25 kept)". toast-qa-26 in this report is the action label inset 23 px from the text edge, not a forced-colours ring; no Toast finding about a forced-colours ring exists, and the ruling of 2026-11-10 in docs/rulings.md (line 129) says "box alignment of the action accepted", i.e. toast-qa-26 is accepted as box alignment. toast-qa-25 (tab order, still typed bug/minor above) and toast-qa-26 and -27 are therefore ruled but still listed as open in this report, and toast-qa-27 is resolved by the 320 px threshold (battery: a 328 px card keeps the action beside the text, a 288 px card puts it under).'
    expected: 'The mini log names the finding it answers correctly (toast-qa-26 = action label inset, accepted as box alignment), and the report marks -25 (accepted, ruled 2026-11-10), -26 (accepted) and -27 (resolved by the ruling) so the open list is true.'
    fix: 'Correct the wording in toast-log-8 (a new log entry, not an edit of the old one) and mark the three findings with their rulings on the next build or fix run.'
  - id: toast-qa-29
    type: improvement
    status: resolved
    category: content
    source: toast.mdx (toaster section) · toast-qa-18 fix (toast-log-10) · toast-qa-24
    where:
      story: Toaster
      file: packages/core/src/toast/toast.mdx
    observed: 'toast.mdx:95 still says "the dialog must not have a <code>transform</code> (the toaster is placed against it, not the viewport)". After toast-log-10 a toaster inside a native dialog is a popover and sits at the viewport corner whatever the dialog''s transform, filter, will-change or contain (run 5, artifacts/run5-fix-repros.txt). The sentence is now wrong and sends authors away from a pattern that works. toast.mdx is not in the working tree changes.'
    expected: The docs describe the behaviour the code has (toast-log-10; AGENTS.md docs-match-code).
    fix: Replace the transform limit in toast.mdx with one sentence that a toaster inside a native dialog is raised to the top layer as a popover and stays at the viewport corner; keep the other limits (leaves with the dialog, toast() under a modal).

  - id: toast-qa-30
    type: bug
    status: resolved
    severity: minor
    category: a11y
    source: AC toast-a11y-6 · SC 4.1.3 Status Messages · docs/rulings.md 2026-12-24 Toast
    link: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
    where:
      story: Toaster
      file: packages/core/src/toast/ds-toaster.ts
    observed: 'RESOLVED, verified in run 7 (artifacts/run7-announce-probe.txt): B4 and B5 are said once on the page after the dialog closes, B7 once in the dialog after it opens. What the new check still gets wrong is in toast-qa-35 and -36. Earlier text follows. A toast is marked as announced even when the announcer cannot be heard, and is then never said. announce() adds it to `announced` without checking that the announcer is rendered and not inert (artifacts/run6-announce-probe.txt). B4: toast() and then dialog.open = true in the same handler: the toast is in the page toaster, the text goes in at 153 ms while the page is inert behind the dialog. B5: dialog.open = true and then toast() in the same task: the same, because the dialog registers its toaster only in its next update, so the toast goes to the page toaster under the backdrop. In both the accessibility tree has no trace of the toast while the dialog is open (run6-inert-tree.txt), and after the dialog closes the toast is visible on the page with no new announcement. B7: show() on a toaster in a closed native dialog, showModal() 300 ms later: the text went into an announcer that was not rendered (height 0); the toast is visible in the dialog and never said. Awaiting dialog.updateComplete before toast() works.'
    expected: Each toast that a person can see is announced once; an announcement that cannot be heard yet is still pending.
    repro: 'With @kindling-ds/core loaded and a closed ds-dialog d in the page: d.open = true; toast({ title: "Opened", duration: 0 }); wait 500 ms; d.open = false. No announcement is made after the close. Or artifacts/run6-announce-probe.mjs B4, B5, B7.'
    fix: 'In announce(), before marking the toast, check that the announcer is rendered and not behind an open modal; if it is not, keep the toast pending and try again when the dialog closes or opens. For B5 the Dialog could also register its toaster as soon as open is set.'
    ac:
      - toast-a11y-6
  - id: toast-qa-31
    type: bug
    status: resolved
    severity: minor
    category: a11y
    source: AC toast-a11y-6 ("announced once in its life", "alert instead") · docs/rulings.md 2026-12-24 Toast
    link: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
    where:
      story: Toaster
      file: packages/core/src/toast/ds-toaster.ts
    observed: 'RESOLVED, verified in run 7 (artifacts/run7-announce-probe.txt): E3, E5 and B6 give one alert and no entry; E1 and E2 give one entry and no alert. Earlier text follows. An error that stays can be exposed twice, as an alert and as an announcer entry (artifacts/run6-announce-probe.txt). E5: a danger toast with duration 0, then three more toasts 20 ms later: role=alert is rendered visible, the toast is held back and loses the role, and at 150 ms the announcer says it as well. B6: the same when its dialog closes 50 ms after the toast (alert at 1 ms, entry at 202 ms on the page). E3: the same when its duration changes from 0 to 5000 at 50 ms. The other way round, E1 and E2: a toast that has been announced politely and then becomes danger with duration 0 gets role=alert while visible, a second announcement. When the hold-back or move comes after 150 ms (E4, B6 at 300 ms) it is right.'
    expected: One announcement, by the alert or by the announcer, never both.
    repro: 'toast({ tone: "danger", title: "Could not save", duration: 0 }); 20 ms later show three toasts with duration 0: the first is alert and then an announcer entry. Or artifacts/run6-announce-probe.mjs E1, E2, E3, E5, B6.'
    fix: 'Put a toast in `announced` when it is spent as a visible alert (spendAlert), and let isAlert be false for a toast that the announcer has already said.'
    ac:
      - toast-a11y-6
  - id: toast-qa-32
    type: improvement
    status: resolved
    category: a11y
    source: AC toast-a11y-6 · judgement
    where:
      story: Toaster
      file: packages/core/src/toast/ds-toast.ts
    observed: 'RESOLVED, verified in run 7 (artifacts/run7-announce-probe.txt): D1, a title slotted at 300 ms is said (up to 500 ms later); D3, hidden and aria-hidden text is left out and the wrapped action is said as Retry upload. Earlier text follows. What is said can differ from what is shown (artifacts/run6-announce-probe.txt). (a) D1: a toast that is empty when the 150 ms are up is marked as announced with no text, so a title that is slotted at 300 ms is never said (at 1 and 100 ms it is). (b) D3: announcement uses textContent, so hidden and aria-hidden text is said ("C ***. msg hid"), and an action wrapped in another element is said by its text ("Retry") and not by the aria-label of the button inside ("Retry upload"). An aria-label on the slotted ds-button itself is used ("Undo delete").'
    expected: 'The announcement has the text a screen reader finds in the toast, and an empty toast stays pending until it has text.'
    fix: 'Mark the toast only when there is text, and try again on its slotchange; skip [hidden] and [aria-hidden=true] nodes; look for the aria-label on the first button or link inside the slotted action.'
  - id: toast-qa-33
    type: bug
    status: resolved
    severity: minor
    category: rule
    source: AGENTS.md R23 · kickoff/schemas/acceptance-criteria.schema.json (criterion ids) · judgement
    where:
      file: packages/core/src/toast/toast.ac.md
    observed: 'RESOLVED, verified in run 7: the new criterion is toast-a11y-9 in the ACs, spec and test, toast-a11y-6 is the focus one again, and no id repeats in toast.ac.md. Earlier text follows. Two criteria have the id toast-a11y-6: the new "each toast is announced once" and the older "the buttons show keyboard focus", in toast.ac.md (front matter and body) and in toast.spec.json. Tests, findings and coverage counts that name toast-a11y-6 are ambiguous. The validator does not check that ids are unique.'
    expected: Every criterion has its own id, and an existing id keeps its meaning.
    repro: "grep -n 'id: toast-a11y-6' packages/core/src/toast/toast.ac.md gives two lines."
    fix: 'Give the new criterion the next free id (toast-a11y-9) in the spec, the ACs, the test title and later log entries. A unique-id check in tools/spec-pipeline/validate.mjs would catch the next one.'
    ac:
      - toast-a11y-6
  - id: toast-qa-34
    type: improvement
    status: resolved # 2026-12-24: the Spec text 361:5853 was changed and read back; readAt moves with the next full read
    category: rule
    source: AGENTS.md R13a · component-qa layer 1 (the spec is a parse of the Figma spec block)
    where:
      file: packages/core/src/toast/toast.spec.json
    observed: 'NOT VERIFIED in run 7: toast-log-15 says the Spec text in Figma (361:5853) was updated, but QA did not read Figma and figma.readAt is still 2026-11-26. It closes with the next Figma read. Earlier text follows. The fix commit changed description, a11y.role and two criterion hints in toast.spec.json by hand; figma.readAt is still 2026-11-26 and toast-log-13 does not list a Figma update as open. The Figma 08 Spec block was not read in this run, but if it still has the 2026-10-29 aria-live=polite text the next read will bring the old contract back.'
    expected: 'The Figma spec block carries the 2026-12-24 ruling, or the log says that it has to be updated.'
    fix: 'Update the block in Figma and read it again, or record it as open in the next mini-log entry.'
  - id: toast-qa-35
    type: bug
    status: resolved # 2026-12-24, toast-log-17: browser check in verify-dialog-browser.mjs
    severity: minor
    category: a11y
    source: AC toast-a11y-9 · SC 4.1.3 Status Messages
    link: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
    where:
      story: Toaster
      file: packages/core/src/toast/ds-toaster.ts
    observed: 'audible() does not find the topmost modal, so it is wrong in both directions (artifacts/run7-edge-probe.txt). (T1, REGRESSION of 56e848c) A ds-dialog opened over a native modal dialog that is its sibling: toast() goes to the ds-dialog, is visible and usable there, and is not said while the native dialog stays open (nothing after 1.5 s; the previous commit said it). The check looks only at the native dialog, because the toaster is the last registered host and its own dialog is in a shadow root that querySelectorAll does not reach. (T4, as before the commit) A toaster in native dialog A with native dialog B opened over it: the text goes in while A is inert and is not repeated when B closes. (T7, as before) The same for a toast on the page under a modal dialog in a shadow root. Right: ds-dialog inside the native dialog, a native dialog with its own toaster over a ds-dialog, nested ds-dialogs, non-modal dialogs.'
    expected: 'A toast in the topmost dialog is said at once; one under any modal dialog waits until that dialog closes.'
    repro: 'With a sibling <dialog id=n> and <ds-dialog id=d>: n.showModal(); d.open = true; await d.updateComplete; toast({ title: "T", duration: 0 }). The .announcer in the toaster of d stays empty until n closes. Or artifacts/run7-edge-probe.mjs (T1).'
    fix: 'At the least, treat a registered host that is last in hosts as audible when its own dialog is a :modal (that repairs T1). For T4 and T7, compare with the topmost modal and not with any modal, for example by a hit test or by tracking the order in which dialogs open. Add a browser check for T1.'
    ac:
      - toast-a11y-9
  - id: toast-qa-36
    type: improvement
    status: resolved
    category: a11y
    source: AC toast-a11y-9 · judgement
    where:
      story: Toaster
      file: packages/core/src/toast/ds-toaster.ts
    observed: 'The wait of toast-qa-30 does not cover two kinds of toast (artifacts/run7-edge-probe.txt; both as before the commit). T6: an error that stays, shown just before a dialog opens, gets role=alert while the page is inert; after the dialog closes it is visible with the same role and the announcer adds nothing. Whether a screen reader speaks the alert when the page stops being inert was not tested. T8: a toast with the default 5 s keeps its clock running under the dialog, so if the dialog stays open longer the toast leaves without having been said.'
    expected: 'An error that nobody could hear is said when it can be; a toast that waits to be heard does not run out first.'
    fix: 'Hear T6 on the Mac first. If it is silent, let the toaster give the alert role only when it is audible. For T8, consider pausing the clock while the toast waits.'
    ac:
      - toast-a11y-9
    # 2026-12-28: T8 fixed (toast-log-19): a toast waiting to be heard keeps its clock stopped. T6 (an error that stays, shown just before a dialog opens) still needs a VoiceOver listen on the Mac, so the finding stays open.
    # 2026-12-28, run 9: T6 was heard on the Mac: silent in Safari and Chrome. Fixed in 6501f2d (toast-log-21) and verified headless: the error is put in the announcer once after the dialog closes. Open until VoiceOver is heard saying it.
    # 2026-12-28: T6 heard on the Mac after the fix, in Safari and Chrome, once each. Closed.
  - id: toast-qa-37
    type: bug
    status: resolved # 2026-12-28, run 10, commit 826e023: B2, B3, G, H, L2 and M1 are each said once (artifacts/run10-run9-repros.txt)
    severity: minor
    category: a11y
    source: AC toast-a11y-9 ("each toast is announced once") · SC 4.1.3 Status Messages
    link: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
    where:
      story: Toaster
      file: packages/core/src/toast/ds-toast.ts
    observed: 'An error that stays is marked as spoken as soon as it has rendered with its role, before the toaster has checked (at 150 ms) whether anyone could hear it. If it is held back, moved or changed in that window it loses the role and never reaches the announcer (artifacts/run9-alert-probe.txt; not a regression, HEAD~1 also never says it). B2: four errors 30 ms apart under a modal dialog: E2, E3 and E4 are said after it closes, E1 never. B3: an error, then three infos 50 ms later: the infos are said, the error never. H: toast() in an open ds-dialog that closes 0, 50 or 100 ms later: the error moves to the page with no role (at 0 ms the role existed for 1 ms) and an empty announcer, while an info toast in the same place is said (H3). G and L2: the toaster is moved, or React reorders the list, 50 to 60 ms after arrival under a dialog. M1: the error becomes a 5 s warning 60 ms after arrival under a dialog: it leaves while the dialog is still open, never said; an info toast waits and is said (M2). Whether a screen reader catches the short-lived alert in H was not heard.'
    expected: 'An error that nobody could hear yet is still pending: whoever holds it next says it once, like any other toast.'
    repro: 'With <ds-toaster id=t> and <dialog id=n>: n.showModal(); then t.show({ title: "E" + i, tone: "danger", duration: 0 }) for i = 1 to 4, 30 ms apart; wait 1 s; n.close(); wait 1 s. The announcer has E2, E3, E4 and not E1. For H: open a ds-dialog, then toast({ title: "E", tone: "danger", duration: 0 }); dialog.open = false.'
    fix: 'spendAlert() and willUpdate() should set spoken only when the alert could be heard, and otherwise set unheard so the announcer says it. alertHeard alone is too late (150 ms): the existing test "an error on screen for a moment is spoken by its role" holds one back after 20 ms on an open page, so the audible check has to be made at that moment. Listen to H on the Mac before choosing how a moved error behaves.'
    ac:
      - toast-a11y-9
  - id: toast-qa-38
    type: bug
    status: resolved # 2026-12-28, run 10, commit 826e023: D1 is said once and a later duration runs (artifacts/run10-run9-repros.txt). The neighbouring case is toast-qa-40
    severity: minor
    category: a11y
    source: AC toast-a11y-9 · SC 4.1.3 Status Messages
    link: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
    where:
      story: Toaster
      file: packages/core/src/toast/ds-toaster.ts
    observed: 'A toast waiting under a dialog ("Uploading") that becomes an error that stays shortly before the dialog closes is not said (artifacts/run9-alert-probe.txt D1; the same in HEAD~1). It gets role=alert while the page is inert, and the next retry (every 500 ms) finds the page audible, takes the alert for heard and returns. That return also skips hold(false), so the clock stays stopped for good: given duration = 500 afterwards, the toast is still there 1.5 s later. If the dialog stays open past the next retry it works (D2).'
    expected: 'The error is said once when the dialog closes, and a duration given later runs.'
    repro: 'n.showModal(); const h = t.show({ title: "Uploading" }); wait 750 ms; h.element.tone = "danger"; h.element.duration = 0; wait 20 ms; n.close(); wait 1.2 s: the announcer is empty. Then h.element.duration = 500; wait 1.5 s: h.element.isConnected is true.'
    fix: 'In announce(), an alert that has already been waiting (it was held, or an earlier try found the page not audible) goes through deferAlert() and the announcer instead of being taken for heard. That path also calls hold(false).'
    ac:
      - toast-a11y-9
  - id: toast-qa-39
    type: bug
    status: open # run 11: S1 and S4 resolved; Q1, Q2 and Q8 remain and wait for the designer (was set to accepted without a ruling)
    severity: minor
    category: a11y
    source: AC toast-a11y-9 ("each toast is announced once") · AC toast-a11y-6 · SC 4.1.3 Status Messages
    link: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
    where:
      story: Toaster
      file: packages/core/src/toast/ds-toast.ts
    observed: 'REGRESSION of 826e023: an error can now be put out twice where the page can be heard, once as role=alert and once in the announcer (artifacts/run10-alert-probe.txt; the previous commit used only the role, run10-alert-probe-before.txt). (Q1, Q2, Q8) No dialog at all: an error that is moved in its first 150 ms (its toaster is re-appended, it goes to another toaster, or React reorders the list) has role=alert for about 50 ms and is then said by the announcer. (S1) A toast that waited under a dialog and becomes an error 50 ms after the dialog closed has role=alert on the open page for 350 ms and is then said by the announcer. (S4) The same for a waiting toast that was held back, became an error, and gets room after the dialog closed. Not affected: errors that are not moved, errors held back or given a timer on an open page (Q4, Q5), a React list that puts a new error first (Q9). Whether a screen reader really speaks both was not heard.'
    expected: 'An error on a page that can be heard is announced once, by its role or by the announcer, not both.'
    repro: 'Q1, on a page with <ds-toaster id=t> and no dialog: t.show({ title: "E", tone: "danger", duration: 0 }); wait 50 ms; document.body.append(t); wait 900 ms: role=alert was on, and the announcer got "E". S1: n.showModal(); const h = t.show({ title: "Uploading" }); wait 750 ms; n.close(); wait 50 ms; h.element.tone = "danger"; h.element.duration = 0; wait 1.2 s.'
    fix: 'For S1 and S4: a toast that is already waiting to be said should not take role=alert at all (isAlert false while it waits); the announcer says it. For Q1, Q2 and Q8: a move between places that can be heard is ambiguous, so listen on the Mac to an alert that lives 50 ms, then either accept the double or defer only when the alert leaves a dialog.'
    ac:
      - toast-a11y-9
      - toast-a11y-6
    # 2026-12-28, builder (toast-log-23): fixed for a waiting toast that becomes an error (S1, S4: it never takes the role, said once). Accepted for an error that is moved within 150 ms of arriving on an open page (Q1, Q2, Q8): it cannot tell a move from a dialog handing it on, and an error heard twice is better than one never heard.
    # 2026-12-28, run 11, commit bcb4675: S1 and S4 verified: no role, said once (artifacts/run11-run10-repros.txt). Q1, Q2 and Q8 are still put out twice, as the builder says. That is a builder decision; docs/rulings.md has no ruling for it, so the status is open until the designer accepts it. Whether both are spoken was not heard.
  - id: toast-qa-40
    type: bug
    status: resolved # run 11, commit bcb4675: S2, S3, U1 and U2 are said once and the clock runs (artifacts/run11-run10-repros.txt). A neighbour is toast-qa-41
    severity: minor
    category: a11y
    source: AC toast-a11y-9 · SC 4.1.3 Status Messages
    link: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
    where:
      story: Toaster
      file: packages/core/src/toast/ds-toast.ts
    observed: 'What counts is whether the page can be heard when the toaster or spendAlert() looks, not when the role appeared, so an alert that appeared under a dialog is still lost if the dialog closes before that look (artifacts/run10-alert-probe.txt; not a regression, the previous commit gives the same). (S2) A waiting toast becomes an error under the dialog, the dialog closes, and 50 ms later the toast gets duration 1000: never said, and its clock stays stopped (still there 3 s later), because spendAlert() marks it spoken and announce() then returns before hold(false). (S3) The same when three new toasts hold it back 50 ms after the close; a duration given later does not run either. (U1) An error under a native dialog that closes 30 or 100 ms later keeps its role and is never put in the announcer. (U2) The same with three infos after the close: the infos are said, the error is not. That such an alert is silent follows from the Mac run of T6 (toast-qa-36); these timings were not heard.'
    expected: 'An error whose role appeared where nobody could hear it is said once when it can be, and a toast that no longer waits has a running clock.'
    repro: 'S2: n.showModal(); const h = t.show({ title: "Uploading" }); wait 750 ms; h.element.tone = "danger"; h.element.duration = 0; wait 20 ms; n.close(); wait 50 ms; h.element.duration = 1000; wait 3 s: the announcer is empty and h.element.isConnected is true. U1: n.showModal(); t.show({ title: "E", tone: "danger", duration: 0 }); wait 30 ms; n.close(); wait 1.2 s: the announcer is empty.'
    fix: 'Record whether the page could be heard at the moment the role appears (updated() and queue(false)), and use that in spendAlert() and announce(). Not giving a waiting toast the role (toast-qa-39) also closes S2 and S3. As a safety net, release the hold whenever a toast becomes spoken.'
    ac:
      - toast-a11y-9
    # 2026-12-28, builder (toast-log-23): fixed: an alert that would appear where nobody can hear it never takes the role, and a waiting toast stays with the announcer. S2, S3, U1 and U2 are said once with the run 10 probe, and the clock runs again.
  - id: toast-qa-41
    type: bug
    status: resolved # verified in run 12, commit e857af0 (artifacts/run12-run11-repros.txt)
    severity: minor
    category: a11y
    source: AC toast-a11y-9 · SC 4.1.3 Status Messages
    link: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
    where:
      story: Toaster
      file: packages/core/src/toast/ds-toast.ts
    observed: 'A remainder of toast-qa-40, not a regression (the previous commit gives the same). When a toaster and its error enter the page together under a native modal dialog that closes about 30 ms later, the error takes role=alert while the page is inert and is never put in the announcer (artifacts/run11-alert-probe.txt: P1 as markup, P3 with React). The likely cause: the toast renders before the first reflow() of the toaster gives it canBeHeard, so checkAlert() cannot decide; by the 150 ms look the page can be heard and the alert counts as heard. If the dialog stays open past that look it works (P1, 700 ms). An error added to a toaster that is already there works, also from React (V1, V2), and so does toast() that has to create the toaster (P2).'
    expected: 'The error is said once when the dialog has closed.'
    repro: 'On a page with <dialog id=n>, <div id=r> and no toaster: n.showModal(); r.innerHTML = "<ds-toaster><ds-toast tone=danger duration=0><span slot=title>E</span></ds-toast></ds-toaster>"; wait 30 ms; n.close(); wait 1.2 s: role=alert is on and the announcer is empty.'
    fix: 'When reflow() first gives a toast canBeHeard, let a toast that already has the role check it at once, and defer if the page cannot be heard.'
    ac:
      - toast-a11y-9
    # 2026-12-28, builder (toast-log-26): fixed; the run 11 probe gives the expected result, and the other probes of runs 9 to 11 are unchanged.
  - id: toast-qa-42
    type: bug
    status: resolved # verified in run 12, commit e857af0 (artifacts/run12-run11-repros.txt)
    severity: minor
    category: a11y
    source: AC toast-a11y-6 · SC 4.1.3 Status Messages
    link: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
    where:
      story: Toaster
      file: packages/core/src/toast/ds-toast.ts
    observed: 'REGRESSION of bcb4675, in a rare use: a toast that leaves its toaster unsaid and stands alone in the page no longer gets role=alert when it becomes an error that stays, and nothing else says it (artifacts/run11-alert-probe.txt; the previous commit gives the role, run11-alert-probe-before.txt). P6: it was waiting under a dialog, and isWaiting stays true for good. P4: its toaster was removed, and the canBeHeard it keeps from that toaster answers false. Older, same cause (P5): such a waiting toast keeps its clock stopped, so a 1 s toast is still there 2.5 s after the dialog closed.'
    expected: 'A toast with no toaster speaks for itself (role=alert) and its clock runs.'
    repro: 'P6: n.showModal(); const h = t.show({ title: "I", duration: 0 }); wait 700 ms; document.body.append(h.element); n.close(); wait 100 ms; h.element.tone = "danger"; wait 900 ms: no role, spoken is false. P5: the same with duration 1000 and no tone change: still connected after 2.5 s.'
    fix: 'When a toast connects outside a toaster, clear canBeHeard, unheard and the unheard pause.'
    ac:
      - toast-a11y-6
      - toast-a11y-9
    # 2026-12-28, builder (toast-log-26): fixed; the run 11 probe gives the expected result, and the other probes of runs 9 to 11 are unchanged.
  - id: toast-qa-43
    type: bug
    status: open
    severity: minor
    category: a11y
    source: AC toast-a11y-9 · SC 4.1.3 Status Messages
    link: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
    where:
      story: Toaster
      file: packages/core/src/toast/ds-toast.ts
    observed: 'REGRESSION of e857af0, in a very rare use: an error waiting under a modal dialog that is taken out of its toaster, stands alone while the dialog is still open, and is put back in a toaster before the dialog closes is never said (artifacts/run12-move-probe.txt C2; the previous commit says it once, run12-move-probe-before.txt). Standing alone it takes role=alert in the inert page; when it leaves again, spendAlert(true) finds no canBeHeard and marks it spoken. Out and back in one task works (C3), and so does a direct move to another toaster (B2). Read from the DOM, not heard.'
    expected: 'The error is said once when the dialog has closed.'
    repro: 'With <dialog id=n> and <ds-toaster id=t>: n.showModal(); const h = t.show({ title: "E", tone: "danger", duration: 0 }); wait 700 ms; document.body.append(h.element); wait 100 ms; t.append(h.element); wait 300 ms; n.close(); wait 1.2 s: no role, spoken is true and the announcer is empty.'
    fix: 'Optional: no component or React code path does this. A standalone alert should count as spoken only if it was not in an inert part of the page when it got its role.'
    ac:
      - toast-a11y-9
---

# Toast: QA report

## Run 12 · 2026-12-28 · trigger change (re-check of toast-qa-41 and -42, commit e857af0) · verdict pass-with-improvements

**Run line.** Linux, headless Chromium. Scope: this commit only. No VoiceOver ran, nothing spoke aloud.

**Verdict: pass-with-improvements.** toast-qa-41 (P1, P3) and toast-qa-42 (P4, P5, P6) are resolved with their run 11 repros. One new minor finding, a regression in a very rare use: toast-qa-43. toast-qa-39 (remainder) is unchanged and open.

| Layer | Result | Evidence |
|---|---|---|
| 1. Static | pass (limited by request) | Unit tests Toast + Dialog 152/152 and typecheck as reported by the builder, not repeated. Full suite, build and Figma: not run. |
| 2. Tree and behaviour | pass, with one finding | Toast battery 111/111 and Dialog battery 51/51: the builder's results, not repeated. The run 11 repros re-run by QA (`run12-run11-repros.txt`); the builder's output of the run 9 and 10 probes matches run 11 apart from times. 21 new probes (`run12-move-probe.mjs`, `.txt`), also on the previous code (`run12-move-probe-before.txt`): only C1 (now better) and C2 (toast-qa-43) differ. Roles and announcer text are read from the DOM. |
| 3. Visual | not run (no visual change) | |
| 4. Screen reader | not run (platform: Linux) | |
| 5. Live site | not run (outside this scope) | |

**Tried and held.** Moves between two toasters, on an open page and while waiting under a dialog, clocks included. A toaster removed and put back, with a heard or a waiting error. An error in an open ds-dialog that closes after 30 or 700 ms, with and without a page toaster. React mounting a toaster with its error, with and without StrictMode, and a Toast alone. Markup that is there before the script. A heard error is not said again after a move.

**Not checked.** VoiceOver, NVDA, Safari, Firefox, the live site, the visual matrix, Figma, hydration.

---

## Run 11 · 2026-12-28 · trigger change (re-check of toast-qa-39 and -40, commit bcb4675 on claude/project-thread-x3idjl) · verdict pass-with-improvements

**Run line.** Linux, headless Chromium. Scope: this commit only. QA started no VoiceOver.

**Verdict: pass-with-improvements.** toast-qa-40 is resolved. toast-qa-39 is resolved for S1 and S4; its remainder (an error moved within 150 ms on an open page is put out twice) is described correctly, but no designer ruling accepts it, so it is open again. Two new minor findings: toast-qa-41 (older) and toast-qa-42 (a regression in a rare use).

| Layer | Result | Evidence |
|---|---|---|
| 1. Static | pass (limited by request) | Unit tests Toast + Dialog 151/151 and typecheck as reported by the builder, not repeated. Full suite, build and Figma: not run. |
| 2. Tree and behaviour | pass, with findings | Toast battery 111/111 and Dialog battery 51/51: the builder's results, not repeated. The builder's output of the run 9 and run 10 probes, read by QA (`run11-run9-repros.txt`, `run11-run10-repros.txt`); 31 new probes by QA (`run11-alert-probe.mjs`, `.txt`), also on the previous commit (`run11-alert-probe-before.txt`). Roles and announcer text are read from the DOM. |
| 3. Visual | not run (no visual change) | |
| 4. Screen reader | not run by QA (platform: Linux) | T6 was heard on the Mac today on 7b49b2a, same component code (last section). The timings of toast-qa-37 to -42 were not heard. |
| 5. Live site | not run (outside this scope) | |

**Tried and held.** Open page: an error keeps its role with `show()`, `toast()` that creates the toaster, an element appended by hand, markup, a toaster filled before it is in the page, and no toaster at all. Under a dialog that closes after 0 to 300 ms: an error appended by hand or by React is said once. Four errors at once, with room before or after the close: each is said or has its role once. Clocks run again after the close. A heard error is not repeated after a dialog and a re-render. Server side (`run11-ssr.txt`): `willUpdate()` and `render()` run in Node and an error has its role; this is not a full server render with hydration.

**Not checked.** VoiceOver by QA, NVDA, Safari, Firefox, the live site, the visual matrix, Figma, hydration.

**Loose end.** The `artifacts` list names four `run8-*` files that are not in the folder; `artifacts/` is ignored by git (.gitignore line 18), so these files exist only on the machine that made them.

---

## Run 10 · 2026-12-28 · trigger change (re-check of toast-qa-37 and -38, commit 826e023 on claude/project-thread-x3idjl) · verdict pass-with-improvements

**Run line.** Linux, headless Chromium. Scope: this commit only. No VoiceOver ran, nothing spoke aloud.

**Verdict: pass-with-improvements.** toast-qa-37 and toast-qa-38 are resolved with their original repros. The commit adds one minor regression: in narrow timings an error on a page that can be heard is put out twice (toast-qa-39). A neighbour of toast-qa-38 remains, older than this commit: an error lost and a clock that stays stopped (toast-qa-40). toast-qa-36 stays open until the fix is heard on the Mac.

| Layer | Result | Evidence |
|---|---|---|
| 1. Static | pass (limited by request) | Unit tests Toast + Dialog 149/149 and typecheck as reported by the builder, not repeated. Full suite, build and Figma: not run. |
| 2. Tree and behaviour | pass, with findings | Toast battery 111/111 and Dialog battery 51/51 (axe included): the builder's logs, not repeated. The run 9 repros on this commit (`run10-run9-repros.txt`); 19 new probes (`run10-alert-probe.mjs`, `.txt`), also on the previous commit (`run10-alert-probe-before.txt`). Roles and announcer text are read from the DOM. |
| 3. Visual | not run (no visual change) | |
| 4. Screen reader | not run (platform: Linux) | A Mac listen is planned. |
| 5. Live site | not run (outside this scope) | |

**Tried and held.** Open page, no dialog: a plain error, four errors at once, an error held back or given a timer after 50 ms, an error moved after 400 ms, an info that becomes an error, a React list that puts a new error first: role only, nothing in the announcer. Under a dialog: a heard error that is then moved is not repeated; a waiting toast that becomes an error and then a 1 s success is said once and leaves (the previous commit left it there); a waiting timed toast whose toaster is moved is said and leaves; a dismissed error is not said.

**For the Mac listen, besides T6.** toast-qa-37 H (an error in a ds-dialog that closes 50 or 100 ms later has its role in the open dialog, then is said on the page: possible double) and toast-qa-39 Q1 and S1.

**Not checked.** VoiceOver, NVDA, Safari, Firefox, the live site, the visual matrix, Figma.

---

## Run 9 · 2026-12-28 · trigger change (toast-log-21, commit 6501f2d on claude/project-thread-x3idjl) · verdict pass-with-improvements

**Run line.** Linux, headless Chromium. Scope: this commit only. No VoiceOver ran, nothing spoke aloud.

**Verdict: pass-with-improvements.** The stated case works: an error that stays, shown as a modal dialog opens, is put in the announcer once after the dialog closes. No regression found. Two minor bugs remain where an error is still never said (toast-qa-37, toast-qa-38); both are older than this commit. toast-qa-36 stays open until the fix is heard on the Mac.

| Layer | Result | Evidence |
|---|---|---|
| 1. Static | pass (limited by request) | Unit tests Toast + Dialog 146/146 as reported by the builder, not repeated. Core compiled with no type errors in a copy. React typecheck, the full suite and Figma: not run. |
| 2. Tree and behaviour | pass, with findings | Toast battery 111/111 and Dialog battery 51/51 (axe included) as reported by the builder, not repeated. New: 33 probes on a bundle of this commit (`run9-alert-probe.mjs`, `.txt`), the failing ones also on HEAD~1 (`run9-alert-probe-before.txt`). |
| 3. Visual | not run (no visual change) | |
| 4. Screen reader | not run (platform: Linux) | A Mac listen is planned. |
| 5. Live site | not run (outside this scope) | |

**Tried and held** (said once, after the dialog closed): dialog opened in the same task, and 50 or 100 ms after the error; ds-dialog and native dialog; stacked native dialogs; nested ds-dialogs closed one by one or together; four errors in one task (the held one takes its alert role when there is room); a held-back error that returns under a dialog; a waiting error that becomes a 1 s success (waits, is said, then leaves); text that arrives late; the toaster moved after 150 ms; a toaster not shown and then shown; React StrictMode with re-renders while waiting. A dismissed error is not said. An error on an open page keeps its alert role and adds nothing to the announcer.

**For the Mac listen.** The 150 ms check is a guess at what VoiceOver has managed to say. A dialog that opens 100 ms after the error makes the announcer say it again (possible double); one that opens at 200 ms counts it as heard and never repeats it (possible silence if the dialog cuts it off). Listen to both, and to an error in a ds-dialog that closes in the same moment (toast-qa-37, H).

**Known limit, unchanged.** A toaster in native dialog A with dialog B opened over it still counts as audible (T4 of toast-qa-35), so its error stays silent (probe N).

**Not checked.** VoiceOver, NVDA, Safari, Firefox, the live site, the visual matrix, Figma.

---

## Run 8 · 2026-12-28 · trigger change (toast-log-19, uncommitted working tree on claude/project-thread-i67mkf) · verdict pass-with-improvements

**Run line.** Linux, headless Chromium, Storybook rebuilt from the working tree and served on port 6041. No VoiceOver ran, nothing spoke aloud.

**Verdict: pass-with-improvements.** T8 of toast-qa-36 is fixed and verified in a real browser. T6 is untouched by design and stays open (needs a VoiceOver listen), so toast-qa-36 stays open. No new findings.

| Layer | Result | Evidence |
|---|---|---|
| 1. Static | pass, with one unexplained failure | Typecheck 15/15, build 8/8. Core unit tests Toast + Dialog 144/144 (new test toast-qa-36 included; hover, focus, hidden and queued pause tests unchanged and green). The forced `bun run test` finished 14 of 15 tasks: the `@kindling-ds/storybook#test` task exited 1 and its log was cut to the tail, so the cause was not read (not shown to relate to Toast). Its parts were run one by one instead: story runtime 286 entries, 0 failures. test-storybook and the other component batteries were not run separately. |
| 2. Tree and behaviour | pass | Toast battery 110/110 (axe both modes included), Dialog battery 51/51 (`run8-battery-*.txt`). T8 repro below. |
| 3. Visual | not run (by request: no visual change) | |
| 4. Screen reader | not run (platform: Linux) | |
| 5. Live site | not run (uncommitted change, not deployed) | |

**T8 repro** (`run8-t8-probe.mjs`, `.txt`): a `ds-toaster` on the page, a native modal `dialog` opened, a toast with duration 5000 added while the page is inert. After 8 s under the dialog: toast still connected, announcer empty. Dialog closed: at +0.6 s the toast is still there and its text is in the announcer once; at +4.1 s still there; at +5.9 s gone. So it waits while unheard, is said once, then runs its full 5 s. Before the change this toast would have left at 5 s unsaid.

**Not checked.** T6 (error that stays, shown just before a dialog opens; whether a screen reader speaks it), VoiceOver, NVDA, Safari, Firefox, the live site, visual matrix, Figma. Hold on the test-storybook / storybook#test exit 1 above: not diagnosed.

---
## Run 7 · 2026-12-24 · trigger change (short re-check of toast-log-15, commit 56e848c) · verdict pass-with-improvements

**Verdict: pass-with-improvements.** All original repros of toast-qa-30 to -33 now give the right result. toast-qa-34 stays open because Figma was not read. One new minor bug, a regression of this commit in one dialog combination (toast-qa-35), and one improvement (toast-qa-36). toast-qa-12 stays open until the Mac re-run.

| Layer | Result | Evidence |
|---|---|---|
| 1. Static | pass (limited by request) | Core typecheck; unit tests Toast 93/93 and Dialog 50/50. Schemas validate. No build, no full suite. |
| 2. Tree and behaviour | pass, with findings | Batteries on the existing Storybook build, port 6033: Toast 110/110, Dialog 50/50 (axe in both modes included). The run 6 probe repeated, plus 14 new edge probes run on this commit and on the one before it. |
| 3. Visual | not run (by request: no visual change) | The image paths above are from run 6. |
| 4. Screen reader | not run (platform: Linux) | |
| 5. Live site | not run (outside this re-check) | |

Tried and held: nested ds-dialogs (a toast in the outer one waits while the inner is open), a toaster slotted in a ds-dialog, four waiting toasts said oldest first, dismissing a waiting toast or removing its toaster leaves no timer, React in StrictMode.

---

## Run 6 · 2026-12-24 · trigger change (QA of toast-log-13: each toast is announced once) · verdict pass-with-improvements

**Run line.** Branch claude/project-thread-x3idjl at 1f155d8. Linux, headless Chromium. The existing Storybook build was served on port 6032 and not rebuilt. No VoiceOver ran, nothing spoke aloud. Nothing committed or pushed.

**Verdict: pass-with-improvements.** The normal cases hold: every toast gets one entry, about 150 ms after arrival, in a rendered announcer, on the page and in a Dialog. Three edge cases break "once" (toast-qa-30, -31, -32) and there are two paperwork findings (-33, -34). None is a blocker or major. toast-qa-12 stays open until the Mac re-run.

### Layers

| Layer | Result | Evidence |
|---|---|---|
| 1. Static | pass (limited by request) | Typecheck of core and react; Toast and Dialog unit tests 139/139; React package 19/19. Spec, ACs, mini log and this report validate. No build and no full test suite. Figma not read (toast-qa-34). |
| 2. Tree and behaviour | pass, with findings | Toast battery 110/110 (it includes axe in both modes), Dialog battery 50/50; about 40 announcement probes (`run6-announce-probe.txt`). `verify-story-runtime` not run (by request). |
| 3. Visual, zoom, reflow | pass | `verify-visual.mjs toast` 9/9, overflow 0 px; all nine images and four of toasts in a Dialog (1200 and 320 px, light and dark) looked at: the announcer is not visible, nothing clipped. |
| 4. Screen reader | not run (platform: Linux) | Results from the Mac before the fix are in toast-qa-12. |
| 5. Live site | not run (the commit was not checked as deployed) | |

### Tried and held

- `toast()` with no toaster (154 ms); five in one task, oldest first; the held-back toast returns with no second entry; four errors that stay in one task, one alert each.
- Dialog: toast in an open Dialog; closing at 0, 50 and 140 ms (said once, on the page), at 160 and 200 ms (said once, in the dialog); the dialog element removed at 50 ms; nested dialogs; a native dialog with its own toaster.
- A toaster removed at 50 ms and added again (said once after it returns); a toaster moved after it spoke (not said again).
- React in StrictMode: re-render, reorder before and after 150 ms, changed text: one entry per toast, and an error that stayed was one alert. A React toast whose dismissal is asked for before 150 ms and refused by the app stays visible and is not said (contrived, no finding).
- Markup toasts present before the script loads; the same text twice (two entries); entries gone after 7 s.
- Layout: at 1200 and 320 px, LTR and RTL, the toaster box is the same before and after the entry, there is no page scroll, and the pointer passes through the announcer.

### Not checked

Any real screen reader after the fix, Safari, Firefox, NVDA, Figma, the live site, the full test suite, story runtime. The artifact files of runs 4 and 5 are not in this checkout, so the front matter lists only this run's files.

---

## Run 5 · 2026-12-23 · trigger change (QA of toast-log-10: fixes for toast-qa-2, -3, -10, -18) · verdict pass-with-improvements

**Run line.** Working tree on main with uncommitted Toast changes (ds-toast.ts, ds-toaster.ts, toast.test.ts, verify-toast-browser.mjs) and uncommitted Tabs changes (ignored, another agent). Linux sandbox, headless Chromium (Playwright). Storybook built by QA with `STORYBOOK_DISABLE_TELEMETRY=1` into `/tmp/qa-toast/sb`, served on port 6161 and stopped at the end; the batteries ran from a temporary copy of the scripts pointing at that build, removed afterwards. No VoiceOver ran, nothing spoke aloud. Nothing committed or pushed.

**Verdict: pass-with-improvements.** All four fixes hold with their original repros (rewritten as `artifacts/run5-fix-repros.mjs`, because the older qa-scripts folder is no longer in the tree). toast-qa-2, -3, -10 and -18 are `resolved`. One new improvement: toast-qa-29 (toast.mdx still tells authors not to put a transform on a dialog that hosts a toaster). Open from before and unchanged: toast-qa-11, -12, -23.

### Layers

| Layer | Result | Evidence |
|---|---|---|
| 1. Static | pass, one item not attributable | `bun run typecheck` 15/15. Toast unit tests 81/81 (new "QA fixes" cases included). `@kindling-ds/core` 1492/1492 over 24 files, `@kindling-ds/react` 19/19. Spec, ACs, the 10 mini-log entries and `toast.qa.md` validate against their schemas (own ajv script: `tools/spec-pipeline/validate.mjs` cannot find ajv's dist path in this install). **The root `bun run test` (forced) exited 1:** 14 of 15 tasks passed; the failing one is `@kindling-ds/storybook#test`, the aggregate script (test-storybook plus every component's battery on port 6007, rebuilding the shared `storybook-static`, 22 minutes). The log kept only its tail, so I cannot say which step failed; it ran while another agent was changing and rebuilding Tabs. Toast's own battery and the story runtime pass on my separate build. Storybook build itself succeeds. Spec vs Figma and the Code Connect recording not re-checked (neither changed). |
| 2. Tree and behaviour | pass | Toast battery 108/108 including the new check 8c (`run5-battery-toast.txt`); story runtime 286 entries / 0 failures (`run5-story-runtime.txt`); axe 0 on 14 stories x 2 modes and on a live four-toast toaster in both modes (in the battery); no console or page errors. The full AX-tree walk and keyboard pass of run 4 were not repeated: the change touches focus handling, covered by the repros below (Tab order after a held-back toast, return targets). |
| 3. Visual, zoom, reflow | pass (partial) | The visible change is the toaster in a dialog: `run5-dialog-transform-corner.png` looked at: whole card, 24 px from the viewport corner, above the backdrop, nothing clipped (light mode). The nine matrix PNGs of run 4 were not regenerated (no visual change outside a dialog). |
| 4. Screen reader | not run (needs macOS, VoiceOver through Guidepup; `screen-reader` stays under manual) | |
| 5. Live site | not run (the change is uncommitted, nothing deployed) | |

### The four fixes, each with its original repro

1. **toast-qa-2, a fourth toast holds back the toast that has focus: resolved.** Three toasts with actions, focus on the oldest's action, a fourth shown: visible D, C, A; B is held back; focus stays on A's action; the next Tab goes to A's close button. Second case: C (middle) focused, E and F shown: visible F, E, C; focus on C's action; three visible.
2. **toast-qa-3, focus return across shadow hosts: resolved.** Non-delegating open-shadow host, second inner button focused, Tab into the toast, Escape: focus ends on `x-nd#h > button#m2` (before: body). Delegating host, second button: `x-del#h > button#m2` (before: the first). `ds-button`: `ds-button#h > button`. Entry from nowhere (p1 focused and blurred, click on the empty page, then a script focus into the toast): Escape ends on body, not on the stale p3. The first visit still returns to p3.
3. **toast-qa-10, timer edges: resolved for (a) and (b).** Explicit `duration: 5000` with an action is gone by 5.8 s; an unset duration with an action is still there at 5.8 s and gone by 8.4 s (the 8 s default is kept). A 3 s toast moved in the DOM at 2.0 s left at 3004 ms (it used to restart: 5.0 s). Case (c) (pointerleave with no earlier pointerenter) was synthetic with no real source and is not claimed fixed.
4. **toast-qa-18, toaster in a transformed dialog: resolved.** Five dialogs (transform: scale(1) with overflow hidden, filter, will-change: transform, contain: paint, plain): in each the toaster is `popover="manual"` and open, the card is 360 x 58, 24 px from the right and bottom of the viewport and outside the dialog's box, `elementFromPoint` on it returns `ds-toast`. In the transformed dialog: Tab reaches the toast, a click on Undo dismisses it and the dialog stays open, close and reopen keeps the toaster on top, a closed dialog renders no toast, removing the dialog leaves no `:popover-open` element. Battery check 8c asserts the same.

### Findings of this run

- **toast-qa-29 (improvement, open)**: `toast.mdx:95` still says the dialog must not have a `transform`; no longer true.
- Re-verified and set to `resolved`: toast-qa-2, -3, -10, -18.

### Left for the designer

- `visual-matrix` acceptance (run 4's PNGs plus `run5-dialog-transform-corner.png`) and `screen-reader` (Mac, VoiceOver).
- The failed root `bun run test`: re-run on a quiet tree to see which step of `@kindling-ds/storybook#test` fails; it is not Toast's battery.

### Not checked

VoiceOver, NVDA, Firefox, Safari; live site; a Figma read; a held-back toast coming back once focus leaves it (not probed); a toaster inside a `<ds-dialog>` (Batch C); `toast()` while a modal is open (toast-qa-1, unchanged); a real hidden tab; the full run 4 matrix.

---

## Run 4 · 2026-12-23 · trigger change (QA of toast-log-8: Cowork's rulings of 2026-11-10, narrow threshold 320) · verdict pass-with-improvements

**Run line.** Working tree on main at f5275b4 plus uncommitted changes in other components (nothing of Toast's is uncommitted); nothing pushed or committed by QA. Linux sandbox, headless Chromium (Playwright), `storybook-static` rebuilt by `bun run build` and served by QA on its own port 6122 (`npx http-server storybook-static -p 6122 -s`), stopped at the end. No VoiceOver ran, so nothing spoke aloud and no macOS setting was touched. Two honest notes: (1) the first browser attempts timed out because the machine was running the forced `bun run test` (a 11 min job whose own batteries also timed out on load: the Button battery trace in its output); the Toast battery and story runtime were re-run alone afterwards and pass. (2) The `artifacts/` folder of runs 1 to 3 is not in this checkout (the front matter listed files that no longer exist), so this run's front matter lists only the files written now.

**Verdict: pass-with-improvements.** Nothing blocker or major. The ruled change works: a card under 320 px puts the action under the text (288 px card), a 328 px and a 360 px card keep it beside the text. One new improvement (toast-qa-28, the paperwork of toast-log-8). Open items of run 3 are unchanged except where the ruling closes them (see -28).

### Layers

| Layer | Result | Evidence |
|---|---|---|
| 1. Static | pass (one unrelated flake) | `bun run typecheck` 15/15 and `bun run build` 8/8 green. Forced `bun run test`: `@kindling-ds/core` 1448/1448 (re-run alone), `@kindling-ds/react` 18/18, `@kindling-ds/figma` 91/92: one timeout (5 s) in `code-connect.test.ts` "Link with its size hard-coded" under load, which passes alone (1/1); not a Toast test. Spec, ACs, 8 mini-log entries and this report validate against their schemas (`tools/spec-pipeline/validate.mjs toast`; QA ran a copy because the shipped script cannot resolve `yaml` and `ajv` from a bare checkout: see "Not checked"/notes). Spec vs Figma: `figma.readAt` 2026-11-26T17:27:48Z is older than the recording in `figma/code-connect/figma-properties.json` (2026-12-22): no drift. Spec, mdx, AC and ds-toast.ts all say 320 (grep) and `toast/width` stays 360. |
| 2. Tree and behaviour | pass | Toast battery 107/107 (`run4-battery-toast.txt`), including the 288 / 328 / 360 px narrow checks, axe 0 on 14 stories x 2 modes and on a live four-toast toaster, no console errors. `verify-story-runtime` 286 entries / 0 failures. Full AX tree from the root, 14 stories x 2 modes (`run4-tree-keyboard-axe.txt`): one focusable named node per control (Dismiss, plus Undo / Retry where there is an action), no ancestor repeating a name, nothing invalid. Tab path: action, then Dismiss, then the page (the ruled order); Not Closable and Title Only have no stop. Keys on a live toaster (`run4-keyboard.txt`): Escape in a toast gives event "escape" and returns focus to the control before it; Enter on the action gives "action"; Space on Dismiss gives "close"; each returns focus. axe on the whole iframe reports only the page-level rules `landmark-one-main`, `page-has-heading-one` and `region` (Storybook's own frame, not the component); scoped to the component, as the battery does, it is 0. |
| 3. Visual, zoom, reflow | pass | `verify-visual.mjs toast` 9/9, overflow 0 px everywhere. I looked at: Overview light desktop, dark tablet, dark mobile, Playground at 200 % zoom and at 320 px. No clipping, no sideways scroll, rings not tested here (battery covers them), cards use the raised surface and tone colours only on the icon, text is readable in both modes; at mobile (390) the action sits under the text in the five action cards as run 3 recorded, and the Overview still breaks 2 + 2 + 1 at desktop and tablet (toast-qa-13 f, unchanged). No anti-AI-look hit. Reduced motion: 0 running animations after a toast appears (`run4-keyboard.txt`). |
| 4. Screen reader | not run (platform: Linux; Guidepup needs macOS) | `toast.sr.json` exists now; `screen-reader` stays under manual for the designer's Mac. |
| 5. Live site | not run (several Chrome browsers are connected and none was selected for this session; the instructions need the designer to pick one, and the commit is not pushed) | |

### What changed and what I checked

1. **Threshold 320 (ruling 2026-11-10).** Confirmed by the battery lines "a card under 320 px puts the action under the text" (rootW 288), "a 328 px card keeps the action beside the text" and "at 360 px the action stays beside the text", and in the screenshots at 320 (no action story, so also see run 3 captures for the stacked case). toast-qa-27 is resolved by the ruling.
2. **Tab order action then close kept.** Observed as ruled (Tab1 action, Tab2 Dismiss). toast-qa-25 is accepted by the ruling but still typed as a bug in the findings list: see toast-qa-28.
3. **"Forced-colours ring (qa-26)".** toast-qa-26 is the label inset, not forced colours: see toast-qa-28. Forced colours itself passes in the battery.

### Findings of this run

- **toast-qa-28 (improvement, docs)**: toast-log-8 names the wrong finding for the forced-colours ring and the report still lists -25, -26 and -27 as open after the ruling.
- Resolved by the ruling: toast-qa-27. Accepted by the ruling: toast-qa-25 (tab order), toast-qa-26 (box alignment).
- Still open as before: -2, -3, -4 (partly), -6 (partly), -10, -11, -12, -13 (b, d, e, f), -14, -18, -21 (partly), -23, -24.

### Left for the designer

- `visual-matrix`: the nine `visual-*.png` in `artifacts/`.
- `screen-reader`: run `verify-toast-sr.mjs` / the shared runner with `toast.sr.json` on your Mac (VoiceOver, Safari then Chrome).
- Live site smoke: pick a Chrome browser for Claude in Chrome and push the commit, then re-run layer 5.

### Not checked

VoiceOver, NVDA, Safari, Firefox; the live site; a Figma read (readAt versus recording only); the Dialog toast registry end to end beyond the battery's step; a hidden tab; React 18.

## Run 3 · 2026-11-09 · trigger change (QA of toast-log-5 and toast-log-6 and Cowork's rulings of 2026-11-09 (b)) · verdict pass-with-improvements

**Run line.** Commit 9042149 on main (nothing pushed: 10 commits ahead of origin/main). Storybook `storybook-static` of that commit served on QA's own port 6110 (`npx http-server storybook-static -p 6110 -s`) and stopped at the end; headless Chromium (Playwright) for layers 2 and 3; a real React 19 bundle of the rebuilt `@ds/react` (esbuild, README recipe). **One deviation from the instructions, said plainly:** `bunx turbo run test --force` runs `@ds/storybook`'s `test` script, which starts with `storybook build`, so it rebuilt `apps/storybook/storybook-static` (index.json 13:27). It is the same commit, the `ds-toaster` chunk keeps its hash (`ds-toaster-B4QVkRY2.js`), and the build is git-ignored; I did not run `storybook:build` myself. No VoiceOver ran (so nothing spoke aloud and the screen was not taken). No Figma tools were connected (the figma-desktop MCP refused the connection), so no Figma comparison was made. Only Chromium was driven. The working tree also shows `input.qa.md` modified, which is another run's and not touched. QA scripts under `artifacts/qa-scripts/` were updated for this build (the old chunk hash replaced in `label.mjs`, `modal3` to `modal7`, `timer3`, `probe-mod`; `tree.mjs` reads `STORYBOOK_URL`) and eight new ones added (`arrival`, `narrow3`, `narrow-old`, `modal8`, `axe3`, `focus-narrow`, `zoom400`, `labeloffset`).

**Verdict: pass-with-improvements.** Nothing blocker or major is open. **toast-qa-1 is re-rated minor** as ruled (documentation plus the documented pattern): the docs say it, the battery's step 8b proves it and I checked the pattern myself in light and dark. The two majors of run 2 (toast-qa-14, -15) came from the `toast()` lookup that was removed; -15 to -17 and -19 are resolved, -14 and -18 are minor and carried to the Dialog registry in Batch C. New in this run: one minor bug (toast-qa-25, focus order in the narrow layout) and three improvements (-24 the pattern's limits are undocumented, -26 the action label is inset from the text edge, -27 the narrow layout applies to every phone under 392 px, a question for the designer).

### Layers

| Layer | Result | Evidence |
|---|---|---|
| 1. Static | pass | `bunx turbo run typecheck --force` 14/14 (`run3-typecheck.txt`); `bunx turbo run test --force` 14/14 tasks (`run3-all-tests.txt`): `@ds/core` 1061/1061 (Toast included), `@ds/react` 9/9, `@ds/figma` 67/67, `@ds/docs-kit` 24, `@ds/motion` 15, `@ds/theme` 55, Storybook `test-storybook` 174/174, `verify-story-runtime` 187 entries / 0 failures, every battery 0 FAIL (856 PASS lines). Spec, ACs and the six mini-log entries validate (`node /Users/alfremiranda/Projects/kindling-wip/tools/validate.mjs toast`, `run3-validate.txt`; the QA report validates too). Spec vs Figma: not checked (no Figma tools); `figma.readAt` is 2026-11-09T18:15:28Z against a recording in `figma-properties.json` dated only 2026-11-09, so drift cannot be ordered. The spec reads as the rulings say: keyboard row "landmark navigation", the narrow-card and modal-pattern behaviour lines, "only ds-dismiss exits return focus" (toast.spec.json:420, 485-487); its reducedMotion text still says "it only fades" (:442, toast-qa-13 b). |
| 2. Tree and behaviour | pass | Toast battery 106/106 on port 6110 (`run3-battery-toast.txt`, including the new narrow checks at 288 px with and without an icon and at 360 px, and step 8b, a toaster in a real modal dialog). Full AX tree from the story root, 14 stories x 2 modes: 28 ok / 0 bad: one focusable named node per control, no ancestor repeating a name, nothing invalid (`run3-ax-all.txt`). axe 0 on 14 stories x 2 modes x {1200 px, 320 px mobile} = 56 runs (`run3-axe.txt`) and 0 on the dialog case in both modes (`run3-modal8.txt` A). Keyboard: Tab path action then Dismiss, never a stop of its own; Enter and Space on Dismiss, Escape in the toast with focus returned (battery); in the narrow layout the order is not the visual one (toast-qa-25). The tree is identical to run 2 (`run3-tree.txt`). |
| 3. Visual, zoom, reflow | pass-with-improvements | `qa:visual toast` 9/9 clear (`run3-visual.txt`); the nine `visual-*.png` re-taken and looked at (Overview light and dark at desktop, tablet and mobile, 200 % zoom, 320 px, reduced motion): no clipping, no sideways scroll, light and dark as built, the Overview still breaks 2 + 2 + 1 (toast-qa-13 f); at mobile 390 the five action cards show the action under the text. Narrow-layout captures looked at: 320 px with and without icon, long label, RTL, root font 200 %, dark three-toast stack, focus rings on both controls (`qa3-narrow-*.png`, `qa3-focus-narrow-*.png`): nothing clipped, close top-right, the action under the text, rings whole. Reduced motion: no running animation on Overview, Toaster and Long Content, `animation-duration 0s` (`run3-axe.txt`). Contrast and hit areas unchanged (`run3-contrast.txt`, `run3-hit.txt`; the hit probe at 390 now lands on the text column where the action used to be, because the action moved). |
| 4. Screen reader | not run (instructed; no `toast.sr.json`, parked ruling A4) | `screen-reader` stays under manual. |
| 5. Live site | not run (not deployed) | main is 10 commits ahead of origin; `https://alfremiranda.github.io/kindling/index.json` has 158 entries and none for toast. The Chrome tools exist; there is nothing to open. |

### What you asked me to verify

1. **toast-qa-1, minor, docs plus pattern.** toast.mdx (The toaster) and the ds-toaster JSDoc say that a toast from the page's toaster is under a modal's backdrop and that a `<ds-toaster>` goes inside the dialog and its `show()` is called. The battery's step 8b (verify-toast-browser.mjs:277) is in the 106/106. My own run of the pattern (`run3-modal8.txt`): the toast is above the backdrop (elementFromPoint at the card and at Undo), a real mouse click on Undo runs the action with the dialog still open, Tab from the dialog's last control reaches Undo then Dismiss, the AX tree has region "Dialog notifications" with the toast inside the dialog, axe 0 in light and dark, Escape in the toast dismisses only the toast (focus back on the dialog control) and the next Escape closes the dialog. Screenshots looked at: `qa3-modal-pattern-light.png`, `qa3-modal-pattern-dark.png`. `toast()` while the modal is open still lands under the backdrop (`qa3-modal-toast-fn-under.png`), as the docs say. What the docs do not say is toast-qa-24: the toast leaves with the dialog (toast then close loses it; persistent ones return stale), and a transformed dialog misplaces it.
2. **Escape anywhere (toast-qa-8) and focus return (toast-qa-7).** Left as ruled: -8 is an accepted improvement; -7 is closed by the ruling (the spec says removal from code does not hand focus back, `run3-focus.txt` F8 unchanged).
3. **Age by arrival (new).** With an appending list the right toasts show: e1..e4 appended one per task, e1 held, e2 e3 e4 shown (`run3-arrival.txt` A); real React 19 `<Toaster>` with state that appends: ["e1","e2(hidden)","e3","e4"], the newest shown (`run3-react.txt` E, was e4 hidden in run 2); `show()` still prepends (B); markup keeps first = newest (C); mixed markup, append and `show()` rank by arrival (D); a moved toast keeps its age (F); a held toast comes back with its clock (H). Two gaps, both in toast-qa-4: the visible stack is laid out in DOM order, so for an appended list the newest toast is at the bottom and the oldest on top (`qa3-arrival-append.png`, looked at), against "newest on top"; and toasts appended together in one task (a React batch) rank first-in-DOM as newest, so four appended in one task hold back b4, the newest (E).
4. **Narrow card (toast-rsp-3).** Verified at a 320 px mobile viewport (card 288): the action sits on its own row under the text, start-aligned with it by box (49 px from the card edge with the icon, 17 without), the close button top-right (13 px from the top, 17 from the end), no horizontal scroll, with a long action label, RTL (mirrored), no close button, root font 200 %; at a 414 px viewport (card 360) the action stays beside the text, as does the 360 px battery check (`run3-narrow.txt`). The card does wrap at 359, 343 (375 px) and 358 (390 px) too (toast-qa-27). The label is inset from the text edge (toast-qa-26) and the tab order is not the visual order (toast-qa-25). toast-qa-6 is partly resolved: gone on phones, still there at a 360 px card with a long label or enlarged text, and for a tall stack at 400 % zoom.
5. **dismiss-label and label.** `toast({ dismissLabel })` now names the button ("Fermer", `run3-label.txt` L5); the toaster that `toast()` creates is still "Notifications" (toast-qa-21, partly resolved).
6. **Also re-confirmed, unchanged:** toast-qa-2, -3, -10, -11, -12 (`run3-focus*.txt`, `run3-timer*.txt`, `run3-stack.txt`, `run3-tree.txt`), toast-qa-5 and -9 resolved, toast-qa-20 resolved (`duration={undefined}` and null take the default, `run3-react4.txt`; `null` used to stay forever and now leaves at 5 s).

### Findings of this run

- **toast-qa-25 (bug, minor)**: narrow layout, Tab goes to the action on the bottom row and then up to the close button (`run3-focus-narrow.txt`).
- **toast-qa-24 (improvement)**: the documented dialog pattern does not say that the toast leaves with the dialog, that a transformed dialog misplaces it, or that toast() still lands under the backdrop.
- **toast-qa-26 (improvement)**: the visible label of the ghost action is 23 px inset from the text edge under the text.
- **toast-qa-27 (improvement)**: the narrow layout applies at every viewport under 392 px (iPhone 390, 375, Android 360), not only 320: for the designer to confirm.
- Re-rated or resolved: toast-qa-1 major to minor; -14 major to minor (carried to Batch C); -15, -16, -17, -19, -20 resolved; -7 closed by ruling; -8 accepted improvement.
- Partly resolved: -4 (which toasts show: yes; where they sit and batches: no), -6 (phones yes; 360 px card, enlarged text, tall stack no), -13, -21, -22.
- Still open as before: -2, -3, -10, -11, -12, -18 (for the pattern), -23 (Batch C).

### Measured, for the record

Toaster at 16 / 20 / 24 px from the edges at mobile / tablet / desktop, 288 wide at a 320 px mobile viewport, z-index 1400 (`run3-device.txt`); contrast unchanged (`run3-contrast.txt`: title 11.65:1 and message 8.13:1 in dark, tone icons 8.33 to 8.82:1); narrow card 288 x 125 with icon and action (85 beside the text at 360); toast in a dialog 360 x 65 at 816,711 in a 1200 x 800 viewport.

### Left for the designer

- **toast-qa-27:** is "action under the text" right for every phone narrower than 392 px? (card = viewport - 32 on mobile; 390 px gives 358.)
- **toast-qa-26:** the action label is not at the text edge under the text; align the label or accept the box alignment.
- **toast-qa-25:** which order wins in the narrow layout: close top-right (the ruling) with Tab going action then close, or a tab order that follows the picture.
- `visual-matrix`: the nine `visual-*.png` and the `qa3-*.png` captures (the narrow layout above all); QA could not compare with Figma.
- `screen-reader`: parked (A4); `toast.sr.json` when it lifts, with a toast in a dialog.

### Not checked

VoiceOver, NVDA, Safari and Firefox; the live site; a Figma read or comparison; the real Dialog component (Batch C: the registry, the hand-over of live toasts on close and the popover toaster do not exist yet); a React 18 consumer; a hidden tab (headless cannot produce one); print; a text-only zoom on a stack of three; the toaster with more than one dialog open.

## Run 2 · 2026-11-09 · trigger change (QA of toast-log-3, the fixes for run 1) · verdict fail

**Run line.** Built Storybook `storybook-static` (not rebuilt, as instructed; its `ds-toaster` chunk holds the `dialog[open]` lookup and `dismiss-label`, so it is built from the fixed tree) served on QA's own port 6104 and stopped at the end; headless Chromium (Playwright) for layers 2 and 3, the built chunk's own `toast()` for the modal probes, plus a real React 19 bundle of the rebuilt `@ds/react` (esbuild, the README recipe with the darwin binary). Working tree at f5a5c11 (the Toast fixes are committed there; untracked: `toast.qa.md`, `.claude/launch.json`, `claude/`). No VoiceOver ran, so nothing spoke aloud and the screen was not taken. No Figma tools: no Figma comparison was made. Only Chromium: Safari and Firefox were not driven. `turbo run typecheck --force` rebuilt `packages/*/dist` (git-ignored); the root `bun run test` and `bun run build` and a Storybook rebuild were not run (instructed).

**Verdict: fail**, for two majors that the fix for toast-qa-1 leaves behind: **toast-qa-14** (a toast in a dialog's toaster is dropped when the dialog closes, including the natural `toast()` then `close()` of a submit handler) and **toast-qa-15** (toast() sees only native dialogs in the light DOM, so the component the contract was written for, Dialog in batch C, a native `<dialog>` inside a Lit shadow root, is not covered, and neither is a custom `aria-modal` modal). **toast-qa-1 itself is resolved for its stated case**, and toast-qa-5, -9 and -13 (a, c) are fixed or partly fixed as claimed. Without the two majors the verdict would be pass-with-improvements: five more minor bugs (toast-qa-16 to -20, plus the six of run 1) and the improvements.

### Layers

| Layer | Result | Evidence |
|---|---|---|
| 1. Static | pass | `bunx turbo run typecheck --force` 14/14 (`run2-typecheck.txt`); `@ds/core` unit tests 1050/1050 with `--no-cache` (Toast 69/69, `run2-core-tests.txt`, `run2-toast-tests.txt`); `@ds/react` 9/9 (`run2-react-tests.txt`); figma suite 67/67 (`run2-figma-tests.txt`); spec, ACs (30 = 28 testable + 2 manual, toast-cmp-5 new) and toast-log-1 to -3 validate against their schemas (`run2-validate.txt`). `toast-cmp-5` is in no test title or battery check (toast-qa-13). Spec vs Figma: not checked (no Figma tools); `figma.readAt` is 2026-11-09T15:50:27Z, the recording in `figma-properties.json` has a date only (2026-11-09), so drift cannot be ordered; the recording has no `dismiss-label` (code-only prop, as the spec says). |
| 2. Tree and behaviour | pass (with the findings below) | Battery 103/103 (`run2-battery-toast.txt`, including its new real-modal check) and story runtime 187 entries / 0 failures (`run2-story-runtime.txt`). Full AX tree from the story root, 14 stories x 2 modes: 28 ok / 0 bad, one focusable named node per control, no ancestor repeating a name, nothing invalid (`run2-ax-all.txt`). axe 0 on the 14 stories x 2 modes and on a live toaster with four toasts x 2 modes (battery), and 0 with a modal open and a five-tone stack (3 visible, 2 held) in both modes (`run2-modal7.txt`). Keyboard: Tab path action then Dismiss, never a stop of its own; inside a modal the toast is the last stop (`run2-modal3.txt` A2, C). The modal probes are in the next section. |
| 3. Visual, zoom, reflow | pass-with-improvements | `qa:visual toast` 9/9 clear (`run2-visual.txt`); the nine PNGs re-taken and looked at (Overview light and dark at desktop, tablet and mobile, 200 % zoom, 320 px, reduced motion): identical to run 1, nothing clipped, no horizontal scroll, light and dark as built, the Overview still breaks 2 + 2 + 1 (toast-qa-13 f). Extra captures looked at: a toast in a modal, light and dark (`qa2-modal-toast-light.png`, `-dark.png`: the card is above the backdrop, whole, at the viewport corner; the dark stack of three in `qa2-modal-stack-dark.png`); the defects (`qa2-modal-transform.png` clipped card, `qa2-modal-footer-390.png` card over the Delete button, `qa2-modal-toast-then-close.png` blank page, `qa2-nested-modal-wrong.png`, `qa2-shadow-modal.png`, `qa2-custom-modal.png`, `qa2-modal-two-toasters.png`, `qa2-react-toaster-in-dialog.png`, `qa2-modal-toast-before-modal.png`, `qa2-popover-over-toast.png`) and the fix sketch (`qa2-modal-popover-toaster-sketch.png`). Reduced motion: `animation-duration 0s` (the battery and the visual script). |
| 4. Screen reader | not run (parked, ruling A4; no `toast.sr.json`) | `screen-reader` stays under manual. The AX facts for the modal case are in toast-qa-1 and -23. |
| 5. Live site | not run (not deployed) | `https://alfremiranda.github.io/kindling/index.json` has no toast entry (158 entries); main is 7 commits ahead of origin. |

### Your four claims, one by one

1. **toast() inside a modal (toast-qa-1).** Holds for the case it was built for, with a native `<dialog>` in the light DOM and a toast shown while it is open: one toaster, parent `dialog#dlg`, z-index 1400; `elementFromPoint` at the card and at Undo = `ds-toast` / `ds-button` (above the backdrop); a real mouse click on Undo dismisses it (`["dismiss:action"]`) and the dialog stays open; Tab from the dialog's last control goes to Undo, Dismiss, then leaves the page; the AX tree from the root shows the dialog with `region "Notifications" [live=polite]` holding the toast, its action and Dismiss (a danger toast with duration 0 is `alert [live=assertive]` inside it); light and dark looked at. **What I challenged, one by one** (`run2-modal3.txt`, `run2-modal4.txt`, `run2-modal6.txt`, `run2-modal7.txt`, `run2-react3.txt`):
   - *Focus return across the dialog*: `toast()` does not move focus (it stays on #first); Dismiss with Enter hands focus back to #second, the control it came from; Escape in the toast too; closing the dialog while the toast holds focus returns to the opener (native) and reopening brings the toast back with focus on the first control. Holds.
   - *Escape*: with focus in the toast, the first Escape dismisses only the toast (`["dismiss:escape"]`, the dialog stays open, focus back on #second); the same keypress does not close the dialog (the toast's `preventDefault` stops the `cancel`); the second Escape closes the dialog (`cancel:dlg`, `close:dlg`). With focus in the dialog, Escape closes the dialog and the toast goes with it. The innermost-first order is the right one; it is not written down (toast-qa-22 c).
   - *Opened and closed repeatedly*: one toaster is reused (`toasters: 1`), but persistent toasts pile up in it and show again on every later open ("Round 3, Round 2, Round 1"); queued and short toasts expire unseen while the dialog is closed; `toast()` then `close()` loses the toast. **Fails: toast-qa-14.** The next `toast()` after the dialog closes finds the page's toaster (not a stale one); a dialog removed from the DOM takes its toasts with it.
   - *Two nested modals*: later-in-DOM-and-opened-later, and nested-in-DOM, are right; closing the top one sends the next toast to the one below. B earlier in the DOM but opened later: the toast goes to A and sits under B's backdrop. **Fails: toast-qa-16** (minor).
   - *A toast shown just before a modal opens*: stays under the backdrop, dimmed, with its clock running; a later `toast()` goes into the dialog, so two toasters. **Reported: toast-qa-22 (a).**
   - *Non-modal `dialog.show()`*: not `:modal`, so the page's toaster is used and the toast is on top (z-index 1400 wins). *Popover* (top layer) in the corner: covers the toast, as run 1 (toast-qa-22 b).
   - *`position:fixed` inside a dialog*: a margin or a side-sheet position changes nothing (viewport corner); a dialog with `transform` (left by an enter animation), `filter`, `will-change: transform` or `contain: paint` makes the dialog the containing block: the card lands inside the dialog, on its content, and is cut by its overflow. **Fails: toast-qa-18** (minor) with a verified fix (a `popover="manual"` toaster inside the dialog).
   - *The dialog's own focus trap*: native `showModal()` has none, and the toast is just the last stop; a trap that lists focusables at open time cannot know a later toast. Cannot be tested until Dialog exists: toast-qa-23.
   - *Toaster nesting*: toast() reuses only a toaster that is a direct child of the dialog. A toaster inside a form or div, and a React `<Toaster>` nested in a Dialog, get a second toaster created beside them and the two stack at the same place. **Fails: toast-qa-17** (minor). A React `<Toaster>` that is a direct child works.
   - *Modals toast() cannot see*: a `<dialog>` inside a shadow root (Dialog) and a custom `aria-modal` modal with an inert page: toast-qa-1's failure again. **Fails: toast-qa-15** (major).
   - *Mobile bottom sheet*: the toast sits on the dialog's footer actions (71 % of the Delete button, the click lands on the toast). **toast-qa-19** (minor).
2. **toast-qa-5.** Fixed: `Infinity`, `MAX_SAFE_INTEGER`, 2^31, the attributes "Infinity" and "3000000000", and `toast({ duration: Infinity })` stay; `NaN` and the attribute "abc" fall back to the default (5.0 s, 8.0 s with an action; `run2-timer3.txt`). A neighbour is not covered: `duration = undefined` (React `duration={undefined}`) leaves 9 ms after it mounts: **toast-qa-20** (minor).
3. **toast-qa-9.** Fixed on the elements: `label` on the toaster and `dismiss-label` on the toast name the region and the close button in the AX tree ("Notificaciones", "Cerrar", a Japanese label); empty, whitespace-only and removed values fall back to Notifications / Dismiss, also at runtime; React `label` and `dismissLabel` reach the elements (`run2-label.txt`, `run2-react3.txt` R1). Not reachable from `toast()` (no option): **toast-qa-21** (improvement).
4. **toast-qa-13.** (a) The mdx no longer says F6; the spec's keyboard row still does (`toast.spec.json:420`, the Figma block's wording). (c) The React test carries toast-cmp-4; toast-cmp-5 is in no test title. (b), (d), (e), (f) unchanged. Partly resolved.
5. **The ones you asked me to re-confirm** (toast-qa-2, -3, -4, -6, -7, -8, -10, -11, -12): all unchanged, none worse (`run2-focus*.txt`, `run2-react.txt`, `run2-narrow.txt`, `run2-hit.txt`, `run2-timer*.txt`, `run2-stack.txt`, `run2-tree.txt` match run 1 apart from timing jitter). toast-qa-8 now also shows up inside a dialog on mobile (toast-qa-19). The React Toast, StrictMode and production-build behaviour are unchanged (`run2-react.txt`, `run2-react-production.txt`: no warning in production).

### Is the inside-the-dialog contract sound? (for Cowork's ruling)

**The idea is sound, the mechanism is not yet.** A toaster inside the modal is the only placement that works: a toaster outside it, even in the top layer, is inert (run 1, `run1-modal2.txt`), and a toaster inside is drawn above the backdrop, reachable and in the AX tree (verified above). What does not hold is *how toast() finds the modal and what happens when the modal goes away*. Five holes, and what I would change:

1. **Replace the DOM lookup with a registry of hosts** (toast-qa-15, -16, -17). A modal that opens registers its toaster (`ds-dialog` does it itself; a custom modal through one exported function or a composed event) and unregisters on close; `toast()` uses the last registered host and falls back to the page's toaster. That covers a `<dialog>` in a shadow root (Dialog, third-party components), custom `aria-modal` modals, the topmost-by-open-order question, and a toaster nested anywhere. Keep the native light-DOM lookup for plain HTML.
2. **Hand toasts on when the modal closes** (toast-qa-14). The `close` event fires after `close()` returns, so a toaster that moves its live toasts (visible and queued, with the time they had left) to the next host or the page's toaster when its dialog closes covers `toast()` then `close()` of a submit handler, the main case. Without it the sentence "it leaves with the dialog" means a confirmation can silently never be seen. Documenting "call toast() after close()" is the fallback, but it asks every submit handler to know the order, and the natural order (toast, then close) is the one that fails.
3. **Make the in-dialog toaster a top-layer popover** (toast-qa-18). `popover="manual"` plus `showPopover()`, with the UA popover styles reset, keeps the card at the viewport corner whatever transform, filter or overflow the dialog has (verified in `run2-modal5.txt`; a descendant of the dialog stays interactive).
4. **Decide the mobile placement with Dialog** (toast-qa-19): a bottom-sheet footer and a bottom-centre toast collide by design.
5. **Dialog (batch C) hosts a `ds-toaster` from the start** (toast-qa-23): the live region exists before the first toast (toast-qa-12), the focus trap includes it, and Dialog scenarios go into `toast.sr.json` when A4 lifts.

Escape order (toast first, then the dialog on the next press) is right as built and should be written down. If Cowork rules that documentation is enough for launch, toast-qa-15 and -14 would drop to minor on the next run.

### Findings of this run

- **toast-qa-14 (bug, major)**: a toast shown in a dialog's toaster is dropped unseen when the dialog closes (`toast()` then `close()`, queued toasts), and persistent ones reappear on every later open.
- **toast-qa-15 (bug, major)**: toast() sees only native dialogs in the light DOM: a `<dialog>` in a shadow root (Dialog) and a custom `aria-modal` modal are not covered.
- **toast-qa-16 (bug, minor)**: with two modals the topmost is picked by DOM order, not open order.
- **toast-qa-17 (bug, minor)**: a toaster nested in the dialog (or a React `<Toaster>` in a Dialog) gets a second toaster beside it, and the two overlap.
- **toast-qa-18 (bug, minor)**: a dialog with `transform`, `filter` or `will-change` makes the toaster dialog-relative: the card sits on the dialog's content and is clipped.
- **toast-qa-19 (bug, minor)**: on mobile the toast covers the dialog's own footer actions.
- **toast-qa-20 (bug, minor)**: `duration = undefined` (React `duration={undefined}`) leaves at once.
- Improvements: toast-qa-21 (`toast()` cannot name its parts), -22 (top-layer limits and Escape order undocumented), -23 (notes for the Dialog contract).
- Resolved: toast-qa-1 (stated case), -5, -9; partly -13. Still open as in run 1: -2, -3, -4, -6, -7, -8, -10, -11, -12.

### Measured, for the record

Toast in a modal: 360 x 65 at 816,711 in a 1200 x 800 viewport (24 px from the edges), z-index 1400, region `aria-live=polite`, `aria-label=Notifications`. Default Neutral toast with title and message 360 x 65 as run 1; battery 103/103. Contrast, hit areas, focus rings and the device cascade unchanged (`run2-contrast.txt`, `run2-hit.txt`, `run2-device.txt`: mobile 16, tablet 20, desktop 24 px offsets; 288 wide at 320 px).

### Left for the designer

- **The modal contract (Cowork's ruling pending):** registry plus hand-on plus popover toaster, or documentation only for launch; it decides toast-qa-14 and -15 and shapes Dialog in batch C. See "Is the contract sound?" above.
- **toast-qa-19:** where a toast goes over a bottom-sheet dialog on mobile.
- Still open from run 1: **toast-qa-8** (Escape anywhere, or a documented corner) and **toast-qa-7** (does "any exit" include consumer removal).
- `visual-matrix`: the nine `visual-*.png` and the `qa2-*.png` captures; QA could not compare with Figma.
- `screen-reader`: parked (A4); when it lifts, `toast.sr.json` with the Toaster-story scenarios of toast-qa-12 plus a toast shown in a dialog.

### Not checked

VoiceOver, NVDA, Safari and Firefox (including how they treat a live region inside a modal dialog, and whether a toast in a dialog is announced once); the live site; a Figma read or comparison; the root `bun run test` and `bun run build` and a Storybook rebuild (forbidden); a real Dialog component (it does not exist yet: a shadow-root dialog was simulated with a plain custom element); third-party modal libraries themselves (Radix, Headless UI and MUI were represented by a hand-made `aria-modal` + `inert` page); a React 18 consumer (React 19 only); a hidden tab (headless cannot produce one); print.

# Toast: QA report

## Run 1 · 2026-11-09 · trigger build (QA of toast-log-1, the first build) · verdict fail

**Run line.** Built Storybook `storybook-static` (not rebuilt, as instructed; its `ds-toaster` chunk holds the held-back `queued` logic) served on QA's own port 6104 and stopped at the end; headless Chromium (Playwright) for layers 2 and 3, plus a real React 19 bundle of the rebuilt `@ds/react` Toast, Toaster and `toast()` (esbuild, the Alert README recipe with the darwin binary, development and production defines). Working tree on top of 7b37fae; the Toast files are those of c28751c (`git log -- packages/core/src/toast packages/react/src/Toast` shows only that commit). No VoiceOver ran, so nothing spoke aloud and the screen was not taken. Figma tools were not available: no Figma comparison was made, and none is claimed. Only Chromium is installed for Playwright: Safari and Firefox were not driven. `turbo run typecheck --force` rebuilt `packages/*/dist` (git-ignored). `apps/storybook/scripts/verify-checkbox-browser.mjs` showed as modified in `git status` during the run; I did not touch it.

**Verdict: fail**, for one finding: **toast-qa-1 (major)**, a toast shown while a native modal dialog is open sits under the backdrop, cannot be clicked or reached by keyboard and is not in the accessibility tree. It is a contract question with Dialog (batch C), so it needs a ruling (below). Without it the verdict would be pass-with-improvements: five minor bugs and seven improvements, none of which breaks the toast outside that case. The timer, the stacking, the focus return for the paths the ruling names, the controlled React Toast and StrictMode all held up under probing.

### Layers

| Layer | Result | Evidence |
|---|---|---|
| 1. Static | pass | `bunx turbo run typecheck --force` 14/14 (`run1-typecheck.txt`); `@ds/core` unit tests 1040/1040 with `--no-cache` (Toast 66/66, `run1-core-tests.txt`, `run1-toast-tests.txt`); `@ds/react` 9/9 (Toast 4, Alert 5, `run1-react-tests.txt`); figma suite 67/67 (`run1-figma-tests.txt`; Code Connect and the properties recording); spec, ACs (29 = 27 testable + 2 manual) and toast-log-1 validate against their schemas (`run1-validate.txt`). Of the 27 testable ids every one appears in a test except toast-cmp-4 (toast-qa-13). The root `bun run test` and `bun run build` were not run (instructed). Spec vs Figma: not checked (no Figma tools); `figma.readAt` is 2026-11-09T15:16:46Z, the recording in `figma-properties.json` has a date only (2026-11-09), so drift cannot be ordered. The spec is `status: in-review` with no `needsHumanReview` entries. |
| 2. Tree and behaviour | pass (with the findings below) | Battery 102/102 and story runtime 187 entries / 0 failures (`run1-battery-toast.txt`, `run1-story-runtime.txt`). Full AX tree from the story root, 14 stories x 2 modes: one focusable named node per control, no ancestor repeating a name, nothing exposed as invalid, 28 ok / 0 bad (`run1-ax-all.txt`); the Tab path is action then Dismiss, and a toast is never a stop of its own. axe: 0 on 14 stories x 2 modes and on a live toaster with four toasts x 2 modes (in the battery). The probes of the contract are below. |
| 3. Visual, zoom, reflow | pass-with-improvements | `qa:visual toast` 9/9 clear (`run1-visual.txt`); the nine PNGs looked at (six Overview captures, 200 % zoom, 320 px, reduced motion): nothing clipped in the stories, no horizontal scroll, light and dark as built. Extra captures looked at: stacks light and dark at desktop, tablet and mobile; RTL (the toaster moves to the start corner, close left of the text, icon right); forced colours (border and system text kept, close and action bordered); text spacing; focus rings (3 px, clear of the card edge by 7 to 15 px); reduced motion (animation `enter` finished at once, duration 0 s). The Overview grid breaks 2 + 2 + 1 (toast-qa-13 f). Under enlarged text or a narrow screen with a longer action label the text column collapses: toast-qa-6. |
| 4. Screen reader | not run (parked, ruling A4; no `toast.sr.json`) | `screen-reader` stays under manual. Speech is not testable here: the AX facts are in toast-qa-12. |
| 5. Live site | not run (not deployed) | `https://alfremiranda.github.io/kindling/index.json` has no `molecules-toast` entry; main is 6 commits ahead of origin. The Chrome tools exist but there is nothing to open. |

### The rulings of 2026-11-09, one by one

1. **Reduced motion = appears without animation, no new token.** Holds: `emulateMedia reducedMotion` gives `animation-duration 0s` and the `enter` animation `finished` at once (`run1-visual2.txt`, `qa-reduced-motion.png`); no new token. The spec text still says "it only fades" (toast-qa-13 b, Cowork's block wording).
2. **Title/message gap `spacing/stack/2xs`.** 2 px measured in the battery and in my probes; the token is `--ds-spacing-stack-2xs`.
3. **`toast/width` 360, edge offset `spacing/inset/md`, gap `spacing/stack/xs`.** Holds (`run1-device.txt`): mobile 390: toaster 358 wide, 16 px from the edges; tablet 834: 360 wide at the end, 20 px; desktop 1440: 24 px; mobile 320: 288 wide (viewport less 2 x 16); gap 8; z-index 1400. The offset follows the device cascade (16, 20, 24), not the viewport width, so at 375 px in desktop mode it is 24.
4. **Max three, newest on top, a fourth pushes the oldest visible back (hidden, clock paused), never first-in-first-out.** Holds for `toast()` and for children ordered newest first (`run1-stack.txt`: A, 4 s, held back at 3 s with 1 s left, comes back when B leaves and goes at 8.0 s). Two exceptions: a React `<Toaster>` whose state appends holds back the NEWEST (toast-qa-4); a held-back toast that had focus loses it to body (toast-qa-2). A held-back toast whose pointer was over it comes back and runs out (no stale hover: `run1-timer2.txt` T12).
5. **Focus returns for ANY exit when focus was inside.** Holds for close, action, Escape and `handle.dismiss()` with native, `ds-button`, `ds-input`, `ds-field > ds-input` and `ds-select` neighbours, and in a React `<Toaster>` (`run1-focus.txt` F1 to F3b, F4c, F8; `run1-react2.txt`). Not for a toast removed without `ds-dismiss` (`element.remove()`, `innerHTML`, an app-driven React unmount: toast-qa-7), not for neighbours that are shadow hosts without focus delegation (toast-qa-3 a, b) and the target can be stale (c).
6. **`dismiss()` on a `toast()` handle reports `close`.** Holds (`run1-focus.txt` F8: `["XUndo","close"]`).
7. **Docs say mount `ds-toaster` early.** Present in toast.mdx (usage and the toaster section). Checked what happens when you do not: `toast()` creates the toaster and the toast in one task, so the live region is created holding its content (`run1-tree.txt` 4); the AX tree is right, the speech is unknown (toast-qa-12).
8. **`ds-dismiss` cancellable; the React Toast (not `toast()`) always cancels it, calls `onDsDismiss`, leaves when state unmounts it; dev warning without a handler.** Holds in real React 19 (`run1-react.txt`): a controlled timeout calls the handler once with `["timeout", true]` and the toast unmounts with no boundary error; with no handler the toast stays after its timeout, a later unmount does not throw, one warning per mount (two under StrictMode, which double-runs effects: 3 warnings in all: the handler-less toast outside StrictMode once, the one inside StrictMode twice); StrictMode with a handler: one `onDsDismiss` call and `visibilitychange` listeners net equal to the live toasts, so nothing is doubled; `icon={false}`, `closable={false}`, `tone`, ref and a `duration` prop changed later (0 to 400 leaves with `timeout`) reach the element. **Production build:** the same probe bundled with `--define:process.env.NODE_ENV='"production"'` prints no warning (`run1-react-production.txt`, "warnings on load: []"); the guard is a try/catch around the replaced expression, so the alert-qa-19 problem does not repeat in Toast. In a page with no bundler define (native ESM) the warning prints, which is expected. `toast()` is not affected: a toast from `toast()` lands in the first `ds-toaster`, including a React one.

### Probed, as asked

- **Timer** (`run1-timer.txt`, `run1-timer2.txt`): standalone defaults leave at 5.0, 8.0 and 3.0 s, 0 stays; hover for 2.5 s of a 3 s toast: leaves at 5.5 s (time left kept); focus-within holds a 4 s toast for 3 s and it leaves with the time it had left; hover and focus overlap, released one at a time, hold; duration set after connect (sync after append: 0.6 s), later (restarts), to 0 (stops) and from 0 (starts); an action slotted later restarts at 8 s. Hidden tab: headless Chromium cannot hide a tab (`run1-vis-probe.txt`: `document.hidden` stays false after `bringToFront`, in both headless modes), so the visibility cases were simulated with `document.hidden` overridden and a real `visibilitychange` event: pause, resume with the time left, created while hidden, and held across hide and show with the pointer down; the browser's own visibility logic is not tested. Findings: toast-qa-5 (non-finite or over-range durations leave at once), toast-qa-10 (timer edges).
- **Escape and focus across shadow roots** (`run1-focus*.txt`): see ruling 5. The key is consumed (`defaultPrevented` true at `document`; it still bubbles), an inner handler that prevents Escape keeps the toast, and Escape with focus on the page does nothing.
- **A toast with a native modal dialog open:** toast-qa-1 (major). Visible but dimmed under the backdrop, not clickable, not reachable, not in the AX tree. A non-modal `dialog.show()` is fine; a `popover` covers the toast; a toaster inside the dialog works and a popover toaster outside it does not (`run1-modal2.txt`).
- **`toast()` creating a toaster late and the first announcement:** the toaster is created and appended to `body`, `show()` prepends the toast, and Lit renders the region on the next microtask, so the region is created already holding one toast. The AX tree shows `region "Notifications" [live=polite]` with the title, message and Dismiss inside, in reading order (`run1-tree.txt` 4, 5). Speech cannot be checked here (toast-qa-12).
- **`role=alert` for danger + duration 0:** `alert [live=assertive]` inside the polite region; no role for any other tone or for a danger toast with a duration; the role follows `duration` and `tone` when they change later (`run1-tree.txt` 6).
- **Many toasts quickly, a long queue:** 60 toasts in one task take 3 ms to create, 3 visible, 57 held with paused clocks, drained in 20 s, no console errors; no cap and no de-duplication (toast-qa-11).
- **Very long title and message:** `overflow-wrap: anywhere` keeps the page from scrolling sideways at every width; but the text column starves behind a long action label or enlarged text (toast-qa-6).
- **RTL:** the toaster is at the start (left) corner, the close button left of the text, the icon at the right edge (`qa-rtl-light.png`, `qa-rtl-dark-mobile.png`, `run1-visual2.txt`).
- **Zoom, text-only zoom, text spacing:** page zoom 200 % (640 css px) is clean; page zoom 400 % (320 css px) on a short viewport cuts the stack (toast-qa-6); text spacing (host-level override reaches the slotted text) clips nothing; root font 200 % and 400 % in toast-qa-6.
- **Forced colours, reduced motion:** as above, pass.
- **Dark-mode contrast on the raised surface** (`run1-contrast.txt`; card opaque, `color/background/raised`): title 11.65:1, message and close icon 8.13:1, tone icons 8.33 to 8.82:1, action label 11.65:1. Light: title 12.52:1, message and close 6.54:1, tone icons 6.14 to 7.18:1, action 12.52:1. All at or above 4.5:1 (text) and 3:1 (icons). The card border against the card is 1.21 to 1.36:1: decorative, the shadow and the surface carry the shape.
- **Close button 24 px + 44 px hit area:** 24 x 24; the extender reaches 10 px outside it below 1280 and is gone at 1280 (`run1-hit.txt`; 390, 834, 1279, 1280, 1440). In the 12 px gap between the action and the close button the close's extender wins, the action keeps its own box; no overlapping hit areas that swallow a click.
- **StrictMode:** see ruling 8.
- **Hard-coded English:** the Dismiss name (known open) and the toaster's region name "Notifications" (new): toast-qa-9. Nothing else in either shadow tree is perceivable text.

### Findings of this run

- **toast-qa-1 (bug, major)**: a toast under a native modal dialog is dimmed, inert, unreachable and absent from the AX tree. Holds the verdict at fail; needs a ruling.
- **toast-qa-2 (bug, minor)**: a fourth toast holds back a toast that has focus, and focus goes to body.
- **toast-qa-3 (bug, minor)**: focus return fails or points wrong for shadow hosts that do not delegate focus, delegating hosts with several focusables, and entry from nowhere.
- **toast-qa-4 (bug, minor)**: a React `<Toaster>` with appended children holds back the newest toast.
- **toast-qa-5 (bug, minor)**: `Infinity`, `NaN` and durations over 2 147 483 647 ms leave the toast at once.
- **toast-qa-6 (bug, minor)**: the text column collapses with a longer action label, a narrow screen or enlarged text; a toast taller than the viewport is cut off with no scroll.
- Improvements: toast-qa-7 (consumer removal does not hand focus back), -8 (SC 2.4.11, a persistent toast covers the focused page control), -9 (the Notifications region name and the Dismiss name are fixed English), -10 (timer edges), -11 (unbounded queue, no dedupe, an undismissable combination), -12 (speech unverified), -13 (loose ends in docs, spec, snippet, test ids).

### Measured, for the record

Default Neutral toast with title and message 360 x 65 (the battery compares this with the figure the builder gave, not with Figma); padding 16 / 12, corners 12, border 1, gap 12, title-to-message 2, icon 20, close 24 with a 16 px glyph, action 32 tall; enter animation 0.12 s on `easing/standard`; focus ring 3 px solid, 3 px out; toaster 16 / 20 / 24 px from the edges at mobile / tablet / desktop; z-index 1400; stack gap 8; newest on top; `pointer-events` none on the toaster, auto on toasts, the gap between two toasts hits the page behind.

### Left for the designer

- **toast-qa-1:** how a toast and a modal Dialog coexist (Dialog is batch C): a toaster inside every modal that `toast()` finds, or documentation only for launch. A popover toaster does not help, the page behind a modal is inert.
- **toast-qa-8:** whether Escape anywhere should dismiss the newest toast (it changes the keyboard contract) or the corner is documented as the consumer's to keep clear.
- **toast-qa-7:** whether "any exit" includes a consumer removing the toast.
- `visual-matrix`: the nine `visual-*.png` and the `qa-*.png` captures; QA could not compare with Figma.
- `screen-reader`: parked (A4); when it lifts, `toast.sr.json` with the Toaster-story scenarios in toast-qa-12.

### Not checked

VoiceOver, NVDA, Safari and Firefox (including how they focus buttons on click, F6 and landmark navigation); a real hidden tab (headless cannot produce one: simulated, see above); touch and pen pointers; the live site; a Figma read or comparison (including the 65 px default and the 360 width); the root `bun run test` and `bun run build` and a Storybook rebuild (forbidden); a React 18 consumer (React 19 only); server rendering of the wrapper; the packaged `@ds/react` as installed from npm (the probes used `packages/react/dist`); a toaster inside another component's shadow root; `toast()` called before `document.body` exists; print.

## 2026-12-24 · VoiceOver re-run after the fixes

VoiceOver on macOS 27.0.1, Guidepup 0.39 (`verify-sr.mjs`), Safari 27.0.1 and Chrome 159.0.8154.113, commit 91a7ee7 (merged as PR 39).

- 10 of 10 Toast scenarios and both toast-in-dialog runs pass. Each toast is read once: "Message sent. We will reply within one business day.", "Item deleted. Undo", and four at once, oldest first, with nothing repeated when the held-back one returns. toast-qa-12 is closed for VoiceOver.
- An error that stays is read by its alert role, so Chrome also reads its buttons ("... Retry Dismiss Dismiss"). Safari reads only the text. Accepted with the ruling that keeps `role="alert"`.
- NVDA: not run (platform).

## 2026-12-28 · VoiceOver run

VoiceOver on macOS, driven by Guidepup (`verify-sr.mjs`), in Safari and Chrome on the designer's Mac.

- Pass in both browsers: an error that stays, four at once, and a toast in a Dialog (Dialog run, before the fix below). toast-qa-36 T6: before the fix both browsers were silent after the dialog closed; after it (commit 7b49b2a) both say "Upload button. Upload failed. The file is too large.", once. The timing cases of toast-qa-37 to -40 were checked in headless Chromium only.
- NVDA and Firefox: not run (platform).
