---
component: alert
specVersion: 0.2.0
run: '2026-11-09T15:12:00Z'
trigger: change
verdict: pass-with-improvements
automated:
  tests: 964/964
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
  - packages/core/src/alert/artifacts/qa-320-full.png
  - packages/core/src/alert/artifacts/qa-focus-dark-danger.png
  - packages/core/src/alert/artifacts/qa-focus-dark-info.png
  - packages/core/src/alert/artifacts/qa-focus-dark-neutral.png
  - packages/core/src/alert/artifacts/qa-focus-dark-success.png
  - packages/core/src/alert/artifacts/qa-focus-dark-warning.png
  - packages/core/src/alert/artifacts/qa-focus-last-dark.png
  - packages/core/src/alert/artifacts/qa-focus-last-light.png
  - packages/core/src/alert/artifacts/qa-focus-light-danger.png
  - packages/core/src/alert/artifacts/qa-focus-light-info.png
  - packages/core/src/alert/artifacts/qa-focus-light-neutral.png
  - packages/core/src/alert/artifacts/qa-focus-light-success.png
  - packages/core/src/alert/artifacts/qa-focus-light-warning.png
  - packages/core/src/alert/artifacts/qa-forced-colors-dark.png
  - packages/core/src/alert/artifacts/qa-forced-colors-light.png
  - packages/core/src/alert/artifacts/qa-grayscale.png
  - packages/core/src/alert/artifacts/qa-heading-title-run2.png
  - packages/core/src/alert/artifacts/qa-heading-title-run3.png
  - packages/core/src/alert/artifacts/qa-heading-title.png
  - packages/core/src/alert/artifacts/qa-hover-dark-danger.png
  - packages/core/src/alert/artifacts/qa-hover-dark-info.png
  - packages/core/src/alert/artifacts/qa-hover-dark-neutral.png
  - packages/core/src/alert/artifacts/qa-hover-dark-success.png
  - packages/core/src/alert/artifacts/qa-hover-dark-warning.png
  - packages/core/src/alert/artifacts/qa-hover-light-danger.png
  - packages/core/src/alert/artifacts/qa-hover-light-info.png
  - packages/core/src/alert/artifacts/qa-hover-light-neutral.png
  - packages/core/src/alert/artifacts/qa-hover-light-success.png
  - packages/core/src/alert/artifacts/qa-hover-light-warning.png
  - packages/core/src/alert/artifacts/qa-in-shadow-root.png
  - packages/core/src/alert/artifacts/qa-links-dark.png
  - packages/core/src/alert/artifacts/qa-links-light.png
  - packages/core/src/alert/artifacts/qa-long-strings.png
  - packages/core/src/alert/artifacts/qa-many-actions.png
  - packages/core/src/alert/artifacts/qa-narrow-dismissible.png
  - packages/core/src/alert/artifacts/qa-narrow-long-content.png
  - packages/core/src/alert/artifacts/qa-narrow-with-actions.png
  - packages/core/src/alert/artifacts/qa-rootfont-200.png
  - packages/core/src/alert/artifacts/qa-rootfont-400.png
  - packages/core/src/alert/artifacts/qa-rtl-dark.png
  - packages/core/src/alert/artifacts/qa-rtl-light.png
  - packages/core/src/alert/artifacts/qa-scripts/README.txt
  - packages/core/src/alert/artifacts/qa-scripts/axe.mjs
  - packages/core/src/alert/artifacts/qa-scripts/behaviour.mjs
  - packages/core/src/alert/artifacts/qa-scripts/contrast.mjs
  - packages/core/src/alert/artifacts/qa-scripts/dismiss-label.mjs
  - packages/core/src/alert/artifacts/qa-scripts/focus-shots.mjs
  - packages/core/src/alert/artifacts/qa-scripts/focus.mjs
  - packages/core/src/alert/artifacts/qa-scripts/focus2.mjs
  - packages/core/src/alert/artifacts/qa-scripts/focus3.mjs
  - packages/core/src/alert/artifacts/qa-scripts/heading.mjs
  - packages/core/src/alert/artifacts/qa-scripts/icon.mjs
  - packages/core/src/alert/artifacts/qa-scripts/keyboard-overview.mjs
  - packages/core/src/alert/artifacts/qa-scripts/keyboard.mjs
  - packages/core/src/alert/artifacts/qa-scripts/lib.mjs
  - packages/core/src/alert/artifacts/qa-scripts/live.mjs
  - packages/core/src/alert/artifacts/qa-scripts/live2.mjs
  - packages/core/src/alert/artifacts/qa-scripts/narrow.mjs
  - packages/core/src/alert/artifacts/qa-scripts/perf-disarm.mjs
  - packages/core/src/alert/artifacts/qa-scripts/react-probe-entry.jsx
  - packages/core/src/alert/artifacts/qa-scripts/react-probe2-entry.jsx
  - packages/core/src/alert/artifacts/qa-scripts/react.mjs
  - packages/core/src/alert/artifacts/qa-scripts/react2.mjs
  - packages/core/src/alert/artifacts/qa-scripts/react3-entry.jsx
  - packages/core/src/alert/artifacts/qa-scripts/react3.mjs
  - packages/core/src/alert/artifacts/qa-scripts/tree.mjs
  - packages/core/src/alert/artifacts/qa-scripts/validate-qa.mjs
  - packages/core/src/alert/artifacts/qa-scripts/validate.mjs
  - packages/core/src/alert/artifacts/qa-scripts/visual2.mjs
  - packages/core/src/alert/artifacts/qa-text-spacing.png
  - packages/core/src/alert/artifacts/run1-alert-tests.txt
  - packages/core/src/alert/artifacts/run1-axe-compositions.txt
  - packages/core/src/alert/artifacts/run1-battery-alert.txt
  - packages/core/src/alert/artifacts/run1-behaviour.txt
  - packages/core/src/alert/artifacts/run1-contrast.txt
  - packages/core/src/alert/artifacts/run1-core-tests.txt
  - packages/core/src/alert/artifacts/run1-figma-tests.txt
  - packages/core/src/alert/artifacts/run1-focus.txt
  - packages/core/src/alert/artifacts/run1-keyboard-paths.txt
  - packages/core/src/alert/artifacts/run1-link-contrast.txt
  - packages/core/src/alert/artifacts/run1-live-insert.txt
  - packages/core/src/alert/artifacts/run1-live-tree.txt
  - packages/core/src/alert/artifacts/run1-react-tests.txt
  - packages/core/src/alert/artifacts/run1-react.txt
  - packages/core/src/alert/artifacts/run1-story-runtime.txt
  - packages/core/src/alert/artifacts/run1-typecheck.txt
  - packages/core/src/alert/artifacts/run1-validate-qa.txt
  - packages/core/src/alert/artifacts/run1-validate.txt
  - packages/core/src/alert/artifacts/run1-visual.txt
  - packages/core/src/alert/artifacts/run1-visual2.txt
  - packages/core/src/alert/artifacts/run2-alert-tests.txt
  - packages/core/src/alert/artifacts/run2-ax-trees.txt
  - packages/core/src/alert/artifacts/run2-axe-compositions.txt
  - packages/core/src/alert/artifacts/run2-battery-alert.txt
  - packages/core/src/alert/artifacts/run2-behaviour.txt
  - packages/core/src/alert/artifacts/run2-contrast.txt
  - packages/core/src/alert/artifacts/run2-core-tests.txt
  - packages/core/src/alert/artifacts/run2-figma-tests.txt
  - packages/core/src/alert/artifacts/run2-focus-shots.txt
  - packages/core/src/alert/artifacts/run2-focus.txt
  - packages/core/src/alert/artifacts/run2-focus2.txt
  - packages/core/src/alert/artifacts/run2-focus3.txt
  - packages/core/src/alert/artifacts/run2-heading.txt
  - packages/core/src/alert/artifacts/run2-keyboard-escape.txt
  - packages/core/src/alert/artifacts/run2-keyboard-paths.txt
  - packages/core/src/alert/artifacts/run2-live-insert.txt
  - packages/core/src/alert/artifacts/run2-live-tree.txt
  - packages/core/src/alert/artifacts/run2-narrow.txt
  - packages/core/src/alert/artifacts/run2-perf-disarm.txt
  - packages/core/src/alert/artifacts/run2-react.txt
  - packages/core/src/alert/artifacts/run2-react2.txt
  - packages/core/src/alert/artifacts/run2-story-runtime.txt
  - packages/core/src/alert/artifacts/run2-typecheck.txt
  - packages/core/src/alert/artifacts/run2-validate.txt
  - packages/core/src/alert/artifacts/run2-visual.txt
  - packages/core/src/alert/artifacts/run2-visual2.txt
  - packages/core/src/alert/artifacts/run3-alert-tests.txt
  - packages/core/src/alert/artifacts/run3-ax-trees.txt
  - packages/core/src/alert/artifacts/run3-axe.txt
  - packages/core/src/alert/artifacts/run3-battery-alert.txt
  - packages/core/src/alert/artifacts/run3-behaviour.txt
  - packages/core/src/alert/artifacts/run3-contrast.txt
  - packages/core/src/alert/artifacts/run3-core-tests.txt
  - packages/core/src/alert/artifacts/run3-dismiss-label.txt
  - packages/core/src/alert/artifacts/run3-figma-tests.txt
  - packages/core/src/alert/artifacts/run3-focus-shots.txt
  - packages/core/src/alert/artifacts/run3-focus.txt
  - packages/core/src/alert/artifacts/run3-focus2.txt
  - packages/core/src/alert/artifacts/run3-focus3.txt
  - packages/core/src/alert/artifacts/run3-heading.txt
  - packages/core/src/alert/artifacts/run3-icon-centre.txt
  - packages/core/src/alert/artifacts/run3-keyboard-overview.txt
  - packages/core/src/alert/artifacts/run3-keyboard-paths.txt
  - packages/core/src/alert/artifacts/run3-keyboard.txt
  - packages/core/src/alert/artifacts/run3-live.txt
  - packages/core/src/alert/artifacts/run3-live2.txt
  - packages/core/src/alert/artifacts/run3-narrow.txt
  - packages/core/src/alert/artifacts/run3-perf-disarm.txt
  - packages/core/src/alert/artifacts/run3-react-tests.txt
  - packages/core/src/alert/artifacts/run3-react.txt
  - packages/core/src/alert/artifacts/run3-react2.txt
  - packages/core/src/alert/artifacts/run3-react3-production-build.txt
  - packages/core/src/alert/artifacts/run3-react3.txt
  - packages/core/src/alert/artifacts/run3-story-runtime.txt
  - packages/core/src/alert/artifacts/run3-tree.txt
  - packages/core/src/alert/artifacts/run3-typecheck.txt
  - packages/core/src/alert/artifacts/run3-validate-qa.txt
  - packages/core/src/alert/artifacts/run3-validate.txt
  - packages/core/src/alert/artifacts/run3-visual.txt
  - packages/core/src/alert/artifacts/run3-visual2.txt
  - packages/core/src/alert/artifacts/visual-overview-dark-desktop.png
  - packages/core/src/alert/artifacts/visual-overview-dark-mobile.png
  - packages/core/src/alert/artifacts/visual-overview-dark-tablet.png
  - packages/core/src/alert/artifacts/visual-overview-light-desktop.png
  - packages/core/src/alert/artifacts/visual-overview-light-mobile.png
  - packages/core/src/alert/artifacts/visual-overview-light-tablet.png
  - packages/core/src/alert/artifacts/visual-overview-reduced-motion.png
  - packages/core/src/alert/artifacts/visual-playground-320.png
  - packages/core/src/alert/artifacts/visual-playground-zoom200.png
  - packages/core/src/alert/artifacts/visual-summary.json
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
  - id: alert-qa-1
    type: bug
    severity: major
    category: a11y
    source: SC 2.4.3 Focus Order · AC alert-int-4 · spec a11y.keyboard ("never <body>")
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html
    where:
      story: Dismissible
      mode: light
      device: desktop
      file: packages/core/src/alert/ds-alert.ts
    observed: 'RESOLVED (run 2, 2026-11-06, alert-log-3). Real React 19 + @ds/react (artifacts/run2-react.txt): R1 controlled with preventDefault, Enter on Dismiss, focus on button#nxt1 (run 1: body). Plain DOM (run2-focus.txt cases 7 and 8, a listener that removes the alert with and without preventDefault): button#nxt. A cancelled dismissal whose alert is removed at 0, 500 and 900 ms hands off (run2-perf-disarm.txt D0 to D2). A keyed React list (run2-react2.txt L1, L2): the next item''s Dismiss, then the button after the list. The fix has side effects: alert-qa-14, -15 and -17. Run 1, for the record: Focus is left on <body> whenever the consumer, not the component, removes the alert.'
    expected: 'alert-int-4 / spec a11y.keyboard: after dismiss focus goes to the next sensible element and is never left on <body>. The recommended React flow is the primary consumer path and must meet it.'
    repro: 'node packages/core/src/alert/artifacts/qa-scripts/react.mjs (needs the esbuild bundle, see the script header) or in any alert page: const a = document.querySelector("ds-alert"); a.addEventListener("ds-dismiss", () => a.remove()); focus the Dismiss button, press Enter, read document.activeElement.'
    fix: 'Decide and compute the target BEFORE dispatching (hadFocus and focusTarget()), and hand focus off whenever the alert leaves the DOM while it held focus, not only on the uncancelled path: e.g. remember the target on focusin/focusout and use it in disconnectedCallback when document.activeElement fell back to body. That covers a listener that removes the alert, a cancel + controlled unmount, and a framework removing it for another reason. Designer: is "never body" meant to hold for a controlled alert too? (needsHumanReview 2 asks only about the uncontrolled path.)'
    ac:
      - alert-int-4
      - alert-int-2
    proposedAc: A controlled alert (ds-dismiss cancelled, alert removed by the consumer) or an alert removed by a ds-dismiss listener hands focus to the next focusable element, as the uncontrolled one does.
  - id: alert-qa-2
    type: bug
    severity: major
    category: rule
    source: AC alert-int-1 (removes itself) · AGENTS.md R6/R12 (React wrapper) · judgement
    where:
      story: Dismissible
      file: packages/react/src/Alert/Alert.tsx
    observed: 'RESOLVED (run 3, 2026-11-09, ruling A, alert-log-6). Real React 19 and the rebuilt @ds/react Alert in headless Chromium (artifacts/run3-react.txt, run3-react3.txt, qa-scripts/react3.mjs; the esbuild bundle rebuilt from the README recipe). R2 <Alert dismissible onDsDismiss={() => setShown(false)}> with no preventDefault: the alert leaves when state unmounts it, no boundary error, focus on the next button (run 2: removeChild error). R3 and B <Alert dismissible /> with no handler: Enter and Space do nothing, the alert stays in the DOM, a later unmount does not throw (run 2: threw); one console.warn per mount (two under StrictMode, which runs effects twice). A handler that does nothing keeps the alert. The handler sees defaultPrevented=true. A handler removed and restored at runtime, a keyed list of four dismissed in a shuffled order (focus goes to the next Dismiss, then to the button after the list), StrictMode, three dismissals in one task (updater functions, log a,b,c, empty list), ref forwarding: no error, no stale closure. 5 of 5 React unit tests with real React 19 in happy-dom. Core and plain HTML are unchanged (focus.mjs cases 7 and 8: a listener that removes the alert, with and without preventDefault, still lands on the next button). Side effect found: alert-qa-19 (the development warning also prints in production browser bundles). Run 2, for the record: R2 and R3 threw "Failed to execute ''removeChild'' on ''Node''" when React unmounted the alert.'
    expected: A dismissible Alert in React can be dismissed and unmounted without throwing, whichever way the handler is written; the alert removing itself from the DOM (alert-int-1, spec states) must not corrupt a framework-owned tree.
    repro: node packages/core/src/alert/artifacts/qa-scripts/react.mjs; or mount <Alert dismissible>x</Alert> in a state-driven React 19 component, dismiss it with the button, then set the state that unmounts it.
    fix: 'Needs a designer decision (spec says the alert removes itself). Options: (a) the component hides itself (hidden attribute) and the consumer removes it, which React tolerates (note alert-qa-17: a hidden alert gets no hand-off today); (b) the React wrapper cancels ds-dismiss itself and exposes an open/onDismiss pair; (c) keep the behaviour and make the wrapper warn once in the console when ds-dismiss is not cancelled. If the designer rules that documentation alone is enough, QA will lower this to a minor on the next run; as it stands it is the only finding that holds the verdict at fail.'
    ac:
      - alert-int-1
    proposedAc: In a React tree, dismissing an Alert whose ds-dismiss was not cancelled, then unmounting it, does not throw.
  - id: alert-qa-3
    type: bug
    severity: major
    category: a11y
    source: SC 2.4.3 Focus Order · SC 2.1.2 No Keyboard Trap (modal) · AC alert-int-4
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html
    where:
      story: Dismissible
      file: packages/core/src/alert/ds-alert.ts
    observed: 'RESOLVED (run 2, 2026-11-06, alert-log-3). run2-focus.txt: case 6 (last control in a native modal dialog, button outside after) focus on the dialog''s first button and the dialog still open; case 9 (visibility:hidden next) and case 10 (fieldset[disabled] next) go to the following button; run2-focus2.txt: P8 (modal dialog inside a shadow root), P8b, P9a (cancelled and removed by the consumer inside a modal), P7c to P7e (hidden, display:none, closed details), P7l (native disabled), P9b (the consumer also removes the next candidate in the same commit: the one after). Note, not a finding: role=dialog with aria-modal=true but no native modal and no inert on the page is not a boundary (P8c: focus goes to the button outside); that matches how the browser treats it. Run 1, for the record: The target is chosen without checking that focus can land on it, and the search ignores containers that limit where focus may go.'
    expected: 'alert-int-4: next focusable after the alert, else the previous one, else the region, "never left on <body>"; inside a modal, focus stays in the modal (SC 2.1.2 / the dialog pattern).'
    repro: 'In a story page: document.body.innerHTML = `<dialog id=d><button>First</button><ds-alert id=a dismissible>Msg</ds-alert></dialog><button>Outside</button>`; d.showModal(); focus the alert Dismiss, press Enter, read document.activeElement (body).'
    fix: 'After each target.focus() compare the deep activeElement to the target and fall through to the next candidate (next, previous, region) when it did not take; limit candidates to the nearest modal container (dialog[open], [role=dialog], [aria-modal=true]) and use checkVisibility({ visibilityProperty: true }) and :disabled (which covers fieldset[disabled]). The Dialog component (batch C) will contain alerts, so this is the near-term case.'
    ac:
      - alert-int-4
  - id: alert-qa-4
    type: bug
    severity: minor
    category: a11y
    source: SC 2.4.3 Focus Order · AC alert-int-4
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html
    where:
      story: Dismissible
      file: packages/core/src/alert/ds-alert.ts
    observed: 'PARTLY RESOLVED (run 2, 2026-11-06, alert-log-3). Fixed and asserted: a stacked dismissible alert without actions (run2-focus.txt case 4, run2-focus2.txt P7b), contenteditable (case 12), elements that delegate focus, tabindex, summary, radio and checkbox inputs, aria-disabled ds-button (P7f to P7k), and skipping hidden, inert, disabled and closed-details content. Still skipped: (a) a custom element whose open shadow root holds a focusable and does not delegate focus: <x-menu> with a shadow button, case 11, focus goes to the page button after it, past the menu; (b) an alert slotted into a shadow-hosting component: the Tab stop after the alert in the flat tree is the host''s own shadow button after the slot, but the search follows document order, P5a (<x-card> with head, slot, foot buttons): focus goes to the page button after the card, past "card foot". The ds-field cases are fine (P5b to P5d). Case 5, a stacked alert with an action, regressed: alert-qa-15. Run 3, unchanged: run3-focus.txt case 11 (a custom element with a plain, non-delegating shadow button) goes to the page button after it, and run3-focus2.txt P5a (an alert slotted into an <x-card> with a shadow footer button after the slot) goes to the page button past the card foot. Cases 4, 12 and P5b to P5d, P7b to P7l still hold. (focus.mjs case 17 prints FAIL because its expected string omits the host id; focus lands on x-host#h > button#sib, which is right; same in run 2.)'
    expected: 'alert-int-4: focus moves to the next focusable element after the alert, i.e. the element Tab would have reached.'
    repro: 'document.body.innerHTML = `<button id=pre>pre</button><ds-alert id=a dismissible>One</ds-alert><ds-alert dismissible>Two</ds-alert><button id=nxt>next</button>`; focus the first Dismiss, Enter; activeElement is #nxt, not the second alert''s Dismiss.'
    fix: 'Take the next stop from the browser rather than from a list: insert a temporary focusable sentinel after the alert (before it for the previous one), or walk the flat tree (shadowRoot children and assignedSlot) and accept any element that takes focus (the tookFocus check already does the test). (b) matters once Dialog and Card slot alerts into shadow-hosting components.'
    ac:
      - alert-int-4
  - id: alert-qa-5
    type: bug
    severity: minor
    category: a11y
    source: SC 2.4.3 Focus Order · AC alert-int-4
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html
    where:
      story: Dismissible
      file: packages/core/src/alert/ds-alert.ts
    observed: 'RESOLVED (run 2, 2026-11-06, alert-log-3). run2-focus.txt case 16 (alert alone in a shadow root, button after the host): button#nxt. run2-focus2.txt P4a to P4e, two shadow levels deep: nothing else inside goes to the page button after the outer host; a sibling after in the inner root, after in the outer root (after the inner host), only before in the inner root with a page button after, and cancelled plus removed from inside the inner root all land where Tab would. Run 1, for the record: An alert inside another component''s shadow root searches only that shadow root (this.getRootNode()).'
    expected: 'alert-int-4: the next focusable after the alert in the page order, wherever it is; never body.'
    repro: See case 16 in artifacts/qa-scripts/focus.mjs.
    fix: When the root is a ShadowRoot and nothing is found, continue the search in root.host's own root (after the host, then before it) and use the host as the region fallback.
    ac:
      - alert-int-4
  - id: alert-qa-6
    type: bug
    severity: minor
    category: visual
    source: AC alert-bld-3 (title uses typography/label/md) · SC 1.3.1 Info and Relationships
    link: https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/alert/ds-alert.ts
    observed: 'RESOLVED for the title (run 2, 2026-11-06, alert-log-3). artifacts/run2-heading.txt: title as span, strong, h1, h3, h6, p, div, h3 containing em, h2 containing b: all give a 67 px alert, margin 0, 14 px, weight 500, 17 px line; the accessibility tree keeps the h3 as a heading, level 3 (qa-heading-title-run2.png, looked at). The same reset is not applied to block elements in the message: alert-qa-16. Run 1, for the record: A heading slotted as the title keeps its own UA styles: <h3 slot="title">Heading title</h3> renders 16.38 px bold with 16.38 px top and bottom margins and the alert grows from 67 to 99.75 px (artifacts/qa-heading-title.png, run1-visual2.txt).'
    expected: 'alert-bld-3: the title uses typography/label/md whatever element carries it; the alert does not grow from the consumer element''s own margins.'
    repro: 'Storybook > Molecules/Alert > Playground, in the console: replace the span[slot=title] with <h3 slot=title>.'
    fix: 'Reset slotted title and message elements: ::slotted([slot="title"]) { margin: 0; font: inherit; } (and the same for block children of the default slot, e.g. <p>), then say in alert.mdx that the title may be a heading element and add a story or a test for it. If a heading in the title is NOT meant to be allowed, say so in the spec and warn in dev.'
    ac:
      - alert-bld-3
  - id: alert-qa-7
    type: bug
    severity: minor
    category: visual
    source: AC alert-bld-5 ("centred on the first line of text") · spec behavior[0] ("the icon stays on the first line")
    where:
      story: Overview
      mode: light
      device: desktop
      file: packages/core/src/alert/ds-alert.ts
    observed: 'RESOLVED (run 3, 2026-11-09, ruling alert-qa-7). Measured in Chromium (artifacts/run3-icon-centre.txt, qa-scripts/icon.mjs; run3-behaviour.txt line 1): the icon box is 17 px tall with a title and 20 px without, and the 20 px glyph''s centre equals the first-line centre (delta 0) for a span, strong and h3 title, a one-line and a three-line body, a title that wraps to two lines, a dismissible alert with an action, five tones, light and dark, at 100 %, at 200 % page zoom (640 css px) and at 400 % page zoom (320 css px). Against the text''s own glyph box the delta is 0 with a title and 0.5 px without. The body-only alert is now 46 px tall (it was 50 with the 24 px box). Not compared with Figma (no Figma tools): the drawing is the designer''s to accept. It does NOT hold under text-only enlargement (root font 200 % and 400 %): alert-qa-18. Run 2, for the record: withdrawn as a wording change; glyph centre 25 px against a first-line centre of 21.5 (title) and 23 (no title).'
    expected: 'alert-bld-5 / behavior[0]: centred on the first line. If Figma really draws the icon 3.5 px low, the criterion is wrong and should be reworded instead.'
    repro: Measure .icon svg centre against .title (or .body) first-line centre in any story.
    fix: 'Designer: confirm in Figma. If centred on the line is the intent, size the icon box from the first line (the title line when a title is slotted, else the body line) instead of body-md; otherwise change alert-bld-5 to say "on the first line of text, in a 24 px box".'
    ac:
      - alert-bld-5
  - id: alert-qa-8
    type: improvement
    category: a11y
    source: SC 3.1.2 Language of Parts · SC 2.4.6 Headings and Labels · judgement
    link: https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html
    where:
      story: Dismissible
      file: packages/core/src/alert/ds-alert.ts
    observed: 'RESOLVED FOR THE LANGUAGE (run 3, 2026-11-09, dismiss-label, alert-log-6; artifacts/run3-dismiss-label.txt, qa-scripts/dismiss-label.mjs). The attribute and the property both name the close button: Fermer, Cerrar, a Japanese and an Arabic label (in a dir=rtl alert), a 40-character French sentence with guillemets, and markup (<b>x</b> & y) stays literal text; the AX tree reads each as the button name (one focusable button each). An empty string falls back to Dismiss; changing the attribute later re-renders the name (Schliessen), removing it or setting the property to null or undefined returns to Dismiss. The only perceivable string in the shadow tree is the button''s aria-label: both icons are aria-hidden with no title, so nothing else is hardcoded English. In React, dismissLabel reaches the property (run3-react3.txt J). Left as it is: several dismissible alerts on a page all say Dismiss unless each gets its own label; that is the consumer''s to write. Edge cases: alert-qa-20. Run 1, for the record: The close button name is the fixed English "Dismiss" (decision 5, already recorded open). On a page in another language a screen reader says an English word; with several dismissible alerts on a page (Overview has five) the rotor lists five identical "Dismiss" buttons with nothing to tell them apart (run1-ax-trees.txt).'
    expected: A name the integrator can set in the page language and, ideally, one that says what is dismissed.
    fix: 'A dismiss-label attribute (default "Dismiss"), possibly with the title appended ("Dismiss: Payment failed") when a title is present; or take it from a lang-keyed string table when the library has one.'
  - id: alert-qa-9
    type: improvement
    category: visual
    source: SC 1.4.4 Resize Text (passes) · judgement
    where:
      story: Playground
      mode: light
      device: desktop
    observed: 'Under text-only enlargement (root font 200 % and 400 %, artifacts/qa-rootfont-200.png and qa-rootfont-400.png) nothing clips, overlaps or scrolls (0 px overflow), but the tone icon (20 px) and the close icon (16 px in a 24 px button) stay fixed: at 400 % a 20 px icon sits at the top left of a 64 px title and no longer reads as belonging to the first line; the close X is tiny. Text spacing (letter 0.12em, word 0.16em, line 1.5) and 320 px reflow are clean (qa-text-spacing.png, qa-320-full.png). Run 3: with the ruled icon box this is now also a layout bug under text-only zoom, split out as alert-qa-18; the glyph size staying at 20 px and the close icon at 16 px remain this improvement (qa-rootfont-200.png and qa-rootfont-400.png re-taken and looked at).'
    expected: SC 1.4.4 passes as built; icons that follow the text size would keep the composition at large text sizes.
    fix: 'Optional: size the icon box and glyph from em/rem (the icon token in rem) so they scale with the root font; the 24 px close target stays a floor.'
  - id: alert-qa-10
    type: improvement
    category: visual
    source: judgement · SC 1.4.3 (passes) · AC alert-bld-1
    where:
      story: Overview
      mode: dark
      device: desktop
    observed: 'Links in the message are the browser default: rgb(0,0,238) on the light tints (8.3 to 8.5:1) and rgb(158,158,255) on the dark surfaces (5.5 to 7.1:1), underlined, with the UA focus ring (artifacts/qa-links-light.png, qa-links-dark.png, run1-link-contrast.txt); visited colours were not measured. Readable, but blue and purple on a red or amber tint are outside the palette, and a plain <a> in the actions slot is accepted with no warning (qa-many-actions.png) although only ds-button size=sm is specified.'
    expected: Nested links carry the library link style; actions are Buttons (slots[actions]).
    fix: Wait for the Link component (batch D) and style ::slotted(a) with it; in the meantime say in alert.mdx what a link in the message looks like, and extend the dev warning to non-ds-button actions.
  - id: alert-qa-11
    type: improvement
    category: a11y
    source: SC 4.1.3 Status Messages · judgement
    link: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
    where:
      story: Announced
      file: packages/core/src/alert/ds-alert.ts
    observed: 'The accessibility tree is right for an alert inserted after load, in four orders (attribute before append, innerHTML with live, property set right after append, empty region then content) and for live none: role status [live=polite atomic relevant=additions text] or alert [live=assertive], the message text and the buttons inside it, in reading order (artifacts/run1-live-insert.txt, run1-live-tree.txt). What QA could not check is the speech: a live region that is created already holding its content is the pattern screen readers announce least reliably, role=status more than role=alert, and the whole alert, action and Dismiss buttons included, is the region. VoiceOver is parked (A4) and there is no alert.sr.json.'
    expected: The Announced story is announced once by VoiceOver in Safari and Chrome (and NVDA).
    fix: 'When A4 lifts: add alert.sr.json with Announced (Save changes -> "Changes saved" once, no "Dismiss" read as part of it unless wanted) and Dismissible; if the polite case is silent, document inserting an empty live container first (or have the component render an empty region and add the content on the next frame), and consider whether the buttons belong inside the live region.'
  - id: alert-qa-12
    type: improvement
    category: visual
    source: judgement · 01 §4 · same kind as badge-qa-4
    where:
      story: Overview
      mode: light
      device: desktop
      file: packages/core/src/alert/alert.stories.ts
    observed: 'The Overview grid is auto-fit with a 360 px minimum inside 960 px, so five tones break as 2 + 2 + 1 at 1440 and at 834: danger sits alone on a third row, and neutral next to info is not the same row as the other tones for easy comparison (visual-overview-light-desktop.png, visual-overview-light-tablet.png). In grayscale neutral and info are indistinguishable (same glyph, tone is colour only; qa-grayscale.png), which is the Figma glyph choice and passes alert-a11y-4 because the words carry the meaning.'
    expected: 'An Overview readable by row: the five tones in a stable order.'
    fix: 'Story only: one tone per row down to a width (a single column up to 960 px is enough, the alert is 480 px wide on the canvas), or two columns with danger paired with a caption row.'
  - id: alert-qa-13
    type: improvement
    category: ux
    source: judgement · slots[title] · decision 6
    where:
      story: Playground
      file: packages/core/src/alert/ds-alert.ts
    observed: 'A title given as bare text, or as an element not slotted or not a direct child (decision 6), silently becomes part of the message: the title row is hidden, no console warning (artifacts/run1-behaviour.txt "title as a text node"). The component already warns once for more than two actions and for actions that are not size sm.'
    expected: A mistake that changes the structure is as visible as the actions mistake.
    fix: 'Optional dev warning (once): the alert has a first-child text node or an element that looks like a title (strong, h1-h6) in the default slot while no slot=title exists.'
  - id: alert-qa-14
    type: bug
    severity: minor
    category: a11y
    source: AC alert-int-2 (the consumer decides) · AC alert-int-7 · SC 2.4.3 Focus Order
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html
    where:
      story: Dismissible
      mode: light
      device: desktop
      file: packages/core/src/alert/ds-alert.ts
    observed: 'CONFIRMED FIXED (run 3, 2026-11-09, alert-log-5). run3-focus2.txt: P2 (the listener cancels, focuses #mine, removes the alert) ends on #mine, P2b (removes, then focuses #mine in the same task) #mine, P2c (the person tabbed to #far, the consumer removes 300 ms later) #far; run3-perf-disarm.txt D7 (the same at 100 ms) #far; real React 19 (run3-react2.txt): M1 focus() in the handler, M2 useEffect and M3 useLayoutEffect all end on button#mine, and run3-react3.txt I the same with the ruled wrapper. The hand-off still applies when focus was lost (D0 to D2, D8, P3, P4, P9a to P9c unchanged). Run 2, for the record: the deferred hand-off overrode focus that the consumer or the person had moved (M1 and M3 ended on button#nxt).'
    expected: 'alert-int-2: the consumer decides what happens to the alert and, by extension, to focus; alert-int-7: the hand-off applies when the alert leaves the page "and not to <body>", that is, as the fallback for focus that would otherwise be lost, not as an override.'
    repro: node packages/core/src/alert/artifacts/qa-scripts/focus2.mjs (P2, P2b, P2c) and node packages/core/src/alert/artifacts/qa-scripts/react2.mjs (needs bundle2.js, see the README).
    fix: 'In the deferred step do nothing unless focus is lost: document.activeElement is body or null, or inside the removed alert. Then P2, P2b, P2c, D7 and M1/M3 keep the consumer''s choice and the 1 s timer is no longer what protects against stealing (see alert-qa-17).'
    ac:
      - alert-int-2
      - alert-int-7
    proposedAc: A consumer that cancels ds-dismiss and moves focus itself, before or while it removes the alert, keeps its choice; the hand-off applies only when focus would otherwise be lost.
  - id: alert-qa-15
    type: bug
    severity: minor
    category: a11y
    source: SC 2.4.3 Focus Order · AC alert-int-4 (the next focusable element after the alert)
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html
    where:
      story: Dismissible
      mode: light
      device: desktop
      file: packages/core/src/alert/ds-alert.ts
    observed: 'CONFIRMED FIXED (run 3, 2026-11-09, alert-log-5). run3-focus.txt case 5 (two stacked alerts, the second dismissible with an action): ds-button#b1 > button, the action, as Tab would reach it (run 2: ds-alert#b > button[Dismiss]); run3-focus2.txt P6b (the same in RTL) ds-button#b1 > button, P7a (second alert with an action and no Dismiss) the action, P7b (three stacked, no actions) the second''s Dismiss. Run 2, for the record: the second alert''s actions were skipped.'
    expected: 'alert-int-4: focus moves to the next focusable element after the alert, the one Tab would reach: the second alert''s first action.'
    repro: node packages/core/src/alert/artifacts/qa-scripts/focus.mjs (case 5) and focus2.mjs (P6b).
    fix: Do not accept a ds-alert host as a stop when it has slotted actions (its ds-buttons are stops and come next in document order, and its Dismiss after them), or sort its close button after its own descendants.
    ac:
      - alert-int-4
  - id: alert-qa-16
    type: bug
    severity: minor
    category: visual
    source: AC alert-bld-3 · AC alert-bld-2 (spacing from tokens) · the fix proposed for alert-qa-6
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/alert/ds-alert.ts
    observed: 'CONFIRMED FIXED (run 3, 2026-11-09, alert-log-5). artifacts/run3-heading.txt: title plus a message in a <p>: 67 px, margins 0 and 14 px text, the same as a plain message; two <p>, a <ul> and an <h4> in the message: 87 px each (title, the gap, then the lines), margin 0 and 14 px for all; the heading title is still a heading in the AX tree (level 3). Run 2, for the record: a <p> grew the alert from 67 to 95 px, two <p> to 129, a <ul> to 115, an <h4> to 124.22.'
    expected: 'The message uses typography/body/sm and the gaps come from tokens (alert-bld-2, alert-bld-3): the alert does not grow by the consumer element''s own margins.'
    repro: node packages/core/src/alert/artifacts/qa-scripts/heading.mjs (the "message p", "message two p", "message ul", "message h4" lines).
    fix: Reset block elements in the default slot too (margin 0 for p, ul, ol and headings, font inherit for headings), or say in alert.mdx that the message is text or inline elements and show it.
    ac:
      - alert-bld-3
  - id: alert-qa-17
    type: improvement
    category: a11y
    source: SC 2.4.3 Focus Order · alert-int-4 intent ("never <body>") · judgement
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html
    where:
      story: Dismissible
      file: packages/core/src/alert/ds-alert.ts
    observed: 'The hand-off exists only behind ds-dismiss and only for one second, so "never body" depends on how the alert goes away. (a) An action of the consumer that removes the alert (an "Undo" or "Got it" ds-button whose handler removes it, no ds-dismiss) ends on body (run2-focus2.txt P3b), and so does any other removal while Dismiss has focus (P3c). (b) A consumer that hides the alert instead of removing it after cancelling (hidden, display:none) ends on body (P9d, P9e): nothing disconnects, the pending hand-off just expires. (c) A cancelled dismissal whose alert is removed after more than a second (a request, a confirm, an exit transition) ends on body: run2-perf-disarm.txt D3 at 1.1 s and D4 at 5 s, which is what alert-int-7 states ("not touched"). Within the second it holds (D0 to D2, D8). A real mouse click in Chromium on macOS does not focus the button at all, so there is nothing to hand off (focus is body before and after, as alert-int-5 says). Run 3: ruled 2026-11-09, the one-second rule stays for launch, logged as an improvement; run3-perf-disarm.txt D3 (1.1 s) and D4 (5 s) still end on body, D0 to D2 and D8 hand off. It matters more in React now: the wrapper always cancels ds-dismiss, so any state-driven removal later than a second (a request, a confirm, an exit transition) ends on body: run3-react3.txt H1 and H2, a handler that removes the alert after 1.5 s, focus ds-alert#h > button at 0.3 s and body at 1.8 s.'
    expected: Focus is never left on <body> when an alert that held focus goes away, however it goes.
    fix: Track whether focus is inside the alert (focusin and focusout on the host, planning on focusin) instead of arming a timer, and run the hand-off from disconnectedCallback and when hidden is set, whenever the alert held focus and focus is now on body (the guard of alert-qa-14). Optionally a public dismiss() that goes through ds-dismiss for consumer buttons. Needs a designer ruling because it changes alert-int-7 ("not touched after a second").
  - id: alert-qa-18
    type: bug
    severity: minor
    category: visual
    source: AC alert-bld-5 (centred on the first line "either way") · ruling alert-qa-7 · SC 1.4.4 Resize Text
    link: https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/alert/ds-alert.ts
    observed: 'The icon box is sized in px (--_line is calc(var(--ds-typography-line-height-body-sm, 20) * 1px) and --_line-title the same with label-md, ds-alert.ts:69-70, used at :123-136) while the text''s line height is in rem (calc(... / 16 * 1rem), ds-alert.ts:171-172 and 182-183). Under text-only enlargement (browser text size, root font-size) the lines grow and the box does not. Measured (artifacts/run3-icon-centre.txt): root font 200 % with a title: the first line is 34 px, the icon box 17, the glyph centre 8.5 px above the line centre; without a title 40 against 20, 10 px above; root font 400 %: 25.5 px (title) and 30 px (no title) above, the 20 px icon at the top left beside a 68 or 80 px line (artifacts/qa-rootfont-200.png and qa-rootfont-400.png, looked at). Page zoom, which is what Cmd-plus does, is fine: delta 0 at 200 % and 400 %. Nothing clips or overflows; SC 1.4.4 passes. It is the consequence of the ruled icon box (the 24 px box had the same px sizing, alert-qa-9 recorded the symptom).'
    expected: 'alert-bld-5 and the alert-qa-7 ruling: the icon is centred on the first line "either way"; the box is one line tall of the first line, and a line is as tall as the text makes it.'
    repro: node packages/core/src/alert/artifacts/qa-scripts/icon.mjs (the root font 200 % and 400 % rows), or set document.documentElement.style.fontSize = "200%" on any Alert story with a title.
    fix: 'Size the icon box like the text: --_line: calc(var(--ds-typography-line-height-body-sm, 20) / 16 * 1rem) and --_line-title: calc(var(--ds-typography-line-height-label-md, 17) / 16 * 1rem), the expression ds-alert.ts:171-183 already uses; the 20 px glyph can stay (alert-qa-9) or scale too. Add a unit or browser check at root font 200 % that compares the two centres.'
    ac:
      - alert-bld-5
    proposedAc: At a root font size of 200 % and 400 % the icon is still centred on the first line of text, with and without a title.
  - id: alert-qa-19
    type: bug
    severity: minor
    category: rule
    source: AC alert-cmp-2 ("warns in development") · ruling alert-qa-2 ("dev warning when dismissible has no handler") · packages/react/src/Alert/Alert.tsx:29
    where:
      story: Dismissible
      file: packages/react/src/Alert/Alert.tsx
    observed: 'The wrapper decides it is in production with typeof process !== ''undefined'' && process?.env?.NODE_ENV === ''production'' (Alert.tsx:29). In a browser bundle the bundler replaces process.env.NODE_ENV but there is no global process, so the typeof test stays false at run time and production is false: a production build still warns. Measured: the same probe bundled with esbuild --define:process.env.NODE_ENV=''"production"'' (the bundle contains `typeof process !== "undefined" && true`) still logs "<Alert dismissible>: pass onDsDismiss and unmount the Alert from state..." in real Chromium (artifacts/run3-react3-production-build.txt, two warnings on load for the two handler-less alerts). The unit test only checks that the warning appears in the happy-dom test environment, where Node''s process exists, so it cannot see this. (The core ds-alert warnings for more than two actions or non-sm actions, ds-alert.ts:313 and 316, are not gated at all: the same question, outside this ruling.) Minor: a console line, nothing breaks, and the case that triggers it is a Dismiss button that does nothing.'
    expected: 'The warning is for development only (alert-cmp-2: "warns in development"; the ruling).'
    repro: node packages/core/src/alert/artifacts/qa-scripts/react3.mjs with BUNDLE3 pointing at a bundle built with --define:process.env.NODE_ENV='"production"' (README recipe); count the warnings.
    fix: 'Test the replaced literal alone, so the bundler can remove or fold it: if (process.env.NODE_ENV !== "production") inside a try/catch for runtimes with no process (a native-ESM CDN page): `const dev = (() => { try { return process.env.NODE_ENV !== "production"; } catch { return true; } })();`. Add a test that stubs NODE_ENV=production, and one of the built output through a bundler define.'
    ac:
      - alert-cmp-2
  - id: alert-qa-20
    type: improvement
    category: a11y
    source: SC 4.1.2 Name, Role, Value · judgement
    link: https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
    where:
      story: Dismissible
      file: packages/core/src/alert/ds-alert.ts
    observed: 'dismiss-label falls back to Dismiss only for the empty string (aria-label=${this.dismissLabel || ''Dismiss''}, ds-alert.ts:446). A whitespace-only label (dismiss-label="   ") is used as it is: the close button is focusable with an empty accessible name in the AX tree (artifacts/run3-dismiss-label.txt, d4 and AX button 4 ""). Removing the attribute sets the property to null although it is typed string (the render still falls back to Dismiss). Both are consumer mistakes; the first is the one a template with an empty translation key produces.'
    expected: 'A focusable button always has a name; the fallback covers every empty value.'
    fix: "Use (this.dismissLabel ?? '').trim() || 'Dismiss' in render; optionally warn once in development when the attribute is present and blank."
    ac:
      - alert-a11y-2
  - id: alert-qa-21
    type: improvement
    category: rule
    source: AGENTS.md R6/R12 · R23 (docs follow the change) · AC alert-cmp-2 · judgement
    where:
      story: Playground
      file: packages/react/src/Alert/Alert.tsx
    observed: 'Loose ends around the rulings, none of them runtime: (a) .changeset/alert.md still says "`ds-dismiss` (React `onDsDismiss`) is cancellable; otherwise the alert removes itself" and does not mention that the React Alert is controlled or the dismiss-label prop, so the release note says the opposite of the ruling for React. (b) figma/code-connect/alert.figma.ts writes <Alert tone=... dismissible> with no onDsDismiss when Dismissible is on, so the snippet a developer copies from Figma is the handler-less alert that warns and has a dead button. (c) dismiss-label is not an argType or control in the Playground and no story shows a translated label (alert.stories.ts argTypes: tone, dismissible, live, title, message, actions). (d) alert-cmp-2 is testable and is the only one of the 25 testable criteria whose id appears in no test (alert.test.ts, Alert.test.tsx); the five React tests cover it by content. (e) packages/react/tsconfig.json includes src, so Alert.test.js, which imports vitest, is compiled into dist and ships with files: [dist] (core does the same for its tests and stories, so this is a repo-wide choice, not Alert''s; @ds/react had no tests before).'
    expected: The release note, the generated snippet, the Playground and the test ids agree with the ruling, and a React package does not ship its test.
    fix: "(a) Say in the changeset that React Alert is controlled and add dismiss-label; (b) add onDsDismiss={() => {}} (or a setShown comment) to the Code Connect snippet when Dismissible is on; (c) add a dismiss-label control or a story with a French label; (d) name alert-cmp-2 in the five React test titles; (e) exclude **/*.test.tsx in packages/react/tsconfig.json, or keep and decide once for all packages."
    ac:
      - alert-cmp-2
