---
component: card
specVersion: 0.2.0
run: "2026-12-11T15:21:00Z"
trigger: "change"
verdict: "pass-with-improvements"
automated:
  tests: "1534/1534"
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
  hits: 1
  verdict: pass
  codes:
    - A6
dod:
  - C7
  - C8
  - C10
  - C15
  - C17
  - C19
  - C20
  - C21
  - C22
  - C24
  - C25
  - C27
  - C28
  - C31
artifacts:
  - packages/core/src/card/artifacts/visual-overview-light-desktop.png
  - packages/core/src/card/artifacts/visual-overview-light-tablet.png
  - packages/core/src/card/artifacts/visual-overview-light-mobile.png
  - packages/core/src/card/artifacts/visual-overview-dark-desktop.png
  - packages/core/src/card/artifacts/visual-overview-dark-tablet.png
  - packages/core/src/card/artifacts/visual-overview-dark-mobile.png
  - packages/core/src/card/artifacts/visual-playground-zoom200.png
  - packages/core/src/card/artifacts/visual-playground-320.png
  - packages/core/src/card/artifacts/visual-overview-reduced-motion.png
  - packages/core/src/card/artifacts/visual-summary.json
  - packages/core/src/card/artifacts/qa-zoom400.png
  - packages/core/src/card/artifacts/qa-rootfont-200.png
  - packages/core/src/card/artifacts/qa-text-spacing.png
  - packages/core/src/card/artifacts/qa-rtl-focus.png
  - packages/core/src/card/artifacts/qa-forced-colors-light.png
  - packages/core/src/card/artifacts/qa-forced-colors-dark.png
  - packages/core/src/card/artifacts/qa-focus-light-outlined.png
  - packages/core/src/card/artifacts/qa-focus-light-elevated.png
  - packages/core/src/card/artifacts/qa-focus-dark-outlined.png
  - packages/core/src/card/artifacts/qa-focus-dark-elevated.png
  - packages/core/src/card/artifacts/qa-nested-focus.png
  - packages/core/src/card/artifacts/qa-long-body-280.png
  - packages/core/src/card/artifacts/qa-media-kinds.png
  - packages/core/src/card/artifacts/ax-tree-all-stories.txt
  - packages/core/src/card/artifacts/keyboard-focus-paths.txt
  - packages/core/src/card/artifacts/run1-card-battery.txt
  - packages/core/src/card/artifacts/run1-story-runtime.txt
  - packages/core/src/card/artifacts/run1-edge.txt
  - packages/core/src/card/artifacts/run1-edge2.txt
  - packages/core/src/card/artifacts/run1-keys.txt
  - packages/core/src/card/artifacts/run1-react19.txt
  - packages/core/src/card/artifacts/run1-variant-shift.txt
  - packages/core/src/card/artifacts/qa-scripts/README.txt
  - packages/core/src/card/artifacts/run2/qa-focus-light-outlined.png
  - packages/core/src/card/artifacts/run2/qa-focus-light-elevated.png
  - packages/core/src/card/artifacts/run2/qa-focus-dark-outlined.png
  - packages/core/src/card/artifacts/run2/qa-focus-dark-elevated.png
  - packages/core/src/card/artifacts/run2/qa-nested-focus.png
  - packages/core/src/card/artifacts/run2/qa-long-body-280.png
  - packages/core/src/card/artifacts/run2/run2-long-content-320.png
  - packages/core/src/card/artifacts/run2/qa-rtl-focus.png
  - packages/core/src/card/artifacts/run2/qa-forced-colors-light.png
  - packages/core/src/card/artifacts/run2/qa-forced-colors-dark.png
  - packages/core/src/card/artifacts/run2/qa-zoom400.png
  - packages/core/src/card/artifacts/run2/qa-rootfont-200.png
  - packages/core/src/card/artifacts/run2/qa-text-spacing.png
  - packages/core/src/card/artifacts/run2/qa-media-kinds.png
  - packages/core/src/card/artifacts/run2/ax-tree-all-stories.txt
  - packages/core/src/card/artifacts/run2/keyboard-focus-paths.txt
  - packages/core/src/card/artifacts/run2-card-battery.txt
  - packages/core/src/card/artifacts/run2-story-runtime.txt
  - packages/core/src/card/artifacts/run2-probe.txt
  - packages/core/src/card/artifacts/run2-edge.txt
  - packages/core/src/card/artifacts/run2-edge2.txt
  - packages/core/src/card/artifacts/run2-keys.txt
  - packages/core/src/card/artifacts/run2-react19.txt
  - packages/core/src/card/artifacts/run2-variant-shift.txt
  - packages/core/src/card/artifacts/run2-tree.txt
  - packages/core/src/card/artifacts/run2-body.txt
  - packages/core/src/card/artifacts/qa-scripts/lib2.mjs
  - packages/core/src/card/artifacts/qa-scripts/run2-probe.mjs
  - packages/core/src/card/artifacts/qa-scripts/run2-body.mjs
  - packages/core/src/card/artifacts/qa-scripts/edge-run2.mjs
  - packages/core/src/card/artifacts/qa-scripts/edge2-run2.mjs
  - packages/core/src/card/artifacts/run3-card-battery.txt
  - packages/core/src/card/artifacts/run3-story-runtime.txt
  - packages/core/src/card/artifacts/run3-probe.txt
  - packages/core/src/card/artifacts/run3-probe2.txt
  - packages/core/src/card/artifacts/run3-probe3.txt
  - packages/core/src/card/artifacts/run3-react19.txt
  - packages/core/src/card/artifacts/run3-tree.txt
  - packages/core/src/card/artifacts/qa-scripts/run3-probe.mjs
  - packages/core/src/card/artifacts/qa-scripts/run3-probe2.mjs
  - packages/core/src/card/artifacts/qa-scripts/run3-probe3.mjs
  - packages/core/src/card/artifacts/qa-scripts/run3-react-hover.mjs
  - packages/core/src/card/artifacts/qa-scripts/react-hover-entry.jsx
  - packages/core/src/card/artifacts/qa-scripts/run3-tree.mjs
  - packages/core/src/card/artifacts/qa-scripts/validate.mjs
  - packages/core/src/card/artifacts/run3/forced-dark-elevated-hover.png
  - packages/core/src/card/artifacts/run3/forced-dark-outlined-hover.png
  - packages/core/src/card/artifacts/run3/forced-dark-rest.png
  - packages/core/src/card/artifacts/run3/forced-light-elevated-hover.png
  - packages/core/src/card/artifacts/run3/forced-light-outlined-hover.png
  - packages/core/src/card/artifacts/run3/forced-light-rest.png
  - packages/core/src/card/artifacts/run3/hover-and-focus-light.png
  - packages/core/src/card/artifacts/run3/hover-clickable-dark-outlined-hover.png
  - packages/core/src/card/artifacts/run3/hover-clickable-dark-outlined-rest.png
  - packages/core/src/card/artifacts/run3/hover-clickable-light-outlined-hover.png
  - packages/core/src/card/artifacts/run3/hover-clickable-light-outlined-rest.png
  - packages/core/src/card/artifacts/run3/hover-elevated-dark-hover.png
  - packages/core/src/card/artifacts/run3/hover-elevated-dark-rest.png
  - packages/core/src/card/artifacts/run3/hover-elevated-light-hover.png
  - packages/core/src/card/artifacts/run3/hover-elevated-light-rest.png
  - packages/core/src/card/artifacts/run3/hover-nested-light.png
  - packages/core/src/card/artifacts/run4-card-battery.txt
  - packages/core/src/card/artifacts/run4-story-runtime.txt
  - packages/core/src/card/artifacts/run4-probe.txt
  - packages/core/src/card/artifacts/qa-scripts/run4-probe.mjs
  - packages/core/src/card/artifacts/run4/forced-dark-elevated-hover.png
  - packages/core/src/card/artifacts/run4/forced-dark-focus-and-hover.png
  - packages/core/src/card/artifacts/run4/forced-dark-no-link-hover.png
  - packages/core/src/card/artifacts/run4/forced-dark-outlined-hover.png
  - packages/core/src/card/artifacts/run4/forced-dark-rest.png
  - packages/core/src/card/artifacts/run4/forced-light-elevated-hover.png
  - packages/core/src/card/artifacts/run4/forced-light-focus-and-hover.png
  - packages/core/src/card/artifacts/run4/forced-light-no-link-hover.png
  - packages/core/src/card/artifacts/run4/forced-light-outlined-hover.png
  - packages/core/src/card/artifacts/run4/forced-light-rest.png
  - packages/core/src/card/artifacts/run4/story-clickable-dark-forced-hover.png
  - packages/core/src/card/artifacts/run4/story-clickable-dark-normal-hover.png
  - packages/core/src/card/artifacts/run4/story-clickable-light-forced-hover.png
  - packages/core/src/card/artifacts/run4/story-clickable-light-normal-hover.png
  - packages/core/src/card/artifacts/run5/clickable-dark-hover-first.png
  - packages/core/src/card/artifacts/run5/clickable-dark-hover-second.png
  - packages/core/src/card/artifacts/run5/clickable-dark-rest.png
  - packages/core/src/card/artifacts/run5/clickable-light-hover-first.png
  - packages/core/src/card/artifacts/run5/clickable-light-hover-second.png
  - packages/core/src/card/artifacts/run5/clickable-light-rest.png
  - packages/core/src/card/artifacts/run5/forced-dark-elevated-hover.png
  - packages/core/src/card/artifacts/run5/forced-dark-outlined-hover.png
  - packages/core/src/card/artifacts/run5/forced-dark-rest.png
  - packages/core/src/card/artifacts/run5/forced-light-elevated-hover.png
  - packages/core/src/card/artifacts/run5/forced-light-outlined-hover.png
  - packages/core/src/card/artifacts/run5/forced-light-rest.png
  - packages/core/src/card/artifacts/run5/hover-and-focus-light.png
  - packages/core/src/card/artifacts/run5/hover-clickable-dark-outlined-hover.png
  - packages/core/src/card/artifacts/run5/hover-clickable-dark-outlined-rest.png
  - packages/core/src/card/artifacts/run5/hover-clickable-light-outlined-hover.png
  - packages/core/src/card/artifacts/run5/hover-clickable-light-outlined-rest.png
  - packages/core/src/card/artifacts/run5/hover-elevated-dark-hover.png
  - packages/core/src/card/artifacts/run5/hover-elevated-dark-rest.png
  - packages/core/src/card/artifacts/run5/hover-elevated-light-hover.png
  - packages/core/src/card/artifacts/run5/hover-elevated-light-rest.png
  - packages/core/src/card/artifacts/run5/hover-nested-light.png
  - packages/core/src/card/artifacts/run5-probe.txt
  - packages/core/src/card/artifacts/run5-probe2.txt
  - packages/core/src/card/artifacts/run5-ax-diff.txt
  - packages/core/src/card/artifacts/run5-card-battery.txt
  - packages/core/src/card/artifacts/run5-story-runtime.txt
  - packages/core/src/card/artifacts/run5-tests-summary.txt
  - packages/core/src/card/artifacts/qa-scripts/run5-probe.mjs
  - packages/core/src/card/artifacts/qa-scripts/run5-probe2.mjs
  - packages/core/src/card/artifacts/qa-scripts/run5-ax-diff.mjs
  - packages/core/src/card/artifacts/qa-scripts/run5-leak-control.mjs
  - packages/core/src/card/artifacts/run6-card-battery.txt
  - packages/core/src/card/artifacts/run6-story-runtime.txt
  - packages/core/src/card/artifacts/run6-probe.txt
  - packages/core/src/card/artifacts/run6-order.txt
  - packages/core/src/card/artifacts/run6-forced-nohover.txt
  - packages/core/src/card/artifacts/qa-scripts/run6-probe.mjs
  - packages/core/src/card/artifacts/qa-scripts/run6-order.mjs
  - packages/core/src/card/artifacts/qa-scripts/run6-forced-nohover.mjs
  - packages/core/src/card/artifacts/run6/ax-clickable-rest.txt
  - packages/core/src/card/artifacts/run6/ax-clickable-hover.txt
  - packages/core/src/card/artifacts/run6/clickable-light-outlined-rest.png
  - packages/core/src/card/artifacts/run6/clickable-light-outlined-hover.png
  - packages/core/src/card/artifacts/run6/clickable-light-elevated-rest.png
  - packages/core/src/card/artifacts/run6/clickable-light-elevated-hover.png
  - packages/core/src/card/artifacts/run6/clickable-dark-outlined-rest.png
  - packages/core/src/card/artifacts/run6/clickable-dark-outlined-hover.png
  - packages/core/src/card/artifacts/run6/clickable-dark-elevated-rest.png
  - packages/core/src/card/artifacts/run6/clickable-dark-elevated-hover.png
  - packages/core/src/card/artifacts/run6/dpr2-light-outlined-rest.png
  - packages/core/src/card/artifacts/run6/dpr2-light-outlined-hover.png
  - packages/core/src/card/artifacts/run6/dpr2-light-elevated-rest.png
  - packages/core/src/card/artifacts/run6/dpr2-light-elevated-hover.png
  - packages/core/src/card/artifacts/run6/dpr2-dark-outlined-rest.png
  - packages/core/src/card/artifacts/run6/dpr2-dark-outlined-hover.png
  - packages/core/src/card/artifacts/run6/dpr2-dark-elevated-rest.png
  - packages/core/src/card/artifacts/run6/dpr2-dark-elevated-hover.png
  - packages/core/src/card/artifacts/run6/dpr2-light-elevated-hover-corner.png
  - packages/core/src/card/artifacts/run6/focus-and-hover-light-elevated.png
  - packages/core/src/card/artifacts/run6/forced-light-outlined-hover.png
  - packages/core/src/card/artifacts/run6/forced-light-elevated-hover.png
  - packages/core/src/card/artifacts/run6/dpr2-dark-elevated-hover-corner.png
  - packages/core/src/card/artifacts/run6/focus-and-hover-dark-elevated.png
  - packages/core/src/card/artifacts/run6/forced-dark-outlined-hover.png
  - packages/core/src/card/artifacts/run6/forced-dark-elevated-hover.png
  - packages/core/src/card/artifacts/run6/clip-pad0-auto.png
  - packages/core/src/card/artifacts/run6/clip-pad0-hidden.png
  - packages/core/src/card/artifacts/run6/clip-pad2-hidden.png
  - packages/core/src/card/artifacts/run6/clip-pad24-hidden.png
  - packages/core/src/card/artifacts/run6/docs-dark-elevated-hover.png
  - packages/core/src/card/artifacts/run6/zoom200-dark-elevated-hover.png
  - packages/core/src/card/artifacts/run6/320-dark-elevated-hover.png
