---
component: field
specVersion: 0.2.0
run: "2026-10-20T19:30:00Z"
trigger: build
verdict: pass-with-improvements
automated:
  tests: 60/60
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
  codeConnect: pass
manual: [screen-reader, visual-matrix, zoom-review]
aiLook: { hits: 0, verdict: pass, codes: [] }
dod: [C7, C8, C9, C10, C11, C13, C14, C15, C17, C18, C19, C20, C22, C23, C30, C31, C32, C33]
findings:
  - id: field-qa-1
    type: improvement
    category: a11y
    source: "judgement · behavior[0] · behavior[1] · a11y.accessibleName · a11y.states"
    observed: "The spec block says the field renders a <label for=<control id>>, generates an id for the control and points label[for] and aria-describedby at it. That cannot work: the label and the message are public parts, so they live in the field's shadow root, and the control is slotted, so it lives in the page, and an id reference does not cross a shadow boundary. Checked in Chromium 153 against the real accessibility tree: a shadow-root <label for> gives a light-DOM control an empty name, an aria-describedby from the shadow root gives it no description, and even a light-DOM <label for> does not name a ds-select (its native select is inside its own shadow root). What does work is mirrored attributes on the native element (name 'mirrored label', description 'mirrored description') and element reflection from a native element to nodes in the light DOM."
    expected: "The control's accessible name is the label and its description is the message, wired from one place (a11y.states, behavior[1])."
    fix: "ds-field wires the control through the control's public API instead: aria-label, aria-description, aria-required, size and invalid as attributes, which ds-select mirrors onto its native select (select-log-4); clicking the label relays focus; what the field set is restored when the control leaves. The outcomes the block states are all met and asserted in the real accessibility tree (verify-field-browser.mjs). The block and field.spec.json still describe the mechanism as label[for] and aria-describedby: reword behavior[0], behavior[1], a11y.accessibleName and a11y.states at the next Read. The alternative, rendering the label and message in the light DOM and using element reflection, would keep real id semantics but lose ::part(label) and ::part(message), which the block makes public."
    ac: [field-a11y-2, field-a11y-3, field-cmp-3, field-cmp-5]
    where: { file: "packages/core/src/field/ds-field.ts" }
  - id: field-qa-2
    type: improvement
    category: a11y
    source: "a11y.states · SC 4.1.2 · SC 3.3.2"
    observed: "The block says required sets aria-required on the control, and ds-field does exactly that, not the native required attribute. A control checked against plain native elements in Chromium 153 shows why: a native required select is reported invalid: true from page load, before the user has done anything, while an aria-required one is not. The accessibility tree lists no required property for any select (even with aria-required), only for an <input required>, so required on a select can only be asserted on the DOM."
    expected: "A required field is announced as required and a pristine one is not announced as invalid."
    fix: "Kept as built. The consequence is that Field's required does not enforce anything in a form: a product that wants the browser to block an empty submit sets required on the ds-select itself. If the designer wants Field's required to enforce, that is a one-line change with the pristine-invalid cost described here."
    ac: [field-int-3, field-a11y-4]
  - id: field-qa-3
    type: improvement
    category: a11y
    source: "SC 4.1.3 Status Messages"
    observed: "When an error appears (invalid becomes true) the message is not announced: the message node has no role and is not in a live region, and the block specifies neither. A screen reader user who submits an empty form hears the error only when they next reach the control and its description."
    expected: "Judgement: an error that appears after a submit is announced when it appears."
    fix: "Not added: the block says nothing about it and the choice (role=alert on the node, a polite live region, or leaving it to the form to announce a summary) is a design decision with a cost either way (alert interrupts, a live region on a node that is also the description risks double announcement). Needs a ruling."
    ac: [field-a11y-3, field-a11y-7]
  - id: field-qa-4
    type: improvement
    category: drift
    source: "11 §5 · 06 flags"
    observed: "Three things in the Figma handoff sheet are stale or untouched by this build: the header meta rows (repo path '(pending)', code connect 'not mapped', story '(pending)'), the 12 · Changelog headline, and the wording of behavior[0], behavior[1], accessibleName and states (field-qa-1). Also select.spec.json's select-cmp-8 ('no parent component yet') and select-a11y-2 (which says ds-field sets aria-describedby) are now out of date: ds-field exists and sets aria-label, aria-description and aria-required on the select instead."
    expected: "The Figma changelog headline matches CHANGELOG.md's latest entry (11 §5, C35) and the sheet's meta rows point at what exists."
    fix: "Push the field-log-1 headline and update the meta rows once document-component exists; reword the block and re-run Read (field-qa-1); revisit select-cmp-8 and select-a11y-2 at Select's next Read. None of this was done by hand."
    drift: { kind: screen, figma: "253:1564 · 00 · Header, 12 · Changelog", code: "packages/core/src/field/CHANGELOG.md", proposed: "Meta rows: repo path packages/core/src/field/ds-field.ts, code connect figma/code-connect/field.figma.ts, story Atoms/Field; changelog headline from field-log-1.", breaking: false }
  - id: field-qa-5
    type: improvement
    category: rule
    source: "W13-W14 Code Connect dry-run"
    observed: "figma/code-connect/field.figma.ts is a v2 template (Label to label, Message to message, Required to required, Show message to showMessage written only when off, Size to sm/md/lg, State to the boolean invalid). The slotted control is an exposed nested instance, not a component property, and the test harness does not model findInstance, so the snippet shows a placeholder where the control goes and names none. The drift check was extended to cover a VARIANT that is a boolean in code (booleanVariants) and mutation-tested with eight Field cases (34 tests, was 26). Dev Mode rendering is not verifiable on this plan."
    expected: "Code Connect Tier 1 passes for Field in CI and the snippet shows the control."
    fix: "Tier 1 passes. Showing the real control would need either findInstance in the harness or an instance-swap property on the component set (a Figma change)."
  - id: field-qa-6
    type: improvement
    category: ux
    source: "judgement · props[show-message]"
    observed: "show-message defaults to true, and an HTML boolean attribute cannot default to true and be switched off by leaving it out. The attribute reads the string 'false' as false (show-message=\"false\"), and the property and React's showMessage={false} need no attribute. R11 asks for kebab-case boolean attributes and the name is the spec's."
    expected: "A boolean prop whose default is true is still switchable in plain HTML."
    fix: "Accepted as built; a hide-message attribute would be the HTML idiom but the spec fixes the name. Say if you want the inverse added."
    ac: [field-int-2]
