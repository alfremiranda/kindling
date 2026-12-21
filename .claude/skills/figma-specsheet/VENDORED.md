# Vendored copy — do not edit here

`figma-specsheet` is maintained at https://github.com/alfremiranda/figma-specsheet (MIT).
This copy is pinned to commit `ba9b0c5` (2026-08-21) and recorded in `kindling.config.json` → `upstream.figmaSpecsheet`.
To update: copy the upstream files over this folder, bump the pin, run the Phase 0 agent test (00 §4) once, and note the change in a changeset for `@<prefix>/tokens` only if the `08 · Spec` grammar changed.

## Known divergences from this repo's rules

This copy is behind two rulings the designer made for Select (`kickoff-log-16`). Neither is a defect in a component; both are the vendored text being stale. Leave the copy alone and update it from upstream (see above), not by hand.

- **`a11y.pattern` need not be an APG URL.** The vendored `references/spec-block.md` says it is "a real APG URL". `component-spec.schema.json` also accepts `developer.mozilla.org` and `html.spec.whatwg.org`, for a native control with no APG pattern of its own (Select's is the MDN `<select>` page).
- **The state model has two more values.** `references/frame-template.md` lists `default · hover · focus-visible · active · disabled`. The schema's `stateModel.variant.values` also allows `filled` and `error`, which Select uses.

A `figma-specsheet` audit that flags Select for either is this copy being stale, not Select being wrong.


## Kindling overrides
- 2026-12-21 (fix-log #1): `references/frame-template.md` follows the Accordion sheet (plain Sets frame in 01, property table in 04, plain Anatomy Rows in 02, bare Geist Mono 12 spec text in 08, 12px gaps in 07 to 12). See `docs/rulings.md`, 2026-12-21 · Handoff sheets.