findings:
  - id: card-qa-1
    type: bug
    severity: major
    category: ac
    source: AC card-int-2 (spec behavior[1])
    where:
      story: Clickable
      mode: light
      device: desktop
      file: packages/core/src/card/ds-card.ts:145
    observed: 'RESOLVED (run 2, card-log-3). ds-card.ts:149-159: `.footer { pointer-events: none }` and `.footer ::slotted(*) { position: relative; z-index: 1; pointer-events: auto }`. In the real Clickable story (run2-probe.txt P1) a press in the footer row at its right edge minus 10 px, 6 px right of "Compare plans", and in the card padding under the row each fire exactly one click on the title link; elementFromPoint right of the button is now `a#lnk` (run2-edge.txt E2); the 8 px gap between two footer buttons follows the link (E2b, P1b); a press on the button fires the button (1 click event) and not the link; Tab reaches the button with no card ring (P1c); a plain footer link in a card with no stretched link is clickable (P1d). The battery has the assertion now (41/41).  Run 1 text follows.  The footer row is a full-width block raised above the stretched link (`.footer { position: relative; z-index: 1 }`), so the empty part of the row is a dead zone: elementFromPoint right of the single "Compare" button returns `ds-card#c > div.footer`, and a click there does not follow the link (hash stays empty). Measured in a 360 px card: footer row 310x32 px, button 107x32 px, so about two thirds of the row is inert; the 8 px gap between two footer buttons is inert too. The battery click at "the empty part of the content, to the right of the footer button" lands in the 24 px card padding, not in the footer row, so it does not see this.'
    expected: 'card-int-2: "the card is pressed anywhere outside the footer buttons -> the link is followed; the footer buttons sit above it". Only the buttons should be raised, not the row.'
    repro: 'Storybook > Molecules/Card > Clickable > click in the footer row to the right of "Compare plans" (or `elementFromPoint` at footer right edge minus 20 px): nothing happens. run1-edge.txt E2, E2b.'
    fix: "Make the footer row transparent to the pointer and raise only its items: `.footer { pointer-events: none; }` and `.footer ::slotted(*) { pointer-events: auto; position: relative; z-index: 1; }`. Add an assertion to verify-card-browser.mjs that a press inside the footer row but not on a button follows the link."
    ac:
      - card-int-2
  - id: card-qa-2
    type: bug
    severity: major
    category: responsive
    source: SC 1.4.10 Reflow; AC card-rsp-1
    where:
      story: Long Content
      mode: light
      device: mobile
      file: packages/core/src/card/ds-card.ts:139
    observed: 'RESOLVED (run 2, card-log-3). `.body { overflow-wrap: anywhere }` (ds-card.ts:141-145) and `:host { min-inline-size: 0 }` (:50). The 113-character URL in the body in a 280 px block, an inline-block, a column flex and a float now wraps inside the card (text right edge 311 against the card at 336, run2-probe.txt P2b; qa-long-body-280.png in run2/ looked at: wrapped over four lines, the footer button inside). In a 600 px flex or `1fr 1fr` or `auto-fit` row the two cards are 274 and 310 (flex, which is content-sized) or 292 and 292 (grids) with no overflow (run2-edge.txt E4), and three `flex: 1` cards in 600 px are 189 each (P2c). Long Content at 320 px: no sideways scroll (P2). The battery has a body case (41/41). The Long Content story itself still puts the unbroken string in the description only (see card-qa-15).  Run 1 text follows.  Only the title and the description get `overflow-wrap: anywhere`; the body (default slot) does not. (a) In a 280 px wide block container, a body with one unbroken 113-character URL runs 694 px past the card edge (text right edge 1030 px, card right edge 336 px) and `.root { overflow: hidden }` clips it silently: content is lost, no scrollbar (qa-long-body-280.png shows "https://example.com/a/very/long/p" cut off). (b) In a `display: flex` or `grid-template-columns: 1fr 1fr` container 600 px wide, the card with that body grows to 757 px (min-width: auto), pushes past its container and squeezes its neighbour to 63 px; with `repeat(auto-fit, minmax(0, 1fr))` the card stays 292 px and the text is clipped again (run1-edge.txt E4). The Long Content story puts the unbroken string in the description, which is why the battery passes.'
    expected: "card-rsp-1: given a long title and an unbroken string, the card fills its container and nothing makes the page scroll sideways; SC 1.4.10: no loss of content or two-dimensional scrolling at 320 px."
    repro: 'Playwright on any Card story: replace the body with `<p style="margin:0">https://example.com/a/very/long/path/...</p>` in a 280 px wide container (clipped), or put two cards in a 600 px `display: flex` row (grows to 757 px). Scripts: artifacts/qa-scripts/edge.mjs E4, E4b.'
    fix: "Add `overflow-wrap: anywhere` to `.body` (as on `.title` and `.description`), which also lowers the min-content width that blows the flex/grid track; consider `:host { min-inline-size: 0 }`. Add a body case to the Long Content story and to the 320 px battery."
    ac:
      - card-rsp-1
  - id: card-qa-3
    type: bug
    severity: minor
    category: ac
    source: AC card-int-3; SC 2.4.7 Focus Visible
    where:
      story: Clickable
      mode: light
      device: desktop
      file: packages/core/src/card/ds-card.ts:244
    observed: "RESOLVED (run 2, card-log-3). ds-card.ts:260-265 requires the title to be a direct child of this card. Tab through outer link, inner link, inner button: outer ring | inner none, then outer none | inner solid, then both none; Shift+Tab walks it back the same way (run2-probe.txt P3). A title wrapped in a `div slot=title` still rings (P3b). qa-nested-focus.png in run2/ looked at: one ring, on the inner card. (The unit test for it spies on querySelector because happy-dom has no :focus-visible; the real-browser check is the one above.)  Run 1 text follows.  With a card inside another card (outer body holds an inner `ds-card` whose title has the stretched link), Tab to the inner link draws the ring on both cards: outer ring solid and inner ring solid (qa-nested-focus.png). `onFocusChange` uses `this.querySelector(\":focus-visible\")` and checks only `closest('[slot=\"title\"]')`, which also matches a title slot of a descendant card. Nesting is not in the spec, so this is an edge case."
    expected: "card-int-3: the ring is around the card whose link has keyboard focus (one card), not around its ancestors."
    repro: "run1-edge.txt E3: `<ds-card id=outer><h3 slot=title>Outer</h3><ds-card id=inner><h4 slot=title><a href=#>Inner</a></h4></ds-card></ds-card>`, Tab once."
    fix: In `onFocusChange` require `active.closest("ds-card") === this` (and the title slot to belong to this card), or document that cards do not nest.
    ac:
      - card-int-3
  - id: card-qa-4
    type: bug
    severity: minor
    category: ac
    source: AC card-bld-4
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/card/ds-card.ts:201
    observed: 'RESOLVED for the title and the description (run 2, card-log-3). A MutationObserver on the host (childList, characterData, subtree; ds-card.ts:245-248, disconnected at :255): title text node data = "" hides the title row, textContent back brings it, description "" or whitespace hides it and the height drops from 133 to 109 px (run2-probe.txt P4), 2000 text changes in one task take 54 ms with no loop, emptied while detached then reattached is right, and the observer works after reattaching (P4b, P4c). The real React 19 case ({desc} = "") now gives `.description` display none (run2-react19.txt R5). Still open for the default slot: an emptied body element keeps its row (card-qa-16).  Run 1 text follows.  Rows are re-read only on `slotchange`, which fires when nodes are added or removed, not when the text inside an already-slotted element changes. Clearing the text of the title or of the description leaves the row displayed (header `flex`, title `block`, a 16 px gap row is kept: card height 86 px instead of 70 px). The same happens with real React 19: `<p slot="description">{desc}</p>` with `desc` set to "" leaves `.description` at `display: block` (run1-react19.txt R5). Removing the element works (title removed -> row `none`, `aria-labelledby` removed).'
    expected: 'card-bld-4: "a slot filled or emptied later updates the layout"; rows with nothing in them take no room.'
    repro: run1-edge.txt E5 (title text cleared, description text cleared) and run1-react19.txt R5.
    fix: Observe the slotted children with a MutationObserver (`characterData`, `childList`, `subtree`) and call `syncSlots`, or re-run it from `updated()` when the host re-renders; add a unit/battery case for emptying the text.
    ac:
      - card-bld-4
  - id: card-qa-5
    type: bug
    severity: minor
    category: ac
    source: AC card-int-2
    where:
      story: Clickable
      mode: light
      device: desktop
      file: packages/core/src/card/card.mdx:60
    observed: "RESOLVED (run 2, card-log-3). The documented recipe is now `ds-card [slot='title'] a::after` (card.mdx and the Clickable story). With links in the title, the description and the body, a press on the media, on the title text and on the empty area all follow the TITLE link (run2-edge2.txt E7, run2-probe.txt P5); tab order is title, description link, body link, footer button (E7). The description and body links are covered by the stretched link until they get `position: relative` (then each follows itself, P5): this is what the docs say for the body, not for the description (card-qa-15).  Run 1 text follows.  The documented recipe `ds-card a::after { content: \"\"; position: absolute; inset: 0 }` (card.mdx, and `.stretch a::after` in the Clickable story) stretches every link in the card, not only the one in the title. With a link in the description and one in the body, pressing the media or the title text follows the LAST link in DOM order (`#body-link`), not the title link (run1-edge2.txt E7: media, title text and empty area all gave `#body-link`). The docs do say to give other controls `position: relative`, but a silent hijack of the whole card by a link in the description is the failure mode, and a link in the description is not covered by that sentence."
    expected: 'card-int-2: "one `a` inside the title whose `::after` covers the card".'
    repro: Add `<p slot="description">See the <a href="#d">price list</a></p>` to the Clickable story with the documented CSS, press the media.
    fix: 'Scope the recipe to the title: `ds-card [slot="title"] a::after { ... }` (card.mdx, the Clickable story and any Lumen use), and keep the sentence about `position: relative` for controls in the body.'
    ac:
      - card-int-2
  - id: card-qa-6
    type: bug
    severity: minor
    category: visual
    source: AC card-bld-6
    where:
      story: Overview
      mode: light
      device: desktop
      file: packages/core/src/card/ds-card.ts:72
    observed: "ACCEPTED (designer ruling 2026-11-10, qa-6 keep: the 1 px difference stays as built; run 3 saw no change). STILL OPEN (run 2), not fixed on purpose: Figma draws elevated without the 1 px inset too. Re-measured: card 360 x 366.375 (outlined) against 360 x 365.5 (elevated), title and buttons at x = 25 against 24 (run2-variant-shift.txt). A designer call.  Run 1 text follows.  Elevated sets `border-width: 0`, outlined has a 1 px border, so the two variants are not laid out the same: in a 360 px box the title and the buttons start at x = 25 px (outlined) and 24 px (elevated), the media is 358 px wide (outlined) and 360 px (elevated), the card is 366.4 px and 365.5 px tall (run1-variant-shift.txt). Switching `variant` moves the content by 1 px; two cards side by side differ by under a pixel in height."
    expected: 'card-bld-6: "the content is laid out the same" in both variants.'
    repro: run1-variant-shift.txt; or Overview, compare the first row of text of the outlined and elevated card.
    fix: "Designer call: either keep the border box in elevated (`border: var(--_bw) solid transparent`, which also removes the forced-colours override for elevated) or compensate the padding by the border width; or amend the AC to say the hairline is the only difference."
    ac:
      - card-bld-6
  - id: card-qa-7
    type: bug
    severity: minor
    category: ac
    source: AC card-bld-5
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/card/ds-card.ts:89
    observed: "RESOLVED (run 2, card-log-3): the AC now reads \"a `picture` whose `img` the page sizes (the docs say how)\" and \"a bare `picture` is the page's to size\", and card.mdx gives the line for the img (`width: 100%; height: 100%; object-fit: cover`). Behaviour unchanged: img, video and a page-sized picture fill 16:9 (run2-keys.txt \"media boxes\": p [358,201], v [358,201], o [358,201]); a bare `picture > img` stays at its natural size, as the AC now allows.  Run 1 text follows.  A bare `<picture slot=\"media\"><img src=...></picture>` is not covered: `::slotted(*)` sizes the `picture`, but the `img` inside it keeps its natural size (640x480 in a 358x201 box, run1-keys.txt \"media boxes\"), so the box shows the top-left corner of the file, no `object-fit: cover`. The docs say the page must size that `img` itself, and the battery only passes because its fixture puts `width:100%;height:100%;object-fit:cover` on the img."
    expected: "card-bld-5: given an img, a picture and a video, the media box is 16:9 whatever the size of the file and the media covers it."
    repro: "run1-keys.txt, media boxes: p.img [640,480] in p.box [358,201]."
    fix: "A shadow-DOM `::slotted(picture)` cannot reach the `img`, so either ship the third line of page CSS next to the stretched-link lines (`ds-card picture img { width: 100%; height: 100%; object-fit: cover }`), or reword the AC: picture is covered only when the page sizes its img."
    ac:
      - card-bld-5
  - id: card-qa-8
    type: improvement
    category: a11y
    source: "SC 1.4.11 Non-text Contrast (judgement: a card is not a control, so the boundary is not strictly required)"
    link: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
    where:
      story: Overview
      mode: light
      device: desktop
    observed: 'ACCEPTED (designer ruling 2026-11-10: the edge is a decorative edge, documented in behavior[1] and card.mdx; run 3 re-read both). STILL OPEN (run 2), a design call: tokens and visuals unchanged. The re-taken visual-overview-light-desktop.png shows the elevated card without media almost not there against the page.  Run 1 text follows.  The card boundary is well under 3:1 in both variants. Outlined: `card/border` #e2e5e8 on #f9fafb = 1.21:1 in light; #42454a on the card #2e3134 = 1.36:1 (1.71:1 on the page #1e1f22) in dark. Elevated has no border and in light `card/background` (`background/raised`) is the same #f9fafb as the page, so the surface is told apart only by the `elevation/2` shadow (#00000014, about 1.1:1 at its darkest edge): in the "without media" elevated card the shape is barely discernible (visual-overview-light-desktop.png). Elevated dark: card #2e3134 on #1e1f22 = 1.26:1. Title, description and the buttons inside do identify the card, and the focus ring (6.57:1 light, 10.81:1 dark) shows its extent while a link is focused. For a stretched-link card the whole surface is the target, and nothing but 1.2:1 shows where it ends.'
    expected: "SC 1.4.11 asks 3:1 for visual information needed to identify a component; AC card-bld-6 lists 1.4.11. Designer decision: token `color/border/subtle` and `background/raised` = `background/default` in light."
    fix: "If cards are meant to be clickable surfaces: a stronger border token for clickable cards (a second token, not a variant), or `background/raised` different from `background/default` in light, or accept as decoration and record the ruling in the AC."
  - id: card-qa-9
    type: improvement
    category: visual
    source: AC card-int-3; judgement
    where:
      story: Clickable
      mode: dark
      device: desktop
    observed: "RESOLVED (run 2, card-log-3). The recipe and the story add `[slot='title'] a:focus-visible { outline: none }`. Computed on the focused title link: outline-style none, card ring solid (run2-probe.txt P5b). qa-focus-light-outlined.png and qa-focus-dark-outlined.png in run2/ looked at: one ring only, 3 px with the 3 px gap, no second box around \"Kindling Pro\".  Run 1 text follows.  In the Clickable story the keyboard-focused title link shows the browser's own outline around \"Kindling Pro\" in addition to the card ring (qa-focus-dark-outlined.png: a white box around the title inside the blue ring; qa-focus-light-outlined.png the same in dark blue). The recipe only sets `color: inherit; text-decoration: none`."
    expected: 'One ring: AC card-int-3 describes "a double ring around the whole card" (the F13a ring and its gap), not a second box on the link.'
    fix: 'Add `ds-card [slot="title"] a:focus-visible { outline: none }` to the documented CSS and the story, since the card draws the ring.'
  - id: card-qa-10
    type: improvement
    category: a11y
    source: "judgement (08 §4 rule: no ancestor repeats a name); AC card-a11y-1"
    where:
      story: Clickable
      mode: light
      device: desktop
    observed: 'STILL OPEN (run 2): the tree is as run 1 (run2/ax-tree-all-stories.txt: article, heading, link carry the title on Clickable; 8 of 9 stories repeat it by design). VoiceOver did not run, so the listen is still owed.  Run 1 text follows.  By design the article is named by its title, so the full tree repeats the name: Playground article "Kindling Pro" > heading "Kindling Pro"; Clickable article "Kindling Pro" > heading "Kindling Pro" > link "Kindling Pro" (ax-tree-all-stories.txt, `repeatedByAncestor` lists it for 8 of 9 stories). Unlike the Field duplicate "group", this is what card-a11y-1 asks for, and aria-labelledby is a common pattern; whether VoiceOver says the title three times when reading into a clickable card is not known because the VoiceOver layer did not run.'
    expected: AC card-a11y-1 (article named by the title). Listen in the manual screen-reader pass.
    fix: None needed unless the listen is noisy; the options are an unnamed article (the heading already names the content) or `aria-labelledby` only when the page asks.
  - id: card-qa-11
    type: improvement
    category: a11y
    source: AC card-a11y-1; SC 1.3.1 Info and Relationships
    where:
      story: In A List
      mode: light
      device: desktop
      file: packages/core/src/card/ds-card.ts:215
    observed: 'RESOLVED (run 2, card-log-3). ds-card.ts:224 uses `closest("li, [role=listitem]")` from the parent. `li > div > ds-card` and `li > div > div > ds-card`: role none and no name (run2-edge.txt E6, run2-probe.txt P6), `li > ul > li`, `div[role=listitem] > span`, a card inside a card inside an li: none; a card moved out of its li later gets `article` and its name back (P6b); a card in `main` or standing alone stays an article (a card in a card, outside any li, is also an article). By design the lookup is not stopped by a landmark: `li > section[aria-label] > ds-card` has no role either (P6 "inSection"); that is the unusual case and the rule is simple, so it is not a finding.  Run 1 text follows.  The "inside a list item" test looks at the direct parent only. `<li><ds-card>` and `<div role=listitem><ds-card>` give no role (correct), but `<li><div class="wrapper"><ds-card>` is an `article "li > div"` inside the listitem (run1-edge.txt E6). A wrapper div between the item and the card is common in real markup and in React.'
    expected: 'card-a11y-1: "a card inside a list item has no role of its own".'
    fix: Use the nearest ancestor that is `li`, `[role=listitem]` or another `ds-card`, stopping at a landmark or list; or document that the card must be the direct child.
  - id: card-qa-12
    type: improvement
    category: rule
    source: AGENTS.md R1b; 05 F13a; C25
    where:
      file: packages/core/src/card/card.spec.json
    observed: "RESOLVED (run 2, card-log-3). card.spec.json now lists `color/action/primary/focus` and `size/border/focus` (aliasOf size/3), 16 token rows; `validate.mjs card` ok. One caution for the next Figma read: the two rows were added in the spec generator (kindling-wip/tools/gen_card_spec.py:30-31), not read from the Figma block (blocks/card.yaml has no token list at all, the other 14 rows come from the same generator), and `figma.readAt` (2026-11-09T20:51:13Z) is the time the generator ran, not a Figma read; QA could not read Figma (the figma-desktop server refused the connection), so nothing here is compared with the file.  Run 1 text follows.  The card draws a focus ring with `--ds-color-action-primary-focus` and `--ds-size-border-focus` (ds-card.ts:80-81), but card.spec.json `tokens` lists neither (15 tokens, none for the ring), so the spec is not a complete account of what the component consumes and the token validation cannot see them."
    expected: Every token the component reads is in the spec (R1, K2).
    fix: Have the Figma block list the ring tokens (or note that the ring is the shared F13a ring) and re-read it.
  - id: card-qa-13
    type: improvement
    category: ux
    source: judgement
    where:
      story: Clickable
      mode: light
      device: desktop
    observed: "RESOLVED (run 3, card-log-5, ruled 2026-11-10): a clickable card now answers the pointer, see card-qa-17 to -22 for what is left. The earlier text follows. STILL OPEN (run 2), a design call: no hover or pressed state for a clickable card (run2-keys.txt: cursor pointer is the only cue).  Run 1 text follows.  A clickable card has no hover or pressed state: the only cue is the link's pointer cursor (run1-keys.txt). The stretched link also makes the description and body text unselectable by mouse."
    expected: "Judgement: a whole surface that is a link should say so on hover (a border or elevation token change, not a transform: A19)."
    fix: Designer call; spec has "no-interactive-variant". If wanted, a `:has(a:hover)` rule with a token, documented with the recipe.
  - id: card-qa-14
    type: improvement
    category: ai-look
    source: 01 A6
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/card/card.stories.ts:21
    observed: "STILL OPEN (run 2): the story placeholder is still the amber to violet gradient (visual-overview-*.png).  Run 1 text follows.  The placeholder picture in the stories is an amber to violet (#d97706 to #7c3aed) gradient, one A6 hit (purple gradient) in the Overview. It is story art, not a token or the component."
    expected: "01 A6: gradients only when the brand owns one; stories use real content (C15)."
    fix: Use a neutral or product-UI picture for the stories.
  - id: card-qa-15
    type: improvement
    category: content
    source: AC card-rsp-1 (run 1 fix of card-qa-2 asked for a story case); AC card-int-2 (documented recipe)
    where:
      story: Long Content
      mode: light
      device: mobile
      file: packages/core/src/card/card.stories.ts:112
    observed: 'Two small gaps left after the fixes, neither breaks anything. (a) The Long Content story still puts the unbroken string in the description only (card.stories.ts:116-121, `body` is not passed), so the designer looking at the story sees the case that never failed, and the fixed body case lives only in the battery (verify-card-browser: "a long unbroken string in the body wraps ... neighbouring grid cell", 41/41) and the unit test. (b) card.mdx says to put "any other control in the body above the link with position: relative"; a link in the description is covered by the stretched link in exactly the same way (run2-probe.txt P5: a press on the description link follows the title link until it has `position: relative`) and the sentence does not name the description.'
    expected: card-rsp-1 names the body among the things that wrap, and a story is how the designer sees it; card-int-2 says what sits above or below the stretched link.
    fix: 'Pass `body` with the unbroken string to the Long Content story (the story function already takes it), and say "in the description or the body" in the sentence about `position: relative`.'
  - id: card-qa-16
    type: improvement
    category: ac
    source: AC card-bld-4
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/card/ds-card.ts:216
    observed: 'The same stale-row case as card-qa-4, for the default slot. `hasBody` is true for any non-slotted element, with or without content, so a body whose text is cleared (`<p>{body}</p>` with body = "" in React, or an empty `div`) keeps the body row and its `spacing/stack/sm` gap: a card with a title only is 73 px high, the same card with an empty `<p style="margin:0"></p>` is 89 px (run2-body.txt), 16 px of nothing under the title. Title and description rows are hidden when their element is empty (card-qa-4 fix); the body is not. An empty element may be a sized placeholder, which is why this is an improvement and not a bug.'
    expected: "card-bld-4: rows with nothing in them take no room; a slot filled or emptied later updates the layout."
    fix: Apply the same test to the body elements as to the title and the description (text, children or an img), or say in the docs that an empty body element keeps its row and that `{body && <p>...</p>}` is the pattern.
  - id: card-qa-17
    type: bug
    severity: minor
    category: ac
    source: AC card-int-4 (hover only while the pointer is over the card)
    where:
      story: Clickable
      mode: light
      device: desktop
      file: packages/core/src/card/ds-card.ts:271
    observed: "RESOLVED (run 4, card-log-7). ds-card.ts:279 `disconnectedCallback` sets `linkHover = false`. Real Chromium, the same sequence as run 3 (run4-probe.txt A1 to A9): hovered card removed and appended, then the pointer moved to (600,600): class `root` (run 3: `root link-hover`); a list item moved while hovered, pointer away: card a and b both `root`; the pointer coming back over the card sets `root link-hover` again, a normal leave clears it; moved while hovered and the pointer then moved a little over it: `root link-hover` (the true state); detached and reattached after the pointer left: `root`; [hidden] while hovered then reopened: `root`. In forced colours the border is back to CanvasText after a move (B4). Unit test added (card.test.ts:330).  Run 3 text follows.  A hover that is stuck on. `linkHover` is cleared only by `pointerleave`, and `disconnectedCallback` removes the listeners without clearing it. When the hovered card (or its list item) is moved in the DOM (remove and append, a sort, a drag-to-reorder) the browser sends no pointerleave to the reconnected host, so the card keeps `root link-hover` after the pointer has gone: pointer over card, card moved, pointer moved to (600,600): class `root link-hover`, border rgb(87, 91, 97) while no pointer is near (run3-probe2.txt H8b \"reconnected while hovered, pointer then moved well away\"; same with a list item moved, \"list reordered ... card a / b\": [\"root link-hover\",\"root\"]). It clears only after the next enter and leave. The same card moved by React keyed reorder did not stick in a two-item swap (run3-react19.txt), so it needs a native move (appendChild of an existing node, or a framework that does one). Hiding the card (display none, hidden) while hovered does not stick (H8b)."
    expected: "card-int-4: the border or shadow steps up \"when the pointer is over the card\"; a card the pointer is not over is at rest."
    repro: node packages/core/src/card/artifacts/qa-scripts/run3-probe2.mjs against the built Storybook (STORYBOOK_URL), lines "H8b reconnected while hovered" and "H8b list reordered".
    fix: Set `this.linkHover = false` in `disconnectedCallback` (and in `connectedCallback`); add a unit test that a reconnect clears it.
    ac:
      - card-int-4
  - id: card-qa-18
    type: bug
    severity: major
    category: drift
    source: "01 AGENTS R13a / 08 §1: spec figma.readAt must not be newer than figma/code-connect/figma-properties.json (qa-component layer 1)"
    where:
      file: figma/code-connect/figma-properties.json
      story: Playground
      mode: light
      device: desktop
    observed: "RESOLVED (run 4, commit e6b11cf). `figma/code-connect/figma-properties.json` has `recordedAt: 2026-11-26` and 17 components (Card node 366:6223 among them); `@ds/figma` vitest 88 of 88 (turbo test --force, 10 of 10 tasks green; core 1232/1232, react 16, theme 55, motion 15, docs-kit 24). Not compared with Figma live by QA (no Figma read this run); the commit says all 17 sets were re-read and no property differs. One caution: `recordedAt` is a date, the newest spec `readAt` is 2026-11-26T17:57:22Z (Link), so the test cannot tell whether the recording came after that read; it treats a same-day pair as current.  Run 3 text follows.  The commit under test bumps `figma.readAt` on the Card spec to 2026-11-26T17:27:48Z (also Avatar, Dialog, Link, Tabs, Toast, 17:27:47 to 17:28:00) but `figma/code-connect/figma-properties.json` still says `recordedAt: 2026-11-09`. `@ds/figma` vitest fails 2 of 88 tests: \"the recording is not older than the specs it is compared with > was made on or after the day every spec was read from Figma\" and \"does not call a same-day pair stale\", listing six components: \"figma-properties.json was recorded 2026-11-09, before Card's spec was read from Figma (2026-11-26T17:27:48Z): re-record the property definitions (figma/code-connect/README.md) and update recordedAt\" (run: `bunx turbo run test --force --filter='!@ds/storybook'`, 9 of 10 tasks green, this one red; core 1231/1231, react 16/16, theme 55/55, motion 15/15, docs-kit 24/24, tokens 0 failures). So the root `bun run test` is red and CI would fail. It is repo-wide, not Card behaviour: Card's own props did not change in this commit, but the recording is the evidence that the Code Connect template still matches Figma. QA could not read Figma, so the properties were not compared live."
    expected: "Layer 1 pass: when a spec is re-read, the recording is re-made from Figma (use_figma componentPropertyDefinitions, figma/code-connect/README.md) and recordedAt updated, or the readAt is not moved without a read."
    repro: cd figma && npx vitest run tests/code-connect.test.ts -t "recording is not older".
    fix: Re-record figma-properties.json for the sets that changed (Tabs 42 variants, Card, Dialog, Toast, Avatar, Link) and set recordedAt to the day of the read; or, if Card's read was only a block read, say so and keep readAt at the time of the real read.
    ac: []
    drift:
      kind: mapping
      figma: componentPropertyDefinitions recorded 2026-11-09
      code: specs read 2026-11-26T17:27:47Z to 17:28:00Z (Avatar, Card, Dialog, Link, Tabs, Toast)
      proposed: re-record figma-properties.json and update recordedAt
      breaking: false
  - id: card-qa-19
    type: improvement
    category: a11y
    source: judgement; SC 1.4.11 / forced colours (hover is feedback, not a requirement)
    where:
      story: Clickable
      mode: dark
      device: desktop
      file: packages/core/src/card/ds-card.ts:177
    observed: "RESOLVED (run 4, card-log-7). ds-card.ts:194-197 `.root.link-hover` (both variants) gets `border-color: Highlight` in forced colours. Emulated forced colours, light and dark, real Clickable story and fixtures (run4-probe.txt B1, C): Outlined and Elevated edge CanvasText at rest and Highlight under the pointer, still 1 px solid, box identical at rest and hover (360 x 346.38), a card with no title link stays CanvasText, keyboard focus plus hover keeps the 3 px Highlight ring with its gap around the Highlight edge (B2, run4/forced-light-focus-and-hover.png: both readable), leaving or moving the card returns to CanvasText. In Chromium's emulation Highlight is a translucent dark violet (rgba(5,0,73,0.8) light, rgba(55,0,110,0.8) dark) against CanvasText black, so the step is visible but quiet in the screenshots (run4/forced-light-outlined-hover.png); real Windows themes have a clearer Highlight and could not be tested. Normal colours unchanged (rgb(87, 91, 97) light, rgb(201, 204, 209) dark).  Run 3 text follows.  In forced colours (emulated, light and dark) the hover does nothing visible. Both variants are CanvasText 1 px solid at rest and under the pointer (Outlined: border rgb(0, 0, 0) 1px before and after; Elevated: border rgb(0, 0, 0) 1px, shadow none before and after; run3-probe.txt H7, run3/forced-light-outlined-hover.png, run3/forced-dark-elevated-hover.png, which are identical to the rest captures). The `card/border/hover` colour and `elevation/3` are replaced by the browser, and the forced-colors block does not add a hover of its own. The class `link-hover` is set, the card just looks the same. Nothing breaks (the edge survives, no border vanishes under hover), the hover is simply absent for High Contrast users."
    expected: "Judgement: the ruling asks for hover in both variants; in forced colours the equivalent is a system colour step (for example `border-color: Highlight` or `LinkText` under `.root.link-hover`) with the same 1 px width so nothing shifts."
    fix: "Inside `@media (forced-colors: active)` add `.root.link-hover { border-color: Highlight; }` (also for Elevated), or note in the AC that hover is not shown in forced colours."
  - id: card-qa-20
    type: improvement
    category: visual
    source: judgement; ruled 2026-11-10 (Elevated to elevation/3)
    where:
      story: Clickable
      mode: dark
      device: desktop
    observed: "RESOLVED (run 6, card-log-13, ruled 2026-12-11). The Elevated hover now adds a 1 px card/border/hover ring (a spread box-shadow) to elevation/3. On the real Clickable story, dark: the pixel just outside the left edge goes from rgb(25, 26, 28) at rest to rgb(164, 166, 170) hovered (run 5 step: 6 of 255; now about 140), light: rgb(238, 239, 240) to rgb(80, 84, 89); looked at run6/dpr2-dark-elevated-rest.png against dpr2-dark-elevated-hover.png: a clear light edge around the whole card (run6-probe.txt P1). The ring is not exactly the token colour, see card-qa-27. Run 5 text follows. In dark mode the Elevated hover is faint. `elevation/3` is a dark shadow (0.32 and 0.24 black) on a #1e1f22 page, so the change is a slightly wider dark halo: the largest channel step between the rest and hover captures is 6 of 255 (light: 16 of 255) (run3-probe.txt H1b; look at run3/hover-elevated-dark-rest.png against run3/hover-elevated-dark-hover.png: the halo is a little wider and darker at the bottom, nothing else changes). Outlined is clear in both modes: light rgb(226, 229, 232) to rgb(87, 91, 97), 6.54:1 on the card; dark rgb(66, 69, 74) to rgb(201, 204, 209), 8.13:1 on the card; 120 ms eased, 0 ms under reduced motion (H2)."
    expected: "Judgement: a hover that says \"this is a link\" should be seen; the ruling named the token, so this is the designer's to judge."
    fix: "Designer glance at the two dark captures. If too quiet: in dark only, step Elevated to `card/border/hover` as a border too, or lighten the surface a step; otherwise accept."
  - id: card-qa-21
    type: improvement
    category: ux
    source: judgement; AC card-int-4 / qa-3 nesting
    where:
      story: Clickable
      mode: light
      device: desktop
      file: packages/core/src/card/ds-card.ts:288
    observed: "Three cases where the card shows hover although a press there does something else. (1) A clickable card inside a clickable card: the pointer over the inner card puts both on the strong border (run3-probe.txt H5, run3/hover-nested-light.png: top outer and inner both dark-edged), and the press goes to the inner link (#i-ii); `pointerenter` does not bubble and the outer never hears the pointer enter the inner, so it stays hovered. (2) A non-clickable card inside a clickable one: the outer shows hover over the inner card and a press does nothing (hash stays empty), because the inner card is `position: relative` and sits above the stretched link. (3) A footer button inside a clickable card: the card is hovered while the pointer is on the button (run3-probe.txt H1 \"hover@footer-button\") and the button gets the press. (3) is a common, accepted pattern; (1) and (2) are the less clear. A clickable card inside a non-clickable card, and a plain card inside a plain card, behave correctly: only the inner one reacts, only when it is the clickable one."
    expected: "Judgement: the hover marks the target a press will follow."
    fix: None needed if nested clickable cards are not a supported pattern (say so in card.mdx). Otherwise clear `linkHover` when the pointer is over a descendant `ds-card` (pointerover on the inner card, `e.target.closest("ds-card") !== this`).
  - id: card-qa-22
    type: improvement
    category: content
    source: "AC card-int-4 (stories: Clickable; \"Outlined and Elevated\")"
    where:
      story: Clickable
      mode: light
      device: desktop
      file: packages/core/src/card/card.stories.ts:92
    observed: The hover cannot be seen in Storybook for Elevated. The Clickable story renders one Outlined card and ignores the controls; no other story holds a stretched link, and the Overview has none (visual-overview-*.png). card-int-4 lists the Clickable story and both variants. The Elevated hover is covered by the battery (44/44) and by my fixtures only.
    expected: "AC card-int-4: stories [\"Clickable\"], Outlined and Elevated; a designer looks at a story to review the hover."
    fix: Show both variants in Clickable (two cards side by side) or give it the variant control.
  - id: card-qa-23
    type: improvement
    category: ac
    source: AC card-int-4 ("a card with no stretched link does not react")
    where:
      story: Clickable
      mode: light
      device: desktop
      file: packages/core/src/card/ds-card.ts:288
    observed: "\"Clickable\" is decided once, at pointerenter, with `:scope > [slot=\"title\"] a`. (a) An `<a>` with no `href` counts: the card hovers although the anchor is not a link (run3-probe.txt H8 \"an <a> without href\": `root link-hover`); a title with a button and no link does not. (b) A link added to the title while the pointer already rests on the card is not picked up until the pointer leaves and enters again (H8: `root` after, `root link-hover` after re-enter); a link removed meanwhile keeps the hover until the pointer leaves (\"link removed while the pointer rests\": still `link-hover`). (c) The component only sees that a link exists, not that the page applied the stretch CSS: a title link that is not stretched also hovers the whole card (inherent to the ruling, \"only when the card's own title holds a link\"). touch and pen: touch never sets it, pen does (H4); `(hover: none)` leaves the style unchanged with the class set (probe3)."
    expected: "card-int-4: only a clickable card reacts."
    fix: Use `a[href]` in the selector; re-evaluate in `syncSlots` (the MutationObserver already runs there) so a link added or removed updates `linkHover`; document (c) next to the recipe.
  - id: card-qa-24
    type: improvement
    category: a11y
    source: "judgement (consistency with the normal-colours hover, which only applies under (hover: hover))"
    where:
      story: Clickable
      mode: light
      device: mobile
      file: packages/core/src/card/ds-card.ts:194
    observed: "RESOLVED (seen in run 6; the gate was added in a5e74ed, before run 5 read 08b9568, so run 5 reported it open by mistake). ds-card.ts:195-200 nests the Highlight hover rule in `@media (hover: hover)` inside the forced-colors block. Emulated mobile with forced colours (hover: none, forced-colors: active): a mouse event sets `root link-hover` and the border stays CanvasText (rgb(0, 0, 0) light, rgb(255, 255, 255) dark) (run6-forced-nohover.txt). Earlier text follows. The new forced-colours hover rule sits in `@media (forced-colors: active)` only; the normal rule is inside `@media (hover: hover)`. On a device that cannot hover (emulated mobile, hover: none) in forced colours, a pen or mouse `pointerenter` still sets `link-hover` and the border turns Highlight (run4-probe.txt D0: hover:hover false, hover:none true, forced-colors true; D1: `root link-hover`, border rgba(5, 0, 73, 0.8)). Touch is excluded by the handler, and pen contact on such a device ends with a pointerleave, so the effect is brief and hardly reachable; it is only the two rules disagreeing."
    expected: "Judgement: the same condition for the hover in both colour modes (card-int-4: hover only where a pointer can hover)."
    fix: "Wrap the forced-colours hover rule in `@media (hover: hover)` too (nested inside the forced-colors block), and add a unit assertion next to the one for Highlight."
  - id: "card-qa-25"
    type: "improvement"
    category: "ux"
    source: "judgement; AC card-int-4 (\"only a clickable card reacts\")"
    where:
      story: "Clickable"
      mode: "light"
      device: "desktop"
      file: "packages/core/src/card/ds-card.ts:309"
    observed: "syncHover counts any `a[href]` in the title, hidden or not. A title with `<a href hidden>` plus plain text hovers the whole card (run5-probe2.txt N3 'a hidden link in the title': link-hover), though no link can be activated. Same family as card-qa-23(c) (a link that is not stretched also hovers the card). Reachable only by hiding the link on purpose."
    expected: "card-int-4: the hover marks a card a press will follow."
    fix: "Ignore a link that is `hidden` or whose box is empty, or leave it and add one line to the docs recipe next to card-qa-23(c). No action needed if neither case is supported."
  - id: "card-qa-26"
    type: "improvement"
    category: "content"
    source: "SC 2.4.4 Link Purpose (In Context) (judgement; demo content)"
    where:
      story: "Clickable"
      mode: "light"
      device: "desktop"
      file: "packages/core/src/card/card.stories.ts:97"
    observed: "RESOLVED (card-log-12, seen in run 6). The AX tree of Clickable has link \"Kindling Pro\" and link \"Kindling Team\", article \"Kindling Pro\" and article \"Kindling Team\" (run6/ax-clickable-rest.txt). Earlier text follows. The Clickable story now holds two cards with the same title link text 'Kindling Pro' pointing to different places (#kindling-pro-outlined, #kindling-pro-elevated); the AX tree has two links named 'Kindling Pro' and two articles with the same name (run5-ax-diff.txt, ax-tree of the story). Only the visual look differs between the two. axe is 0."
    expected: "Two links to different destinations have different names in a demo that others will copy (SC 2.4.4 is met in context only when the context differs)."
    fix: "Name the variant in the title, for example 'Kindling Pro, outlined' and 'Kindling Pro, elevated', or use two different plan names."
  - id: "card-qa-27"
    type: "improvement"
    category: "visual"
    source: "judgement; AC card-int-4 (the ring is `card/border/hover`); AGENTS.md R4 (the component draws with its tokens)"
    where:
      story: "Clickable"
      mode: "dark"
      device: "desktop"
      file: "packages/core/src/card/ds-card.ts:93"
    observed: "The ring is painted under the shadows, so it is not the token colour and it is uneven around the card. `box-shadow: var(--ds-elevation-3), 0 0 0 var(--_bw) var(--ds-card-border-hover)` lists the ring last, and the first shadow in a list paints on top, so elevation/3 (black, 0.32 and 0.24 alpha, 8 px down) tints it. Pixels of the 1 px ring on the real Clickable story, hovered (run6-order.txt): dark token rgb(201, 204, 209) (10.23:1 on the page rgb(30, 31, 34)) but left and right rgb(164, 166, 170) (6.76:1), top rgb(184, 187, 192) (8.56:1), bottom rgb(140, 141, 145) (4.97:1); light token rgb(87, 91, 97) (6.54:1 on rgb(249, 250, 251)) but rgb(80, 84, 89) left and right, rgb(84, 88, 94) top, rgb(76, 80, 85) bottom (7.3 to 7.8:1). Always well above 3:1 and clearly visible (run6/dpr2-dark-elevated-hover.png: the edge is a bit dimmer along the bottom), so it does what the ruling wanted; it is only not the colour the spec names. The Outlined border, a real border, is exactly the token."
    expected: "card-int-4 / spec: the ring is `card/border/hover`; the same colour on all four sides."
    fix: "Put the ring first in the hover list (`0 0 0 var(--_bw) var(--ds-card-border-hover), var(--ds-elevation-3)`): with that order the same four pixels are exactly the token on every side (run6-order.txt, \"ring first\", checked by injecting the rule into the shadow root; nothing in the repo changed). The rest shadow then needs a transparent ring in the first slot (`0 0 0 var(--_bw) transparent, var(--ds-elevation-2)`) so the 120 ms transition still pairs each shadow with its own."
  - id: "card-qa-28"
    type: "improvement"
    category: "rule"
    source: "AGENTS.md R1 / R13a (the spec is a parse of the Figma block, and lists every token the component reads); R21"
    where:
      file: "packages/core/src/card/card.spec.json:299"
    observed: "The change is carried by the AC (card-int-4) and by the spec `hint` of card-int-4 only, by hand: `behavior[0]` (spec line 299) still says \"elevation/3 on Elevated\" with no ring, the `tokens` row `card/border/hover` (lines 153-160) still says variant `outlined`, property `border`, although Elevated now consumes it as a ring (a box-shadow), and `figma.readAt` is unchanged (2026-11-26T17:27:48Z). The Figma block on disk (kindling-wip/blocks/card.yaml, 26 Nov) still has the old line too, as the mini-log notes (card-log-13 open[1]); Cowork says the Card block in Figma was updated, so the next Figma read should bring all three back in line. Also: the Clickable story comment (card.stories.ts:89) says \"the Elevated shadow steps up\" with no ring. The mini-log open note \"in forced colours ... the card has no Elevated border there on hover\" is not what the build does: in forced colours the Elevated card keeps its 1 px CanvasText border and it steps to Highlight on hover (run6-probe.txt P4: Elevated rest rgb(0, 0, 0) / hover rgba(5, 0, 73, 0.8), dark rgb(255, 255, 255) / rgba(26, 235, 255, 0.8), 1 px both, no shift; run6/forced-dark-elevated-hover.png), the shadow and the ring are dropped by the browser. The ruling said a 1px border; the build draws a ring outside the box (so nothing grows): same look, worth one line for the designer."
    expected: "Every token the component reads is in the spec (R1, K2); the spec follows the block it was read from (R13a)."
    fix: "At the next Figma read (or push-to-figma), make the block, the spec `behavior[0]` and the `card/border/hover` token row (add variant elevated, property shadow ring) say the same as the AC; update the story comment; correct the mini-log open note."
