> **Versioning.** `version` / `specVersion` on entries here are not their own counter — they mirror `AGENTS.md`'s own `**Version:**` header (kickoff/00-KICKOFF-PLAN.md §4). A repo-level rule change bumps `AGENTS.md`'s version in the same commit as its `kickoff/CHANGELOG.md` entry (this entry's `0.1.1` is that scheme's first tracked bump — `AGENTS.md` was `0.1` before it, read as `0.1.0`). Don't invent a separate number for this file.

## 2026-09-11 · v0.1.3 · Close the F10/F11/F12a coverage gap the a11y CI gate found; fix the false-affordance eyebrow and the Foundations/Colors demo bugs it flagged
<!-- {"id":"kickoff-log-3","date":"2026-09-11","version":"0.1.3","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.1.3","qa":"not-run","breaking":false,"stories":["Foundations/Colors","Foundations/Typography"],"decisions":[{"kind":"rule","status":"accepted","summary":"F14a's coloured-intent disabled fills now specify foreground/disabled, not foreground/inverse — the documented pairing was the actual source of a 1.21:1 violation, not just an implementation bug"},{"kind":"rule","status":"accepted","summary":"F11 folded into F10: foreground/subtle is now checked against every background/* it may sit on, not background/default alone"}],"open":["packages/tokens/source/semantic.json's color/foreground/subtle is still under 4.5:1 against background/subtle and background/muted in both modes — a token-level fix is scoped and reported separately, held for designer sign-off before it lands"]} -->

**What changed.** The real `@storybook/test-runner` a11y gate (12 C20–C27) found four live WCAG 1.4.3 violations; each traced to a distinct root cause, fixed here, plus the enforcement gap that let all four ship unflagged:

- `ds-doc-hero`'s `.eyebrow` and `Typography.stories.ts`'s hand-written "Kindling" label both coloured a static text label with `action/primary/default` — an actionable-surface token on non-interactive text, a false affordance independent of the ratio. Both now use `foreground/muted`.
- `Colors.stories.ts`'s foreground-ramp demo rendered `foreground/disabled` as full-contrast sample text, the one ramp step SC 1.4.3 exempts and that is deliberately calibrated to fail a contrast check. It now renders as a swatch (name + value, no sample text), same convention as the Overlay/Shadow cards — visible in Foundations without claiming to be readable body text.
- `Colors.stories.ts`'s Action-states table picked text colour by intent first and state second, so every coloured intent's `disabled` cell got `foreground/inverse` (tuned for the saturated `default`/`hover`/`active` fills) instead of `foreground/disabled`, scoring as low as 1.21:1. State now decides first, for every intent — this exposed that the *documented* pairing (05 F14a) was wrong, not just the demo, so F14a, F12a and the §2.2 disabled paragraph are corrected to specify `foreground/disabled` on every `action/<intent>/disabled` fill.
- `validate.mjs`'s F10/F11 only ever checked `foreground/subtle` against `background/default`; folding F11 into an expanded F10 (every foreground emphasis step against every background/* it's permitted to sit on) immediately surfaced that `foreground/subtle` also fails `background/subtle` (4.32:1) and `background/muted` (3.83:1 light, 4.47:1 dark) — three real failures the old coverage never saw. F12a's disabled-text floor check is swept across every `action/<intent>/disabled` fill, not just `background/default`, and gains a `< 1.5:1` illegibility warning (no rule sets this floor yet, so it warns rather than fails).

**Why.** Requested after reviewing the CI gate's first real findings: each violation had a distinct, principled fix rather than a shared one, and the validator gap mattered immediately because Button — next in the build queue — ships `action/*/disabled` fills and would otherwise repeat the same undefined, unvalidated pairing.

**Look at.** `packages/docs-kit/src/hero/ds-doc-hero.ts` (`.eyebrow`). `apps/storybook/stories/foundations/Typography.stories.ts` (Paragraph section) and `Colors.stories.ts` (Emphasis ramp — foreground; Action table). `packages/tokens/scripts/validate.mjs` (F10/F11 fold, F12a sweep). `kickoff/05-foundations.md` §2.2 and F10–F12a, F14a.

**Decisions I made.** Corrected F14a's documented text pairing (`foreground/disabled`, not `foreground/inverse`, on coloured disabled fills) rather than leaving the demo fix as a one-off patch over a still-wrong rule — *rule, accepted*, since the demo bug and the doc's own prose were the same bug. Folded F11 into F10 rather than adding a fourth near-duplicate rule number — *rule, accepted*.

**Tokens.** No token values changed in this entry. `color/foreground/subtle`'s lightness is a known, scoped, separate follow-up — see Open.

