## 2026-12-28 · v0.2.5 · Heard by VoiceOver

<!-- {"id":"button-log-11","date":"2026-12-28","version":"0.2.5","type":"docs","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"8:1054","stories":[],"answers":[{"entry":"button-log-10","answer":"Heard by VoiceOver in Safari and Chrome on 2026-12-28."}],"decisions":[],"open":["NVDA not run"]} -->

**What changed.** Nothing in the component; its VoiceOver scenario file was corrected. Pass 2/2 in both browsers: "Save changes button", and disabled "Save changes dimmed button", reached with Tab. The first run failed because the scenario pressed Tab once too often and left the page; the scenario was corrected, the component was not changed.

**Why.** The designer asked for the missing VoiceOver tests.

## 2026-12-24 · v0.2.5 · VoiceOver scenario written

<!-- {"id":"button-log-10","date":"2026-12-24","version":"0.2.5","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"8:1054","stories":[],"answers":[{"entry":"button-log-9","answer":"Added button.sr.json, a VoiceOver scenario written from the roles and names the component exposes, so the next Mac session covers it. Nothing in the component changed."}],"decisions":[],"open":["VoiceOver run on the Mac to calibrate the phrases"]} -->

**What changed.** Added button.sr.json, a VoiceOver scenario written from the roles and names the component exposes, so the next Mac session covers it. Nothing in the component changed.

**Why.** Close the findings that need no design call.

## 2026-12-23 · v0.2.5 · QA run after aria-refs forwarding: pass-with-improvements

<!-- {"id": "button-log-9", "date": "2026-12-23", "version": "0.2.5", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "pass-with-improvements", "breaking": false, "figma": "8:1054", "stories": [], "decisions": [], "open": ["button-qa-7: the AriaRefs contract added in button-log-8 has no AC, test or spec mention for Button", "Screen reader (Guidepup) and live-site smoke not run in this environment", "button-qa-3, qa-4, qa-6 stay open"]} -->

**What changed.** QA re-run for button-log-8. Everything passes (143 unit tests, 85 browser checks, axe 0, 286 story-runtime entries, visual matrix 9/9 clear); the forwarding works in real Chromium. One new improvement: the contract is unguarded.

**QA.** pass-with-improvements, see `button.qa.md`.

---

## 2026-11-26 · v0.2.5 · Button: forwards ariaDescribedByElements and ariaLabelledByElements to its native element

<!-- {"id": "button-log-8", "date": "2026-11-26", "version": "0.2.5", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "8:1054", "stories": [], "decisions": [{"kind": "rule", "status": "accepted", "summary": "The host takes ariaDescribedByElements and ariaLabelledByElements and forwards them to its native element, next to the description or label the control already gives itself, through one shared mixin on every ds-* control (Cowork, 2026-11-10; the Tooltip's tier 2)"}], "open": ["QA pending"]} -->

**What changed.** The host has `ariaDescribedByElements` and `ariaLabelledByElements` (the shared `AriaRefs` mixin, `internal/aria-refs.ts`) and hands them to its native element, next to its own description or label; where the browser has no element reflection the text is mirrored as `aria-description` or `aria-label`. Nothing is visible and no existing attribute or prop changed.

**Why.** A `<ds-tooltip>` cannot point `aria-describedby` into a shadow root; Cowork ruled on 2026-11-10 that every `ds-*` control gets the same contract, not only Button.

**Look at.** The Tooltip's Overview story; the Tooltip's tests for this control.

**QA.** Not run yet.

## 2026-09-21 · v0.2.4 · Slotted and spinner icons take the button's foreground colour

<!-- {"id":"button-log-7","date":"2026-09-21","version":"0.2.4","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"8:1054","stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"Figma is the reference: every icon glyph in the Button set is bound to button/foreground/<variant>/<state>, the same token as the label, so the code was wrong and the design right; no new token"},{"kind":"tradeoff","status":"unreviewed","summary":"the fix resets --ds-icon-foreground-default to currentColor on the leading and trailing slot wrappers, in one rule with the spinner, rather than restyling ::slotted(ds-icon): custom properties inherit along the flat tree so a slotted ds-icon picks it up, and a plain <svg stroke=currentColor> keeps working"},{"kind":"tradeoff","status":"accepted","summary":"the slotted-icon colour is proven in Chromium only (verify-button-browser.mjs section 2b, 5 variants x 6 states x 2 modes); happy-dom inherits a slotted node from its light-DOM parent, not its slot, so the unit suite proves the spinner's computed colour and the wiring of the rule, not the slotted case"}],"open":["button.spec.json has no colour rows for the leading and trailing parts (the icons), so the spec cannot express what Figma binds; not hand-added, left for the next Read pass"]} -->

