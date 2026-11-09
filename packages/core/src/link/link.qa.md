---
component: link
specVersion: 0.2.0
run: 2026-11-09T22:52:00Z
trigger: build
verdict: fail
automated:
  tests: 1219/1219
  axe: 0
  contrast: fail
  tokens: pass
  modes: pass
  devices: fail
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
  - C2
  - C13
  - C20
  - C22
  - C23
  - C24
  - C25
  - C27
  - C28
  - C31
artifacts:
  - packages/core/src/link/artifacts/ax-tree-all-stories.txt
  - packages/core/src/link/artifacts/qa-external-icon-orphan.png
  - packages/core/src/link/artifacts/qa-forced-colors-standalone-focus.png
  - packages/core/src/link/artifacts/qa-forced-colors.png
  - packages/core/src/link/artifacts/qa-inline-hover.png
  - packages/core/src/link/artifacts/qa-link-in-heading-focus.png
  - packages/core/src/link/artifacts/qa-link-in-table-cell.png
  - packages/core/src/link/artifacts/qa-reflow-inline-320-text200.png
  - packages/core/src/link/artifacts/qa-reflow-inline-320.png
  - packages/core/src/link/artifacts/qa-reflow-inline-640-text200.png
  - packages/core/src/link/artifacts/qa-reflow-standalone-320-text200.png
  - packages/core/src/link/artifacts/qa-reflow-standalone-320.png
  - packages/core/src/link/artifacts/qa-reflow-standalone-640-text200.png
  - packages/core/src/link/artifacts/qa-ring-clipped-card.png
  - packages/core/src/link/artifacts/qa-ring-overflow-hidden-edge.png
  - packages/core/src/link/artifacts/qa-rtl.png
  - packages/core/src/link/artifacts/qa-standalone-mixed-content.png
  - packages/core/src/link/artifacts/qa-text-spacing-inline.png
  - packages/core/src/link/artifacts/qa-touch-sticky-hover.png
  - packages/core/src/link/artifacts/qa-unbroken-url-in-box.png
  - packages/core/src/link/artifacts/qa-unbroken-url.png
  - packages/core/src/link/artifacts/qa-vertical.png
  - packages/core/src/link/artifacts/qa-whitespace-in-slot.png
  - packages/core/src/link/artifacts/qa-wrap-focus-dark.png
  - packages/core/src/link/artifacts/qa-wrap-focus-light.png
  - packages/core/src/link/artifacts/qa-wrap-focus-tight-leading.png
  - packages/core/src/link/artifacts/run1-l1.txt
  - packages/core/src/link/artifacts/run1-l2.txt
  - packages/core/src/link/artifacts/run1-l3.txt
  - packages/core/src/link/artifacts/run1-l4.txt
  - packages/core/src/link/artifacts/run1-l6.txt
  - packages/core/src/link/artifacts/run1-l7.txt
  - packages/core/src/link/artifacts/run1-l8.txt
  - packages/core/src/link/artifacts/run1-link-battery.txt
  - packages/core/src/link/artifacts/run1-react19.txt
  - packages/core/src/link/artifacts/run1-story-runtime.txt
  - packages/core/src/link/artifacts/run1-visual.txt
  - packages/core/src/link/artifacts/visual-overview-dark-desktop.png
  - packages/core/src/link/artifacts/visual-overview-dark-mobile.png
  - packages/core/src/link/artifacts/visual-overview-dark-tablet.png
  - packages/core/src/link/artifacts/visual-overview-light-desktop.png
  - packages/core/src/link/artifacts/visual-overview-light-mobile.png
  - packages/core/src/link/artifacts/visual-overview-light-tablet.png
  - packages/core/src/link/artifacts/visual-overview-reduced-motion.png
  - packages/core/src/link/artifacts/visual-playground-320.png
  - packages/core/src/link/artifacts/visual-playground-zoom200.png
  - packages/core/src/link/artifacts/visual-summary.json
  - packages/core/src/link/artifacts/qa-scripts/README.txt
  - packages/core/src/link/artifacts/qa-scripts/build.sh
  - packages/core/src/link/artifacts/qa-scripts/l1.mjs
  - packages/core/src/link/artifacts/qa-scripts/l2.mjs
  - packages/core/src/link/artifacts/qa-scripts/l2b.mjs
  - packages/core/src/link/artifacts/qa-scripts/l3.mjs
  - packages/core/src/link/artifacts/qa-scripts/l4.mjs
  - packages/core/src/link/artifacts/qa-scripts/l6.mjs
  - packages/core/src/link/artifacts/qa-scripts/l7.mjs
  - packages/core/src/link/artifacts/qa-scripts/l8.mjs
  - packages/core/src/link/artifacts/qa-scripts/lib.mjs
  - packages/core/src/link/artifacts/qa-scripts/react-entry.jsx
  - packages/core/src/link/artifacts/qa-scripts/react.mjs
