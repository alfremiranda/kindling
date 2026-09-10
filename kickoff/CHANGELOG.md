> **Versioning.** `version` / `specVersion` on entries here are not their own counter — they mirror `AGENTS.md`'s own `**Version:**` header (kickoff/00-KICKOFF-PLAN.md §4). A repo-level rule change bumps `AGENTS.md`'s version in the same commit as its `kickoff/CHANGELOG.md` entry (this entry's `0.1.1` is that scheme's first tracked bump — `AGENTS.md` was `0.1` before it, read as `0.1.0`). Don't invent a separate number for this file.

## 2026-09-09 · v0.1.1 · Loosen `component-spec.schema.json`'s a11y pattern regex to accept APG `practices/` URLs
<!-- {"id":"kickoff-log-1","date":"2026-09-09","version":"0.1.1","type":"fix","by":"agent","requestedBy":"agent","specVersion":"0.1.1","qa":"not-run","breaking":false,"stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"broadened the regex to accept W3C APG practices/ URLs instead of forcing Icon's spec onto a patterns/ URL that doesn't describe what it does — accessible-name guidance is a practice page, not a widget pattern"}],"open":[]} -->

**What changed.** `kickoff/schemas/component-spec.schema.json`'s `a11y.pattern` regex now accepts `https://www.w3.org/WAI/ARIA/apg/(patterns|practices)/...`, not only `apg/patterns/...`.

**Why.** Building Icon (`packages/core/src/icon/icon.spec.json`), its `a11y.pattern` cites the W3C APG's *Accessible Name and Description* guidance, which lives under `apg/practices/names-and-descriptions/` — that's general practice guidance, not a widget pattern, so the W3C's own URL structure never put it under `patterns/`. The old regex rejected this real, correct URL.

**Look at.** `kickoff/schemas/component-spec.schema.json` (`$defs` → the `a11y.pattern` property). `packages/core/src/icon/icon.spec.json` (`a11y.pattern`) is the spec that first exercised this.

**Decisions I made.** Broadened the schema rather than rewriting Icon's spec to cite a `patterns/` URL that doesn't match what Icon's accessibility guidance actually is — *rule, accepted*.

**QA.** not-run — this is a schema/rules change, not a component change; no `<name>.qa.md` applies.

**Open.** None.