---

# Alert: QA report

## Run 3 · 2026-11-09 · trigger change (QA of alert-log-5 and alert-log-6, the rulings) · verdict pass-with-improvements

**Run line.** Built Storybook `storybook-static` (not rebuilt, as instructed; its `ds-alert` chunk holds `dismiss-label`) served on QA's own port 6103 and stopped at the end; headless Chromium (Playwright) for layers 2 and 3, plus a real React 19 bundle of the rebuilt `@ds/react` Alert (esbuild, the README recipe with the darwin binary). Working tree uncommitted. No VoiceOver ran, so nothing spoke aloud and the screen was not taken. Figma tools were not available: no Figma comparison was made, and none is claimed. Only Chromium is installed for Playwright: Safari and Firefox were not driven. Housekeeping: `turbo run typecheck --force` rebuilt `packages/*/dist` (git-ignored); re-running `tree.mjs` and `keyboard.mjs` overwrote my run 1 copies `run1-ax-trees.txt` and `run1-keyboard-paths.txt` (the scripts wrote run 1 names; they now write run 3 names, the run 2 copies are intact, the two run 1 files are gone).

**Verdict: pass-with-improvements.** alert-qa-2, the only open major, is resolved by ruling A. alert-qa-7 is resolved by measurement, alert-qa-8 for the language, and alert-qa-14, -15, -16 stay fixed. Two new minor bugs came out of the rulings (alert-qa-18, alert-qa-19) and two improvements (alert-qa-20, -21). Nothing found holds the verdict.