findings:
  - id: "link-qa-1"
    type: "bug"
    severity: "major"
    category: "responsive"
    source: "AC link-rsp-1; SC 1.4.10 Reflow"
    link: "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html"
    where:
      story: "Inline"
      mode: "light and dark"
      device: "mobile"
      file: "packages/core/src/link/ds-link.ts:62"
    observed: "An unbroken string as the link text does not break and overflows its column. In a 280 px paragraph the link box is 804 px wide (a.getClientRects()[0].width, p.scrollWidth 804, computed overflow-wrap \"normal\" on the anchor, inherited from the page). With a 320 px viewport the document scrolls sideways by 540 px (documentElement.scrollWidth - clientWidth); the same fixture in a bare 280 px box spills past the box (qa-unbroken-url.png, qa-unbroken-url-in-box.png, run1-l2.txt C1 to C3). verify-link-browser.mjs reports PASS for this case only because it runs it in a 1400 px viewport, where 804 px fits and nothing scrolls (its own detail line shows {\"over\":0,\"w\":280,\"sw\":870}). The 320 px story sweep passes because no story holds an unbroken string."
    expected: "AC link-rsp-1: \"an unbroken string breaks rather than overflowing; nothing makes the page scroll sideways\"; SC 1.4.10 (no two-dimensional scrolling at 320 CSS px)."
    repro: "node packages/core/src/link/artifacts/qa-scripts/l2.mjs (C1, C2, C3), or in Storybook set the viewport to 320 px and put a 100-character URL with no spaces inside a <ds-link> in a paragraph."
    fix: "Give the anchor and the plain-text span `overflow-wrap: anywhere` (with `word-break: break-word` as the older spelling) in `a, .text`, so the link breaks by itself whatever the page set; `anywhere` also lowers the min-content width, which a standalone inline-flex link needs. Add to the battery the same fixture at 320 px (and at 1400 px with a wider string), asserting the paragraph scrollWidth equals its clientWidth."
    ac:
      - link-rsp-1
  - id: "link-qa-2"
    type: "bug"
    severity: "major"
    category: "a11y"
    source: "SC 1.4.3 Contrast (Minimum); 05 F10; DoD C23; AC link-a11y-2"
    link: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"
    where:
      story: "Overview"
      mode: "light and dark"
      device: "desktop"
      file: "packages/core/src/link/ds-link.ts:56"
    observed: "The link text (link/foreground/default = color/action/primary/default) is under 4.5:1 on three of the surfaces the system puts text on. Light, measured from the resolved tokens (run1-l7.txt, run1-l8.txt): background/subtle 4.35, background/muted 3.86, status/info/surface 4.38, success 4.41, warning 4.33, danger 4.31 (the Alert and Toast surfaces, where message links go). Dark: background/muted 4.49. On background/default it is 4.67 light and 7.68 dark, which is what the hand-off quoted (4.70 / 7.66) and what the battery and axe measure, because every story sits on the page. The hover colour and the focus ring pass everywhere (hover 5.43 or more, ring 5.43 or more, C25 holds). Inline links are underlined, so the cue is not colour alone, but the text itself is below the minimum on these surfaces."
    expected: "SC 1.4.3 text 4.5:1 on every surface it can sit on; 05 F10 lists foreground/* on default, subtle and muted, but action/primary/default as a text colour is not covered by any pairing rule, so no check ever looked. AC link-a11y-2 only says \"against the page\"."
    repro: "node packages/core/src/link/artifacts/qa-scripts/l7.mjs and l8.mjs (resolve the tokens and compute the ratio per surface)."
    fix: "A designer call, because the colour is a Figma token: darken color/action/primary/default (about 4.9:1 on background/default clears background/muted in light), or give links their own value on tinted surfaces (a link/foreground/default per surface, or the hover colour as the default). Then extend the token validation with the action/primary/default-as-text pairs on default, subtle, muted and the status surfaces, and add the pairs to the battery."
    ac:
      - link-a11y-2
    proposedAc: "link-a11y-6: given a link in light and dark, when it sits on background/default, /subtle, /muted and each status surface, then its text is at least 4.5:1 against that surface (alpha composited)."
  - id: "link-qa-3"
    type: "bug"
    severity: "minor"
    category: "visual"
    source: "AC link-bld-2; AC link-bld-4 (the slot accepts the link text)"
    where:
      story: "Standalone"
      mode: "light"
      device: "desktop"
      file: "packages/core/src/link/ds-link.ts:92"
    observed: "A standalone link whose text holds an inline element loses the spaces around it. <ds-link variant=\"standalone\" href=\"#s\">View <strong>all</strong> invoices</ds-link> draws \"Viewallinvoices\" (qa-standalone-mixed-content.png, first row): the anchor is `display: inline-flex`, so the slotted text runs and the <strong> become separate flex items and the white space at their edges is dropped (gap between the \"View\" run and <strong> measured 0 px; width 104 px against 111 px for the plain text; textContent is still \"View all invoices\", so the accessible name reads right and only sight is wrong). The same happens with <em> (\"View all <em>invoices</em>\" draws \"allinvoices\"). A <br> works. The inline variant (display: inline) is fine. The slot says it accepts text, so this is an edge, but a link with an emphasised word or a <code> in it is ordinary."
    expected: "The slotted content of a standalone link renders as it does in an inline one (a text run keeps its spaces). Spec slot default: \"text\"; typography strategy for standalone: the label style applied to the whole link text."
    repro: "node packages/core/src/link/artifacts/qa-scripts/l2.mjs (D1, D2)."
    fix: "Wrap the default slot in one element, `<span class=\"label\"><slot></slot></span>`, so the flex container sees two items (label and icon) and the label lays its own inline content out normally."
    ac:
      - link-bld-2
    proposedAc: "link-bld-7: given a standalone link whose text contains an inline element (<strong>, <em>, <code>), when it is rendered, then the spaces around the element are kept and the width equals the same text without the element, within the glyph widths."
  - id: "link-qa-4"
    type: "bug"
    severity: "minor"
    category: "visual"
    source: "AC link-bld-5 (the icon shows after the text); SC 1.4.10 Reflow (wrapping)"
    where:
      story: "External"
      mode: "light"
      device: "desktop"
      file: "packages/core/src/link/ds-link.ts:122"
    observed: "The external icon can wrap onto a line of its own, away from the last word of the link text. Inline external link in a paragraph, container 238 px wide: \"complete release notes\" ends one line and the icon sits alone at the start of the next, before \"before upgrading.\" (qa-external-icon-orphan.png; found in a 160 to 400 px width sweep, run1-l3.txt A1). In right-to-left text the icon is alone on its own line under the wrapped text (qa-rtl.png). `.icon` is an inline-flex box; a line may break between a text run and an atomic inline."
    expected: "The icon stays with the last word it follows: it never starts a line (AC link-bld-5, icon after the text; the Figma frame draws text and icon as one unit)."
    repro: "node packages/core/src/link/artifacts/qa-scripts/l3.mjs (A1), or an inline external link in a paragraph about 238 px wide."
    fix: "Glue the icon to the text before it: a word joiner (U+2060) as a text node between the default slot and `.icon` in the template, or put `white-space: nowrap` on a span that holds the last-word glue; check it in the External story at 238 px and in RTL."
    ac:
      - link-bld-5
  - id: "link-qa-5"
    type: "bug"
    severity: "minor"
    category: "ac"
    source: "AC link-bld-4 (\"renders its text as plain text and is not a link\"); AC link-a11y-3 (LinkText is for links)"
    where:
      story: "Playground"
      mode: "light and dark"
      device: "desktop"
      file: "packages/core/src/link/ds-link.ts:62"
    observed: "With no href the element is not a link in the tree (no link role, not focusable, Tab skips it), but it is painted as one: the plain span has `color: var(--_fg)`, so it is the link blue (rgb(33, 113, 204) light, rgb(122, 180, 254) dark), cursor auto, no underline. In running text that is blue text that looks like a link and is not one (the inline underline is the only thing that tells a link in text, and it is missing). In forced colours it takes LinkText (rgb(0, 0, 159) in the emulation), the colour users read as \"link\" (qa-forced-colors.png, \"not a link\"). run1-l1.txt D10, run1-l3.txt H1."
    expected: "AC link-bld-4: plain text. It should inherit the surrounding colour (and in forced colours the page text colour), so a missing href never reads as a link."
    repro: "node packages/core/src/link/artifacts/qa-scripts/l1.mjs (D10) and l3.mjs (H1); or <p>Go <ds-link>there</ds-link></p>."
    fix: "Style `.text` with `color: inherit` and leave the LinkText block to the anchor only (`font: inherit` stays). If the designer wants a visible \"link with no target\" state (a placeholder in a design tool), it should be a named state, not the fallback."
    ac:
      - link-bld-4
      - link-a11y-3
  - id: "link-qa-6"
    type: "improvement"
    category: "a11y"
    source: "SC 2.4.7 Focus Visible; 05 F13a (a ring 6 px outside the box)"
    where:
      story: "Inline"
      mode: "light and dark"
      device: "desktop"
      file: "packages/core/src/link/ds-link.ts:117"
    observed: "The ring is 3 px wide at a 3 px offset, so it reaches 6 px outside the text box on every side (computed \"3px + offset 3px\"). (a) In a container with `overflow: hidden` and no padding (a card body, a table cell, a clamped list item) the ring is cut flat on the clipped sides: qa-ring-clipped-card.png (left and top), qa-link-in-table-cell.png (an edge-to-edge standalone link in an overflow:hidden cell). (b) In running text at a line-height under about 1.5 the ring crosses the neighbouring lines (qa-wrap-focus-tight-leading.png, line-height 1.25: the ring edge strikes the descenders of the line above), and a word space (about 4 px) is narrower than the 6 px, so the ring touches the neighbouring words (qa-wrap-focus-light.png, \"your\", \"and\"). Chromium draws one merged outline that hugs every line of a wrapped link, which reads fine; box-decoration-break: clone has no visible effect on an outline."
    expected: "The ring is legible and not cut: 2.4.7 asks for a visible indicator, and a clipped one is only partly visible. This is F13a working as specified, so it is an improvement, not a bug."
    fix: "Document it in the Link page: leave 6 px of clearance around a link inside an overflow:hidden box, and in running text keep a line-height of 1.5 or more; consider a smaller offset for inline links only (a design ruling, because F13a says one ring system-wide)."
  - id: "link-qa-7"
    type: "improvement"
    category: "ux"
    source: "judgement"
    where:
      story: "Standalone"
      mode: "light"
      device: "mobile"
      file: "packages/core/src/link/ds-link.ts:84"
    observed: "There is no (hover: hover) guard. After a tap on a touch device a link that does not leave the page (an in-page # link, a download, an external link that opens a new tab) stays in :hover: the standalone link keeps its underline and the darker hover colour until the next tap elsewhere (a.matches(\":hover\") true 400 ms after the tap, text-decoration-line underline, color rgb(17, 90, 169); qa-touch-sticky-hover.png, run1-l3.txt F2). The inline link keeps the 2 px underline and darker colour likewise."
    expected: "Hover styling should be for a pointer that can hover; a tapped link should not look permanently hovered."
    fix: "Wrap the `a:hover` and the standalone `a:hover` rules in `@media (hover: hover)`; keep :focus-visible as it is."
  - id: "link-qa-8"
    type: "improvement"
    category: "drift"
    source: "block behaviour[2] \"visited and active keep browser defaults\"; spec flags[visited-active-browser-defaults] and needsHumanReview"
    where:
      story: "Overview"
      mode: "light and dark"
      device: "desktop"
      file: "packages/core/src/link/ds-link.ts:62"
    observed: "The block (and spec behavior[2], the AC link-bld-1 text \"visited and active have no style of their own\") says visited and active keep the browser defaults. The component sets `color: var(--_fg)` on the anchor with no :visited rule, and an author colour beats the browser purple, so a visited link looks exactly like an unvisited one, and :active has no style either. That is what the builder recorded as needsHumanReview; this run confirms it from the cascade and the code (headless Chromium does not record same-document visits, so no pixel check of a real visited link was possible). Nothing breaks: inline links are underlined, so the state is not colour alone."
    expected: "The designer picks between the two options already in needsHumanReview: one colour for visited (as built, then the block and the docs should say \"no visited style\"), or a link/foreground/visited token. As written the block and the build disagree."
    fix: "After the ruling: either reword block, spec and docs to \"no visited style\", or add the token and a :visited rule (checking contrast on the surfaces of link-qa-2)."
    drift:
      kind: "behaviour"
      figma: "08 · Spec behaviour: \"visited and active keep browser defaults\""
      code: "no :visited or :active rule, but the author colour overrides the browser visited colour, so visited and unvisited look the same"
      proposed: "Rule on needsHumanReview[0]; then change the block text to \"visited and active have no style\" (as built) or add link/foreground/visited, and say so in link.mdx"
      breaking: false
  - id: "link-qa-9"
    type: "improvement"
    category: "a11y"
    source: "judgement (SC 2.4.4 Link Purpose (In Context), 1.3.1 Info and Relationships)"
    where:
      story: "Playground"
      mode: "light"
      device: "desktop"
      file: "packages/core/src/link/ds-link.ts:190"
    observed: "ARIA attributes set on the host never reach the anchor, and there is no prop for them: <Link aria-label=\"Custom name\" href=\"#five\">Aria label</Link> keeps the accessible name \"Aria label\" in the accessibility tree (run1-react19.txt R4, R5). The same holds for aria-describedby and aria-current (a navigation link's current page), which the shadow boundary also blocks. The only way to give a link a name different from, or more than, its text is more text inside the slot."
    expected: "A link design system usually offers aria-current at least (navigation) and a way to disambiguate \"Read more\" links; with delegatesFocus the host attributes do nothing, which is easy to miss."
    fix: "Document the limit in the Link page, and consider a code-only `current` (aria-current) prop and passing aria-label to the anchor; not required by the spec or the ACs."
  - id: "link-qa-10"
    type: "improvement"
    category: "ux"
    source: "judgement"
    where:
      story: "Standalone"
      mode: "light"
      device: "desktop"
      file: "packages/core/src/link/ds-link.ts:90"
    observed: "Print: emulateMedia print gives the inline link its underline and the standalone link no underline, no URL, and the blue colour (a greyscale print shows a standalone link as plain text); `a[href]::after` content is none (run1-l3.txt G1)."
    expected: "A printed page usually shows where a link goes, and a link that is only recognisable by colour is lost on a black-and-white print."
    fix: "An optional @media print rule: underline standalone links and show the href after external ones (`a[href^=\"http\"]::after { content: \" (\" attr(href) \")\" }` through a part), or document that it is up to the page."
  - id: "link-qa-11"
    type: "improvement"
    category: "ux"
    source: "judgement; Card docs \"a clickable card is one link in the title, stretched over the card\""
    where:
      story: "Playground"
      mode: "light"
      device: "desktop"
      file: "packages/core/src/card/card.mdx:64"
    observed: "The Card recipe stretches a plain `a` with `a::after { position: absolute; inset: 0 }`. A <ds-link> in the title cannot take that CSS through the host: `ds-link::after` makes a box that does nothing when clicked (click in the far corner of the card: hash stays \"\"), whereas `ds-link::part(link)::after` works (hash becomes \"#stretched\"; run1-l6.txt)."
    expected: "The Link page or the Card recipe says which selector a ds-link needs, since a design-system user will reach for ds-link first."
    fix: "Add the `::part(link)::after` variant to the Card recipe and a line to link.mdx."
  - id: "link-qa-12"
    type: "improvement"
    category: "ac"
    source: "judgement; AC link-a11y-3, link-a11y-4, link-rsp-1; 08 §7"
    where:
      story: "Inline"
      mode: "light"
      device: "desktop"
      file: "apps/storybook/scripts/verify-link-browser.mjs:136"
    observed: "Coverage gaps that let link-qa-1 and link-qa-5 through. (1) battery line 136, the forced-colours check, ends in `|| forced.color.length > 0`, which is always true, so it can never fail. (2) the unbroken-URL check (line 124) runs at 1400 px, where an 804 px string fits. (3) no story or check for a link with no href, for white space in the slot, for a standalone link with an inline element, for RTL, or for an external link at a narrow width. (4) AC link-a11y-4 and the spec focus.ring say the ring follows each line \"(box-decoration-break: clone)\"; Chromium draws one merged outline around all the lines and clone does nothing to an outline (the builder noted this in the mini-log), so the AC names the wrong mechanism, though the visible result (a ring hugging every line) matches the intent. (5) There is no link.sr.json, so the screen-reader layer has no scenarios to run (Field has one)."
    expected: "A battery whose assertions can fail, run at the viewport the AC names, with a story for each state the spec defines (no href included)."
    fix: "Fix the forced-colours assertion (outline-color differs from the page, text is LinkText), run the unbroken fixture at 320 px, add a \"No href\" story and fixtures for the cases above, reword link-a11y-4 to \"the ring surrounds every line\", and add link.sr.json scenarios (Tab to an inline link, Tab to an external link: name once with \"(opens in a new tab)\", no href: nothing)."
