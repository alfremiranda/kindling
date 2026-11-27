---
name: sync-figma-tokens
description: Reads every Figma variable collection and Text/Effect style through the Figma MCP, writes DTCG JSON to packages/tokens/source, validates, builds, and reports a token diff in designer vocabulary. Use when the designer changed tokens or styles in Figma, or says "sync tokens".
---

# Skill: sync-figma-tokens

Implements `kickoff/04-workflow-figma-code.md` §2.1 steps 1–7. Nothing here is typed from screenshots; every value comes from a read-only `use_figma` script.

## 0. Preconditions

- `kindling.config.json` → `figma.fileKey` set (W3). Missing → stop with: *"Set figma.fileKey in kindling.config.json (the key in the file URL)."*
- Figma MCP connected (`use_figma` available). The REST variables endpoint is Enterprise-only; the MCP path is the only supported read.

## 1. Read (use_figma, read-only)

Run `scripts/read-variables.js` (below) with `use_figma`. It emits **one compact line per variable** and stashes nothing in the file. Because a tool result is capped (~20 KB), the script returns the text in chunks with a checksum per chunk; the agent writes each chunk to `packages/tokens/.sync/lines-<n>.txt` and verifies the checksum before moving on. Never retype a chunk from memory — re-request it.

```
#<Collection>|<mode1>,<mode2>              ← header per collection
<path>|<c|n|s|b|t|e>|<value per mode…>[|description]
```
Values: hex colour · number · string · `{alias/path}` · `EXPR:COMPOSE_COLOR:{base},<opacity%>` (Figma alpha primitives, 05 F16g) · seconds for Timing · Figma easing JSON for Easing.

Then read Text Styles and Effect Styles (Styles path, D9) with `scripts/read-styles.js` and write `source/typography.json` and `source/effects.json` by the mapping in §3.

## 2. Convert

```
node packages/tokens/scripts/lines-to-dtcg.mjs packages/tokens/.sync/lines-*.txt --out packages/tokens/source
```
Produces `primitives.json · semantic.json · component.json · layout.json · motion.json`. Primitives are namespaced `primitive.*` (03 N5b) and aliases are rewritten to match; modes go to `$extensions.kindling.modes` with `$value` = the first mode.

## 3. Style mapping (D9)

| Figma | DTCG |
|---|---|
| Text Style `typography/<style>/<size>` bound to Layout variables | `typography.<style>.<size>` `$type: typography` with `fontFamily/fontWeight/fontSize/lineHeight/letterSpacing` as references |
| Effect Style `elevation/<n>` (drop/inner shadows bound to `color/shadow/*`) | `elevation.<n>` `$type: shadow`, array of `{offsetX, offsetY, blur, spread, color, inset?}` |
| Effect Style `effect/blur/<k>` | `effect.blur.<k>` `$type: blur` with `$extensions.kindling.figmaType` LAYER_BLUR (filter) / BACKGROUND_BLUR (backdrop-filter) |
| Gradient fill style `gradient/*` | `gradient.*` `$type: gradient` — only when the brand owns one (05 F30) |

## 4. Validate → 5. Build

```
bun run --filter @kindling-ds/tokens validate     # 04 §5: naming, modes, tiers, ramps, contrast, alpha steps, orphans, styles
bun run --filter @kindling-ds/tokens build        # dist/tokens.css theme.css tokens.ts typography.css effects.css motion.css
```
A validation failure stops here with the report (W19); `"strict": true` promotes warnings.

## 6. Diff → 7. Report

`git diff --stat packages/tokens/source` plus a designer-vocabulary summary: added / removed / renamed / value-changed per collection, with affected components (from `packages/core/src/*/*.spec.json` `tokens[]`). A rename or removal used by a component is breaking → show the diff and **wait** (R22). Otherwise add a changeset for `@<prefix>/tokens` and report.

## 8. Re-record the Code Connect properties

Sync is already reading the file, so refresh `figma/code-connect/figma-properties.json` in the same session: run the snippet in `figma/code-connect/README.md` with `use_figma`, paste the result, update `recordedAt`, and run `bun run --filter @kindling-ds/figma test`. The recording is what the Code Connect drift test compares the templates with; CI cannot read Figma, so a stale recording passes silently. The test fails on its own only when a spec was read from Figma after the recording was made (`figma.readAt`), so a component set that changed since the last read is caught here or not at all. A property, variant value or property type that changed is reported as drift (W13, W16), not absorbed.

## Known Figma facts (keep)

- Timing values are seconds in the API, ms in the UI (05 F38b) — the converter multiplies by 1000.
- TIMING/EASING variables reject `scopes` (03 N5b) — `ALL_SCOPES` on them is not a finding.
- A letter-spacing variable bound to a Text Style is applied in **px** by Figma even when the style used percent before binding — see `kickoff/PHASE2-SCAFFOLD-REPORT.md` finding 1.
- Anything on the `Archive` page is ignored (W4); local unpublished variables count (W5).
- `setBoundVariable('strokeWeight', …)` silently does nothing on a RECTANGLE: no error, and the binding is absent on re-read. The four per-side fields (`strokeTopWeight`, `strokeRightWeight`, `strokeBottomWeight`, `strokeLeftWeight`) do take it. `boundVariables.strokeWeight` also reads empty when they are bound, so verify a stroke-weight binding through the per-side fields, and always re-read after a bind instead of trusting the call.