**QA.** not-run — this is a rules/validator/demo-code change, not a new component; no `<name>.qa.md` applies.

**Open.** `color/foreground/subtle` (`packages/tokens/source/semantic.json`) is still under 4.5:1 against `background/subtle` and `background/muted` in both modes. `@ds/tokens`'s test script now fails on this (expected — the coverage gap is closed) until the token itself is adjusted; reported to the designer separately for sign-off on the value and the mechanism before it lands, per AGENTS.md R3.

---

## 2026-09-10 · v0.1.2 · State the Docs/autodocs convention explicitly (03 §3 N13a); drop the stray `autodocs` tag from Icon
<!-- {"id":"kickoff-log-2","date":"2026-09-10","version":"0.1.2","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.1.2","qa":"not-run","breaking":false,"stories":[],"decisions":[{"kind":"taste","status":"unreviewed","summary":"used fix(skills) rather than chore(skills) for the commit type — this corrects a defect in the documented convention that produced a real, repo-breaking bug (Storybook refused to index), not a behavior-neutral tooling change"}],"open":[]} -->

**What changed.** `kickoff/03-naming-conventions.md` §3 gains N13a: Docs is generated from `<name>.mdx`, never from a CSF `tags: ['autodocs']` — the two conflict and Storybook refuses to index the whole project, not just that component. `packages/core/src/icon/icon.stories.ts`'s stray `autodocs` tag (the actual cause of the failure) is removed, folded into the `feat(core)` commit that added Icon.

**Why.** Storybook failed to start the first time it ever loaded `icon.mdx` and `icon.stories.ts` together — the colocated-stories glob (this file's previous entry's sibling `chore(storybook)` commit) was the first thing to read both files as one component, and `tags: ['autodocs']` on the CSF collided with the hand-authored `<Meta of={...}/>` in the MDX. The convention was already implied (§3's story-order table says "Docs ← generated from `<name>.mdx`") but never stated as a rule forbidding the tag, so nothing caught it when the tag was added by mistake while building Icon. DoD C17 requires the Docs page to carry purpose, usage, do/don't, a props table, an a11y summary and the mini log — autodocs cannot produce any of that from a CSF file alone, so it was never the intended pattern to begin with.

**Look at.** `kickoff/03-naming-conventions.md` §3 (N13a). `packages/core/src/icon/icon.stories.ts` (tag removed). `.claude/skills/build-figma-component/SKILL.md` and `read-figma-component/SKILL.md` checked for the same assumption — both are Phase 2 stubs that already point to "03 §3" as the source of truth for story conventions, so neither needed its own template text changed; N13a is the single place this is now enforced for every future component.

**Decisions I made.** Used `fix(skills)` rather than `chore(skills)` for the commit type — *taste, unreviewed*.

**QA.** not-run — this is a rules/docs change, not a component change; no `<name>.qa.md` applies.

**Open.** None.

---

## 2026-09-09 · v0.1.1 · Loosen `component-spec.schema.json`'s a11y pattern regex to accept APG `practices/` URLs
<!-- {"id":"kickoff-log-1","date":"2026-09-09","version":"0.1.1","type":"fix","by":"agent","requestedBy":"agent","specVersion":"0.1.1","qa":"not-run","breaking":false,"stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"broadened the regex to accept W3C APG practices/ URLs instead of forcing Icon's spec onto a patterns/ URL that doesn't describe what it does — accessible-name guidance is a practice page, not a widget pattern"}],"open":[]} -->

**What changed.** `kickoff/schemas/component-spec.schema.json`'s `a11y.pattern` regex now accepts `https://www.w3.org/WAI/ARIA/apg/(patterns|practices)/...`, not only `apg/patterns/...`.

**Why.** Building Icon (`packages/core/src/icon/icon.spec.json`), its `a11y.pattern` cites the W3C APG's *Accessible Name and Description* guidance, which lives under `apg/practices/names-and-descriptions/` — that's general practice guidance, not a widget pattern, so the W3C's own URL structure never put it under `patterns/`. The old regex rejected this real, correct URL.

**Look at.** `kickoff/schemas/component-spec.schema.json` (`$defs` → the `a11y.pattern` property). `packages/core/src/icon/icon.spec.json` (`a11y.pattern`) is the spec that first exercised this.

**Decisions I made.** Broadened the schema rather than rewriting Icon's spec to cite a `patterns/` URL that doesn't match what Icon's accessibility guidance actually is — *rule, accepted*.

**QA.** not-run — this is a schema/rules change, not a component change; no `<name>.qa.md` applies.

**Open.** None.