### Layers

| Layer | Result | Evidence |
|---|---|---|
| 1. Static | pass | `bunx turbo run typecheck --force` 14/14 (`run3-typecheck.txt`); `@ds/core` unit tests 964/964 with `--no-cache` (Alert 63/63, `run3-core-tests.txt`, `run3-alert-tests.txt`); `@ds/react` 5/5 (`run3-react-tests.txt`); figma suite 61/61 (`run3-figma-tests.txt`); spec, ACs (27 = 25 testable + 2 manual) and all six mini-log entries validate against their schemas (`run3-validate.txt`); a consumer type check of `<Alert dismissLabel onDsDismiss tone live>` compiles and a bad tone is rejected (temporary file, removed). Of the 25 testable ids all appear in a test except alert-cmp-2 (alert-qa-21). The root `bun run test` and `bun run build` were not run (instructed). Spec vs Figma: not checked (no Figma tools); `figma.readAt` is now 2026-11-09T14:56:20Z, the recording in `figma-properties.json` has a date but no time, so drift cannot be ordered. The spec is still `status: in-review`, so DoD C7 is not asserted. |
| 2. Tree and behaviour | pass | Battery 100/100 and story runtime 172 entries / 0 failures (`run3-battery-alert.txt`, `run3-story-runtime.txt`). Full AX tree from the root, 13 stories x 2 modes: no ancestor repeats a name or description, nothing exposed as invalid, one focusable named node per control (26 ok, bad 0, `run3-ax-trees.txt`, `run3-tree.txt`). Inserted-after-load tree unchanged (`run3-live.txt`, `run3-live2.txt`). Tab order, Shift+Tab and Escape unchanged (`run3-keyboard-paths.txt`, `run3-keyboard-overview.txt`). axe 0 on 13 stories x 2 modes (battery) and on 8 compositions x 2 modes (`run3-axe.txt`). Focus hand-off and React probes below. |
| 3. Visual, zoom, reflow | pass-with-improvements | `qa:visual alert` 9/9 clear (`run3-visual.txt`); all nine PNGs looked at (six Overview captures, 200 % zoom, 320 px, reduced motion): nothing clipped, no horizontal scroll, the icon now sits on the first line in every tone, light and dark; the body-only alert is 46 px (50 before). Re-taken and looked at: focus rings (3 px, clear of the edge, five tones, both modes), root font 200 % and 400 % (the icon is visibly above the first line: alert-qa-18), heading title. RTL, forced colours, text spacing, 320 px, long strings re-taken by `visual2.mjs` (no console errors; the two dev warnings come from the many-actions fixture). Open improvements -9, -10, -12 unchanged. |
| 4. Screen reader | not run (parked, ruling A4; no `alert.sr.json`) | `screen-reader` stays under manual. |
| 5. Live site | not run (not deployed) | `https://alfremiranda.github.io/kindling/index.json` has no `molecules-alert` entry; Alert is uncommitted. |

