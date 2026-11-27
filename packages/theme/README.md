# @kindling-ds/theme

The Kindling theme engine. A `ThemeConfig` in, a regenerated token graph out: pure TypeScript, no Node APIs, no DOM, no network, deterministic. It runs in the browser (Kindling Studio) and in Node.

```ts
import { generateTheme, toCSS, toDTCG, toFigmaVariables, toThemeCode } from '@kindling-ds/theme';

const theme = generateTheme({ preset: 'playful', accent: '#e11d48', scale: 105 });
theme.notes;     // what the engine adjusted, in words
theme.findings;  // tokens:validate's contrast rules (F10 to F14, F12a) on this theme, both modes
toCSS(theme);    // the text of dist/tokens.css for this theme: dark, light island, device and reduced-motion blocks
toDTCG(theme);   // the five DTCG trees, the shape of packages/tokens/source
toFigmaVariables(theme); // stub: what the Phase 3 plugin applies
toThemeCode(theme, 'Mine'); // { kindling: 'theme/1', name, config, primitives } for share and paste-import
```

`ThemeConfig`: `accent` (hex), `neutral` (`kindling` · `slate` · `stone` · `pure` · `tint`), `status { danger, success, warning, info }`, `radius` (`none` · `sm` · `md` · `lg` · `full`), `scale` (90 to 110), `shadow` (`flat` · `soft` · `strong`), `fonts { heading, body }` (eight curated families) and an optional `preset` (`default` · `minimal` · `playful` · `enterprise`). JSON Schemas: `themeConfigSchema`, `themeCodeSchema`.

## What it changes, and what it does not

It regenerates the **Primitives**: the six colour ramps (contrast-targeted lightness per step in OKLCH, so the semantic pairs that pass today pass for any hue), the corner radii, and the scaled sizes, spacing and type sizes. The **Semantic and Component layers are not edited**: they alias ramp steps, so swapping the ramps re-themes everything.

- **The default theme is Kindling.** `toCSS(generateTheme())` is byte-identical to `packages/tokens/dist/tokens.css` (tested). The engine carries its own port of the build's resolver and formatter (`resolve.ts`), proven against the real file.
- **Every generated theme passes the shared contrast rules.** They live in `@kindling-ds/tokens/rules/contrast.js`, which `tokens:validate` runs too. The property test generates 4 presets × 5 neutrals × 331 accents (some with random status colours) and requires 0 failures and identical output on a second run.
- **Accent rule:** the exact accent is kept at step 600 when it reaches 4.5:1 on the theme's `gray/50`; otherwise 600 is a darker shade of the same hue and the exact colour is pinned at the nearest step at or below 500. Fix loops guarantee 600 and 700 at 4.5:1 on `gray/50` and 300 and 400 at 4.5:1 on `gray/950`. Status colours are generated the same way.
- **Scale** multiplies size, spacing, type sizes and line heights. It never changes the 44 px touch target or a border width, and never takes `size/24` (shared by `size/component/xs` and `size/touch/min`, SC 2.5.8) below 24.

## Not everything is a primitive alias

Five groups of values are literals in the Semantic or Layout collections, so a theme has to replace them (`SEMANTIC_OVERRIDES`, and a note on every theme that does):

1. `color/foreground/subtle` in light and `color/foreground/disabled` in dark are literal greys. A generated neutral replaces them, and a small deterministic search moves them only when a theme would otherwise leave them outside the rules (4.5:1 for subtle; 1.5 to 3:1 for disabled).
2. `typography/family/sans` and `/display` are the font names.
3. `color/shadow/soft`, `/medium`, `/strong`: `flat` is transparent, `strong` is 1.7 times the alpha, which falls between Kindling's fixed alpha steps.
4. `typography/line-height/*` in Layout are numbers.
5. A step of an accent ramp never goes darker than `gray/950`: below that no single grey reads as disabled on both it and `gray/800` in dark.

## Layout

`resolve.ts` token graph → CSS · `ramps.ts` and `color.ts` the colour science · `fit.ts` the two literal greys · `theme.ts` config, presets, generation, outputs · `code.ts` the theme code and the schemas · `defaults.ts` Kindling's own source.
