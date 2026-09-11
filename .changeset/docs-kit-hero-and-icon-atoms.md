---
"@ds/docs-kit": minor
"@ds/core": patch
---

Add `@ds/docs-kit`: framework-neutral Lit custom elements for Storybook MDX doc-page chrome, shared with the Foundations pages so component docs and Foundations match. One primitive so far — `ds-doc-hero` (eyebrow, heading, lead, meta chips) — the rest of the set follows once this seam is proven.

Icon's docs page now opens with `<ds-doc-hero>` instead of a plain heading and paragraph, and no longer duplicates its changelog entry from `CHANGELOG.md` — the Changelog section is a pointer to it now, not a second copy that can drift. A `ds-doc-changelog` that reads `CHANGELOG.md` directly and renders it, so the pointer becomes unnecessary, is deferred until the primitive set has more than `ds-doc-hero`.

Also files Icon under `Atoms/Icon` in Storybook, not `Components/Icon` — its own spec (`layer: "atom"`) and 03 §3 already called for the atomic-layer bucket; it was never filed there.
