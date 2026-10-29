# @ds/theme

## 0.1.0

### Minor Changes

- 8bc25da: New package `@ds/theme`, the Kindling theme engine: `generateTheme(config)` regenerates the Primitives (six OKLCH colour ramps with contrast-targeted lightness per step, corner radii, scaled sizes, spacing and type) from an accent, a neutral, status colours, radius, scale, shadow and fonts, and `toCSS`, `toDTCG`, `toFigmaVariables` and `toThemeCode` write the result. Pure TypeScript with no Node APIs; the default theme's CSS is byte-identical to `dist/tokens.css`, and every generated theme passes the same contrast rules as `tokens:validate`. `@ds/tokens` exports those rules as `@ds/tokens/rules/contrast.js`, and `tokens:validate` now runs them from there.

### Patch Changes

- Updated dependencies [8bc25da]
- Updated dependencies [afb576c]
  - @ds/tokens@0.4.0
