---
component: dialog
specVersion: 0.2.0
run: 2026-11-09T21:45:00Z
trigger: build
verdict: fail
automated:
  tests: 1215/1215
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
dod:
  - C13
  - C20
  - C22
  - C24
  - C27
  - C28
  - C31
artifacts:
  - packages/core/src/dialog/artifacts/ax-tree-all-stories.txt
  - packages/core/src/dialog/artifacts/keyboard-focus-paths.txt
  - packages/core/src/dialog/artifacts/matrix-open-default-lg-dark-desktop.png
  - packages/core/src/dialog/artifacts/matrix-open-default-lg-dark-mobile.png
  - packages/core/src/dialog/artifacts/matrix-open-default-lg-dark-tablet.png
  - packages/core/src/dialog/artifacts/matrix-open-default-lg-light-desktop.png
  - packages/core/src/dialog/artifacts/matrix-open-default-lg-light-mobile.png
  - packages/core/src/dialog/artifacts/matrix-open-default-lg-light-tablet.png
  - packages/core/src/dialog/artifacts/matrix-open-default-sm-dark-desktop.png
  - packages/core/src/dialog/artifacts/matrix-open-default-sm-dark-mobile.png
  - packages/core/src/dialog/artifacts/matrix-open-default-sm-dark-tablet.png
  - packages/core/src/dialog/artifacts/matrix-open-default-sm-light-desktop.png
  - packages/core/src/dialog/artifacts/matrix-open-default-sm-light-mobile.png
  - packages/core/src/dialog/artifacts/matrix-open-default-sm-light-tablet.png
  - packages/core/src/dialog/artifacts/matrix-open-destructive-md-dark-desktop.png
  - packages/core/src/dialog/artifacts/matrix-open-destructive-md-dark-mobile.png
  - packages/core/src/dialog/artifacts/matrix-open-destructive-md-dark-tablet.png
  - packages/core/src/dialog/artifacts/matrix-open-destructive-md-light-desktop.png
  - packages/core/src/dialog/artifacts/matrix-open-destructive-md-light-mobile.png
  - packages/core/src/dialog/artifacts/matrix-open-destructive-md-light-tablet.png
  - packages/core/src/dialog/artifacts/matrix-overview-dark-desktop.png
  - packages/core/src/dialog/artifacts/matrix-overview-dark-mobile.png
  - packages/core/src/dialog/artifacts/matrix-overview-dark-tablet.png
  - packages/core/src/dialog/artifacts/matrix-overview-light-desktop.png
  - packages/core/src/dialog/artifacts/matrix-overview-light-mobile.png
  - packages/core/src/dialog/artifacts/matrix-overview-light-tablet.png
  - packages/core/src/dialog/artifacts/matrix-sheet-dark-desktop.png
  - packages/core/src/dialog/artifacts/matrix-sheet-dark-mobile.png
  - packages/core/src/dialog/artifacts/matrix-sheet-dark-tablet.png
  - packages/core/src/dialog/artifacts/matrix-sheet-light-desktop.png
  - packages/core/src/dialog/artifacts/matrix-sheet-light-mobile.png
  - packages/core/src/dialog/artifacts/matrix-sheet-light-tablet.png
  - packages/core/src/dialog/artifacts/qa-body-focus-ring.png
  - packages/core/src/dialog/artifacts/qa-dividers-middle.png
  - packages/core/src/dialog/artifacts/qa-forced-colors-dark.png
  - packages/core/src/dialog/artifacts/qa-forced-colors-light.png
  - packages/core/src/dialog/artifacts/qa-mouse-open-destructive.png
  - packages/core/src/dialog/artifacts/qa-moved-while-open.png
  - packages/core/src/dialog/artifacts/qa-rtl.png
  - packages/core/src/dialog/artifacts/qa-scrollbar-shift.png
  - packages/core/src/dialog/artifacts/qa-text-spacing.png
  - packages/core/src/dialog/artifacts/qa-toast-in-dialog-desktop.png
  - packages/core/src/dialog/artifacts/qa-toast-over-footer-1200.png
  - packages/core/src/dialog/artifacts/qa-toast-over-footer-320.png
  - packages/core/src/dialog/artifacts/qa-toast-over-footer-390.png
  - packages/core/src/dialog/artifacts/qa-toast-transformed-ancestor.png
  - packages/core/src/dialog/artifacts/qa-two-dialogs-toasts.png
  - packages/core/src/dialog/artifacts/qa-zoom-destructive-400pct-320x256.png
  - packages/core/src/dialog/artifacts/qa-zoom-destructive-rootfont200-320x256.png
  - packages/core/src/dialog/artifacts/qa-zoom-destructive-rootfont200-320x568.png
  - packages/core/src/dialog/artifacts/qa-zoom-lg-scrolling-320.png
  - packages/core/src/dialog/artifacts/qa-zoom-playground-200pct.png
  - packages/core/src/dialog/artifacts/qa-zoom-playground-320x180-short.png
  - packages/core/src/dialog/artifacts/qa-zoom-scrolling-400pct-320x256.png
  - packages/core/src/dialog/artifacts/qa-zoom-scrolling-rootfont200-320x568.png
  - packages/core/src/dialog/artifacts/run1-dialog-battery.txt
  - packages/core/src/dialog/artifacts/run1-p1.txt
  - packages/core/src/dialog/artifacts/run1-p10.txt
  - packages/core/src/dialog/artifacts/run1-p11.txt
  - packages/core/src/dialog/artifacts/run1-p2.txt
  - packages/core/src/dialog/artifacts/run1-p3.txt
  - packages/core/src/dialog/artifacts/run1-p4.txt
  - packages/core/src/dialog/artifacts/run1-p5.txt
  - packages/core/src/dialog/artifacts/run1-p6.txt
  - packages/core/src/dialog/artifacts/run1-p7.txt
  - packages/core/src/dialog/artifacts/run1-p8-matrix.txt
  - packages/core/src/dialog/artifacts/run1-p9.txt
  - packages/core/src/dialog/artifacts/run1-react19.txt
  - packages/core/src/dialog/artifacts/run1-story-runtime.txt
  - packages/core/src/dialog/artifacts/sheet-misc-a.png
  - packages/core/src/dialog/artifacts/sheet-misc-b.png
  - packages/core/src/dialog/artifacts/sheet-zoom.png
  - packages/core/src/dialog/artifacts/qa-scripts/README.txt