---

# Link: QA report

## Run 1 · 2026-11-09 · trigger build (QA of link-log-1, commit b174569, nothing pushed) · verdict fail

**Run line.** Commit b174569 (the Link commit; HEAD is d9f08d4, which does not touch `packages/core/src/link`). The `storybook-static` already built from that code (`ds-link-B2hW3XBB.js` is newer than `ds-link.ts`) was served by QA on port 6116 with `npx http-server storybook-static -p 6116 -s`; Storybook, `bun run build` and the root `bun run test` were not run, as asked. Chromium only (Playwright). VoiceOver did not run (no Guidepup session was asked for, and no `link.sr.json` exists), so nothing spoke aloud and the screen was not taken.

**Verdict: fail.** 2 major and 3 minor bugs, 7 improvements (12 findings). The native-anchor behaviour holds in real Chromium: Tab and Shift+Tab, Enter and not Space, delegated focus, ctrl/cmd, shift and middle click, `href` changed, removed and added again, the external name, download, the icon slot, wrapping and the ring in a wrapped link, forced colours, reduced motion, React 19 with StrictMode. The two majors: an unbroken string as the text overflows its column and scrolls the page sideways at 320 px (the battery passes it only because it runs at 1400 px), and the link colour is under 4.5:1 on background/subtle, background/muted and the four status surfaces in light (4.31 to 4.41, and 3.86 on muted).

