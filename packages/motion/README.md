# @kindling-ds/motion

Kindling's motion presets, built on [Motion](https://motion.dev) and the motion tokens. They follow the person's reduced-motion setting.

[Storybook and docs](https://alfremiranda.github.io/kindling/) · [Source](https://github.com/alfremiranda/kindling)

```sh
npm install @kindling-ds/motion @kindling-ds/tokens
```

```js
import '@kindling-ds/tokens/tokens.css';
import '@kindling-ds/tokens/motion.css';
import { enter, exit } from '@kindling-ds/motion';

await enter(panel, { from: 'bottom' });
await exit(panel, { to: 'bottom' });
```

Presets: `enter`, `exit`, `emphasis`, `expand`, `collapse`, `overlay`, `indicator`, `sequence`, `skeleton` and `page`. `layout()` animates a change of layout and is in `@kindling-ds/motion/layout`.

MIT © Alfredo Miranda
