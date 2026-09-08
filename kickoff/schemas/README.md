# Schemas

JSON Schema (draft 2020-12) for every structured output an agent produces. Validated in CI (`dod:C7`, `C18`, `C30`, `C32`) and by the skills before they write.

| Schema | Validates | Written by | Doc |
|---|---|---|---|
| `kindling-config.schema.json` | `kindling.config.json` at the repo root | `kickoff` skill | `13-adoption.md` §3 |
| `component-spec.schema.json` | `packages/core/src/<name>/<name>.spec.json` — JSON form of the `figma-specsheet` `08 · Spec` block + canvas extraction | `read-figma-component` | `06-component-spec-template.md` |
| `acceptance-criteria.schema.json` | front-matter of `<name>.ac.md` | `build-figma-component` | `07-acceptance-criteria-template.md` |
| `qa-report.schema.json` | front-matter of `<name>.qa.md`; the bug issue template | `qa-component` | `08-accessibility-and-qa.md` §6 |
| `mini-log.schema.json` | each entry's JSON comment in a component `CHANGELOG.md` | every skill that changes a component | `11-mini-log-template.md` §2 |

Conventions:

- `additionalProperties: false` everywhere — an unknown field is a bug in the writer, not a feature.
- Conditional requirements encode the rules (a `bug` needs `severity`, `repro`, `ac`; `testable: false` needs `manual`; `modeInvariant: true` needs `justification`; `breaking: true` needs `diff`).
- Token paths use the grammar from `03-naming-conventions.md` §1 (`^[a-z0-9]+(/[a-z0-9-]+)+$`).
- `$id`s use `https://kindling.dev/schemas/…` as a stable namespace; they are not fetched.

Validate locally: `bun run validate:schemas` (Phase 2) — until then, any draft 2020-12 validator (e.g. `python -m jsonschema`).
