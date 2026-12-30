# @ds/docs-kit

## 0.2.4

### Patch Changes

- Updated dependencies [0a42e5c]
  - @kindling-ds/tokens@0.5.1

## 0.2.3

### Patch Changes

- ffc4e62: The packages are ready for npm: each has a README, a licence and links to the source, and leaves out tests and stories. Core no longer depends on docs-kit.
- Updated dependencies [77b983b]
- Updated dependencies [027db23]
- Updated dependencies [94c0fb6]
- Updated dependencies [2ff3820]
- Updated dependencies [dba8bb1]
- Updated dependencies [1b36a8f]
- Updated dependencies [e23b8b4]
- Updated dependencies [c8f210f]
- Updated dependencies [584de12]
- Updated dependencies [429a5ff]
- Updated dependencies [ffc4e62]
- Updated dependencies [f587239]
- Updated dependencies [bce0195]
- Updated dependencies [a481156]
- Updated dependencies [4ae3b86]
- Updated dependencies [6111b73]
- Updated dependencies [4b8221e]
  - @kindling-ds/tokens@0.5.0

## 0.2.2

### Patch Changes

- Updated dependencies [8bc25da]
- Updated dependencies [afb576c]
  - @ds/tokens@0.4.0

## 0.2.1

### Patch Changes

- Updated dependencies [999d30b]
- Updated dependencies [02d767c]
- Updated dependencies [99cebcd]
  - @ds/tokens@0.3.0

## 0.2.0

### Minor Changes

- 479827e: Add `ds-doc-dos-donts`: two labelled columns, Do and Don't. Baseline from figma-specsheet's `11 · Do / Don't` frame (`_docs/Guidance Card`) — different glyphs (✓/✕) and text labels ("Do"/"Don't") for each column, so the distinction survives with colour removed entirely (SC 1.4.1); the marker glyph's status colour is additive on top of that, verified ≥ 3:1 against the page background in both modes from the real generated tokens (SC 1.4.11), same method as Icon's `icon-a11y-3`. List text stays neutral — only the marker glyph carries colour.

  Three visual treatments were built and compared side by side on Icon's page before landing on this one; the other two never shipped.

- 2979995: Add `@ds/docs-kit`: framework-neutral Lit custom elements for Storybook MDX doc-page chrome, shared with the Foundations pages so component docs and Foundations match. One primitive so far — `ds-doc-hero` (eyebrow, heading, lead, meta chips) — the rest of the set follows once this seam is proven.

  Icon's docs page now opens with `<ds-doc-hero>` instead of a plain heading and paragraph, and no longer duplicates its changelog entry from `CHANGELOG.md` — the Changelog section is a pointer to it now, not a second copy that can drift. A `ds-doc-changelog` that reads `CHANGELOG.md` directly and renders it, so the pointer becomes unnecessary, is deferred until the primitive set has more than `ds-doc-hero`.

  Also files Icon under `Atoms/Icon` in Storybook, not `Components/Icon` — its own spec (`layer: "atom"`) and 03 §3 already called for the atomic-layer bucket; it was never filed there.

### Patch Changes

- 0e1c5f7: `ds-doc-hero`'s `.eyebrow` no longer colours a static label with `action/primary/default` — an actionable-surface token on non-interactive text is a false affordance regardless of contrast. It now uses `foreground/muted`, which also clears 1.4.3 on `background/default` and `background/subtle` in both modes where the action token did not.
- d12d313: `ds-doc-section`'s default slot no longer caps width at 80ch — that assumed the body was always prose, which broke as soon as Foundations' wide grids and tables needed the primitive too. A consumer that wants a prose measure sets it on its own content, same as `_helpers.ts`'s `.k-section h2 + p` always did rather than the section wrapper itself. No change for Icon's page: its sections were already narrower than 80ch at the docs column's own width.
- Updated dependencies [3d7ec36]
- Updated dependencies [1d7039e]
- Updated dependencies [3e84540]
- Updated dependencies [a5a4e5f]
- Updated dependencies [c3a9ca3]
- Updated dependencies [52b3604]
- Updated dependencies [4ceeb7a]
- Updated dependencies [932fc57]
- Updated dependencies [ce693d7]
- Updated dependencies [18eca46]
- Updated dependencies [e8c80f8]
- Updated dependencies [b4f8edf]
  - @ds/tokens@0.2.0
