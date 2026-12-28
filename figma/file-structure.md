# Figma file structure

**File:** `Kindling — Design System` · key `llucUVF9uhsKKOhCMVuSpx` (`kindling.config.json` → `figma.fileKey`). A product fork starts from a copy of this file (13-adoption §3) or lets the `kickoff` skill create one.

| Page | Holds |
|---|---|
| `Cover` | name, version, links |
| `Foundations` | nine Sections rendered from bound variables/styles — Color · Primitives · Color · Semantic · Typography · Spacing · Radius · Size · Elevation · Opacity · Motion (03 §6); rebuilt by `push-to-figma` |
| `Atoms` · `Molecules` · `Organisms` · `Templates` | one Section per component: the component set **inside** its `DS · <Name> · Handoff` frame (figma-specsheet); an `Inbox` Section at the top lists what awaits review (04 W11) |
| `Lumen` | the example product's screens, `<Screen> / <Device> / <Mode>` |
| `Archive` | anything replaced; ignored by every skill (03 N17) |

**Variable collections:** `Primitives` (`value`) · `Semantic` (`light`, `dark`) · `Component` (`value`) · `Layout` (`desktop`, `tablet`, `mobile`) · `Motion` (`steady`, `reduced`, `lively`). Styles: Text (`typography/<style>/<size>`), Effect (`elevation/0–5`, `elevation/inner`, `effect/blur/sm|md`), gradient fills only when the brand owns one.

Naming, scopes and code syntax: 03-naming-conventions.md §1, N5b, §6. Audit of the current file: `kickoff/PHASE1-FIGMA-AUDIT.md`.
