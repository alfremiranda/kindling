# @ds/theme

## 0.2.0

### Minor Changes

- 1ab0752: `toFigmaVariables(theme, base, { full: true })` lists every variable a theme can change, not only what differs from Kindling, so the Kindling Theme Figma plugin can switch a file from one theme to another and back (Kindling's own shadows are links to alpha primitives, not literals). Without the option nothing changes.
- 44103a9: `parseThemeCode` now also reads the short flat theme code that Kindling Studio's Copy button writes (`accent`, `neutral`, `corners`, `shadows`, `scale`, `fonts`, optional `status`), not only the full form with `config`. New `toShortCode(config)` writes it. Studio and the Kindling Theme Figma plugin now accept each other's codes.

### Patch Changes

- 3fe0fad: A theme code with a non-text colour now fails with a readable ThemeConfigError, and an empty name falls back to "My theme".
- 0a42e5c: Textarea no longer turns into a pill under a theme with fully round corners (Playful). New token `radius/control-multiline`, the control radius capped at the container radius, drives Textarea's corners; buttons and inputs keep their pills. The theme engine sets the new `radius/multiline` primitive for every corner choice.
- Updated dependencies [0a42e5c]
  - @kindling-ds/tokens@0.5.1

## 0.1.1

### Patch Changes

- 429a5ff: The theme engine's `tokens.css` output mirrors the tokens build: a `[data-motion-scheme]` block per motion scheme, with reduced motion emitted after it so it always wins.
- ffc4e62: The packages are ready for npm: each has a README, a licence and links to the source, and leaves out tests and stories. Core no longer depends on docs-kit.
- bce0195: `kindling.config.json` has a `scope` key: the npm scope the packages live under, which falls back to the prefix. `@kindling-ds/tokens` exports a generated `scope` constant next to `prefix`, and the generated file headers name `@<scope>/tokens`; `toCSS` takes an optional `scope` for the same header. Nothing changes today (the scope is still `ds`). `scripts/apply-scope.mjs` renames the packages when the organisation is confirmed.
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

## 0.1.0

### Minor Changes

- 8bc25da: New package `@ds/theme`, the Kindling theme engine: `generateTheme(config)` regenerates the Primitives (six OKLCH colour ramps with contrast-targeted lightness per step, corner radii, scaled sizes, spacing and type) from an accent, a neutral, status colours, radius, scale, shadow and fonts, and `toCSS`, `toDTCG`, `toFigmaVariables` and `toThemeCode` write the result. Pure TypeScript with no Node APIs; the default theme's CSS is byte-identical to `dist/tokens.css`, and every generated theme passes the same contrast rules as `tokens:validate`. `@ds/tokens` exports those rules as `@ds/tokens/rules/contrast.js`, and `tokens:validate` now runs them from there.

### Patch Changes

- Updated dependencies [8bc25da]
- Updated dependencies [afb576c]
  - @ds/tokens@0.4.0
