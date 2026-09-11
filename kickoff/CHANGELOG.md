> **Versioning.** `version` / `specVersion` on entries here are not their own counter — they mirror `AGENTS.md`'s own `**Version:**` header (kickoff/00-KICKOFF-PLAN.md §4). A repo-level rule change bumps `AGENTS.md`'s version in the same commit as its `kickoff/CHANGELOG.md` entry (this entry's `0.1.1` is that scheme's first tracked bump — `AGENTS.md` was `0.1` before it, read as `0.1.0`). Don't invent a separate number for this file.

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
