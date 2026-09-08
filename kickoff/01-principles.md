---
title: Principles
kindling_doc: 01
status: draft
audience: agents
last_reviewed: 2026-09-02
---

# Principles

> **Status: draft — first full version, awaiting the designer's edits.** Rules marked MUST / MUST NOT are enforceable now; the anti-"AI look" list (§4) is the designer's taste written down and will grow.

This document is the taste of the system. `AGENTS.md` says what you may do; this says what *good* looks like. When you have to make a visual or UX decision that no other document covers, decide with this one, then log the decision in the mini log.

---

## 1. Manifesto — five principles

**P1. Tokens are the contract.** A design decision exists once, as a token, in Figma. Code reads it. If a value cannot be traced to a token, it is not a decision, it is an accident. *(Enforced by AGENTS.md R1–R5.)*

**P2. Portable before ergonomic.** The core is a Web Component that works anywhere; React is the comfortable layer on top. Never trade portability for convenience in the core. *(R6.)*

**P3. Accessible by default.** WCAG 2.2 AA is the floor, not the ceiling. Accessibility is a property of the component, not a review step after it. *(R14–R17.)*

**P4. Opinionated structure, neutral aesthetics.** The architecture — naming, tiers, modes, devices, files — is strict and identical in every Kindling copy. The visuals are a deliberate starting point that every team is expected to overwrite. Strong bones, blank skin.

**P5. Documented or it doesn't exist.** A component without a Figma spec, stories, acceptance criteria, a QA report and a mini log is not a component; it is a draft. *(R13, R23.)*

---

## 2. Ownership

| Owns | Designer | Agent |
|---|---|---|
| Visual direction, taste, brand, "does it feel right" | ✔ | — |
| Creativity: what to try, what to break | ✔ | proposes; drafts in Figma or code when asked |
| First draft of a component or screen in Figma | briefs, QAs, tweaks, accepts | ✔ on request, inside the foundations |
| Spec: variants, states, tokens in Figma | ✔ | validates, flags gaps |
| Build: code, stories, wrappers, Code Connect | — | ✔ |
| Checks: a11y, ACs, tests, both modes, three devices | — | ✔ |
| Paperwork: mini log, changeset, docs, commit | — | ✔ |
| Final call on a conflict between taste and rules | rules win (see §5) | rules win |

- O1. The agent MUST NOT change an *accepted* visual decision (color, type, spacing, radius, motion) without the designer asking for it. Fixing a rule violation (e.g. contrast below AA) is not a visual decision — do it, and log it. Drafting a new component or screen in Figma when asked is not changing a decision — it is proposing one; the designer's QA makes it a decision (04 §3.1).
- O2. The agent SHOULD propose alternatives when it sees a better option, as an option in the reply, never as a silent change.
- O3. The designer's taste is expressed through Figma and this document, not through chat history. If the designer says something durable in chat ("never use pure black"), the agent MUST add it to §4 in the same task.

---

## 3. UX / UI baseline

Every component and screen is checked against these. They are the minimum; §4 is what keeps the minimum from looking generic.

### Hierarchy
- U1. One primary action per view. A second `primary` button on the same surface is a bug.
- U2. Type hierarchy is carried by size, weight and color in that order; never by uppercase-tracking alone.
- U3. Contrast between levels of the hierarchy MUST be visible at a squint: shrink the screen to 25 % — the structure should still read.

### Density and rhythm
- U4. All spacing comes from the spacing scale; adjacent values on the scale differ enough to be intentional (no 12 next to 14).
- U5. Related things are closer than unrelated things (proximity beats borders and boxes).
- U6. Default density is comfortable; compact is a mode, not a default.

### Affordance and feedback
- U7. Anything interactive looks interactive at rest, changes on hover *and* on focus, and confirms on press. Four states minimum: rest, hover, focus-visible, active. Plus disabled and loading when applicable.
- U8. Every action gives feedback within 100 ms (visual state) and reports its outcome (inline, toast, or navigation). Silence after a click is a bug.
- U9. Destructive actions are visually distinct and reversible or confirmed — never both hidden and irreversible.

### Content first
- U10. Design with realistic content: real-length names, long emails, empty states, error states, zero, one and many. Lorem ipsum is a MUST NOT in Lumen and in stories other than Playground.
- U11. Empty, loading and error states are part of the spec, not afterthoughts. A component with data states ships all three.
- U12. Copy is written in sentence case, in the product's voice, and says what happens next ("Save changes", not "Submit").

### Consistency
- U13. The same thing looks the same everywhere and different things look different. Before adding a variant, check whether an existing one already does the job.
- U14. Icons come from one set (Lucide) at one stroke weight; no mixing.

### Motion
- U15. Motion explains change (where did this come from, where did it go) or confirms an action. Motion that does neither is decoration and MUST be removable without loss of meaning. See `09-motion-guide.md`.

