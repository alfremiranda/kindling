---
"@kindling-ds/tokens": minor
"@kindling-ds/theme": patch
---

`kindling.config.json` has a `scope` key: the npm scope the packages live under, which falls back to the prefix. `@kindling-ds/tokens` exports a generated `scope` constant next to `prefix`, and the generated file headers name `@<scope>/tokens`; `toCSS` takes an optional `scope` for the same header. Nothing changes today (the scope is still `ds`). `scripts/apply-scope.mjs` renames the packages when the organisation is confirmed.
