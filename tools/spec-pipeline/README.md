# Spec pipeline (Figma 08 block → spec.json + ac.md)

Moved into the repo from the local `../kindling-wip` folder on 2026-12-11 so it exists in cloud sessions too. It covers the eight components built from a block file: Alert, Avatar, Card, Dialog, Link, Tabs, Toast, Tooltip. The earlier ten (Button to Badge) were read by hand through `read-figma-component` and have no generator here.

| File | What it is |
|---|---|
| `blocks/<name>.yaml` | The text of the component's **08 · Spec** block in Figma, copied verbatim. A cache: re-read it from Figma before you regenerate. |
| `gen_<name>_spec.py` | Builds `packages/core/src/<name>/<name>.spec.json` from the block plus the canvas facts it records (variant node ids, tokens). |
| `ac_<name>.py` | The acceptance-criteria tuples for the component. |
| `gen_ac.py` | Writes `<name>.ac.md` from those tuples. |
| `regen_<name>.sh` | Runs the three above, copies the AC outline into the spec, then validates. |
| `validate.mjs <names…>` | Validates spec, AC front matter, every mini-log entry and the QA report against `kickoff/schemas`. |
| `blockhash.mjs <names…>` | A per-line hash of a block file, to compare with Figma. |

## Re-reading a block

1. Read the 08 · Spec text node with `use_figma` (the node id is `figma.frame` in the spec for Card, Dialog, Tabs, Avatar, Link; for the others look under the sheet's `spec-block` frame).
2. Write it to `blocks/<name>.yaml` verbatim and check the size: the character count and line count must match `characters.length` and `characters.split('\n').length` from Figma.
3. Run `bash tools/spec-pipeline/regen_<name>.sh`.
4. Re-record the property definitions in `figma/code-connect/figma-properties.json` (snippet in `figma/code-connect/README.md`) and move `recordedAt`, or the Code Connect drift test fails.

**Run `regen_*.sh` only right after a real Figma read.** Every run stamps `figma.readAt` with the current time (Tooltip's generator pins it), and a spec must not claim a read that did not happen. To check the scripts without a read, run them and then `git checkout -- packages/core/src`.
