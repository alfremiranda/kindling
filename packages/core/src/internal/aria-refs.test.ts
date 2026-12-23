/**
 * aria-refs.test.ts — the forwarding contract (internal/aria-refs.ts) asserted on every control that uses it, directly, with no tooltip
 * in the way. QA runs of 2026-12-23 found that button, checkbox and select (and the rest) were guarded only from tooltip.test.ts.
 *
 * happy-dom has no ElementInternals and no ARIA element reflection, so both are small stand-ins, as in tooltip.test.ts.
 */
import { describe, it, expect, beforeAll, afterAll, afterEach } from 'vitest';

(HTMLElement.prototype as unknown as { attachInternals: () => unknown }).attachInternals = function () {
  const record: Record<string, unknown> = {};
  return new Proxy(record, {
    get(target, key: string) {
      if (key in target) return target[key];
      if (key === 'validity') return { valid: true };
      if (key === 'labels') return [];
      if (key === 'willValidate') return true;
      if (key === 'checkValidity' || key === 'reportValidity') return () => true;
      if (key === 'validationMessage') return '';
      if (key === 'form') return null;
      return () => undefined;
    },
    set(target, key: string, value) {
      target[key] = value;
      return true;
    },
  });
};

const ATTR: Record<string, string> = { ariaDescribedByElements: 'aria-describedby', ariaLabelledByElements: 'aria-labelledby' };
const explicit = new WeakMap<Element, Record<string, { els: Element[]; attr: string | null }>>();
const defineReflection = (): void => {
  for (const [prop, attr] of Object.entries(ATTR)) {
    Object.defineProperty(Element.prototype, prop, {
      configurable: true,
      get(this: Element) {
        const rec = explicit.get(this)?.[prop];
        if (rec && this.getAttribute(attr) === rec.attr) return rec.els;
        const ids = (this.getAttribute(attr) ?? '').split(/\s+/).filter(Boolean);
        const root = this.getRootNode() as Document | ShadowRoot;
        const found = ids.map((id) => root.querySelector?.(`[id="${id}"]`)).filter(Boolean) as Element[];
        return found.length ? found : null;
      },
      set(this: Element, value: Element[] | null) {
        const all = explicit.get(this) ?? {};
        explicit.set(this, all);
        if (!value || !value.length) {
          delete all[prop];
          this.removeAttribute(attr);
          return;
        }
        this.setAttribute(attr, '');
        all[prop] = { els: [...value], attr: '' };
      },
    });
  }
};
const removeReflection = (): void => {
  for (const prop of Object.keys(ATTR)) delete (Element.prototype as unknown as Record<string, unknown>)[prop];
};

import '../accordion/ds-accordion-item.js';
import '../button/ds-button.js';
import '../checkbox/ds-checkbox.js';
import '../combobox/ds-combobox.js';
import '../input/ds-input.js';
import '../link/ds-link.js';
import '../radio/ds-radio.js';
import '../select/ds-select.js';
import '../switch/ds-switch.js';
import '../textarea/ds-textarea.js';

beforeAll(defineReflection);
afterAll(removeReflection);
afterEach(() => void (document.body.innerHTML = ''));

type Host = HTMLElement & { updateComplete: Promise<unknown>; ariaDescribedByElements: Element[] | null; ariaLabelledByElements: Element[] | null };
type Native = Element & { ariaDescribedByElements: Element[] | null; ariaLabelledByElements: Element[] | null };

const controls: Array<[tag: string, markup: string, native: string]> = [
  ['ds-accordion-item', '<ds-accordion-item heading="Shipping">Body</ds-accordion-item>', 'button'],
  ['ds-button', '<ds-button>Copy</ds-button>', 'button'],
  ['ds-checkbox', '<ds-checkbox>Agree</ds-checkbox>', 'input'],
  ['ds-combobox', '<ds-combobox aria-label="Fruit"><ds-listbox-option value="a">Apple</ds-listbox-option></ds-combobox>', '.trigger'],
  ['ds-input', '<ds-input aria-label="Name"></ds-input>', 'input'],
  ['ds-link', '<ds-link href="#x">Docs</ds-link>', 'a'],
  ['ds-radio', '<ds-radio value="a">A</ds-radio>', 'input'],
  ['ds-select', '<ds-select aria-label="Plan"><option>One</option></ds-select>', 'select'],
  ['ds-switch', '<ds-switch>Wi-Fi</ds-switch>', 'input'],
  ['ds-textarea', '<ds-textarea aria-label="Notes"></ds-textarea>', 'textarea'],
];

async function mount(markup: string): Promise<{ host: Host; ext: HTMLElement }> {
  const wrap = document.createElement('div');
  wrap.innerHTML = `${markup}<span id="ext">Extra hint</span>`;
  document.body.appendChild(wrap);
  const host = wrap.firstElementChild as Host;
  await host.updateComplete;
  return { host, ext: wrap.querySelector('#ext') as HTMLElement };
}

describe('aria-refs: every control hands external references to its native element', () => {
  for (const [tag, markup, native] of controls) {
    describe(tag, () => {
      it('ariaDescribedByElements reaches the native element', async () => {
        const { host, ext } = await mount(markup);
        host.ariaDescribedByElements = [ext];
        await host.updateComplete;
        const inner = host.shadowRoot!.querySelector(native) as Native;
        expect(inner.ariaDescribedByElements).toContain(ext);
      });
      it('ariaLabelledByElements reaches the native element', async () => {
        const { host, ext } = await mount(markup);
        host.ariaLabelledByElements = [ext];
        await host.updateComplete;
        const inner = host.shadowRoot!.querySelector(native) as Native;
        expect(inner.ariaLabelledByElements).toContain(ext);
      });
      it('setting null removes the reference again', async () => {
        const { host, ext } = await mount(markup);
        host.ariaDescribedByElements = [ext];
        await host.updateComplete;
        host.ariaDescribedByElements = null;
        await host.updateComplete;
        const inner = host.shadowRoot!.querySelector(native) as Native;
        expect(inner.ariaDescribedByElements ?? []).not.toContain(ext);
      });
    });
  }
  it('a checkbox keeps its own description first, then the external one', async () => {
    const { host, ext } = await mount('<ds-checkbox description="Needed">Agree</ds-checkbox>');
    host.ariaDescribedByElements = [ext];
    await host.updateComplete;
    const inner = host.shadowRoot!.querySelector('input') as Native;
    expect(inner.ariaDescribedByElements).toEqual([host.shadowRoot!.getElementById('description'), ext]);
  });
});