### Your claims, one by one

1. **alert-qa-2 is resolved.** Confirmed with real React 19 and the rebuilt wrapper (`run3-react.txt`, `run3-react2.txt`, `run3-react3.txt`, `qa-scripts/react3.mjs`). Run 2's R2 and R3 threw `removeChild`; now R2 (state-driven, no `preventDefault`) leaves cleanly and focus goes to the next button, and R3 (`<Alert dismissible />`, no handler) stays put, does nothing on Enter or Space, and unmounts without error. Also checked: unmount without dismissing; a handler that does nothing; keyed list of four dismissed 2, 4, 3, 1 (focus goes to the next Dismiss, then to the button after the list, never body); StrictMode with a handler and without; three dismissals in one task; the handler removed and restored at runtime (one new warning); the consumer focusing its own element in the handler (kept); a ref reaching the `ds-alert` element. A removal after 1.5 s ends on body (alert-qa-17, ruled). One thing the unit tests cannot see: the "development" warning also prints in a production browser bundle (alert-qa-19).
2. **alert-qa-7 (icon box).** The icon centre equals the first-line centre (delta 0) in Chromium with a title (span, strong, h3, a title wrapping to two lines) and without (one line and a three-line body), five tones, both modes, at 100 %, at 200 % page zoom and at 400 % page zoom (`run3-icon-centre.txt`). Under text-only enlargement (root font 200 % and 400 %) it is 8.5 to 10 px (200 %) and 25.5 to 30 px (400 %) above the line centre, because the box is sized in px and the text in rem: alert-qa-18.
3. **dismiss-label.** Attribute and property both work; an empty string gives Dismiss; French, Spanish, Japanese and Arabic (rtl) are read as the button name in the AX tree; markup stays literal text; changing or removing the attribute at runtime updates the name; React `dismissLabel` reaches the property; nothing else in the shadow tree is English (both icons `aria-hidden`, no title). A whitespace-only label leaves the focusable button unnamed: alert-qa-20.
4. **alert-qa-17** kept as an improvement, evidence unchanged (D3, D4 end on body); it bites more in React now (H2).
5. **alert-qa-4 (two edge cases) and -9 to -13** are unchanged and open as improvements (-4 stays a minor bug, partly resolved).
6. **alert-qa-14, -15, -16 stay fixed.** -14: P2, P2b, P2c, D7 and React M1 to M3 all keep the consumer's focus. -15: focus case 5 and P6b land on the second alert's action. -16: a `<p>`, two `<p>`, a `<ul>` and an `<h4>` in the message add no margins (`run3-heading.txt`).

