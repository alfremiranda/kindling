# @kindling-ds/tokens

Kindling's design tokens, synced from Figma: colour, type, spacing, size, radius, elevation and motion, in light and dark.

[Storybook and docs](https://alfremiranda.github.io/kindling/) · [Source](https://github.com/alfremiranda/kindling)

```sh
npm install @kindling-ds/tokens
```

| Import | What it holds |
|---|---|
| `@kindling-ds/tokens/tokens.css` | Every token as a `--ds-*` custom property |
| `@kindling-ds/tokens/typography.css` | Text style classes |
| `@kindling-ds/tokens/effects.css` | Shadows and blurs |
| `@kindling-ds/tokens/motion.css` | Durations, easings and the reduced-motion rules |
| `@kindling-ds/tokens/theme.css` | The same tokens for Tailwind v4 |
| `@kindling-ds/tokens` | Token names and helpers for TypeScript |
| `@kindling-ds/tokens/source/*` | The source files, in the DTCG format |

Set `data-theme="dark"` on `<html>`, or on any part of the page, for dark mode. Size and spacing tokens have no unit: use `calc(var(--ds-spacing-inset-md) * 1px)`.

The tokens name Inter and Geist Mono. The fonts are not included.

MIT © Alfredo Miranda
