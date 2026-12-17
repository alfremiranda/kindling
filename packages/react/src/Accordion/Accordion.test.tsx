/**
 * accordion-cmp-1 · the React wrappers pass ds-toggle on as onDsToggle and add nothing of their own. Real wrapper, real React 19, in happy-dom.
 */
import { describe, it, expect, afterEach } from 'vitest';
import * as React from 'react';
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Accordion, AccordionItem } from './Accordion.js';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | undefined;
let host: HTMLElement | undefined;

async function render(node: React.ReactNode): Promise<HTMLElement> {
  host = document.createElement('div');
  document.body.appendChild(host);
  root = createRoot(host);
  await act(async () => root!.render(node));
  await customElements.whenDefined('ds-accordion');
  return host;
}

afterEach(async () => {
  await act(async () => root?.unmount());
  host?.remove();
  document.body.innerHTML = '';
});

describe('accordion-cmp-1 · the React wrappers', () => {
  it('onDsToggle is called with { open } when the person opens an item', async () => {
    const calls: boolean[] = [];
    const h = await render(
      <Accordion variant="contained" size="sm">
        <AccordionItem onDsToggle={(e) => calls.push((e as CustomEvent).detail.open)}>
          <span slot="heading">Shipping</span>
          Two working days.
        </AccordionItem>
      </Accordion>,
    );
    const item = h.querySelector('ds-accordion-item')!;
    await (item as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    item.shadowRoot!.querySelector('button')!.click();
    expect(calls).toEqual([true]);
    expect(h.querySelector('ds-accordion')!.getAttribute('variant')).toBe('contained');
  });

  it('open is the element state: it reflects and fires no event when set from React', async () => {
    const calls: boolean[] = [];
    const h = await render(
      <Accordion>
        <AccordionItem open onDsToggle={(e) => calls.push((e as CustomEvent).detail.open)}>
          <span slot="heading">Returns</span>
          Thirty days.
        </AccordionItem>
      </Accordion>,
    );
    const item = h.querySelector('ds-accordion-item')!;
    expect(item.hasAttribute('open')).toBe(true);
    expect(calls).toEqual([]);
  });
});