---

## 4. Break the "AI look"

Generated interfaces converge on the same defaults because the same defaults are the statistically safest choice. Kindling exists so a designer can start from something that is *not* the average. This list is checkable: each line is a pattern to detect, followed by what to do instead. Agents MUST run the list on every new screen, template and Lumen page, and SHOULD run it on components. Findings go in the QA report under `category: "ai-look"`.

### Layout
- A1. **Hero + three-column feature cards with an icon in a tinted circle.** Instead: one strong composition — an asymmetric grid, an editorial column, a single large image or a data-forward block. Cards are for collections, not for "three reasons why".
- A2. **Everything centered.** Instead: left-aligned text blocks with a clear reading axis; center only short, single-line elements.
- A3. **Uniform card grids with identical rounded boxes and drop shadows.** Instead: vary size by importance, use dividers and whitespace before boxes, reserve elevation for things that actually float (menus, dialogs).
- A4. **Sidebar + top bar + KPI tiles dashboard cliché.** Instead: start from the one question the screen answers; put that answer first, at the largest size; let secondary data recede.
- A5. **Sections separated by alternating light/dark full-width bands.** Instead: rhythm through spacing scale and type, not background stripes.

### Color
- A6. **Purple/violet-to-blue gradients, especially on buttons and heroes.** Instead: one accent, chosen for meaning, used sparingly; gradients only when the brand owns one, and then as a token.
- A7. **Pure black (#000) on pure white (#FFF) or pure white on pure black.** Instead: near-neutrals from the ramp with a hint of the brand hue; dark mode is a designed palette, not an inversion.
- A8. **Glassmorphism, blurred blobs and glow behind cards.** Instead: solid surfaces from the elevation system; blur only where content genuinely passes underneath (sheets, overlays).
- A9. **Every status in a pastel-tinted pill.** Instead: status by hierarchy — text weight, a dot, a subtle border; a pill only when status is the primary information.

### Type
- A10. **Inter/Roboto at 16 px everywhere with one weight change.** Instead: a real scale (see `05-foundations.md`), a display size that is actually big, optical sizing when the variable font supports it, and a second family or a second axis when the product's voice asks for it.
- A11. **Uppercase tracked labels over every section.** Instead: sentence-case headings that carry hierarchy by size; use eyebrows once, not on every block.
- A12. **Emoji as icons or decoration.** MUST NOT in components; in Lumen only where the content is literally an emoji.

### Shape and surface
- A13. **Same 8–12 px radius on everything, from buttons to cards to modals.** Instead: a radius scale with roles (control, container, surface) so nested shapes look intentional.
- A14. **1 px light-gray border around every element.** Instead: borders where separation is needed and whitespace fails; otherwise none.
- A15. **Default stock-photo or 3D-render illustration style.** Instead: real product UI, data, or typography as the image; illustration only with a defined style token.

### Copy and content
- A16. **"Unlock the power of…", "Seamlessly…", "Elevate your…", "Welcome back, User!".** Instead: say what the product does in the user's words; greetings use the real name or nothing.
- A17. **Placeholder metrics (12,345 users · 99.9 % · 4.9 ★) and fake testimonials.** Instead: realistic, specific numbers tied to Lumen's story; testimonials only if Lumen's story has them, clearly fictional.

### Motion
- A18. **Everything fades and slides up on scroll.** Instead: motion only where it explains or confirms (U15); page load is instant.
- A19. **Hover scale-up on every card.** Instead: state change by color/border/elevation token; transform only for elements that physically move.

### How to use this list
- Run it as a checklist. For each pattern found, record `id`, `where`, and the alternative chosen.
- A single hit is not a failure; three or more on one screen is. The QA report marks `ai-look: fail` at ≥ 3.
- The designer adds lines here as taste develops. Removing a line needs the designer.

---

## 5. When rules and taste conflict

- C1. Rule vs taste: the rule wins (contrast, touch target, keyboard, tokens). The agent MUST propose the closest option that satisfies the rule and let the designer pick.
- C2. Taste vs taste (two valid options): the designer decides; the agent MUST NOT pick silently. Show both in a story if it helps.
- C3. This document vs another kickoff document: report both; do not resolve alone (AGENTS.md §9).
- C4. Anything not covered: pick the more restrained option, log it in the mini log as `decision: taste, unreviewed`, and surface it in the task summary.

---

## 6. References

- WCAG 2.2 — https://www.w3.org/TR/WCAG22/
- Refactoring UI (Wathan & Schoger) — hierarchy, spacing and color heuristics behind §3
- Laws of UX — https://lawsofux.com (proximity, Fitts, Hick, Jakob)
- Material 3 motion principles (as a reference for "motion explains change", not for its visuals) — https://m3.material.io/styles/motion/overview