**What changed.** A `<ds-icon>` slotted into `leading` or `trailing` now renders in the button's label colour, in every variant and state, light and dark. Before, it rendered in `icon/foreground/default`: dark on the blue primary fill while the label was light.

**Why.** `ds-icon` colours itself with `--ds-icon-foreground-default`, which `tokens.css` defines on `:root`, so a slotted icon never reached `currentColor`. `ds-button` overrode it only for the spinner. The override now covers `[part='leading']` and `[part='trailing']` as well, in the same rule as `ds-icon.spinner`.

**Look at.** Storybook › Atoms › Button › *With Both Icons*, primary, light and dark.

**Decisions I made.** See the `decisions` array. Figma is the reference; the mechanism and the where-it-is-proven split are mine and *unreviewed*.

**Tokens.** None added or renamed.

**QA.** pass-with-improvements, unchanged. Chromium: the new check compares the computed colour and the drawn stroke of every icon with the inner button's colour across 5 variants × 6 states × 2 modes, 10/10; with the new selectors removed all 10 fail and the rest of the battery is unaffected. Unit: 272 tests, the new ones mutation-tested (spinner rule dropped, slot-wrapper rule dropped). No other component slots a `ds-icon`; Select's chevron is its own internal icon on `select/icon/*` on purpose.

**Open.** `button.spec.json` has no colour rows for the leading and trailing parts; record for the next Read pass, not hand-added.

---

## 2026-09-20 · v0.2.3 · Spec gains `figma.readAt` (backfilled)

