---
"@ds/docs-kit": patch
---

`ds-doc-section`'s default slot no longer caps width at 80ch — that assumed the body was always prose, which broke as soon as Foundations' wide grids and tables needed the primitive too. A consumer that wants a prose measure sets it on its own content, same as `_helpers.ts`'s `.k-section h2 + p` always did rather than the section wrapper itself. No change for Icon's page: its sections were already narrower than 80ch at the docs column's own width.