---

# Card: QA report

## Run 6 · 2026-12-11T15:21:00Z · trigger change (QA of card-log-13, the working tree on top of 457a8df, uncommitted; an Elevated clickable card gains a 1px card/border/hover ring on hover) · verdict pass-with-improvements

**Run line.** Working tree on 457a8df (uncommitted: `ds-card.ts`, `card.ac.md`, `card.spec.json`, `card.mdx`, `card.test.ts`, `CHANGELOG.md` and `verify-card-browser.mjs` modified). A side build of Storybook (`storybook build -o <scratchpad>/sb-static`, 239 entries, the ring present in the built bundle) served by QA on port 6131 and stopped at the end; `apps/storybook/storybook-static` was not touched, so I ran `typecheck` and turbo `build` and `test` with `--force --filter='!@kindling-ds/storybook'`. Headless Chromium (Playwright) with real pointer input; pixels read back from screenshots. **VoiceOver was not started**, nothing spoke aloud. Figma was not read.

**Verdict: pass-with-improvements.** The ring works as ruled and closes card-qa-20: the dark Elevated hover is now plainly visible, nothing shifts, nothing is clipped inside Storybook, the Outlined hover is untouched, forced colours and reduced motion behave, and the AX tree is identical hovered and at rest. Two small improvements: the ring is tinted by the shadows painted over it and is uneven around the card (card-qa-27), and the spec, the story comment and the mini-log note lag behind the change (card-qa-28). No bug. Two earlier findings were found already fixed (card-qa-24, -26).