### Findings of this run

- **alert-qa-18 (bug, minor)**: the icon box is px-sized, the text rem-sized; under text-only zoom the icon is no longer on the first line (8.5 to 30 px above). One-line fix in the two `--_line` custom properties.
- **alert-qa-19 (bug, minor)**: the React development warning is gated on `typeof process !== 'undefined'`, which is false in a browser bundle, so production builds still warn.
- **alert-qa-20 (improvement)**: a whitespace-only `dismiss-label` gives a focusable button with no name.
- **alert-qa-21 (improvement)**: the changeset, the Code Connect snippet, the Playground controls, the test ids and the React package's tsconfig lag behind the rulings.
- Resolved: alert-qa-2, -7, -8 (language), -14, -15, -16. Partly: -4. Open improvements: -9 to -13, -17.

### Measured, for the record

Default Info alert with title and message 480 x 67 (unchanged), body only 46 (was 50), close 24 x 24 with a 44 x 44 hit area below 1280 (10 px outside still hits, 11 px does not). Contrast identical to run 2 (`run3-contrast.txt`: title and message 11.55 to 15.10:1, tone icon 5.79 to 10.82:1, close icon 6.03 to 10.53:1, focus ring 6.06 to 11.13:1 on the tone surface). Focus ring 3 px solid, 3 px out, five tones, both modes (`run3-focus-shots.txt`). Dismiss click 0.5 to 3 ms with up to 2 000 controls, 13 to 20 ms with 20 000 to 50 000 elements (`run3-perf-disarm.txt`).

