# Internal alias block (AGENTS.md R5, R10 · 05 F26)

Every component that has a height, an icon or a border starts its `static styles` with this block. Size tokens are unitless; the `calc()` wrapper is the only place `px` appears.

```css
:host {
  --_sz-sm:    calc(var(--ds-size-component-sm,  32) * 1px);
  --_sz-md:    calc(var(--ds-size-component-md,  40) * 1px);
  --_sz-lg:    calc(var(--ds-size-component-lg,  48) * 1px);
  --_ico-sm:   calc(var(--ds-size-icon-sm,       16) * 1px);
  --_ico-md:   calc(var(--ds-size-icon-md,       20) * 1px);
  --_ico-lg:   calc(var(--ds-size-icon-lg,       24) * 1px);
  --_bw:       calc(var(--ds-size-border-default, 1) * 1px);
  --_bw-focus: calc(var(--ds-size-border-focus,   3) * 1px);
}
```

Height goes on the inner element as `min-height` with zero vertical padding; centring is `align-items: center` (R9, R10). The focus ring is `outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus); outline-offset: var(--_bw-focus)` on `:focus-visible` (05 F13a).