### Layers

| Layer | Result |
|---|---|
| 1 Static | **pass**. `bun run typecheck` 14/14. `build` (without Storybook) 6/6, forced. `test` forced, 10/10 tasks: core 18 files 1332/1332 (Card 32), react 16, theme 55, motion 15, docs-kit 24, figma 92, tokens 0 failures = 1534/1534. Schemas: spec, ACs, mini-logs and this report validated (`qa-scripts/validate.mjs card`). `figma.readAt` 2026-11-26T17:27:48Z, not newer than the recording (`recordedAt` 2026-12-02): no drift. Spec vs the Figma block: not compared live; the AC and the spec hint carry the new line, `behavior[0]`, the token row and the block on disk do not (card-qa-28). |
| 2 AX tree and behaviour | **pass**. `verify-card-browser.mjs` 44/44 (the Elevated hover check now asserts the 1px ring, the token colour, an unchanged box and an unchanged press); `verify-story-runtime.mjs` 239 entries, 0 failures; axe 0 on 9 stories x light and dark in the battery, and 0 on the Clickable story with the Elevated card hovered, light and dark (page-level rules off, as the battery does). Full tree from the story root of Clickable at rest and hovered: identical, 25 nodes, one focusable named node per control (link, button, link, button), nothing invalid (`run6/ax-clickable-rest.txt`, `-hover.txt`). Tab path: link "Kindling Pro", button, link "Kindling Team", button, then out; the card is never a stop (`run6-probe.txt` P7). |
| 3 Visual, zoom, reflow | **pass**. `verify-visual.mjs card` 9/9 clear (Overview x light/dark x desktop/tablet/mobile, Playground 200 % and 320 px, reduced motion; re-taken in place). Hovered Clickable at 640 px wide at dpr 2 (200 %) and at 320 px: no sideways scroll (scrollWidth equals clientWidth), ring intact. Every image looked at, listed below. |
| 4 Screen reader | **not run (VoiceOver not started; styling-only change, the AX tree is identical hovered and at rest; no card.sr.json)** |
| 5 Live site | **not run (no Chrome tools used; the change is not pushed, so storybook-deploy has not run for it)** |

