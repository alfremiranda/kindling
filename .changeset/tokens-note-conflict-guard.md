---
"@ds/tokens": patch
---

`lines-to-dtcg.mjs` (the `sync-figma-tokens` converter) now refuses to *silently* overwrite a token whose existing `source/*.json` entry carries an `$extensions.kindling.note` (a documented F5b-style exception, e.g. `foreground/subtle` and `foreground/disabled`) when the incoming Figma value no longer matches what the note describes. Figma stays authoritative — the write still happens — but the run now exits non-zero and names the token on stderr instead of dropping the override with no signal. Verified in both directions by `scripts/verify-note-guard.mjs` (now part of `test`): silent on a clean round-trip where Figma matches the note, loud when it doesn't, and a no-op for tokens with no note at all.