---

# Field — QA report

**Verdict: pass-with-improvements.** No blockers or majors. Six improvements are open below; qa-1 and qa-2 are judgement calls that depart from the block's wording and should be read by the designer first.

## Automated

- **Unit tests** — 60/60 (`cd packages/core && bunx vitest run src/field`; 335 in `@ds/core`). One `describe` per testable criterion id in `field.ac.md` (29 testable, 8 manual). happy-dom has no layout, accessibility tree or ElementInternals, so styling criteria are asserted against the token references in `static styles`, cross-checked with the real `tokens.css` and with `field.spec.json` (exactly the 5 `field/*` tokens the spec lists), and what the field does to the slotted control is asserted as the attributes it sets, including on a real `ds-select` (down to the attributes on its native element). Mutation-tested with 18 mutations, all caught: the label click relay, the aria-label, aria-description and aria-required mirrors, native `required` in place of `aria-required`, `invalid` and `size` not forwarded, nothing restored on removal, no id generated, `show-message="false"` read as true, the error and label tokens swapped, the asterisk not aria-hidden, the `sm` label style removed, padding added to the root, a transition added, `for` ignored, the message part removed, the icon shown when valid.
- **Contrast (SC 1.4.3, 1.4.11)** — pass. Label, asterisk, helper and error text ≥ 4.5:1 and the error icon ≥ 3:1 against `color/background/default` and `color/background/subtle` in light and dark. The sheet's own numbers (for example 12.60:1 for the light label, here 12.52:1) agree with these to within about 0.1, the known difference between its plain sRGB formula and the repo's helper; every pair clears its threshold either way.
- **Tokens (R1, R2, R5)** — pass. No colour literal, no raw `px` outside the `calc(… * 1px)` wrapper, no primitive token, every `var()` fallback equals the value the token build emits; the five `field/*` tokens resolve and differ between light and dark.
- **axe** — 0 violations, twice: in happy-dom on 7 configurations × 2 modes, and in real Chromium on all 9 stories × 2 themes with real layout and real colour contrast.
- **Code Connect Tier 1** — pass: `figma connect parse` finds 4 connections for 4 specs; the drift test (34, was 26) compares the template with the recorded properties, which were re-recorded for all four component sets and found identical for Button, Icon and Select.
- **Full repo, forced (no cache)** — `bun run typecheck --force` 12/12, `build --force` 6/6, `test --force` 12/12; storybook test-runner 13 suites / 58 tests; story runtime "63 entries checked · 0 failures".

