# @kindling-ds/react

React components for Kindling, thin wrappers around the Web Components of `@kindling-ds/core`. React 18 and 19.

[Storybook and docs](https://alfremiranda.github.io/kindling/) · [Source](https://github.com/alfremiranda/kindling)

```sh
npm install @kindling-ds/react @kindling-ds/tokens
```

```jsx
import '@kindling-ds/tokens/tokens.css';
import '@kindling-ds/tokens/effects.css';
import '@kindling-ds/tokens/motion.css';
import { useState } from 'react';
import { Button, Dialog } from '@kindling-ds/react';

export function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="primary" onDsClick={() => setOpen(true)}>Invite people</Button>
      <Dialog open={open} onDsClose={() => setOpen(false)}>
        <span slot="title">Invite people</span>
        <p>They get an email with a link.</p>
      </Dialog>
    </>
  );
}
```

- Events are `onDs…` props: `ds-change` is `onDsChange`.
- `Dialog`, `Alert`, `Toast` and `Tabs` are controlled: they change when your state does.
- With a framework that renders on the server, use them in a client component.

MIT © Alfredo Miranda