<!-- {"id":"button-log-6","date":"2026-09-20","version":"0.2.3","type":"spec","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"8:1054","stories":[],"decisions":[{"kind":"tradeoff","status":"unreviewed","summary":"button.spec.json gains figma.readAt = 2026-09-19T21:16:57Z, backfilled from the commit that last touched button.spec.json (2026-09-19), because no Figma read time was ever captured for it; the Code Connect drift test now compares it with figma-properties.json's recordedAt (kickoff-log-14)"}],"open":[]} -->

**What changed.** `button.spec.json` carries `figma.readAt`, the time the component was last read from Figma. Nothing else in the spec, and no component file, changed; the version stays 0.2.3.

**Why.** The Code Connect drift test fails when `figma-properties.json` was recorded before a spec was read from Figma (`kickoff-log-14`). Specs had no timestamp of their own. The value is backfilled from the commit that last touched button.spec.json (2026-09-19), not from a captured read time; from the next Read it is written by the skill.

**Look at.** `figma/tests/drift.ts` `checkRecordingFresh`.

**Decisions I made.** The backfill source is mine and *unreviewed*.

**QA.** Unchanged. `@ds/figma` tests green; the spec validates against `component-spec.schema.json`.

**Open.** Nothing.

---

## 2026-09-19 · v0.2.3 · Code Connect v2 template: Label, Leading and Trailing now map (W15)

<!-- {"id":"button-log-5","date":"2026-09-19","version":"0.2.3","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"8:1054","stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"Code Connect moves from v1 (figma.connect, parsed against the React source) to v2 templates (a script Figma runs against the instance); the designer chose v2 over pinning the deprecated major, and Tier 1 only -- this plan has no Dev/Full seat, so publish --dry-run cannot be wired"},{"kind":"rule","status":"accepted","summary":"Label maps to children (W15) instead of the hard-coded string, and Leading / Trailing map through Icon's metadata.props.name instead of hard-coding plus / arrow-right; State stays unmapped on purpose and the file's header says so"},{"kind":"tradeoff","status":"unreviewed","summary":"when a Leading / Trailing swap cannot be resolved, or its boolean is off, the snippet emits neither the icon nor the leadingIcon / trailingIcon prop: no hard-coded fallback, at the cost that an unresolvable swap silently disappears from the snippet"},{"kind":"taste","status":"unreviewed","summary":"the snippet is one line when there is no icon and one child per line when there is; variant and size are always written, even at their defaults, as v1's example did; tagged with figma.tsx rather than figma.code so Dev Mode can highlight it as TSX"}],"open":["Dev Mode rendering of the snippet is not verifiable on this plan (no Dev/Full seat), the getInstanceSwap -> Icon executeTemplate() -> metadata.props.name chain especially; a forker with a seat is the one who can confirm it","Figma's Size default still reads Small in the recorded properties (defaultVariant 8:2) while the spec says md -- Alfredo is switching it; then drop the note on props[size]","Alfredo is redrawing the no-icon Figma variants to match the 28 px reservation; RTL icon order stays unreviewed; the manual passes (VoiceOver/NVDA, tablet/mobile matrix, 200% zoom) stay with the designer"]} -->

**What changed.** `figma/code-connect/button.figma.ts` is now a Code Connect v2 template. Every Figma property is mapped except `State`, which is left out on purpose and said so in the file: `Label` becomes the button's children, `Variant` and `Size` become `variant` and `size` (Small / Medium / Large to `sm` / `md` / `lg`), the two booleans become `leadingIcon` / `trailingIcon`, and the `Leading` / `Trailing` icon swaps become `<Icon slot="leading" name="…" />` with the name read from whichever Icon the designer swapped in. The old file hard-coded the label as "Save changes" and the icons as `plus` and `arrow-right`, so a designer who changed either saw the same snippet.

**Why.** W15: text properties map to children, instance swaps map to slots. Both were missing. The v1 format is also a deprecated major of a tool a fork would be pinned to, and a v1 dry-run over these files exits 0 having parsed nothing (`button-qa-4`, reworded).

**Look at.** `figma/code-connect/button.figma.ts` and `figma/code-connect/README.md`. There is nothing to see in Storybook; the snippet appears in Figma Dev Mode, which needs a Dev or Full seat this plan does not have, so it has not been seen there.

**Decisions I made.** See the `decisions` array. The v2 choice, Tier 1 only, `Label` to children and the swap mapping are the designer's; the fallback behaviour and the snippet layout are mine and *unreviewed*.

**Tokens.** None.

**QA.** pass-with-improvements, unchanged from the last run (`button-qa-4` reworded, not closed). Covered now by the `figma` CI job: `figma connect parse` finds one connection per component with a spec, and a drift test runs the template against the recorded Figma properties, `button.spec.json` and 03 N8a. The drift test is mutation-tested: a hard-coded label, hard-coded icons, a mistyped property name, a dropped Size value, an unmapped Trailing icon, a newly mapped `State` and an invented prop each fail it.

**Open.** See the `open` array. Dev Mode verification is *not verifiable on this plan*, which is different from pending.

---

## 2026-09-19 · v0.2.2 · Hit-area extender written mobile-first