## Real browser (Chromium 153 via Playwright, built Storybook, 29 checks, all pass)

`apps/storybook/scripts/verify-field-browser.mjs`, run from the storybook `test` script with the other three batteries (the exit codes are combined). Mutation-tested against the built bundle: the aria-label mirror removed fails 5 checks, native `required` for `aria-required` fails 2, the label click relay removed fails 2, the message row reserved when hidden fails 1, the row gap pointed at the wrong token fails 3.

- **Computed colours equal the tokens** for label, asterisk, message and the error icon (the custom property and the real glyph stroke), default and error, both modes.
- **The accessibility tree of a real `ds-select` in the field** — the name is the label (never the placeholder) and follows an edit, the description is the message, becomes the error while invalid, and is gone when the row is off; `invalid` is reported only when the field is invalid; the native select carries `aria-required` and not the native attribute, and a pristine required select is not reported invalid.
- **Focus** — Tab goes before, select, after (the label and message are not stops); a real mouse click on the label focuses the select, and beside a disabled select still does (aria-disabled, never the attribute); the control draws its own 3px ring and the field none.
- **The message row** — helper to error keeps the height (93 px at `md`), keeps the same node and never has two; with the row off the field is exactly label row + gap + control (65 px), no reserved row.
- **Spacing, type and icon at `sm`, `md` and `lg`** — rows 8 px apart, inline gaps 4 px, icon 16 px, label 12/14 at `sm` and 14/17 otherwise, message 14/20 at every size, Inter, the control forwarded to 32, 40 and 48 px.
- **No box of its own** — transparent, no border, no padding, no shadow on the host or the root, and it fills 260 and 480 px containers exactly.
- **Wiring is reversible** — while wrapped the select carries the field's attributes; once removed its own `aria-label` is back and the rest are gone.
- **Content and reflow** — an unbreakable 70-character label and message wrap inside a 200 px container; Overview has no horizontal scroll at 320 px.
- **No motion** — with `prefers-reduced-motion: reduce`, every part has a `0s` transition, no animation and no transform.
- **Label beside a disabled control** keeps `field/label/foreground` in both modes.

One thing the run found that is not in the criteria: the tree check first failed because the platform, not the component, reports a native `required` select as invalid on load. That is field-qa-2, and it changed the build: the first version forwarded the native `required`.

## Anti-"AI look" (01 §4)

0 hits, judged from the rendered Overview in light and dark. No gradients, glass or glow; the asterisk is muted and not danger red (the designer's decision, recorded in the token's description); the error is an icon and text; hover and motion do not exist on this component; the label beside the disabled select is not dimmed, as the block says.

## Manual — left for the designer

- **screen-reader** — VoiceOver or NVDA on Playground, Required and Error: the select is announced with its label, "required", and in the error state "invalid" and the message; in Required, before any interaction, it is not announced as invalid. Chromium's tree cannot show `required` for a select, so this is the one place it is confirmed by ear.
- **visual-matrix** — Overview × light/dark × desktop/tablet/mobile. Desktop light and dark were looked at; tablet and mobile captures were not taken.
- **zoom-review** — a real 200 % browser zoom. Checked here only as the viewport-width equivalent (no overflow at 320 px).

## Not checked

Dev Mode rendering of the Code Connect snippet (field-qa-5), whether the Figma changelog and meta rows were updated (field-qa-4), the React wrapper at runtime (it typechecks and builds, no test renders it: C12 is not asserted, as for Select), the behaviour in Firefox and Safari (only Chromium was run; `aria-description` support there is the one I would check first), and any control other than `ds-select` and a native `<input>` in the slot.