findings:
  - id: dialog-qa-1
    type: bug
    severity: major
    category: ac
    source: 'AC dialog-int-2; AGENTS.md R6 (React Dialog: "React state and the element cannot disagree")'
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/dialog/ds-dialog.ts:494
    observed: 'A listener that cancels ds-close does not keep the dialog open past the third Escape. Chromium fires the native cancel a limited number of times and then closes the dialog anyway; the component only syncs afterwards. Core (p11): with e.preventDefault() on every ds-close, Escape 1 and 2 stay open (2 cancelable events), Escape 3 fires a third cancelable event and the dialog is CLOSED, then onNativeClose dispatches a fourth, NOT cancelable ds-close ("cancelable:escape, cancelable:escape, cancelable:escape, NOT-cancelable:escape"). Same result with a click and with typing between the presses. React 19 (react.mjs R4): a controlled <Dialog open> whose onDsClose never sets state to false is closed by the element on Escape 3 (prop false, native closed, html overflow released) while the React state is still open=true and onDsClose has been called 4 times. A "discard changes?" guard on Escape is the exact case this breaks.'
    expected: 'dialog-int-2: "if a listener cancels it the dialog stays open". R6 (React Dialog): the element is open while the open prop is true. A consumer guard must hold however often Escape is pressed.'
    repro: 'node artifacts/qa-scripts/p11.mjs (core) and react.mjs case "keep" (React). By hand: Storybook > Playground, add ds-dialog.addEventListener("ds-close", e => e.preventDefault()), open it, press Escape three times.'
    fix: 'Do not rely on the native cancel for Escape: add a keydown listener on the dialog (capture) that does preventDefault() on Escape and calls requestClose("escape"); keep @cancel as a fallback that only calls preventDefault(). In onNativeClose, when the close was not asked for by this component, re-open with showModal() if the ds-close was cancelled, or at least dispatch the event as before but make React re-assert open.'
    ac:
      - dialog-int-2
  - id: dialog-qa-2
    type: bug
    severity: major
    category: ac
    source: AC dialog-int-4 ("a press inside the dialog never closes it"); SC 3.2.2 On Input (unrequested context change)
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/dialog/ds-dialog.ts:507
    observed: 'A gesture that starts inside the dialog and is released on the backdrop closes a default dialog. Playwright (p4 B2, B3): mousedown on body text (or on the text in the input), move 40 px outside the dialog edge, mouseup: the browser dispatches click on the common ancestor, which is the native dialog; onDialogClick sees event.target === dialog with clientX outside its box and calls requestClose("backdrop") -> ds-close {reason: backdrop}, dialog closed. The same happens when a scrollbar drag is released outside. Dragging from the backdrop into the dialog (B4) and clicks on the border, header, corners and footer gaps (B5) do not close it, as they should.'
    expected: "dialog-int-4: a press inside the dialog never closes it; selecting text in a field and letting go outside is not a request to close (and the typed content is lost)."
    repro: "node artifacts/qa-scripts/p4.mjs (B2, B3). By hand: Playground > open > type in the field > select the text by dragging out past the dialog edge > release."
    fix: "Remember where the press began: on pointerdown (capture) on the dialog record whether event.target === dialog (a press on the backdrop); in onDialogClick close only if that press also started on the backdrop."
    ac:
      - dialog-int-4
  - id: dialog-qa-3
    type: bug
    severity: minor
    category: ac
    source: AC dialog-int-6; SC 2.4.3 Focus Order
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/dialog/ds-dialog.ts:17-33, 457
    observed: 'Initial focus takes the first body element that LOOKS focusable (a tag/attribute test) and calls focus() once; if that fails nothing else is tried, and the platform default leaves focus on the close button although later controls could take it (p3): first control display:none -> Close (F10); visibility:hidden -> Close (F12); inside a closed <details> -> Close (F11); inside <fieldset disabled> -> Close (F16). Also: the FOCUSABLE list is closed: a contenteditable first, an element with delegatesFocus that is not one of the seven ds-* tags (F21) and <summary>, <audio controls>, <iframe> are skipped, so a later control wins (F17: contenteditable skipped, input chosen); the list must grow with every new ds-* control (Link, Tabs, ... are coming). `autofocus` is ignored: the second of two inputs with autofocus is not focused (F13). A ds-button with aria-disabled="true" written by hand is focused (F7) while the same control with the disabled attribute is skipped (F6).'
    expected: 'dialog-int-6: focus lands on the first focusable element of the body ... "it is never on the close button when something else can take it". A multi-step dialog ("use a step inside the same dialog", spec behavior[5]) hides steps with CSS as often as with [hidden].'
    repro: node artifacts/qa-scripts/p3.mjs, lines F7, F10-F13, F16, F17, F21.
    fix: Try candidates in order and stop at the first that really takes focus (focus(), then check that deepActive() is inside the dialog and not the close button); honour [autofocus] inside the body first; skip aria-disabled as well as disabled; or use a generic focusable query (checkVisibility() plus :is(...)) so new controls do not need to be listed.
    ac:
      - dialog-int-6
  - id: dialog-qa-4
    type: bug
    severity: minor
    category: ac
    source: AC dialog-int-1, dialog-int-8; SC 2.4.3 Focus Order, 2.1.2 No Keyboard Trap
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/dialog/ds-dialog.ts:372-388, 408
    observed: 'An open ds-dialog that is moved or re-attached becomes a non-modal ghost. appendChild() of the open dialog to another parent (p5 M1): prop open=true, native dialog open=true, :modal false, page behind not inert (elementFromPoint at 20,20 is the page), no backdrop (qa-moved-while-open.png), no scroll lock, no toast-host registration, focus on body. Removing it while open and appending it again gives the same (M2b), and a later close does nothing visible (M2c). Setting open=true on a previously rendered dialog that is detached throws "InvalidStateError: Failed to execute showModal ... The element is not in a Document" inside the Lit update (updateComplete rejects) and, once attached, nothing opens although open is true (M4a, M4b). connectedCallback never re-runs doOpen. (A fresh element given open before it connects works, M3.)'
    expected: "dialog-int-1/-8: open means a modal dialog in the top layer with the page inert; the state must not say open while the dialog is not modal."
    repro: node artifacts/qa-scripts/p5.mjs (M1, M2, M4).
    fix: In connectedCallback, if open is true and the native dialog is not :modal, call doOpen again (and re-register the toast host and the lock); in doOpen guard on dialog.isConnected and wait for connect; in disconnectedCallback return focus to the opener.
    ac:
      - dialog-int-1
      - dialog-int-8
  - id: dialog-qa-5
    type: bug
    severity: minor
    category: ac
    source: AC dialog-int-1
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/dialog/ds-dialog.ts:500
    observed: 'Opening again within about one frame of a close is undone by the native close event of the earlier close, which arrives 1-16 ms later: onNativeClose runs "if (!this.open) return; this.open = false" and sees the NEW open=true. Results (p2): open=true; await update; open=false; await update; open=true  -> dialog closed (prop false, native closed) and a spurious ds-close {reason: "escape"} fired (A). close("x"); await; open=true -> events "action:x" then "escape:x", ends closed (C). A real backdrop click followed by a programmatic reopen after 0 ms ends closed, after 5 ms stays open (dbg3). Plain React batching (flushSync false then true, R6) is not affected because Lit coalesces the two updates.'
    expected: "dialog-int-1: setting open opens the dialog, and the dialog is open when open is true; no ds-close with reason escape without an Escape."
    repro: node artifacts/qa-scripts/p2.mjs, lines A and C.
    fix: "Make onNativeClose ignore a close event the component caused itself (a flag set in doClose, cleared when the event arrives), or compare against the dialog's open state: if the native dialog is open again, do nothing."
    ac:
      - dialog-int-1
  - id: dialog-qa-6
    type: bug
    severity: minor
    category: ac
    source: AC dialog-int-5, dialog-int-3; spec behavior[5] (a nested dialog is outside the documented pattern, but React children make it easy)
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/dialog/ds-dialog.ts:473-491
    observed: "A ds-dialog declared inside another ds-dialog's light DOM shares its events. Core (p4 N2): clicking an element with data-ds-close inside the inner dialog closes the inner AND the outer dialog (outer receives \"dlg<-inner:action:innerconfirm\" and \"dlg<-dlg:action:innerconfirm\": onHostClick finds the attribute in the composed path of the inner click and this.contains(hit) is true). Escape in the inner dialog fires ds-close on the outer element as well (N3: \"dlg<-inner:escape:\"). React 19 (R5): the outer <Dialog onDsClose> is called with the inner dialog's event (\"outer onDsClose from ninner action\"), so closing the inner dialog closes the outer one. Two sibling dialogs (the second opened from code over the first) behave correctly: Escape closes only the top one, focus goes back into the first, toasts and lock hand over (S1-S6)."
    expected: "dialog-int-5: an action closes the dialog it is in; a dialog never closes because another did."
    repro: node artifacts/qa-scripts/p4.mjs (N2, N3) and react.mjs case "nested".
    fix: In onHostClick ignore hits whose closest("ds-dialog") is not this; stop the propagation of ds-close at the dialog that fired it (or ignore events where event.target !== this in the React wrapper); or enforce "never nest" with a development warning.
    ac:
      - dialog-int-5
  - id: dialog-qa-7
    type: bug
    severity: minor
    category: ac
    source: AC dialog-int-5 (returnValue is kept on the dialog)
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/dialog/ds-dialog.ts:473-480
    observed: 'Closing from inside a ds-close listener re-enters requestClose: with a listener that calls d.close("inner") while Escape is being handled (p2 E), ds-close fires twice ("escape:", then "action:inner") for one close and the final returnValue is "" (the outer call writes its own value last), so the value the listener chose is lost. A listener that sets d.open=false (F) is fine (one event).'
    expected: "dialog-int-5: one ds-close per close; returnValue is the value the dialog closed with."
    repro: node artifacts/qa-scripts/p2.mjs, line E.
    fix: Guard requestClose with a closing flag (return false while a close is being decided) or re-check this.open after dispatchEvent and skip the assignment when a listener already closed it.
    ac:
      - dialog-int-5
  - id: dialog-qa-8
    type: bug
    severity: minor
    category: a11y
    source: SC 4.1.2 Name, Role, Value; SC 1.3.1 Info and Relationships; AC dialog-a11y-1
    link: https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/dialog/ds-dialog.ts:341, 519, 525
    observed: 'Without a title the dialog has no accessible name and exposes an empty heading: AX tree "dialog {Description only}" > "heading [level=2]" with no name (p7 W1; axe: empty-heading, minor). Clearing the TEXT of an existing title element leaves aria-labelledby="title" pointing at the empty heading (W1d: AX "dialog {d}" without a name): hasTitle is only re-read on slotchange, which does not fire for a text change (same class as card-qa-4); React <span slot="title">{title}</span> with title="" does exactly this. A title added later is picked up (W1c).'
    expected: "dialog-a11y-1: a dialog named by its title; a role=dialog must have a name (4.1.2) and no empty headings."
    repro: node artifacts/qa-scripts/p7.mjs (W1, W1b, W1d).
    fix: Hide the h2 (hidden attribute) when there is no title; re-run syncSlots from a MutationObserver (characterData, childList, subtree) on the host; add a development console.warn when a dialog opens without a title, or an aria-label fallback prop.
    ac:
      - dialog-a11y-1
  - id: dialog-qa-9
    type: bug
    severity: minor
    category: a11y
    source: AC dialog-a11y-1; SC 1.3.1 Info and Relationships
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/dialog/ds-dialog.ts:353-357
    observed: 'Where ariaDescribedByElements is missing the fallback writes a SNAPSHOT of the paragraph text into aria-description and never refreshes it. Simulated in Chromium 153 by deleting Element.prototype.ariaDescribedByElements before load (p7 W3): after the paragraph text changes the attribute still holds "First paragraph."; after the paragraph is emptied it still holds it (the reference API, W2b/W2c, follows text changes and removal correctly). Real Safari and Firefox were NOT run, so which browsers take the fallback is unverified.'
    expected: "dialog-a11y-1: the dialog is described by the first paragraph, as it is now."
    repro: node artifacts/qa-scripts/p7.mjs (W3a-c).
    fix: Refresh the fallback from the same MutationObserver as dialog-qa-8; or drop the snapshot and render a visually hidden element with id inside the shadow root that mirrors the text.
    ac:
      - dialog-a11y-1
  - id: dialog-qa-10
    type: bug
    severity: minor
    category: responsive
    source: SC 1.4.10 Reflow; SC 1.4.4 Resize Text; AC dialog-rsp-1
    link: https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
    where:
      story: Playground
      mode: light
      device: mobile
      file: packages/core/src/dialog/ds-dialog.ts:121-134, 258-267
    observed: 'Header and footer are flex:none inside a dialog with overflow:hidden, so when they together need more than 100dvh - 32 px the footer is clipped. At the SC 1.4.10 size (320 x 256, 400 %) it still fits: the footer wraps to two rows (116 px), the body is a 44 px sliver but scrolls and is a tab stop (sheet-zoom.png). Below that it breaks: Playground at 320 x 180 (p9): dialog 148 px, header 60 + body 24 + footer 116, "Send invites" cut off (qa-zoom-playground-320x180-short.png); Destructive with root font 200 % at 320 x 256: header 116 + footer 116 of 224, "Delete project" cut off, and Tabbing to it scrolls the clipped dialog itself by 20 px (dialogScrollTop 20), moving the header out of place. No horizontal scroll anywhere (docOverflowX 0).'
    expected: "dialog-rsp-1: never taller than the viewport less the gutter and the body scrolls under the fixed header and footer; nothing lost at 200 % text."
    repro: node artifacts/qa-scripts/p9.mjs (the Z lines); artifacts/qa-zoom-*.png.
    fix: Let the dialog itself scroll (overflow-y:auto) when header + footer exceed its max height, or let the footer wrap into the scrolling region below a height threshold (container query on height); at least stop the footer buttons stacking full width below 360 px.
    ac:
      - dialog-rsp-1
  - id: dialog-qa-11
    type: bug
    severity: minor
    category: ac
    source: AC dialog-int-9
    where:
      story: Scrolling
      mode: light
      device: desktop
      file: packages/core/src/dialog/ds-dialog.ts:361-370
    observed: 'Dividers and the body tab stop are recomputed on scroll, on slotchange and when the body BOX resizes. Text that grows inside an element that is already there (an expanding section, a lazily filled paragraph) when the body is already at its maximum height and scrolled to its end changes none of those: p7 V5 reports scrollTop 1036 of 1996 with dividers "visible/hidden" (the bottom divider should show: 960 px more are below). Growth from a short body that then needs scrolling is caught (p10 G1: tabindex 0 appears, G2 removed again). Dividers at the top, middle and end, and the fixed header and footer, are right (V1-V3, AC int-9 passes for the story).'
    expected: "dialog-int-9: the bottom divider shows while there is more content below."
    repro: node artifacts/qa-scripts/p7.mjs (V4, V5).
    fix: Also observe the slotted children with a ResizeObserver (observe each assigned element) or a MutationObserver (subtree, characterData) and call updateDividers.
    ac:
      - dialog-int-9
  - id: dialog-qa-12
    type: improvement
    category: ux
    source: "SC 2.4.11 Focus Not Obscured (Minimum): not violated, no control is ENTIRELY hidden; judgement on the covered target"
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
    where:
      story: With Toast
      mode: light
      device: mobile
    observed: "The dialog's toaster sits at the bottom of the viewport, over the dialog's footer when the dialog is tall. 390 x 700 with a large dialog and a long body (p7 O1, qa-toast-over-footer-390.png): the toast covers 60 % of the footer and 82 % of the primary action (2718 of 3294 px2) and the focused Cancel; at 320 x 568 the same; on a 1200 x 700 desktop the large dialog's primary \"OK\" is 82 % covered (qa-toast-over-footer-1200.png). The toast takes the pointer (pointer-events auto), so the button under it cannot be pressed until the toast leaves (5 s, 8 s with an action, or never with duration 0). Short dialogs (the With Toast story, Playground) are clear of it, which is why the story does not show it. Also: with two dialogs open the lower dialog's toasts keep running under the upper backdrop, inert, and are covered by the upper dialog's toasts at the same spot (T6, qa-two-dialogs-toasts.png); a toast already on the page when a dialog opens stays under the backdrop."
    expected: 'Judgement: a transient message should not sit on the action the person needs next. Cowork ruled that mobile toasts "keep their normal placement above it" (to-code 2026-11-09 b); this checks the consequence for tall dialogs.'
    fix: "Designer call: place the dialog's toaster above the dialog's box (top-centre of the viewport) or inset it by the dialog's footer, or give the toast pointer-events: none over the footer; and when a dialog opens or a second one stacks, move the live toasts to the new topmost host."
  - id: dialog-qa-13
    type: improvement
    category: a11y
    source: SC 2.4.3 Focus Order (AC dialog-int-7 limits itself to an opener "still in the page")
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/dialog/ds-dialog.ts:451-453
    observed: "When the opener cannot take focus back, focus drops to <body> and a keyboard user restarts from the top of the page (p3 R5-R10, R9 React, p5 M2): opener removed while open (the \"Delete\" button of a row that the confirm removes) -> body; the opener's inner button re-rendered inside its shadow root (a host with delegatesFocus is still there) -> body (R6); opener hidden or disabled meanwhile -> body (R8, R9); dialog removed while open (React unmount, R9) -> body. Works for removed-then-gone-by-AC cases and for a shadow-hosted opener that is unchanged (R7, R2)."
    expected: "Judgement: land on the nearest sensible place (the connected host of the opener, then the element after it) instead of <body>."
    fix: Keep the composed ancestor chain of the opener; on close focus the deepest member that is still connected and focusable; accept an optional returnFocus target; return focus in disconnectedCallback.
  - id: dialog-qa-14
    type: improvement
    category: visual
    source: judgement (layout shift on open)
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/dialog/ds-dialog.ts:36-46
    observed: "The scroll lock sets overflow:hidden on <html>, which removes the page's scrollbar: with classic scrollbars (Chromium started without --hide-scrollbars) the page behind moves 15 px (clientWidth 1185 -> 1200, p5 L1, qa-scrollbar-shift.png). The saved value is the inline style only and is written back on close, so an overflow the page itself set while the dialog was open is overwritten (L2c). The count with two dialogs, removal while open and the existing inline overflow are right (L2a, L2b, L3a-d)."
    expected: "Judgement: opening a dialog should not shift the page behind it."
    fix: "Reserve the gutter (scrollbar-gutter: stable on html, or padding-right equal to the scrollbar width while locked); on unlock restore only if the value is still the one set here."
  - id: dialog-qa-15
    type: improvement
    category: ux
    source: judgement; K7/C16 (Overview renders every matrix cell)
    where:
      story: Overview
      mode: light
      device: desktop
      figmaNode: 372:6735
    observed: Every story is a button that opens a modal, so the Overview (and the screenshot matrix a script takes of it) shows six buttons and no dialog (matrix-overview-*.png). The designer cannot accept the visual matrix from the Overview. The captures in this report open one default and one destructive dialog per mode and device (matrix-open-*.png, matrix-sheet-*.png).
    expected: "C16/C36: the Overview shows every matrix cell in both modes so the designer can accept it."
    fix: An Overview that shows the six dialogs statically (a docs-only, non-modal rendering of the same markup, or a play function that opens each one in turn for the capture).
  - id: dialog-qa-16
    type: improvement
    category: rule
    source: K14 / W14 Code Connect; AGENTS.md R6
    where:
      file: figma/code-connect/dialog.figma.ts:21-41
    observed: 'The Dev Mode snippet writes a bare `open` and no onDsClose: <Dialog open size="md" intent="default"> ... A developer who pastes it gets a dialog that Escape, the close button and the backdrop cannot close (the React Dialog is controlled), and a console warning in development. The header comment of the template says "the page owns it (open={open} and onDsClose)", but the generated code does not show it. Tier 1 passes (parse + drift test, 76/76).'
    expected: A snippet that works when pasted, per the template's own comment.
    fix: Emit `open={open} onDsClose={() => setOpen(false)}` in the example (and a one-line comment), keeping the property mapping unchanged.
  - id: dialog-qa-17
    type: improvement
    category: a11y
    source: "judgement (08 section 2 rule: no ancestor repeats a name); AC dialog-a11y-1; SC 1.3.1"
    where:
      story: Playground
      mode: light
      device: desktop
    observed: "By design the dialog is named by its title and the heading repeats it: every open story shows `dialog \"Invite people\" > heading \"Invite people\"` (ax-tree-all-stories.txt, repeatedByAncestor on 7 of 7). This is the APG pattern and what dialog-a11y-1 asks for; whether VoiceOver speaks the title twice when entering is unknown (layer 4 did not run). If a page slots a heading into the title slot (<h3 slot=\"title\">) the heading is nested inside the component's h2 (AX: heading level 2 > heading level 3, p7 W1e); the docs say to use a span. Otherwise the tree is clean in all stories: one focusable named node per control, nothing invalid, the toaster region \"Notifications\" inside the dialog."
    expected: AC dialog-a11y-1. Listen in the manual screen-reader pass.
    fix: None unless the listen is noisy; consider a development warning when a heading element is slotted into title.
  - id: dialog-qa-18
    type: improvement
    category: a11y
    source: SC 4.1.3 Status Messages (not verifiable without a screen reader)
    link: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
    where:
      story: With Toast
      mode: light
      device: desktop
      file: packages/core/src/toast/ds-toaster.ts:219-228
    observed: 'A toast shown just before the dialog closes (a "Saved" on confirm) is moved to the page toaster in the same task (p6 T4, T5). When the page has no toaster, one is CREATED during the close with the toasts already inside it, so its live region is new and non-empty when it first appears; screen readers commonly ignore the content of a live region that is inserted with its content. Not testable here (VoiceOver not run). The moved toast restarts its clock at the full duration (T10a: duration 2000, moved at 1200 ms, left 2003 ms after the move). Everything else about the registry holds: the toast is above the backdrop, popover UA styles are undone (border 0, padding 0, transparent, 360 x 65, bottom-right), a transformed ancestor does not trap it (T9), Tab reaches its close button, Escape in the toast dismisses only the toast and focus goes back into the dialog, a second Escape closes the dialog (T3), two dialogs stack and hand over in both orders, removal while open hands the toast to the page toaster (T8), hover and focus pause state survive a move (T10b, T10c).'
    expected: "ds-toaster doc: mount your own early so its live region exists before the first toast."
    fix: When unregistering into a toaster that has just been created, add the toasts one frame later; or have the dialog create the page toaster (empty) when it opens. Verify with the manual VoiceOver run.