### The ring, as attacked (`run6-probe.txt`, `run6-order.txt`, `run6/*.png`)

| Check | Result |
|---|---|
| Real Clickable story, Elevated, light and dark, pointer on media, title, description, footer button, card padding | `root link-hover`; shadow `elevation/3` plus `0 0 0 1px` ring: light `rgb(87, 91, 97)`, dark `rgb(201, 204, 209)`; border stays transparent, 0 px; same on all five spots |
| No layout shift | Bounding boxes of the host, the root, media, title, description, footer button, the sibling card and the document scroll size are identical at rest and hovered, at every spot, both modes and both variants. The battery asserts the same box. |
| Visible step (the point of card-qa-20) | Pixel just outside the left edge at the media row: dark rest rgb(25, 26, 28), hover rgb(164, 166, 170); light rest rgb(238, 239, 240), hover rgb(80, 84, 89). 3 px away the shadow only differs by 1 to 9 channel steps, so it is the ring that reads. Looked at: dark `dpr2-dark-elevated-rest.png` against `-hover.png`, light likewise, and the zoomed corner `dpr2-dark-elevated-hover-corner.png`: a thin light edge that follows the 16 px radius. |
| Ring not covered by the media, not clipped by the card | The ring is outside the border box (the root has `overflow: hidden`, which clips inside the box only): at the media rows the column just outside the edge is ring colour and the column inside is the media colour; the same on the right, top and bottom, and at the rounded corner. The media does not paint over it. |
| Ring and ancestors | In the Clickable story and the Docs page the card has no clipping ancestor (`clippingAncestors: []`); ring pixels on all four sides in the Docs page. An `overflow: hidden` parent with 24 px or 2 px padding shows the ring on all four sides; with **0 px padding the parent clips it** (and clips the elevation shadow the same way: `run6/clip-pad0-hidden.png`), with `overflow: auto` and 0 px padding it clips too and the card gains no scrollbar. That is how any outside shadow behaves, not a card defect; it needs 1 px of room. |
| Ring only where it should be | An Elevated card with no link, and one with a link only in the description: no change on hover (P9). A hover:none device (mobile emulation): a mouse event sets the class and the shadow is unchanged (P5). |
| Outlined hover unchanged | Light rgb(226, 229, 232) to rgb(87, 91, 97), dark rgb(66, 69, 74) to rgb(201, 204, 209), 1 px, shadow none: the same numbers as run 5 (P3, P1). |
| Motion | 40 ms into the hover the shadow list is interpolated (blur 20.7 px, ring spread 0.82 px, ring alpha 0.816), `transition-duration` 0.12 s; after leaving, the shadow equals the rest value. Under `prefers-reduced-motion: reduce`: 0 s, the hover value 20 ms after entering, no running animation (P2). |
| Forced colours (emulated), light and dark, real story | Outlined and Elevated both 1 px; rest CanvasText (black, white), hover Highlight (rgba(5, 0, 73, 0.8) light, rgba(26, 235, 255, 0.8) dark); box identical; the shadow and ring are dropped by the browser (P4). Looked at `run6/forced-dark-elevated-hover.png`: a cyan edge, clear. The mini-log note that the Elevated card has no border there on hover is wrong (card-qa-28). Forced colours on a hover:none device: no step (card-qa-24 is fixed). |
| Keyboard focus and hover together (Elevated) | `root link-focus link-hover`: the 3 px focus outline with its 3 px gap and the 1 px hover ring inside the gap (outline 3px solid rgb(17, 90, 169) light, rgb(179, 212, 255) dark). Looked at `run6/focus-and-hover-*-elevated.png`: both readable, a hairline inside the gap of the double ring; nothing collides. |