### Layers

| Layer | Result |
|---|---|
| 1 Static | **pass** with drift noted. `tsc --noEmit` clean for core and react. Core vitest 17 files 1219/1219 (link.test.ts 21), react vitest 4 files 14/14, figma vitest (Code Connect parse and drift) 88/88. `kindling-wip/tools/validate.mjs link`: spec, ac (16 criteria) and the mini-log (1 entry) valid. Spec against the block: `gen_link_spec.py` re-run into a scratch file gives the same spec as `link.spec.json` apart from `figma.readAt`, so it is a parse of `blocks/link.yaml`, not a hand edit. `figma-properties.json` has the Link set (node 403:8598, six properties) and `link.figma.ts` maps all of them but State. Figma itself was not read (the Figma MCP was not connected), so `figma.readAt` (2026-11-09T22:16:00Z) against the recording (2026-11-09, date only) could not be ordered: not checked. The root `bun run typecheck`, `build` and `test` were not run as asked (core and react were type-checked and tested directly). |
| 2 AX tree and behaviour | **fail** (link-qa-3, -5). `verify-link-browser.mjs` 25/25 and `verify-story-runtime.mjs` 232 entries 0 failures (STORYBOOK_URL=http://127.0.0.1:6116); axe 0 on all 6 stories, both modes (inside the battery). Full AX tree from the root for every story (`ax-tree-all-stories.txt`): one focusable named `link` per link with an href, no ancestor repeats a name, no `group`, nothing invalid; the external link is named "text (opens in a new tab)", the no-href one is only text. Tab / Shift+Tab path for every story (`run1-l4.txt`): the links in order, then out, no trap. |
| 3 Visual, zoom, reflow | **fail** (link-qa-1, -4). `verify-visual.mjs link` 9/9 clear: Overview x {light, dark} x {desktop, tablet, mobile}, Playground at 200 % (640 px at 2x) and 320 px, reduced motion with no running animation. I looked at every `visual-*.png`: the looks match the block (inline underlined with the icon outside the underline, standalone label style, the icon at 16 px), no clipping, no overlap. The failures are in the extra fixtures (unbroken string, the orphaned icon). Root font 200 % at 320 and 640 px: no sideways scroll in any story. |
| 4 Screen reader (VoiceOver, Safari + Chrome) | **not run (the caller asked for it not to run; no link.sr.json scenarios exist)**. NVDA and Firefox: not run (platform). |
| 5 Live site | **not run (commit b174569 is not pushed, so storybook-deploy has not run for it)** |

### What was attacked and what held

| Area | Result |
|---|---|
| Tab, Shift+Tab, click focus | holds: Tab lands on `ds-link > a`, a no-href link is skipped, Shift+Tab mirrors, `host.focus()` lands on the anchor; a mouse press draws no ring (outline none). (A press on a `#` link blurs when the target is not focusable: native behaviour, not the component; with `preventDefault` focus stays.) |
| Enter and Space | holds: Enter follows (hash changes), Space does not; in React, Enter fires `onClick`, Space does not. |
| Modifier and middle click | holds: meta-click, shift-click and middle-click open a new page (ctrl-click is the context menu on macOS); the anchor is a real draggable `<a href>`, so "Open Link in New Tab" and drag are the browser's. The native context menu itself is not drivable headless. |
| hrefs | `#hash`, `/relative`, `relative.html`, absolute, `mailto:`, `tel:`, `data:`, `?q` pass through untouched; `javascript:` runs on click as on any `<a>` (a page-level concern, not guarded by the component); `"  #spaces  "` resolves; `""` is not a link. |
| href changed, removed, added | the anchor follows the property; removing it while focused drops focus to the body (as a native anchor does) and the next Tab continues from the same place (lands on the next control); adding it back restores the link (run1-l1.txt D1 to D7). |
| target, rel, download | `external` gives `target=_blank rel=noopener`; `download` empty and named, with and without `external`; host target/rel are not forwarded. No `noreferrer` (judgement: the referrer goes to the target site). |
| Slot content | text selection and double click work on the light DOM; `selection.toString()` of a paragraph with an external link does not include the hidden words; `window.find("opens in a new tab")` does find the hidden words in the shadow (a Ctrl+F hit with no visible mark: noted, not rated). The hidden span is zero size, takes no room and adds no overflow. White space and new lines inside the slot are underlined and ringed as in a native anchor (not a component matter). |
| Inherited text | letter-spacing, small-caps, uppercase, word-spacing, italic/bold, serif, 11 px and 28 px, a heading and a 12 px paragraph: all inherited (`font: inherit`). In a table cell, a flex row (the host is blockified as a flex item), RTL (the icon follows on the correct side; the arrow of a slotted `arrow-right` does not mirror, which is the icon's own matter), vertical writing mode (underline, ring and icon follow the writing mode). |
| Underline and hover | inline underline 1 px, 3 px off, 2 px on hover; hovering changes no box (every line rect identical before and after); the icon is not underlined; inline link vs body text is 2.68:1 light and 1.91:1 dark, so the underline is the cue (1.4.1) and it has 4.67:1 and 7.68:1 against the page. |
| Colour | rest and hover resolve to the tokens in both modes; ring 6.57:1 light and 10.81:1 dark against the page and 5.43:1 or more on subtle and muted (C25 holds). Rest text under 4.5:1 on some surfaces: link-qa-2. |
| Forced colours | text and icon take LinkText, the inline underline stays, the ring takes Highlight (Chromium emulation: rgba(5, 0, 73, 0.8)); the plain-text span takes LinkText too: link-qa-5. |
| Reduced motion | transition-property colour, duration 0 s, no animation running. |
| Touch | sticky :hover after a tap: link-qa-7. A standalone link is 24 px at md and sm. |
| Print | link-qa-10. |
| Zoom and text | 320 px, 640 px with root font 200 %, text spacing (line-height 1.5, letter 0.12em, word 0.16em): nothing clipped, no horizontal scroll (the unbroken string aside, link-qa-1). |
| Slot and external toggling | an icon in the `icon` slot shows, is replaced by the external icon when `external` is set, comes back when it is cleared, disappears when removed and reappears when added; `external-label` empty or blank falls back to the English words, a custom one is used. |
| React 19 | `Link` with children, `href`, `variant`, `size`, `external`, `externalLabel`, `download`, `className`, `style`, data attributes; `href` changed, emptied, set to undefined and set again; a child `Icon slot="icon"` added and removed; element children; plain and StrictMode: no console errors or warnings. `onClick` passes through `createComponent` as a React synthetic event on the host (once per click, `preventDefault` stops the navigation; `e.nativeEvent.composedPath()[0]` is the inner slot or anchor, `e.target` is the `ds-link`). `aria-label` on the host is not forwarded: link-qa-9. |
| Code Connect | Tier 1 passes (figma vitest 88/88); `link.figma.ts` maps Label, Variant, Size, Icon and Glyph and names State as unmapped; the snippet has `href="/invoices"` and no `external`. |
| AI look | Overview checked against 01 §4: no hits. |

### Findings

- **link-qa-1** (bug, major, responsive): An unbroken string as the link text overflows its column and scrolls the page sideways at 320 px.
- **link-qa-2** (bug, major, a11y): Link text is under 4.5:1 on background/subtle, /muted and the four status surfaces (light 3.86 to 4.41; dark muted 4.49).
- **link-qa-3** (bug, minor, visual): A standalone link with an inline element in its text loses the spaces around it ("Viewallinvoices").
- **link-qa-4** (bug, minor, visual): The external icon can wrap onto a line of its own, away from the last word.
- **link-qa-5** (bug, minor, ac): No href: the text is painted as a link (link colour, LinkText in forced colours) though it is plain text and not a link.
- **link-qa-6** (improvement, a11y): The 6 px ring is clipped by overflow:hidden parents and crosses neighbouring words and lines at tight leading.
- **link-qa-7** (improvement, ux): No (hover: hover) guard: a tapped link stays hovered on touch.
- **link-qa-8** (improvement, drift): Visited and active: the block says browser defaults, the build keeps one colour (open ruling).
- **link-qa-9** (improvement, a11y): aria-label, aria-describedby and aria-current on the host never reach the anchor.
- **link-qa-10** (improvement, ux): Print: standalone links have no underline and no URL is shown.
- **link-qa-11** (improvement, ux): A ds-link needs `::part(link)::after` for the Card stretched-link recipe; the recipe shows only `a`.
- **link-qa-12** (improvement, ac): Battery and AC gaps: an always-true forced-colours assertion, the unbroken fixture at 1400 px, missing stories and sr scenarios, AC names the wrong mechanism.

The evidence, expected behaviour, repro and fix for each are in the front matter above.

### For the designer

1. link-qa-2: the link colour is a Figma token (color/action/primary/default). On background/subtle (4.35 light), background/muted (3.86 light, 4.49 dark) and the Alert and Toast surfaces (4.31 to 4.41 light) it is under 4.5:1; on the page it is 4.67. Darken it, give links a value on tinted surfaces, or accept it and keep links off those surfaces? The hand-off numbers (4.70 / 7.66) were against the page only.
2. link-qa-8: visited and active. One colour for all (as built; the block text then changes) or a `link/foreground/visited` token? (This is the open needsHumanReview.)
3. link-qa-5: should an href-less Link ever look like a link? Built: it does (link colour, no underline). Proposed: plain text.
4. link-qa-6: leave the F13a ring as it is on inline links (6 px out, so it touches neighbouring words), or give inline links a smaller offset?
5. Visual acceptance of the matrix (`artifacts/visual-overview-*.png`) stays with you (DoD C36). Looking at them: the inline link is underlined with the external icon outside the underline, the standalone links read as the label style with no underline at rest (as the spec says; the Figma canvas draws no underline at all, needsHumanReview[1] is still open), light and dark both read well, and nothing clips at 390 px.

### What was not checked

Safari, Firefox and WebKit (only Chromium is installed here; delegatesFocus, the slotted text decoration, `box-decoration-break` and forced colours on Windows were not checked in them); VoiceOver, NVDA and JAWS (what is spoken for the external link and for "visited", and whether the hidden words are read once); the live deployed site; Figma itself (the Figma MCP was not connected); a real :visited colour (headless Chromium does not record same-document visits); real Windows High Contrast (the Chromium emulation maps Highlight to a dark blue); the browser's native link context menu and drag preview; IME and RTL keyboard handling beyond layout.