---

# Dialog: QA report

## Run 1 · 2026-11-09 · trigger build (QA of dialog-log-1, commit 120d92b, not pushed) · verdict fail

Independent QA of `ds-dialog`, the React `Dialog` and the toast host registry in `ds-toaster.ts` (spec 0.2.0, Figma 372:6735). Two major bugs (dialog-qa-1, dialog-qa-2), nine minor bugs and seven improvements. Layers 4 and 5 did not run. **VoiceOver was not started** (the caller asked for `not run`), so nothing spoke aloud and the screen was not taken. All checks ran in Chromium 153 (Playwright) against the built Storybook served on port 6113; Storybook was not rebuilt. Probe scripts: `artifacts/qa-scripts/` (README there).

### Layers

| Layer | Result |
|---|---|
| 1 Static | **pass**. `tsc --noEmit` clean for core and react. Core vitest forced (`--no-cache`) 14 files 1127/1127, react 3 files 12/12, `figma/` 76/76 (Code Connect parse + drift, Dialog mapped). `validate.mjs dialog` ok (spec, ac, 1 mini-log, this report). Changeset `.changeset/dialog.md` present. Root `bun run test` / `build` not run on purpose (they rebuild Storybook). Spec vs block (`kindling-wip/blocks/dialog.yaml`): `props`, `behavior`, `content`, `links`, `name`, `specVersion`, `status` identical; the differences are schema normalisation (`<prefix>` -> `ds`, focus.model `trapped` -> `trap`, `focus.return` -> `focus.note`, typography `styles` -> `bindings`, `stateModel` flattened to the generic shape: the block\'s `intent` variant and `precedence` entry are not carried) plus three extra info flags from the build; the same normalisation is in Alert, Toast and Card. `figma.readAt` 2026-11-09T20:43:26Z against `recordedAt` 2026-11-09 (a date only) in `figma-properties.json`: drift can be neither shown nor ruled out; not compared with live Figma (the figma-desktop server did not connect). |
| 2 AX tree and behaviour | **fail**. Battery `verify-dialog-browser.mjs` 46/46 and `verify-story-runtime.mjs` 205 entries 0 failures (against port 6113); axe 0 violations on the 7 stories, closed and open, light and dark. Full tree from the root for every story with the dialog open (`ax-tree-all-stories.txt`): one focusable named node per control, nothing invalid, the page behind absent, the toaster region inside the modal; the only repeated name is the dialog and its heading, by design (dialog-qa-17). Tab and Shift+Tab path and Escape per story in `keyboard-focus-paths.txt`. Failures found beyond the battery: dialog-qa-1 to -11. |
| 3 Visual, zoom, reflow | **fail** (dialog-qa-10, minor). 24 matrix captures with open dialogs, no horizontal overflow at any device; 200 %, 400 % at 320 x 256, root font 200 %, text spacing override, RTL, forced colours light and dark, reduced motion, enter animation sampled (opacity 0 -> 1 and scale 0.98 -> 1 over 120 ms; `duration/fast` is 0 under reduced motion and no animation runs). Every image looked at (below). |
| 4 Screen reader (VoiceOver, Safari + Chrome) | **not run (the caller asked for it; no `dialog.sr.json` scenarios exist yet)** |
| 5 Live site | **not run (commit 120d92b is not pushed, so storybook-deploy has not run for it)** |

### What I looked at in the screenshots

- `matrix-sheet-*` and `matrix-open-*` (default sm and lg, destructive md, light and dark, 1440 / 834 / 390): width 400 / 560 / 720 on desktop and tablet, 358 px (viewport less 16 each side) on mobile; radius, shadow, title and body colours read well; the destructive primary is the danger fill; the close button is a 32 px square with a 24 px x. Contrast from computed colours: title 12.52 (light) / 11.65 (dark), body and close icon 6.54 / 8.13, focus ring #115aa9 / #b3d4ff. The scrim is `rgba(0,0,0,.48)` light and `.64` dark. The dialog border is 1.21 / 1.36:1 against the surface (it only separates the card from the dimmed page, so SC 1.4.11 is not applicable to it).
- `matrix-overview-*`: only six opener buttons; the Overview shows no dialog (dialog-qa-15).
- `qa-toast-in-dialog-desktop.png`: the toast is above the backdrop, bottom right, readable; no UA popover border or background. `qa-two-dialogs-toasts.png`: both toasters at the same spot, the lower one hidden under the upper. `qa-toast-transformed-ancestor.png`: toast bottom right of the viewport although the dialog sits in a transformed, `contain: layout` ancestor.
- `qa-toast-over-footer-390.png` / `-1200.png` / `-320.png`: the toast covers the footer actions of a tall dialog (dialog-qa-12).
- `qa-body-focus-ring.png`, `qa-dividers-middle.png`: the 3 px body ring is drawn inside the body, not clipped, text clear of it; the top divider shows once scrolled; header and footer stay.
- `sheet-zoom.png` (`qa-zoom-*`): at 320 x 256 and 400 % nothing overlaps and nothing scrolls sideways, the footer stacks on two rows and the body is a 44 px sliver; at 320 x 180 and at root font 200 % x 256 the footer is cut off (dialog-qa-10).
- `qa-rtl.png`: close at the dialog\'s left, title right, footer buttons at the left with the primary leftmost, ring intact. `qa-forced-colors-light/dark.png` (Chromium forced-colors emulation): 1 px system-colour border, dividers and close border in CanvasText / ButtonText, the body ring in Highlight.
- `qa-moved-while-open.png`: a re-attached open dialog with no backdrop and the page undimmed (dialog-qa-4). `qa-scrollbar-shift.png`: dialog open after the 15 px shift (dialog-qa-14). `qa-text-spacing.png`: nothing clipped with line 1.5, letter 0.12em, word 0.16em, paragraph 2em.
- Anti-"AI look": no hits.

### What held when attacked

- **Top layer and inertness:** `showModal()` in the shadow root, `:modal` true, the page not exposed in the AX tree, a click on the page behind lands on the backdrop, no scroll by wheel, Space or PageDown (p1). Tab and Shift+Tab cycle close -> body control(s) -> footer -> (browser chrome, shown as `body` in headless) -> close; never into the page.
- **Open from HTML:** `<ds-dialog open>` and `open` set before connecting open correctly; `size="xl"` falls back to md width, `intent="bogus"` behaves as default; `closable="false"` / absent / empty convert right; `removeAttribute("open")` closes.
- **Initial focus (p3):** first body control (F1), destructive -> first footer action (F2, F3 falls to Close if there is no footer or body control), Close only when nothing else (F3, F4), `[hidden]` and `[inert]` skipped, disabled attribute skipped, `ds-input`, `ds-field` > `ds-input`, `ds-checkbox`, `ds-select`, `ds-textarea` and native controls all take focus through their delegating hosts; no focusable content and `closable=false` leaves focus on the dialog itself and Escape still works. Failures are dialog-qa-3.
- **Focus return:** to a plain opener and to a `ds-button` / shadow-hosted opener, by Escape, an action, the prop and the close button; after a mouse open the opener gets no ring, after Enter it does (R11, R12).
- **Backdrop and actions:** a click on the backdrop closes a default dialog (reason `backdrop`), never a destructive one; clicks on the border, header, corners and footer gap do not (B5); `data-ds-close` works from a nested `<b>` in the label, the innermost attribute wins, `ds-button[disabled]`, `[loading]` and a native disabled button do not close it, `returnValue` is kept, `data-ds-close` with the dialog closed does nothing.
- **Description:** the first `<p>` is wired with `ariaDescribedByElements`; AX shows `dialog "T" {First paragraph.}`, follows text changes and removal, and shows no description when the first body element is not a `<p>` (by design, flagged in the spec).
- **Scroll lock:** count with two dialogs, removal while open (released), inline `overflow` restored. **Dividers and body tab stop:** top / middle / end exactly as AC int-9; the body gets `tabindex=0` only while it scrolls, sits between Close and the footer in the Tab path, ArrowDown, PageDown and End scroll it, the ring is inside the clip.
- **Toast registry:** `toast()` with an open dialog goes to the dialog\'s toaster (above the backdrop, reachable, announced as region "Notifications" inside the modal, no pageToaster created); with none open it goes to the page toaster and one is created on `<body>` when there is none; closing hands the live toasts over oldest first (newest on top) to the next host; two dialogs in either close order; a dialog removed while open; a transformed ancestor; the toaster\'s popover styles undone; Escape in the toast closes only the toast.
- **React 19 (real bundle, development and production builds):** `open` prop drives the element; Escape, close button, backdrop and `data-ds-close` each call `onDsClose` once with reason and `returnValue`, always cancelled; focus returns to the React opener; StrictMode double effects leave one open dialog and the page unlocked; unmount while open releases the lock; the development warning for `open` without `onDsClose` appears and the production build is silent. Failures: dialog-qa-1 (React state vs element), dialog-qa-6 (nested).

### Not checked

VoiceOver (Safari and Chrome), NVDA, Firefox and Safari rendering (the `ariaDescribedByElements` fallback was only simulated; Safari treats a click on a button as not focusing it, so the opener in Safari/Firefox on macOS may be `body` at open: untested), real Windows High Contrast (only Chromium emulation), live site, Figma (block copy only), touch devices and the iOS `overflow:hidden` scroll-lock limit, the visual matrix at 1440 / 834 / 390 is the designer\'s acceptance (`manual: visual-matrix`).

### For the designer

dialog-qa-12 (a toast over the footer of a tall dialog: where the dialog\'s toaster should sit, relative to the 2026-11-09 ruling), dialog-qa-15 (the Overview shows no dialog), and the two open questions in the spec (`needsHumanReview`: `data-ds-close` as the action mechanism; the description being the first `<p>`) are decisions, not builder bugs. Cowork\'s open item "Escape in the toast closes the toast first" was checked and holds (T3).