### What I looked at in the screenshots

`visual-overview-dark-desktop.png`, `visual-overview-light-mobile.png`, `visual-playground-320.png`: as run 5, nothing clipped or overlapping, the Overview has no clickable card so it shows no hover, the amber-to-violet placeholder is still the A6 hit (card-qa-14). `run6/dpr2-*-elevated-*`, `run6/docs-dark-elevated-hover.png`, `run6/zoom200-dark-elevated-hover.png`, `run6/320-dark-elevated-hover.png`: the ring is a crisp 1 px edge all round, brighter at the top than at the bottom in dark (card-qa-27). `run6/clip-pad*.png`: see above. `run6/forced-*-hover.png`: Highlight edge visible in both variants and modes.

### Findings

- **card-qa-20: resolved.** The dark Elevated hover is clear.
- **card-qa-27 (improvement): the ring is not the token colour.** Painted under the shadows, so dark `#c9ccd1` shows as rgb(164, 166, 170) left and right and rgb(140, 141, 145) at the bottom (4.97:1 on the page against 10.23:1 for the token); light is darkened a little. Fix: ring first in the list (verified to give the exact token on all four sides), with a transparent ring in the rest shadow so the transition pairs correctly.
- **card-qa-28 (improvement): spec, story comment and mini-log note lag.** `behavior[0]` and the `card/border/hover` token row (variant outlined only) do not mention the ring; `figma.readAt` not bumped; the block on disk is old; the open note about forced colours is incorrect.
- **card-qa-24 (was open): resolved**, gate present since a5e74ed. **card-qa-26 (was open): resolved** (Kindling Team). Still open as before: card-qa-25, -23(c), -16, -15, -14, -10, -8 (accepted), -6 (accepted).

### Left for the designer

Glance at `run6/dpr2-dark-elevated-hover.png` and `dpr2-light-elevated-hover.png` (is the ring what you meant?), and note that the ruling said "1px border" while the build draws a ring outside the box, so the box does not grow (same look). `visual-matrix` and `screen-reader` as before; card-qa-14, -15, -16, -10.

### Not checked

VoiceOver, NVDA, Firefox, Safari (the ring relies on `@media (hover: hover)` and a spread shadow, both standard), real Windows High Contrast (Chromium emulation only), the live site, a live Figma read, a fractional device pixel ratio (1.25 or 1.5), React (no React change), print.

## Run 5 · 2026-12-02T22:30:00Z · trigger change (QA of card-log-10, commit 08b9568 on main, nothing pushed; the hover now computed by syncHover) · verdict pass-with-improvements

**Run line.** Commit 08b9568. Same side builds as the Link run 5: HEAD on port 6115, a build of 94db293 on 6116 for comparison, both stopped at the end; `apps/storybook/storybook-static` not touched. Chromium (Playwright) only, real pointer input (mouse, a CDP pen, touch). **VoiceOver was not started.** Figma was not read.

**Verdict: pass-with-improvements.** card-qa-21, -22 and -23 (a and b) are fixed and checked in a real browser; every case of the earlier probes (H1 to H10) still holds or improved; no leak of listeners or observers; no regression in the AX tree. card-qa-20 is **still open, on purpose** (a designer judgement). Two new improvements (card-qa-25, -26), small.

### Layers

| Layer | Result |
|---|---|
| 1 Static | **pass**. As Link run 5: 20/20 tasks, core 1328/1328 (Card 32, +3 for this change), react 16, theme 55, motion 15, docs-kit 24, figma 92 = 1530/1530; `bun run typecheck` 14/14. Schemas valid (spec, ACs, 10 mini-logs, this report). Figma not read live; the recording is 2026-12-02. |
| 2 AX tree and behaviour | **pass**. `verify-card-browser.mjs` 44/44; `verify-story-runtime.mjs` 239 entries, 0 failures; axe 0 on 9 stories x 2 modes (`run5-ax-diff.txt`); the AX tree, host attributes and Tab path are identical to 94db293 for 8 of 9 stories; the 9th, Clickable, differs only because it now has two cards (two links 'Kindling Pro', two Tab stops each for link and button). Keyboard path unchanged (the change is pointer only). |
| 3 Visual, zoom, reflow | **pass**. `verify-visual.mjs card` 9/9 clear (re-taken in place); Playground at 320 px looked at (no clipping); the Clickable story hovered and captured in light and dark (below). |
| 4 Screen reader | **not run (VoiceOver not started; pointer-only change; no card.sr.json)** |
| 5 Live site | **not run (commit not pushed)** |

### The earlier probes H1 to H10 (`run5-probe.txt`, the same script as run 3, `run5/*.png`)

H1 Clickable hover light and dark: outlined border rgb(226,229,232) to rgb(87,91,97) (6.54:1 on the card) and rgb(66,69,74) to rgb(201,204,209) (8.13:1), on title, media, description and footer button. H2 120 ms, 0 ms under reduced motion. H4 pen hovers, touch does not (events `pointerenter:touch`, state unchanged). H5 nested, below. H6 cards in a list item, a sweep from one to the next: one at a time. H7 forced colours: both variants step from CanvasText to Highlight, 1 px. **H8 now: a link removed under a resting pointer clears the hover, a link added is picked up without moving the pointer, `<a>` without href does not react, a title with a button and no link does not, a card moved in the DOM while hovered ends clean.** H9 focus ring and hover together. H10 no layout shift. (H3 of the run 3 script did not take its media emulation: `(hover: hover)` stayed true. It is redone properly in N5 below.)

### The new hover logic, attacked (`run5-probe2.txt`)

- **Nested cards, all three combinations (N1).** Clickable in clickable: only the card under the pointer reacts (outer title strip: outer; inner body: inner only; outer padding: outer; left to the page: none; jumped from outside straight onto the inner: inner only); the press goes to the inner link. Clickable in plain: only the inner. **Plain in clickable: the outer does not react over the inner card, and a press there does nothing** (the inner card sits above the stretched link), which is what run 3 asked for. An inner card in the footer slot behaves the same; three deep (clickable, plain, clickable) reacts only at the card under the pointer.
- **Stale state (N2).** An inner card removed, hidden (`display: none`) or moved away under a resting pointer: the outer card shows its hover at once (no move needed; Chromium sends the pointer event), and after a 1 px move.
- **href (N3).** `a[href]` reacts; href removed under the resting pointer: off; set again: on; changed value: on; anchor replaced by a span: off; `<a>` without href: no; href added: on; removed again: off; `<a href="">` counts (a link to the page); a link only in the description: no; a slot="title" element that is itself the `<a>`: no (as before). A hidden link counts: card-qa-25.
- **Leaks (N4).** Counting wrappers on `MutationObserver` and on `ds-card` listeners: 100 cards add exactly 100 observers and 5 listeners each; 2000 remove-and-append moves add nothing (no duplicates, no growth); removing the 100 cards returns the counts to the baseline (`run5-leak-control.mjs`: 0, 1, 100 cards leave +0, +1, +100 live and 0 after). A hovered card removed, its link changed while detached, then re-attached under the same pointer: state reset on removal (pointerIn, overInner, linkHover all false), hover back after re-attach, no error.
- **A real hover:none device (N5, mobile emulation).** `(hover: hover)` false. A mouse event sets the class but the CSS is gated by `(hover: hover)`: border and shadow unchanged, outlined and elevated. A tap sets nothing. Fine, and the same shape as card-qa-24.
- **Pointer sequences (N6).** Touch tap, then mouse over, then a touch while the mouse rests, then leave: off, on, off, off.
- **Forced colours on the real Clickable story (N7).** Light and dark, outlined and elevated: CanvasText to Highlight.
- **The Clickable story (N8).** Two cards side by side, Outlined and Elevated, each linking to its own anchor; hovering each in light and dark gives the expected state. Looked at `run5/clickable-light-hover-first.png` (outlined: a strong border, clear), `clickable-dark-hover-second.png`.

### card-qa-20 is still open

The dark Elevated hover is still faint: largest channel step between rest and hover 6 of 255 (light 16 of 255), a shadow of 0.32 against 0.24 black on #1e1f22 (`run5-probe2.txt` N8, `run5/clickable-dark-hover-second.png`: the halo is slightly wider and darker at the bottom, nothing else). Outlined is clear (step 139 and 135). Not changed, as asked; the designer's glance is the decision.

### Findings

card-qa-21 (nested clickable cards): **resolved**. card-qa-22 (no story shows Elevated): **resolved** (Clickable shows both). card-qa-23 (a): **resolved**; (b): **resolved**; (c) (a link that is not stretched also hovers the card) unchanged and documented as inherent. card-qa-20: **open** (designer). card-qa-24 (forced-colours hover outside `@media (hover: hover)`): **open**, unchanged. New: card-qa-25 (a hidden link counts), card-qa-26 (two links with the same name in the story).

### Left for the designer

card-qa-20 (look at `run5/clickable-dark-hover-second.png`), card-qa-14, -15, -16, -10 as before; `visual-matrix` and `screen-reader`.

### Not checked

VoiceOver, NVDA, Firefox, Safari, real Windows High Contrast (Chromium emulation only), the live site, a live Figma read, React 19 (no React change).

## Run 4 · 2026-11-26 · trigger change (narrow re-verification of card-qa-17, -18, -19 in commit e6b11cf on main; nothing pushed) · verdict pass-with-improvements