<!-- {"id":"button-log-4","date":"2026-09-19","version":"0.2.2","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"8:1054","stories":["Playground","Overview"],"decisions":[{"kind":"rule","status":"accepted","summary":"the hit-area extender is written mobile-first (10 D1, the designer's ruling): ::after is in the base and one @media (min-width: 1280px) block removes it with content: none, replacing @media (max-width: 1279.98px) that added it; the same breakpoint, expressed the way the token build now emits Layout tokens (kindling#2)"},{"kind":"tradeoff","status":"accepted","summary":"content: none rather than a zero inset in the desktop block, so no ::after box exists at desktop at all -- the browser check reads its computed height as auto there, as before; the Device-toolbar limitation (button-qa-3) is unchanged and was re-checked: forcing data-device at 800 px still leaves the extender on and at 1400 px still leaves it off"}],"open":["Figma's Size default is still Small (defaultVariant 8:2) while the block and this spec say md -- Alfredo is switching it with Set as default variant; then drop the note on props[size]","Code Connect dry-run needs @figma/code-connect as a devDependency, and Button's figmaProperty names were taken from the spec and never checked against the live file","Alfredo is redrawing the no-icon Figma variants to match the 28 px reservation; RTL icon order stays unreviewed; the manual passes (VoiceOver/NVDA, tablet/mobile matrix, 200% zoom) stay with the designer"]} -->

**What changed.** The F28 hit-area extender in `ds-button.ts` was an addition inside `@media (max-width: 1279.98px)`. It is now the base rule (`button::after` with the transparent inset) and a single `@media (min-width: 1280px)` block removes it (`content: none`). Resolved behaviour is the same at every integer width: `sm` 32 and `md` 40 are hittable to 44 below 1280 px, `lg` is never extended, nothing is extended from 1280 px. The `button-rsp-2` unit tests were rewritten for the new shape (base rule at brace depth 0, exactly one `min-width: 1280px` undo that follows it, no `max-width` media query anywhere), and the real-browser hit-area check gained the two widths either side of the boundary, 1279 and 1280 px.

**Why.** `10` D1 says component CSS is mobile-first. While fixing the token generator (kindling#2, `kickoff-log-11`) the same violation showed up here: an addition at narrow widths instead of a mobile base with a `min-width` undo. It was approved code an hour earlier; that is not a reason to leave a known violation in it.

**Look at.** Storybook › Atoms › Button › *Playground*, sm and md, with the window narrower and wider than 1280 px: the visual size never changes; the hit area does (inspect the `button::after` box). The Device toolbar still does not toggle it (`button-qa-3`, unchanged and re-checked: forced `data-device` at 800 px keeps it, at 1400 px keeps it off).

**Decisions I made.** See the `decisions` array. Both are the designer's ruling or a direct consequence of it.

**Tokens.** None added or renamed.

**QA.** pass-with-improvements — 135/135 Button unit tests (148/148 in `@ds/core`), 74/74 real-browser checks. Mutation-tested: the old `max-width` form, the undo block removed, the undo placed before the base rule, the undo at 1200 px, and the extender moved inside a media query each fail the unit suite (4, 2, 1, 3 and 2 tests).

**Open.** Unchanged from `button-log-3`; see the `open` array.

---

## 2026-09-19 · v0.2.1 · Review pass: loading keeps its width, browser checks move into the repo, spec wording corrected

<!-- {"id":"button-log-3","date":"2026-09-19","version":"0.2.1","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"8:1054","stories":["Loading","Disabled Loading","Playground","Overview"],"decisions":[{"kind":"tradeoff","status":"accepted","summary":"loading keeps the button's width (button-qa-2, the designer's call): an idle button with no leading icon reserves the spinner's box -- (size/icon/<size> + gap) / 2 as margin-inline on each side of the label, derived from --_ico and --_gap, no literal length -- so the spinner prepended on click lands in space that is already there; the cost is that a no-icon button is 28 px wider at md than Figma draws it (14 px more padding per side), paid once and visible only as slightly roomier padding"},{"kind":"taste","status":"unreviewed","summary":"the reserved space is split evenly across both sides of the label rather than held on the left, so an idle no-icon button keeps its label centred; the alternative (a hidden leading placeholder) would have looked off-centre"},{"kind":"tradeoff","status":"accepted","summary":"type=submit/reset still relay through closest('form') rather than form association (upheld) -- form association would honour a disabled attribute and make the button unfocusable, breaking R8; recorded costs: it does not cross a shadow boundary and does not honour the form= attribute"},{"kind":"rule","status":"accepted","summary":"public parts (root, label, leading, trailing) stay a ::part()/named-slot surface of one element, not four sub-components (upheld); 03 N9, 07 P-a/P-d and the glossary were reworded in kickoff 0.1.10 to say so"},{"kind":"tradeoff","status":"accepted","summary":"the hit-area extender covers sm and md (40 < 44), not only sm; the spec's targetSize note was corrected to match; because it is gated by the token build's width boundary the Storybook Device toolbar cannot toggle it -- a known testing limitation, not worked around in the component"},{"kind":"tradeoff","status":"accepted","summary":"the real-browser battery moved into apps/storybook/scripts/verify-button-browser.mjs and runs from the storybook test script; kept Button-specific (its state/token matrix and story ids are Button's own) and to be generalised when Select is the second component to need it; CI cost is about 20 s and one more Chromium session on top of test-storybook and verify-story-runtime"}],"answers":[{"entry":"button-log-2","answer":"A button with no leading icon no longer grows when it starts loading: idle and loading widths are identical at sm, md and lg with no icon, a leading icon, a trailing icon and both (md, no icon: 155.8 px both, was 127.8 to 155.8)."},{"entry":"button-log-2","answer":"The browser checks are in the repo and run in CI (72 checks); mutation-tested by removing the width reservation from the built bundle, which fails 7 of them."}],"open":["The Figma 08 Spec block still carries the pre-review wording of behavior[2], precedence[0] and the targetSize note; the repo's button.spec.json now differs from it until that wording is pushed to Figma","Figma draws a no-icon Button 28 px narrower at md than the code now renders it (the reserved spinner box); confirm that is acceptable to the designer or redraw the frame","Code Connect dry-run still cannot run: @figma/code-connect is not a dependency of this repo, and the figmaProperty names were taken from the spec, not checked against the live file","RTL icon order is still undecided and stays taste/unreviewed; the Figma Size default and the 12 Changelog headline are still unread; screen reader, tablet/mobile matrix and 200 % zoom stay with the designer"]} -->

**What changed.** A button with no leading icon no longer widens when `loading` starts. The idle button already holds the spinner's box, split evenly across both sides of the label (`margin-inline: calc((var(--_ico) + var(--_gap)) / 2)` on the label, only while there is no leading icon and the button is not busy), so the prepended spinner lands in space that is already there. With a leading icon nothing changes: the spinner takes that slot's box. `button.spec.json` wording was corrected in five places (`behavior[2]`, `precedence[0].note`, the `targetSize` note and two acceptance seeds); `button-cmp-4` now asserts the width. The real-browser battery is now `apps/storybook/scripts/verify-button-browser.mjs`, wired into the storybook `test` script.

**Why.** `behavior[2]` said loading keeps the width and `precedence[0]` said the spinner is prepended; the two disagreed, and following the second made a plain button jump 28 px at the moment it becomes unclickable, shoving its neighbours around exactly when the user is waiting to see whether the click worked. The designer chose the first. The browser script paid for itself twice on this component (the F28 extender 1 px short, an unbreakable label blowing the button out to 527 px), and a check that only runs when someone remembers is not a check.

**Look at.** Storybook › Atoms › Button › *Loading* against *Playground*: same width, label centred in both. Note the plain button is 28 px wider at md than Figma draws it (see Open).

**Decisions I made.** See the `decisions` array; the even split of the reserved space is the one to look at (*taste, unreviewed*). The rest are the designer's rulings recorded as accepted: `closest('form')` over form association (costs: no crossing a shadow boundary, no `form=`), public parts as `::part()` / slots, the extender on `sm` and `md`, and the harness kept Button-specific.

**Tokens.** None added or renamed.

**QA.** pass-with-improvements — 134/134 Button unit tests (147/147 in `@ds/core`), 72/72 real-browser checks, axe 0 on all 20 stories in both modes. Mutation-tested: removing the reservation fails 7 browser checks (idle 127.8 vs loading 155.8 at md, exactly the original bug).

**Open.** The Figma `08 · Spec` block still has the old wording and Figma draws a no-icon Button 28 px narrower than the code; Code Connect dry-run and property names; RTL; the manual passes. See the `open` array.

---

## 2026-09-19 · v0.2.0 · First build: five variants × three sizes × six states, bound to 90 component tokens
<!-- {"id":"button-log-2","date":"2026-09-19","version":"0.2.0","type":"feature","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"8:1054","stories":["Playground","Primary","Secondary","Outline","Ghost","Danger","Small","Medium","Large","Hover","Focus","Active","Disabled","Loading","Disabled Loading","With Leading Icon","With Trailing Icon","With Both Icons","Full Width","Overview"],"decisions":[{"kind":"tradeoff","status":"unreviewed","summary":"type=submit and type=reset are relayed to the nearest ancestor form with closest('form') instead of making the element form-associated -- a form-associated element honours a disabled attribute by becoming unfocusable, which would break R8 (keyboard focus survives on a disabled button); the cost is that it does not reach a form across a shadow boundary or via the form= attribute"},{"kind":"tradeoff","status":"unreviewed","summary":"'public' parts (root, label, leading, trailing) are built as addressable ::part names and named slots, not as separate components -- 03 N9 would give each its own export and eight files, which is not what an anatomy part of a single element means; the spinner is a class, not a part, so it is not exposed"},{"kind":"taste","status":"unreviewed","summary":"the F28 hit-area extender applies to sm and md (both below size/touch/target), not only sm as the spec note says, and is gated by the token build's tablet+mobile width boundary rather than by data-device"},{"kind":"taste","status":"unreviewed","summary":"a label with no break opportunity wraps (overflow-wrap: anywhere) instead of overflowing or truncating; content.note says only that a long label never overflows"},{"kind":"rule","status":"accepted","summary":"the spinner is the ds-icon loader tinted to the label colour, so it rotates on duration/loop with easing/linear and stops under reduced motion with no second code path, as decided for 07 T-c in kickoff v0.1.9"},{"kind":"taste","status":"unreviewed","summary":"Hover, Focus and Active stories are forced from the story side by cloning the component's own pseudo-class rules onto a data-force attribute, rather than adding a state prop or test hook to the component"}],"open":["A button with no leading icon grows 28 px at md when it starts loading (127.8 to 155.8 px measured), because the spinner is prepended; behavior[2] says the width is kept -- decide whether to reserve the space","Whether leading and trailing icons should swap sides under dir=rtl is still undecided; the RTL decision from the spec entry stays taste/unreviewed","The real-browser checks ran from a throwaway Playwright script, not from the repo -- promote it or add story play functions so CI guards keyboard, tab stop, hit area and overflow","Code Connect was written but its dry-run cannot run: @figma/code-connect is not a dependency of this repo","Not run this build: Figma Size default (Medium?), the Figma 12 · Changelog headline, a real screen-reader pass, and the tablet and mobile visual matrix"]} -->

**What changed.** First build of Button from `button.spec.json` 0.2.0 (Figma 8:1054). Five variants (`primary`, `secondary`, `outline`, `ghost`, `danger`), three sizes, and the full interaction-state matrix in light and dark, every colour a `button/*` component token (all 90 the spec lists). A native `<button>` with focus delegated; `disabled` keeps keyboard focus (`aria-disabled`), `loading` sets `aria-busy` and shows the Icon loader, and `disabled` wins when both are set. Optional leading and trailing icon slots, `full-width`, `type`, and a `ds-click` event (React: `onDsClick`) that fires only while neither disabled nor loading. Also: React wrapper, Code Connect mapping, docs page, changeset.

**Why.** Second component through the Figma → spec → build → test → QA pipeline, and the first interactive one; it exercises R7, R8 and R10–R12 in a way Icon could not.

**Look at.** Storybook › Atoms › Button › *Overview* (every variant × state, light and dark) and *Loading*, *Disabled Loading*, *With Both Icons*, *Full Width*. Figma › DS · Button · Handoff (`70:361`).

**Decisions I made.** See the `decisions` array above; the ones to look at first are the form relay for `type=submit` (a deliberate non-use of form association, to protect R8) and reading "public parts" as `::part` names and slots rather than sub-components. All *unreviewed* except the spinner, which follows the rule decided for T-c.

**Tokens.** None added or renamed. The build reads only `button/*` component tokens plus the semantic size, spacing, radius, typography and motion tokens the spec lists.

**QA.** pass-with-improvements — see `button.qa.md`: 131/131 unit tests, 66/66 checks in real Chromium (computed colours against tokens, real hover/active/focus, keyboard, hit area, reflow, reduced motion), axe 0 on 20 stories in both modes. The real-browser pass found and fixed two defects before this entry: the hit-area extender was 1 px short per side, and an unbreakable long label overflowed its container.

**Open.** The spinner makes a no-icon button 28 px wider while loading; RTL icon order; the browser checks live outside the repo; Code Connect dry-run cannot run yet.

---

## 2026-09-19 · v0.2.0 · Spec emitted from the Figma handoff frame (no code yet)
<!-- {"id":"button-log-1","date":"2026-09-19","version":"0.2.0","type":"spec","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"8:1054","stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"the 32 button tokens that alias primitive.color.transparent carry modeInvariant:true with the block's primitive-justified flag text as their justification (R1a)"},{"kind":"rule","status":"accepted","summary":"size/border/focus-outer is bound on the canvas but left out of tokens[] — the block's focus-outer-figma-only flag says code draws the ring with outline-offset"},{"kind":"taste","status":"accepted","summary":"motion[] carries only the 09 state() defaults for default→hover (duration/fast) and default→active (duration/instant, M19); no other transition is declared"},{"kind":"taste","status":"unreviewed","summary":"acOutline marks button-cnt-3 (RTL) and button-rsp-1 not applicable because the block declares no content.rtl and no per-device change"}],"open":["Figma's Size default is still Small (defaultVariant 8:2) while the block and this spec say md — Alfredo is switching it with Set as default variant; then drop the note on props[size]","The spec has no home for slots (default / leading / trailing, accepts: Icon) — schema gap logged in kickoff/CHANGELOG.md v0.1.8"]} -->

**What changed.** `button.spec.json` emitted by Read from the `DS · Button · Handoff` frame (`70:361`, master `8:1054`): 8 props, 5 parts, 90 matrix cells (5 variants × 3 sizes × 6 states), 138 token bindings, 43 acceptance-criteria outline entries, 20 stories planned. It validates against `component-spec.schema.json` with no `needsToken` and no `needsHumanReview`. No component code exists yet — Build has not run.

**Why.** Button is the second component through the Figma → spec → build pipeline; Alfredo reviews this spec before any code is generated.

**Look at.** Figma › Atoms › DS · Button · Handoff (`70:361`), section `08 · Spec`. Storybook: not applicable yet.

**Decisions I made.** See the `decisions` array above; none changes the designer's block.

**Tokens.** None added or renamed. All 90 `button/*` component tokens are referenced by the spec.

**QA.** not-run — no code to run against.

**Open.** Figma's Size default is still Small; `slots` has no schema home.