### Left for the designer

- `visual-matrix`: the nine `visual-*.png` and the re-taken `qa-*.png`, including that the icon is now on the first line and the body-only alert is 46 px (QA could not compare with Figma).
- `screen-reader`: parked (A4); when it lifts, `alert.sr.json` for Announced and Dismissible, with a non-English `dismiss-label`.
- Nothing needs a ruling this run.

### Not checked

VoiceOver, NVDA, Safari and Firefox; the live site; a Figma read or comparison (including whether the 17 px and 20 px icon boxes and the 46 px body-only height are what is drawn); the root `bun run test` and `bun run build` and a Storybook rebuild (forbidden); a React 18 consumer (React 19 only); React Server Components or SSR of the wrapper; the packaged `@ds/react` as installed from npm (the probes used `packages/react/dist`); custom elements with closed shadow roots; more than 20 nested shadow levels; real `dialog` stacking with the future Dialog component.

## Run 2 · 2026-11-06 · trigger change (QA of alert-log-3, the fixes for run 1) · verdict fail

**Run line.** Built Storybook `storybook-static` (not rebuilt, as instructed; checked that its `ds-alert` chunk holds the new hand-off) served on QA's own port 6103 and stopped at the end; headless Chromium (Playwright) for layers 2 and 3, plus a bundled real React 19 with the `@ds/react` wrapper (rebuilt for this run). Working tree on top of 95f01de, uncommitted. No VoiceOver ran, so nothing spoke aloud and the screen was not taken. Figma tools were not available: no Figma comparison was made, and none is claimed. Only Chromium is installed for Playwright: Safari and Firefox were not driven.

