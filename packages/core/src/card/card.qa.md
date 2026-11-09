---
component: card
specVersion: 0.2.0
run: 2026-11-09T21:05:00Z
trigger: build
verdict: fail
automated:
  tests: 1085/1085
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
    observed: 'The footer row is a full-width block raised above the stretched link (`.footer { position: relative; z-index: 1 }`), so the empty part of the row is a dead zone: elementFromPoint right of the single "Compare" button returns `ds-card#c > div.footer`, and a click there does not follow the link (hash stays empty). Measured in a 360 px card: footer row 310x32 px, button 107x32 px, so about two thirds of the row is inert; the 8 px gap between two footer buttons is inert too. The battery click at "the empty part of the content, to the right of the footer button" lands in the 24 px card padding, not in the footer row, so it does not see this.'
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
    observed: 'Only the title and the description get `overflow-wrap: anywhere`; the body (default slot) does not. (a) In a 280 px wide block container, a body with one unbroken 113-character URL runs 694 px past the card edge (text right edge 1030 px, card right edge 336 px) and `.root { overflow: hidden }` clips it silently: content is lost, no scrollbar (qa-long-body-280.png shows "https://example.com/a/very/long/p" cut off). (b) In a `display: flex` or `grid-template-columns: 1fr 1fr` container 600 px wide, the card with that body grows to 757 px (min-width: auto), pushes past its container and squeezes its neighbour to 63 px; with `repeat(auto-fit, minmax(0, 1fr))` the card stays 292 px and the text is clipped again (run1-edge.txt E4). The Long Content story puts the unbroken string in the description, which is why the battery passes.'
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
    observed: "With a card inside another card (outer body holds an inner `ds-card` whose title has the stretched link), Tab to the inner link draws the ring on both cards: outer ring solid and inner ring solid (qa-nested-focus.png). `onFocusChange` uses `this.querySelector(\":focus-visible\")` and checks only `closest('[slot=\"title\"]')`, which also matches a title slot of a descendant card. Nesting is not in the spec, so this is an edge case."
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
    observed: 'Rows are re-read only on `slotchange`, which fires when nodes are added or removed, not when the text inside an already-slotted element changes. Clearing the text of the title or of the description leaves the row displayed (header `flex`, title `block`, a 16 px gap row is kept: card height 86 px instead of 70 px). The same happens with real React 19: `<p slot="description">{desc}</p>` with `desc` set to "" leaves `.description` at `display: block` (run1-react19.txt R5). Removing the element works (title removed -> row `none`, `aria-labelledby` removed).'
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
    observed: 'The documented recipe `ds-card a::after { content: ""; position: absolute; inset: 0 }` (card.mdx, and `.stretch a::after` in the Clickable story) stretches every link in the card, not only the one in the title. With a link in the description and one in the body, pressing the media or the title text follows the LAST link in DOM order (`#body-link`), not the title link (run1-edge2.txt E7: media, title text and empty area all gave `#body-link`). The docs do say to give other controls `position: relative`, but a silent hijack of the whole card by a link in the description is the failure mode, and a link in the description is not covered by that sentence.'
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
    observed: "Elevated sets `border-width: 0`, outlined has a 1 px border, so the two variants are not laid out the same: in a 360 px box the title and the buttons start at x = 25 px (outlined) and 24 px (elevated), the media is 358 px wide (outlined) and 360 px (elevated), the card is 366.4 px and 365.5 px tall (run1-variant-shift.txt). Switching `variant` moves the content by 1 px; two cards side by side differ by under a pixel in height."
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
    observed: 'A bare `<picture slot="media"><img src=...></picture>` is not covered: `::slotted(*)` sizes the `picture`, but the `img` inside it keeps its natural size (640x480 in a 358x201 box, run1-keys.txt "media boxes"), so the box shows the top-left corner of the file, no `object-fit: cover`. The docs say the page must size that `img` itself, and the battery only passes because its fixture puts `width:100%;height:100%;object-fit:cover` on the img.'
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
    observed: 'The card boundary is well under 3:1 in both variants. Outlined: `card/border` #e2e5e8 on #f9fafb = 1.21:1 in light; #42454a on the card #2e3134 = 1.36:1 (1.71:1 on the page #1e1f22) in dark. Elevated has no border and in light `card/background` (`background/raised`) is the same #f9fafb as the page, so the surface is told apart only by the `elevation/2` shadow (#00000014, about 1.1:1 at its darkest edge): in the "without media" elevated card the shape is barely discernible (visual-overview-light-desktop.png). Elevated dark: card #2e3134 on #1e1f22 = 1.26:1. Title, description and the buttons inside do identify the card, and the focus ring (6.57:1 light, 10.81:1 dark) shows its extent while a link is focused. For a stretched-link card the whole surface is the target, and nothing but 1.2:1 shows where it ends.'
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
    observed: "In the Clickable story the keyboard-focused title link shows the browser's own outline around \"Kindling Pro\" in addition to the card ring (qa-focus-dark-outlined.png: a white box around the title inside the blue ring; qa-focus-light-outlined.png the same in dark blue). The recipe only sets `color: inherit; text-decoration: none`."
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
    observed: 'By design the article is named by its title, so the full tree repeats the name: Playground article "Kindling Pro" > heading "Kindling Pro"; Clickable article "Kindling Pro" > heading "Kindling Pro" > link "Kindling Pro" (ax-tree-all-stories.txt, `repeatedByAncestor` lists it for 8 of 9 stories). Unlike the Field duplicate "group", this is what card-a11y-1 asks for, and aria-labelledby is a common pattern; whether VoiceOver says the title three times when reading into a clickable card is not known because the VoiceOver layer did not run.'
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
    observed: The "inside a list item" test looks at the direct parent only. `<li><ds-card>` and `<div role=listitem><ds-card>` give no role (correct), but `<li><div class="wrapper"><ds-card>` is an `article "li > div"` inside the listitem (run1-edge.txt E6). A wrapper div between the item and the card is common in real markup and in React.
    expected: 'card-a11y-1: "a card inside a list item has no role of its own".'
    fix: Use the nearest ancestor that is `li`, `[role=listitem]` or another `ds-card`, stopping at a landmark or list; or document that the card must be the direct child.
  - id: card-qa-12
    type: improvement
    category: rule
    source: AGENTS.md R1b; 05 F13a; C25
    where:
      file: packages/core/src/card/card.spec.json
    observed: The card draws a focus ring with `--ds-color-action-primary-focus` and `--ds-size-border-focus` (ds-card.ts:80-81), but card.spec.json `tokens` lists neither (15 tokens, none for the ring), so the spec is not a complete account of what the component consumes and the token validation cannot see them.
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
    observed: "A clickable card has no hover or pressed state: the only cue is the link's pointer cursor (run1-keys.txt). The stretched link also makes the description and body text unselectable by mouse."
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
    observed: "The placeholder picture in the stories is an amber to violet (#d97706 to #7c3aed) gradient, one A6 hit (purple gradient) in the Overview. It is story art, not a token or the component."
    expected: "01 A6: gradients only when the brand owns one; stories use real content (C15)."
    fix: Use a neutral or product-UI picture for the stories.
---

# Card: QA report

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
