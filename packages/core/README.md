# @kindling-ds/core

Kindling's accessible Web Components, built with [Lit](https://lit.dev): 25 components in light and dark, themed with CSS custom properties. They work in plain HTML and in any framework.

[Storybook and docs](https://alfremiranda.github.io/kindling/) · [Source](https://github.com/alfremiranda/kindling)

```sh
npm install @kindling-ds/core @kindling-ds/tokens
```

```js
import '@kindling-ds/tokens/tokens.css';
import '@kindling-ds/tokens/effects.css';
import '@kindling-ds/tokens/motion.css';
import '@kindling-ds/core'; // or one component: '@kindling-ds/core/button'
```

```html
<ds-field label="Email">
  <ds-input type="email" name="email"></ds-input>
</ds-field>
<ds-button variant="primary">Save changes</ds-button>
```

- **Dark mode:** set `data-theme="dark"` on `<html>`, or on any part of the page.
- **Fonts:** the tokens name Inter and Geist Mono, which are not included. Load them yourself, or set `--ds-typography-family-sans` and `--ds-typography-family-mono`.
- **React:** use [`@kindling-ds/react`](https://www.npmjs.com/package/@kindling-ds/react).
- **Before 1.0:** a minor version can contain breaking changes. The changelog names them.

MIT © Alfredo Miranda