**Verdict: fail**, for one reason that is not new: **alert-qa-2** (major, React uncancelled removal) is open by the builder's choice and waits for the designer. Everything else is at most minor. Without alert-qa-2 the verdict would be pass-with-improvements. Of the run-1 majors, alert-qa-1 and -3 are fixed. The rewrite brought three new minor bugs (alert-qa-14, -15, -16) and one improvement (alert-qa-17).

### Layers

| Layer | Result | Evidence |
|---|---|---|
| 1. Static | pass | `turbo run typecheck --force` 14/14 (`run2-typecheck.txt`; it rebuilds the packages, not Storybook); `@ds/core` unit tests 960/960 with `--no-cache` (Alert 59/59, `run2-core-tests.txt`, `run2-alert-tests.txt`); figma suite 61/61 (`run2-figma-tests.txt`); spec, ACs (26 = 24 testable + 2 manual, every testable id appears in `alert.test.ts`) and the three mini-log entries validate against their schemas (`run2-validate.txt`). The root `bun run test` and `bun run build` were not run (instructed). Spec: the `motion` entry for the close hover and the flags `icon-box` and `react-removal` are present. Spec vs Figma: not checked (no Figma tools); the recording in `figma-properties.json` has a date but no time, so `readAt` (2026-11-06T18:37:40Z) cannot be ordered against it, as in run 1. The spec is still `status: in-review`, so DoD C7 is not asserted. |
| 2. Tree and behaviour | **fail** (alert-qa-2 only; 3 more minor bugs) | Battery 100/100 and story runtime 172 entries / 0 failures (`run2-battery-alert.txt`, `run2-story-runtime.txt`). Full AX tree from the root, 13 stories x 2 modes: no ancestor repeats a name or description, nothing exposed as invalid, one focusable named node per control (`run2-ax-trees.txt`, 26 ok, bad 0). Live-region tree for inserted alerts unchanged (`run2-live-insert.txt`, `run2-live-tree.txt`). Tab order and Escape unchanged (`run2-keyboard-paths.txt`, `run2-keyboard-escape.txt`). axe 0 on 13 stories x 2 modes (battery) and on 8 compositions x 2 modes (`run2-axe-compositions.txt`). The hand-off probes are below. |
| 3. Visual, zoom, reflow | pass-with-improvements | `qa:visual alert` 9/9 clear (`run2-visual.txt`); all nine PNGs looked at again (the six Overview captures, 200 % zoom, 320 px, reduced motion): nothing clipped, no overflow, light and dark as in run 1. The extra captures (RTL, forced colours, focus rings, 320 px full, root font 200 % and 400 %, text spacing) were re-taken and the ones that matter looked at; the only visual change is the heading title (`qa-heading-title-run2.png`: same 67 px alert as with a span). Open improvements -9 and -12 are unchanged. |
| 4. Screen reader | not run (parked, ruling A4; no `alert.sr.json`) | `screen-reader` stays under manual. |
| 5. Live site | not run (not deployed) | `https://alfremiranda.github.io/kindling/index.json` has no `molecules-alert` entry (nor Badge); Alert is uncommitted. |

### Your claims, one by one

1. **alert-qa-1, -3, -4, -5, -6 are fixed.** -1, -3, -5 yes: confirmed with my own probes, including real React 19 (R1 now ends on `button#nxt1`, was `body`). -6 yes for the title, no for the message (alert-qa-16). **-4 only partly**: stacked alerts, contenteditable and focus-delegating custom elements work, but a custom element with a plain shadow button, and an alert slotted into a shadow-hosting component, are still skipped, and a stacked alert **with an action** now regressed (alert-qa-15; case 5 passed in run 1).
2. **alert-qa-7 is not a code bug.** Agreed on the wording: the code matches the reworded alert-bld-5 and the numbers are identical to run 1. Whether Figma draws a 24 px box is yours to say; QA cannot compare. Recorded as withdrawn as a wording change, not as verified.
3. **alert-qa-2 left open.** Reproduced unchanged (`run2-react.txt` R2, R3); docs and flag are in place. It is a real major until the designer rules; I kept it major and the verdict at fail.
4. **alert-qa-8 to -13 stay open as improvements.** Agreed; nothing in this tree changes them (-9 root-font captures, -10 link colours, -12 Overview rows, -13 bare-text title all reproduce identically).

### The new hand-off, probed for regressions

Scripts `focus.mjs`, `focus2.mjs`, `focus3.mjs`, `perf-disarm.mjs`, `react2.mjs` (outputs `run2-focus*.txt`, `run2-perf-disarm.txt`, `run2-react2.txt`). Real Chromium, real keys where a key matters.

- **Cancel and remove while focus is not in the alert (P1, P1b, P1c): holds.** Focus stays on `#pre`; with nothing focused it stays on body; no hand-off is armed when focus was elsewhere.
- **Dismissing through an action (P3):** with focus on an action and the close button activated, focus goes to the next element. An action that removes the alert by itself has no ds-dismiss and ends on body (alert-qa-17).
- **Nested shadow roots two levels deep (P4a to P4e): holds**, including cancel plus removal from inside the inner root.
- **Performance of the candidate search:** the dismiss click takes 0.5 to 3 ms with 100 to 2 000 buttons, 20 ms with 20 000 elements and 500 buttons, 13 ms with 50 000 elements and no stop at all (region fallback), 1 ms with 500 `ds-button` or 300 alerts, 0.2 to 0.4 ms with 500 hidden or inert buttons in front (`run2-perf-disarm.txt`). `querySelectorAll('*')` is not a problem at these sizes; it runs once per dismissal with focus inside.
- **The 1 s disarm (D0 to D9):** removal at 0, 500 and 900 ms hands off; at 1.1 s and 5 s it ends on body; never removed, focus stays on Dismiss; a later unrelated removal does not move focus; two cancelled dismissals 0.7 s apart re-arm; moving the alert to another container in the window still hands off. The window is the cost described in alert-qa-17, and the hand-off ignores what the consumer did in it (alert-qa-14).
- **RTL (P6):** next control found (`button#nxt`); the stacked-with-action case has the same alert-qa-15 result as in LTR.
- **ds-alert inside a ds-field or other shadow-hosting component (P5):** in `ds-field` (a field with an input, and a radio set) the hand-off lands on the next page control; in an `<x-card>` with a shadow footer button after the slot it skips that button (alert-qa-4 b).
- **Keyboard after the hand-off:** Enter and Space on Dismiss put focus on the next control with a visible `:focus-visible` ring and Tab, Shift+Tab continue from there (`run2-focus3.txt`).

### Findings of this run

- **alert-qa-14 (bug, minor)**: the deferred hand-off overrides focus the consumer or the user already moved (real React: focus in the handler or in `useLayoutEffect` is overwritten, `useEffect` survives). Guard it with "only when focus is lost".
- **alert-qa-15 (bug, minor)**: a stacked dismissible alert with an action is entered at Dismiss, skipping the action (regression from run 1 case 5).
- **alert-qa-16 (bug, minor)**: block elements in the message (`<p>`, `<ul>`, `<h4>`) keep their margins; the alert grows from 67 to 95 to 124 px.
- **alert-qa-17 (improvement)**: "never body" holds only behind ds-dismiss and for a second; consumer actions, hiding instead of removing and slow removals end on body. Needs a ruling.
- Resolved: alert-qa-1, -3, -5, -6 (title). Partly: -4. Withdrawn as wording: -7. Open: -2 (major), -8 to -13.

### Measured, for the record

Nothing about the drawing changed: default Info alert with title and message 480 x 67, padding 16/12, close 24 x 24 with a 44 x 44 hit area below 1280 (`run2-battery-alert.txt`, `run2-behaviour.txt`). Contrast the same as run 1 (`run2-contrast.txt`: title and message 11.55 to 15.10:1, tone icon 5.79 to 10.79:1, close icon 6.03 to 10.53:1, focus ring 6.06 to 11.13:1 against the tone surface). Focus ring 3 px solid, 3 px out, in all five tones, both modes.