**Run line.** Commit e6b11cf on main. The Storybook was built by QA to a side directory (`storybook build -o <scratchpad>/sb-static`, 232 entries, identical to `storybook-static`'s index) and served on port 6115; `apps/storybook/storybook-static` was not rebuilt, so I ran `typecheck` and turbo `build` and `test` with `--force --filter='!@ds/storybook'`. Headless Chromium (Playwright). **VoiceOver was not started**, nothing spoke aloud. Figma was not read. Only Chromium was driven. `git status` showed `link.qa.md` modified during the run; it is not mine.

**Verdict: pass-with-improvements.** The three findings of run 3 are fixed and checked in a real browser: card-qa-18 (major), card-qa-17 and card-qa-19. Nothing new above improvement (card-qa-24, a small inconsistency). card-qa-20 to -23 stay open for the designer.

### Layers

| Layer | Result |
|---|---|
| 1 Static | **pass**. `bun run typecheck` 14 of 14. Build (without Storybook) 6 of 6. Tests forced: 10 of 10 tasks, core 17 files 1232/1232 (Card 29, +1 for card-qa-17 and -19), react 16, theme 55, motion 15, docs-kit 24, **`@ds/figma` 88/88** (run 3: 86/88). `figma-properties.json` `recordedAt` 2026-11-26, 17 components. Schemas: spec, ACs, 7 mini-logs and this report valid (the date-format warnings are the validator not loading ajv-formats). Spec vs Figma: not compared live; the commit says the 17 sets were re-read with no difference. |
| 2 AX tree and behaviour | **pass**. `verify-card-browser.mjs` 44/44; `verify-story-runtime.mjs` 232 entries, 0 failures; axe 0 on 9 Card stories x light and dark (inside the battery). The change touches no DOM or ARIA, the tree is as run 3. Keyboard path unchanged (battery: link, footer button, after). |
| 3 Visual, zoom, reflow | **pass**. `verify-visual.mjs card` 9/9 clear (re-taken in place; Overview dark desktop and Playground 320 looked at: no clipping, no overflow). Forced colours captures looked at (below). |
| 4 Screen reader | **not run (no `card.sr.json`; the change is pointer and forced-colours styling only)** |
| 5 Live site | **not run (commit not pushed)** |

### The three findings, in a real browser (`run4-probe.txt`, `run4/*.png`)

- **card-qa-17 (stuck hover after a DOM move): fixed.** Hover, `remove()` plus `appendChild`, pointer moved away: class `root` (run 3: `root link-hover`). List item moved: both cards `root`. Pointer back over the card: hover on again; normal leave: off. Moved while hovered and the pointer then moves over it: hover on (true state). Detached then reattached after the pointer left, `hidden` while hovered, re-parent: all `root`.
- **card-qa-19 (forced colours): fixed.** Outlined and Elevated: edge CanvasText at rest, Highlight under the pointer, 1 px solid both ways, box unchanged (no shift), no-link card unchanged, ring plus hover together readable, back to CanvasText after leaving or moving. Real Clickable story light and dark: Highlight too. In normal colours the hover is unchanged. Chromium's emulated Highlight is a dark translucent violet next to black, so the step is quiet in the images (`run4/forced-light-outlined-hover.png`); `run4/story-clickable-dark-forced-hover.png` shows the violet edge plainly. Real Windows High Contrast themes were not available.
- **card-qa-18 (recording): fixed.** 88/88; see layer 1.

### New

card-qa-24 (improvement): the Highlight hover rule is outside `@media (hover: hover)`, unlike the normal one; on a hover:none device a pen or mouse event still sets it in forced colours (D1). Brief and hardly reachable.

### Left for the designer

card-qa-20 (dark Elevated hover is faint), card-qa-21 (nested clickable cards), card-qa-22 (no story shows the Elevated hover), card-qa-23 (an `<a>` without href or a link added later), card-qa-14 (story art), card-qa-15, -16, -10 (VoiceOver listen). `visual-matrix` and `screen-reader` as before.

### Not checked

VoiceOver, NVDA, Firefox, Safari, real Windows High Contrast (Chromium emulation only), a live read of Figma, the live site, a React 19 re-run of the move case (the unit test and the native DOM move cover the same callback).

## Run 3 · 2026-11-26 · trigger change (QA of card-log-5, commit 2a31613 on main, the Cowork rulings of 2026-11-10 for Card: hover on a clickable card; nothing pushed) · verdict fail

**Run line.** Commit 2a31613 on main. The Storybook was built by QA to a side directory (`storybook build -o <scratchpad>/sb-static`) and served on port 6115; `apps/storybook/storybook-static` was not rebuilt (the root `bun run build` and `bun run test` rebuild it, so I ran `typecheck`, then turbo `build` and `test` with `--force --filter='!@ds/storybook'`). Headless Chromium (Playwright) for layers 2 and 3, a real React 19 bundle of `@ds/react` for the hover. `verify-visual.mjs` reads `index.json` from the existing `storybook-static` but loads the pages from port 6115. **VoiceOver was not started**, nothing spoke aloud. Figma was not read. Only Chromium was driven.

**Verdict: fail.** One major, and it is not about the hover: the `@ds/figma` Code Connect test is red because the specs of six components, Card among them, were re-read on 2026-11-26 while `figma-properties.json` was recorded on 2026-11-09 (card-qa-18). The hover itself works as ruled: Outlined border to `card/border/hover`, Elevated to `elevation/3`, only under `(hover: hover)`, mouse and pen only, no pressed state, no reaction without a link in the card's own title, no layout shift, 120 ms and 0 ms under reduced motion, in light and dark, in list items and in React. One minor bug (a stuck hover after a card is moved in the DOM, card-qa-17) and five improvements (card-qa-19 to -23).

### Layers

| Layer | Result |
|---|---|
| 1 Static | **fail**. `bun run typecheck` clean (14 of 14 tasks). `build` (without Storybook) 6 of 6. Tests forced: core 17 files 1231/1231 (Card 28), react 16, theme 55, motion 15, docs-kit 24, tokens 0 failures, **`@ds/figma` 86 of 88: the two "recording is not older than the specs" tests fail (card-qa-18)**. Schemas: spec valid, ACs valid (17, card-int-4 added), five mini-logs valid (card-log-5 is the builder's), the qa.md validates apart from the `run` date being read as a Date by my validator (a YAML artefact of the check, not of the file). Tokens: `--ds-card-border-hover` is #575b61 in light, #c9ccd1 in dark (`tokens.css`), `--ds-elevation-3` in `effects.css`; spec lists both (`card/border/hover` component tier, `elevation/3` semantic). Spec vs Figma: not compared live; `figma.readAt` 2026-11-26T17:27:48Z against a recording of 2026-11-09 (drift, card-qa-18). |
| 2 AX tree and behaviour | **pass**. `verify-card-browser.mjs` 44/44 (run 2: 41; new: Outlined hover, Elevated hover, no reaction without a link, each with a press that adds nothing); `verify-story-runtime.mjs` 232 entries, 0 failures on the second run (the first run had two failures on `atoms-input--medium`, "Error fetching /index.json" 404, the first story requested from a cold server; not repeatable, not Card); axe 0 on 9 stories x light and dark. Full tree from the root for Clickable, In A List, Playground, Overview: identical at rest and with the pointer over the card (`run3-tree.txt`), one focusable named node per control, as run 2. Keyboard: Tab path unchanged (battery: link, footer button, after; the card is never a stop); keyboard focus with the pointer also over the card draws the 3 px ring and the hover border together (`run3/hover-and-focus-light.png`: blue double ring around a dark hover edge, both readable). |
| 3 Visual, zoom, reflow | **pass**. `verify-visual.mjs card` 9/9 clear (Overview x light/dark x desktop/tablet/mobile, Playground at 200 % zoom and at 320 px, reduced motion); re-taken in place. Every image looked at; no clipping, no overflow, no ring cut off. The Overview has no clickable card, so the matrix shows no hover (card-qa-22). |
| 4 Screen reader (VoiceOver, Safari + Chrome) | **not run (no `card.sr.json` scenarios exist; the change is pointer only and the tree is identical hovered and at rest)** |
| 5 Live site | **not run (commit 2a31613 is not pushed, storybook-deploy has not run for it)** |

### The hover, as attacked (`run3-probe.txt`, `run3-probe2.txt`, `run3-probe3.txt`, `run3/*.png`)

| Check | Result |
|---|---|
| Real Clickable story, light and dark, pointer on the title, media, description, footer button | `link-hover`; border rgb(226, 229, 232) to rgb(87, 91, 97) in light (6.54:1 on the card, 3.07:1 on the page); rgb(66, 69, 74) to rgb(201, 204, 209) in dark (8.13:1 on the card); no shadow; width stays 1 px |
| Elevated, light and dark | shadow 0.08 to 0.12 black (light), 0.24 to 0.32 (dark), border stays transparent 0 px; no layout shift (geometry identical at rest and hover, H10); dark change is faint (card-qa-20) |
| Press adds nothing | battery: pressed border and shadow equal the hovered ones |
| Motion | 40 ms after entering the border is half way (rgb(135, 139, 144)), `transition-duration` 0.12 s; under `prefers-reduced-motion` 0 s and the final colour at once |
| `(hover: none)` | on an emulated touch device `matchMedia('(hover: hover)')` is false; a synthetic mouse event sets `link-hover` but border and shadow stay at rest (probe3). Chromium headless ignored the CDP `hover` feature override, so this was tested on the mobile emulation instead |
| Pen, touch | pen over the card: `link-hover`, cleared on leave; touch tap: events `pointerenter:touch`, `pointerleave:touch`, class never set |
| No link in the title | plain card: no reaction (battery and probe); a title with a button and no link: none; **an `<a>` without `href` reacts** (card-qa-23) |
| Cards in list items | `li > ds-card` x3 (one Elevated, one plain): only the card under the pointer is hovered, also for a fast sweep from the first to the second; the plain one never |
| Nested cards | clickable in non-clickable: only the inner reacts; non-clickable in clickable: the outer reacts, and a press on the inner does nothing; clickable in clickable: both react, the press goes to the inner (card-qa-21) |
| Forced colours, light and dark | **no visible hover** in either variant; the edge survives and nothing vanishes (card-qa-19) |
| Dark mode | tokens switch (#c9ccd1), see the table above |
| Dynamic | moved in the DOM while hovered then the pointer leaves: **stuck** (card-qa-17); link removed or added while the pointer rests: not re-evaluated until the next enter (card-qa-23); hidden (display none or `hidden`) while hovered and shown again: clean |
| React 19 | hover on `Card` with a React-rendered title link, in a keyed list, and with the link removed by React: correct, no console errors or warnings (`run3-react19.txt`) |

### Earlier findings, after the rulings of 2026-11-10

card-qa-6 (1 px variant shift): accepted, kept as built. card-qa-8 (decorative edge, 1.2 to 1.7:1): accepted, documented (behavior[1], card.mdx). card-qa-13 (no hover): resolved by this change. Needs-human-review is empty in the spec. card-qa-10 (the title repeated by article, heading and link) still waits for a VoiceOver listen; card-qa-14 (amber to violet story picture, A6) and card-qa-15, -16 are unchanged.

### What I looked at in the screenshots

`run3/hover-clickable-light-outlined-hover.png` and `-dark-`: a clear dark edge around the whole card (including the media corners), nothing else changes. `run3/hover-elevated-dark-rest.png` against `-hover.png`: the halo under the card is slightly wider; hard to tell apart at a glance. `run3/hover-elevated-light-*.png`: the lift is visible. `run3/hover-nested-light.png`: top group, outer and inner both dark-edged; the other two groups only the pointed card. `run3/forced-*-hover.png`: identical to the rest captures. `run3/hover-and-focus-light.png`: ring and hover edge together are fine.

### Left for the designer

- card-qa-20: look at the dark Elevated hover captures and say whether it is loud enough.
- card-qa-19: whether hover in forced colours is wanted (a system-colour step) or accepted as absent.
- card-qa-21: whether nested clickable cards are a supported pattern.
- `visual-matrix` and `screen-reader` as before.

### Not checked

VoiceOver, NVDA, Firefox, Safari (the hover relies on `pointerenter`, `:scope` and `@media (hover: hover)`), real Windows High Contrast (Chromium emulation only), real touch and pen hardware (CDP events and Playwright's touch), the live site, Figma (no live read; card-qa-18), a card inside another component's shadow root, a React 18 consumer.



## Run 2 · 2026-11-09 · trigger change (QA of card-log-3, commit 5898562, the fixes for run 1; nothing pushed) · verdict pass-with-improvements

**Run line.** Commit 5898562 on main (HEAD 120d92b adds Dialog; the Card files are as in 5898562). The `storybook-static` that was already built from that commit was served by QA on port 6112 (`npx http-server storybook-static -p 6112 -s`) and was not rebuilt; I ran no root `bun run test` or `bun run build`. Headless Chromium (Playwright) for layers 2 and 3, a real React 19 bundle of the current `@ds/react` (esbuild, README recipe). **VoiceOver was not started** (the caller asked for `not run`), so nothing spoke aloud and the screen was not taken. Figma was not read (the figma-desktop server refused the connection). Only Chromium was driven. The QA scripts of run 1 were copied to `*-run2.mjs` with the recipe the docs now give (scoped to the title, link outline removed) and a `run2/` output folder, so the run 1 captures stay for the record; `run2-probe.mjs` and `run2-body.mjs` are new. `visual-*.png` and `visual-summary.json` were re-taken in place (they are run 2's).

**Verdict: pass-with-improvements.** Both majors of run 1 are fixed and verified in a real browser, and so are the five minors that were meant to be fixed (card-qa-3, -4, -5, -7, -11) and the two small ones (-9, -12). Nothing blocker or major is open and no bug is left. Two new improvements (card-qa-15, -16); the design calls card-qa-6, -8, -13 and the story art card-qa-14 are unchanged; card-qa-10 waits for the VoiceOver listen.

### Layers

| Layer | Result |
|---|---|
| 1 Static | **pass**. `tsc --noEmit` clean for `@ds/core` and `@ds/react`; `figma/` typecheck clean; core vitest forced (`--no-cache`) 14 files 1127/1127 (Card 26); `figma/` vitest 76/76 (Code Connect parse and drift, Card included); `validate.mjs card` ok (spec, ac, 3 mini-logs, qa). Spec vs block: `behavior`, `content`, `events`, `specVersion`, `status`, `props` identical to `kindling-wip/blocks/card.yaml`; `a11y`, `typography` and `stateModel` differ only in the schema's normalisation (null `targetSize` dropped, `styles` as `bindings`, the variant named `state`), unchanged since run 1. `figma.readAt` is 2026-11-09T20:51:13Z, the time the generator ran, against a recording dated only 2026-11-09, so no drift can be shown or ruled out; no live Figma comparison (see card-qa-12). Root `bun run test` and `build` not run, on instruction. |
| 2 AX tree and behaviour | **pass**. `verify-card-browser.mjs` 41/41 (run 1: 39; new: the footer row follows the link, the body wraps in a grid cell) and `verify-story-runtime.mjs` 205 entries / 0 failures; axe 0 on 9 stories x light and dark. Full tree from the root for the 9 stories (`run2/ax-tree-all-stories.txt`): one focusable named node per control, nothing invalid, the article repeats its title by design (card-qa-10); the only difference from run 1 is an extra unnamed `generic` around the second footer button, which I take to be how Chromium prunes the hosts now that the footer row is transparent to the pointer (not verified further) (no named node, no role). Tab and Shift+Tab path identical to run 1 (`run2/keyboard-focus-paths.txt`, `diff` empty): the card is never a stop, ring on the title link only. Real React 19: slots, variant flip, media toggle, retitle, list item, StrictMode, no console errors, and the `{desc} = ""` case that failed in run 1 now hides the row (`run2-react19.txt`). |
| 3 Visual, zoom, reflow | **pass**. `verify-visual.mjs card` 9/9 clear: no overflow in Overview x {light, dark} x {1440, 834, 390}, Playground at 200 % zoom and at 320 px, no running animation under reduced motion. 400 % (320 px at dpr 4), root font 200 %, text spacing (1.4.12), RTL, forced colours light and dark: no overflow, nothing clipped. Every image looked at (see below). |
| 4 Screen reader (VoiceOver, Safari + Chrome) | **not run (the caller asked for it; no `card.sr.json` scenarios exist yet)** |
| 5 Live site | **not run (commit 5898562 is not pushed, so storybook-deploy has not run for it)** |

### Every finding of run 1, re-checked on the fixed build

| Finding | Run 1 | Run 2 | Evidence |
|---|---|---|---|
| card-qa-1 footer dead zone | major bug | **resolved** | Real Clickable story: a press right of "Compare plans", 6 px beside it and in the card padding under the row each click the title link once; the 8 px gap between two buttons follows the link; the button still gets its own click and the link none; a plain footer link without a stretched link works (`run2-probe.txt` P1, P1b, P1c, P1d; `run2-edge.txt` E2, E2b). Battery assertion added. |
| card-qa-2 body overflow | major bug | **resolved** | The 113-character URL in the body wraps in a 280 px block, an inline-block, a column flex and a float; flex and grids share 600 px with no overflow (292 + 292 in the grids, 274 + 310 in the content-sized flex, 189 x 3 for `flex: 1`); 320 px reflow clean (`run2-probe.txt` P2, P2b, P2c; `run2-edge.txt` E4, E4b; `run2/qa-long-body-280.png`, `run2/run2-long-content-320.png`). |
| card-qa-3 nested ring | minor bug | **resolved** | Outer ring only on the outer link, inner only on the inner link and none on the inner button, both directions; a `div slot=title` wrapper still rings (P3, P3b; `run2/qa-nested-focus.png`). |
| card-qa-4 text cleared | minor bug | **resolved** (title, description) | Text node data, `textContent`, whitespace: rows follow; 2000 changes 54 ms; detached and reattached is right (P4, P4b, P4c; `run2-react19.txt` R5). The default slot is card-qa-16. |
| card-qa-5 recipe hijack | minor bug | **resolved** | With the documented scoped CSS, media, title text and empty area all follow the title link; description and body links are covered until `position: relative` (P5; `run2-edge2.txt` E7). Docs wording: card-qa-15. |
| card-qa-6 1 px variant shift | minor bug | **open, not fixed on purpose** | 360 x 366.375 outlined, 360 x 365.5 elevated, content at 25 vs 24 px (`run2-variant-shift.txt`). Designer call. |
| card-qa-7 bare `picture` | minor bug | **resolved** (AC reworded, docs give the img rule) | `run2-keys.txt` "media boxes": img, video and a page-sized picture are 358 x 201. |
| card-qa-8 boundary contrast | improvement | **open, designer call** | unchanged |
| card-qa-9 link outline | improvement | **resolved** | Title link outline none, card ring solid; one ring in `run2/qa-focus-*-outlined.png` (P5b). |
| card-qa-10 name repeated | improvement | **open** | waits for the VoiceOver listen |
| card-qa-11 wrapper before `li` | improvement | **resolved** | `li > div > ds-card` and deeper, `role=listitem > span`: no role, no name; moved out of the li later: article and name back (`run2-edge.txt` E6, E6b; P6, P6b). |
| card-qa-12 ring tokens | improvement | **resolved** | spec lists both (16 rows); provenance caveat in the finding. |
| card-qa-13 hover state | improvement | **open, designer call** | unchanged |
| card-qa-14 purple gradient | improvement | **open** | story art, A6 |

### What I looked at in the screenshots

- `visual-overview-light-desktop.png`, `-dark-desktop.png`, `-light-mobile.png`, `-dark-tablet.png` (the others of the nine are the same layout at their widths): radius, padding, media edge to edge and clipped, title and description colours as before; the elevated light card without media is still hard to tell from the page (card-qa-8); the amber-to-violet picture is still an A6 hit (card-qa-14). Nothing clipped at mobile; at 390 the two footer buttons stay on one row.
- `visual-playground-320.png`: the footer buttons wrap onto two rows, nothing clipped. The ghost "Compare plans" label is inset from the title's left edge by the Button's own padding (Button, not Card). `run2/run2-long-content-320.png`: title and the 40-character reference wrap inside the card, no sideways scroll.
- `run2/qa-focus-light-outlined.png`, `run2/qa-focus-dark-outlined.png`: one 3 px ring with the 3 px gap around the whole card, following the 16 px radius, not clipped; no second box around the link text any more (card-qa-9 fixed). `run2/qa-nested-focus.png`: one ring, on the inner card.
- `run2/qa-long-body-280.png`: the unbroken URL wraps over four lines inside the card, the long footer button label wraps inside its button.
- `run2/qa-forced-colors-dark.png` (and light): both variants keep a 1 px system border, the ring is the system highlight. `run2/qa-rtl-focus.png`: title right-aligned, first button on the right, ring intact. `run2/qa-text-spacing.png`: with 1.5 line height, 0.12em letter spacing, 0.16em word spacing and 2em paragraph spacing nothing is clipped or overlapping.

### New in this run

- **card-qa-15 (improvement):** the Long Content story still has the unbroken string in the description only, and the docs' sentence about `position: relative` names the body but not the description.
- **card-qa-16 (improvement):** an emptied body element keeps its row and gap (73 px against 89 px for a title-only card).

### Left for the designer

- **card-qa-6:** keep the 1 px border box in elevated (content identical in both variants) or leave the hairline difference, which is what Figma draws.
- **card-qa-8:** whether a stretched-link card's edge must reach 3:1 (today 1.1 to 1.7:1).
- **card-qa-13:** hover or pressed state for a clickable card.
- `visual-matrix`: the nine `visual-*.png` and the `run2/*.png` captures.
- `screen-reader`: VoiceOver (Safari and Chrome) on Clickable and In A List, listening for how often the title is spoken (card-qa-10); `card.sr.json` does not exist yet.

### Not checked

VoiceOver (Safari and Chrome), NVDA, Firefox, Safari rendering of `ElementInternals.role` with host `aria-labelledby`, real Windows High Contrast (Chromium's forced-colors emulation only), the live site, Figma (spec compared with the block copy only, and the two ring rows and `readAt` cannot be tied to a Figma read), touch devices, a card inside a shadow root, a React 18 consumer.

## Run 1 · 2026-11-09 · trigger build (QA of card-log-1, commit 7e02d5b, not pushed) · verdict fail

Independent QA of `ds-card` and the React `Card` (spec 0.2.0, Figma 366:6223). Two major bugs (card-qa-1, card-qa-2), five minor bugs and seven improvements. Layers 4 and 5 did not run. **VoiceOver was not started**: the caller asked for `not run`, so nothing spoke aloud and the screen was not taken.

### Layers

| Layer | Result |
|---|---|
| 1 Static | **pass**. `tsc --noEmit` for core and react clean; core vitest forced, 13 files 1085/1085 (Card 22); `figma/` vitest 71/71 (Code Connect parse + drift, Card mapped, 8 properties); `validate.mjs card` ok (spec, ac, 1 mini-log); changeset present. Root `bun run test`/`build` not run on purpose (they rebuild Storybook). Spec vs block: `behavior`, `a11y`, `content`, `events`, `specVersion`, `status`, `props` identical to `kindling-wip/blocks/card.yaml`; the spec carries two extra info flags (`padding-differs-by-layout-mode`, `width-is-360-only-on-canvas`) from the canvas read; `figma.readAt` 2026-11-09T20:34:56Z and `figma-properties.json` `recordedAt` 2026-11-09 (a date only), so no drift can be shown or ruled out by order; not compared with live Figma (the figma-desktop server did not connect). |
| 2 AX tree and behaviour | **fail**. `verify-card-browser.mjs` 39/39 and `verify-story-runtime.mjs` 197 entries, 0 failures; axe 0 violations on 9 stories x light/dark. Full tree from the root for all 9 stories (`ax-tree-all-stories.txt`): one focusable named node per control, nothing invalid; article named by the title repeats its heading by design (card-qa-10). Failures found beyond the battery: card-qa-1, 3, 4, 5, 7, 11. |
| 3 Visual, zoom, reflow | **fail** (card-qa-2). 9/9 captures with no overflow, no running animation under `reduced-motion`; 400 % (320 px at dpr 4), root font 200 %, text spacing override (1.4.12), RTL, forced colours light and dark all clean; every image looked at (see below). |
| 4 Screen reader (VoiceOver, Safari + Chrome) | **not run (the caller asked for it; no `card.sr.json` scenarios exist yet)** |
| 5 Live site | **not run (commit 7e02d5b is not pushed, so storybook-deploy has not run for it)** |

### What I looked at in the screenshots

- Overview light and dark, desktop / tablet / mobile: radius, 24 px (desktop) and 16 px (tablet, mobile) padding follow the layout mode, media edge to edge and clipped to the corners, title and description colours read well (12.5 and 6.5:1 light; 11.7 and 8.1:1 dark). The elevated light card without media is almost invisible on the page (card-qa-8). The ghost "Compare plans" button's text is inset from the title's left edge by the button's own padding (Button, not Card).
- `visual-playground-320.png`: footer buttons wrap onto two rows, nothing clipped. `visual-playground-zoom200.png` and `qa-zoom400.png`: no clipping, title and description wrap.
- `qa-focus-*`: the ring is 3 px with a 3 px gap, follows the 16 px radius, not clipped by the card's own `overflow: hidden`; 6.57:1 (light) and 10.81:1 (dark) against `background/default`; it also clears C25's `/subtle` and `/muted` backgrounds. The link keeps its own small outline inside the ring (card-qa-9).
- `qa-forced-colors-*` (Chromium forced-colors emulation, light and dark): both variants keep a 1 px system-colour border; the ring uses the system highlight.
- `qa-rtl-focus.png`: title right-aligned, first button on the right, ring intact; a press on the media follows the link.
- `qa-text-spacing.png`: with line height 1.5, letter spacing 0.12em, word spacing 0.16em and 2em paragraph spacing nothing is clipped or overlapping.

### Stretched link, as attacked

- Pressing the media or any part of the card outside the footer follows the title link: pass. Footer buttons stay clickable: pass. The **empty part of the footer row does not follow the link**: card-qa-1.
- A link in the description or body with the documented selector `ds-card a::after` takes over the whole card (last link in DOM order wins): card-qa-5. Tab order is title link, description link, body link, footer buttons (DOM order): pass.
- The card is not a tab stop in any story (Tab and Shift+Tab path in `keyboard-focus-paths.txt`), Enter on the focused link follows it, the ring appears for the title link only and is gone after Tab away.
- The ring is drawn by `focusin`/`focusout` + `:focus-visible` on a title link; a mouse press draws none. Nested cards ring twice: card-qa-3.

### Role, name, slots

- Standing alone: `article` named by the title (aria-labelledby set on the host). In `li` and `role=listitem`: no role and no name; card moved into an `li` after connecting loses the name correctly. A page `aria-label` / `aria-labelledby` / `role` is kept. Card without a title: unnamed article, no error. Empty title element: unnamed article.
- Image-only media, picture, video all fill the 16:9 box, except a bare `picture > img` (card-qa-7). A `video` with controls is covered by the stretched link in a clickable card (expected, documented).
- Dynamic slots: title added/removed, body added/removed, text node appended: update. Text cleared inside an existing element: stale (card-qa-4).

### React 19 (real bundle, `run1-react19.txt`)

`slot` attributes reach the DOM on children, `variant` prop reflects to the attribute and the border/shadow flip both ways, a conditionally rendered `media` appears and disappears, retitle updates the article name, a card in `li` has no role, `aria-label` kept under StrictMode, no console errors or warnings. The one defect is card-qa-4 (`{desc}` set to "").

### Not checked

VoiceOver (Safari and Chrome), NVDA, Firefox, Safari rendering of `ElementInternals.role` + host `aria-labelledby`, real Windows High Contrast (only Chromium's forced-colors emulation), live site, Figma (compared to the block copy only), touch devices. The Overview at 1440, 834 and 390 px is the designer's visual acceptance (`manual: visual-matrix`).

### For the designer

card-qa-6 (1 px shift between variants, which of the two to keep), card-qa-8 (the card boundary is 1.1 to 1.7:1 in every combination; whether a card counts as a component whose edge must reach 3:1), card-qa-13 (hover state for clickable cards) and the open `needsHumanReview` in the spec (the stretched-link CSS: documented recipe versus an `href` prop) are design calls, not builder bugs. Note that card-qa-5 and card-qa-9 change the documented CSS.

## 2026-12-28 · VoiceOver run

VoiceOver on macOS, driven by Guidepup (`verify-sr.mjs`), in Safari and Chrome on the designer's Mac.

- Pass in both browsers: "heading level 3 Kindling Pro", the description, "Upgrade button". Safari also names the article first ("Kindling Pro article"), so the title is heard twice, by design. Only the Playground was heard, not the clickable card.
- NVDA and Firefox: not run (platform).