### Left for the designer

- **alert-qa-2**: the React contract for an alert that is not cancelled (hide, controlled wrapper, warn, or "documentation is enough"). This decides the verdict.
- **alert-qa-17 and alert-int-7**: should "never body" also cover slow or consumer-driven removals (no one-second window)?
- **alert-qa-7**: confirm in Figma that the 24 px icon box is drawn (QA could not).
- `screen-reader` (parked, A4), `visual-matrix` (the nine `visual-*.png` and the `qa-*.png` captures, re-taken in this run), `keyboard-review` (the hand-off rule).

### Not checked

VoiceOver, NVDA, Safari and Firefox (including how Safari focuses buttons on click and its Tab behaviour); the live site; a Figma read or comparison; the root `bun run test` and `bun run build` and a Storybook rebuild (forbidden here); `@ds/react` has no test files; custom elements with closed shadow roots; more than 20 nested shadow levels (the search stops at 20); real `dialog` stacking with the future Dialog component.

## Run 1 · 2026-11-06 · trigger build · verdict fail

**Run line.** Built Storybook `storybook-static` (not rebuilt, as instructed) served on QA's own port 6103 and stopped at the end; headless Chromium (Playwright) for layers 2 and 3, plus a bundled real React 19 with the `@ds/react` wrapper for the dismiss probes. Working tree on top of 95f01de, uncommitted. No VoiceOver ran, so nothing spoke aloud and the screen was not taken. Figma tools were not available: no Figma comparison was made, and none is claimed.

### Layers

| Layer | Result | Evidence |
|---|---|---|
| 1. Static | pass | `turbo run typecheck --force` 14/14 (`run1-typecheck.txt`; it also rebuilt the packages, not Storybook); `@ds/core` unit tests 953/953 with `--no-cache` (Alert 52/52, `run1-core-tests.txt`, `run1-alert-tests.txt`); figma suite 61/61 (`run1-figma-tests.txt`); spec, ACs (25 = 23 testable + 2 manual, every testable id has a test) and alert-log-1 validate against their schemas (`run1-validate.txt`). The root `bun run test` and `bun run build` were not run (instructed). `@ds/react` has no test files. Spec vs Figma: `figma.readAt` 2026-11-06T18:37:40Z against a recording dated 2026-11-06 (date only, no time), so drift cannot be ordered; the Alert entry in `figma-properties.json` is new in this tree and the drift test passes. The spec is `status: in-review` with two unresolved `needsHumanReview` items, so DoD C7 is not asserted. |
| 2. Tree and behaviour | **fail** | Battery 93/93 and story runtime 172 entries / 0 failures (`run1-battery-alert.txt`, `run1-story-runtime.txt`). Full AX tree from the root for all 13 stories in both modes (`run1-ax-trees.txt`, 26 checks): no ancestor repeats a name or description, nothing exposed as invalid, exactly one focusable named node per control (one "Dismiss" per dismissible alert, one per action; Overview 15). Inserted after load (`run1-live-insert.txt`, `run1-live-tree.txt`): the role and live properties are right in four insertion orders; `live=none` has no role. Keyboard (`run1-keyboard-paths.txt`): Tab order is action, action, Dismiss in every story and the alert is never a stop; Escape does nothing; Shift+Tab reverses. axe on 13 stories x 2 modes (in the battery) and on 8 compositions x 2 modes (`run1-axe-compositions.txt`, page-level landmark rules off for bare fixtures): 0 violations. **The fail is the focus hand-off after dismissal**: 3 major and 2 minor findings, see below. |
| 3. Visual, zoom, reflow | pass-with-improvements | `visual-overview-{light,dark}-{desktop,tablet,mobile}.png` all looked at; 320 px and 200 % zoom clean (0 px overflow, `run1-visual.txt`); 400 % (320 css px) clean; text-only 200 % and 400 % root font: nothing clipped (`qa-rootfont-*.png`, alert-qa-9); text spacing clean; reduced motion 0 running animations and 0 s transition; forced colours light and dark keep the border, the system text colour and a bordered close button (`qa-forced-colors-*.png`); RTL mirrors icon, close and action order correctly (`qa-rtl-*.png`); grayscale: each alert still says what happened in words; contrast and ring measured (below). |
| 4. Screen reader | not run (parked, ruling A4; no `alert.sr.json`) | `screen-reader` stays under manual. Nothing was driven with VoiceOver. |
| 5. Live site | not run (not deployed) | Alert is uncommitted; `index.json` on the live Storybook has no `molecules-alert` entry. The Chrome tools exist but there is nothing to open. |

### Measured, for the record

- Default Info alert with title and message at 480: 480 x 67 (matches the 67 the builder gave; compared with nothing else). Body only: 50. Padding 16/12, corners 12, border 1, gap 12, content gap 4, actions gap 8, action 32 tall, close 24 x 24 with a 16 px icon, close extender 44 x 44 below 1280 (9 px outside hits Dismiss, 11 px does not) and gone at 1280 (battery and `run1-behaviour.txt`).
- Contrast, composited over the surface (`run1-contrast.txt`): title and message 11.55 to 11.81:1 light and 11.65 to 15.10:1 dark; tone icon 5.79 to 6.62:1 light and 8.13 to 10.82:1 dark; close icon 6.03 to 6.17:1 light and 8.13 to 10.53:1 dark; close icon on the hover tint 5.54 or better light, 6.36 or better dark, on pressed 5.05 or better light, 5.55 or better dark; focus ring against the tone surface 6.06 to 6.20:1 light and 8.58 to 11.13:1 dark. The hover tint itself is faint (1.09:1 against the surface in light, 1.19 to 1.28 in dark): the cursor and the icon contrast carry the hover, there is no SC for it. The alert border against its own surface is 1.3 to 1.4:1 light, which is fine: nothing needs the border to be understood.
- Focus ring on the close button: 3 px solid in `color/action/primary/focus`, 3 px out, clear of the alert's edge, in all five tones and both modes (`qa-focus-{light,dark}-<tone>.png`, looked at).
- Hover tint visible on all five tones in both modes (`qa-hover-*.png`).

### The decisions the builder asked to be judged

1. **Close button hover and focus not drawn in Figma.** Holds as built: the hover tint is `color/overlay/hover` and the ring is the F13a ring, readable in every tone and mode (numbers above). The hover is subtle; QA cannot say whether Figma would draw it stronger. The designer's choice is "as built" or a dedicated token.
2. **Focus after dismiss.** The rule works in the plain cases (next, previous, region; next inside another shadow root such as `ds-button` and `ds-input`; a form is not submitted by Enter or Space on Dismiss). It does **not** hold in the situations listed in alert-qa-1, -3, -4 and -5, which includes the documented React path. The designer asked for "never body": that is not met yet.
3. **Role on the inner root, read at render.** Holds in the tree for four insertion orders; setting `live` on the property right after appending still works because the first render is asynchronous. Changing `live` on an alert already rendered updates the role in the tree (as documented, it is not a new announcement). The speech is unverified (alert-qa-11).
4. **24 px close with the F28 extender below 1280.** Holds (hit test above). Overlap with the action buttons' own extenders was not measured.
5. **Fixed English "Dismiss".** Works, with the cost in alert-qa-8.
6. **Title must be an element with `slot=title`.** Works for span, strong and h-elements, with the cost in alert-qa-6 (heading styles) and alert-qa-13 (silent for bare text).

### Findings

Three major bugs, four minor bugs and six improvements: see the front matter. In order of importance:

- **alert-qa-1 (major)** focus ends on `<body>` whenever the consumer removes the alert, including the React flow the docs recommend (real React 19: `run1-react.txt` R1).
- **alert-qa-2 (major)** in React, an Alert whose `ds-dismiss` is not cancelled removes itself behind React's back and React throws `removeChild` on a later unmount (`run1-react.txt` R2 and R3). Needs a designer decision on the contract.
- **alert-qa-3 (major)** focus is sent to a target that cannot take it: inside a native modal dialog (focus goes to the inert page, activeElement body with the dialog open), `visibility:hidden`, `fieldset[disabled]`.
- alert-qa-4 (minor) the candidate list skips another alert's Dismiss and other focusables; alert-qa-5 (minor) an alert in a shadow root does not search outside it.
- alert-qa-6 (minor) a heading slotted as the title breaks the layout (67 to 99.75 px); alert-qa-7 (minor) the icon is 2 to 3.5 px below the centre of the first line (Figma not compared).
- Improvements: -8 dismiss name (SC 3.1.2), -9 icons do not scale with text, -10 UA link styling, -11 the speech of the polite status is unverified, -12 Overview rows, -13 no warning for a mis-slotted title.

### Left for the designer

`screen-reader` (parked, A4: `alert.sr.json` for Announced and Dismissible when it lifts), `visual-matrix` (the nine `visual-*.png` and the `qa-*.png` captures), `keyboard-review` (the focus hand-off rule, decision 2, and what "never body" has to cover). No Figma comparison was made.
