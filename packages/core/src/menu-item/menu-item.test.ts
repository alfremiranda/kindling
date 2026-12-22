/**
 * menu-item.test.ts — menu-item.ac.md turned into tests (AC2). Geometry and the accessibility tree are checked in Chromium by
 * apps/storybook/scripts/verify-menu-browser.mjs; here the wiring is tested.
 */
import { describe, it, expect, afterEach, beforeAll } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { CSSResult } from 'lit';
import { DsMenuItem } from './ds-menu-item.js';

const internalsOf = new WeakMap<HTMLElement, Record<string, unknown>>();
beforeAll(() => {
  (HTMLElement.prototype as unknown as { attachInternals: () => unknown }).attachInternals = function (this: HTMLElement) {
    const record: Record<string, unknown> = { role: null };
    internalsOf.set(this, record);
    return new Proxy(record, { get: (t, k: string) => (k in t ? t[k] : () => undefined), set: (t, k: string, v) => ((t[k] = v), true) });
  };
});
const spec = JSON.parse(readFileSync(resolve(process.cwd(), 'src/menu-item/menu-item.spec.json'), 'utf8'));
const css = ([DsMenuItem.styles].flat(Infinity) as CSSResult[]).map((s) => s.cssText).join('\n');

async function row(attrs = '', text = 'Label'): Promise<DsMenuItem> {
  document.body.insertAdjacentHTML('beforeend', `<ds-menu-item ${attrs}>${text}</ds-menu-item>`);
  const el = document.body.lastElementChild as DsMenuItem;
  await el.updateComplete;
  return el;
}
const roleOf = (el: HTMLElement): unknown => internalsOf.get(el)?.role;
afterEach(() => {
  document.body.innerHTML = '';
});

describe('menu-item-bld: roles', () => {
  it.each([
    ['action', 'menuitem'],
    ['danger', 'menuitem'],
    ['checkbox', 'menuitemcheckbox'],
    ['radio', 'menuitemradio'],
  ])('type=%s is %s', async (type, role) => {
    expect(roleOf(await row(`type=${type}`))).toBe(role);
  });
  it('checkable rows expose aria-checked', async () => {
    const el = await row('type=checkbox checked');
    expect(internalsOf.get(el)?.ariaChecked).toBe('true');
  });
  it('is focusable by script, not in the tab order', async () => {
    expect((await row()).getAttribute('tabindex')).toBe('-1');
  });
});

describe('menu-item-int: activation', () => {
  it('click emits ds-activate with the value', async () => {
    const el = await row('value=x');
    let detail: unknown;
    el.addEventListener('ds-activate', (e) => (detail = (e as CustomEvent).detail));
    el.click();
    expect(detail).toMatchObject({ value: 'x' });
  });
  it('Enter and Space activate', async () => {
    const el = await row();
    let n = 0;
    el.addEventListener('ds-activate', () => n++);
    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    el.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));
    expect(n).toBe(2);
  });
  it('checkbox toggles', async () => {
    const el = await row('type=checkbox');
    el.click();
    expect(el.checked).toBe(true);
    el.click();
    expect(el.checked).toBe(false);
  });
  it('radio selects and clears the others in its group', async () => {
    document.body.insertAdjacentHTML('beforeend', `<ds-menu-group><ds-menu-item type="radio" checked>A</ds-menu-item><ds-menu-item type="radio">B</ds-menu-item></ds-menu-group>`);
    const [a, b] = [...document.querySelectorAll<DsMenuItem>('ds-menu-item')];
    b!.click();
    expect(b!.checked).toBe(true);
    expect(a!.checked).toBe(false);
  });
  it('disabled: aria-disabled, stays focusable, blocks activation (R8)', async () => {
    const el = await row('disabled');
    expect(internalsOf.get(el)?.ariaDisabled).toBe('true');
    expect(el.getAttribute('tabindex')).toBe('-1');
    let n = 0;
    el.addEventListener('ds-activate', () => n++);
    el.click();
    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(n).toBe(0);
  });
});

describe('menu-item-bld: shortcut and tokens', () => {
  it('shortcut shows only with show-shortcut', async () => {
    expect((await row('shortcut="⌘K"')).shadowRoot!.querySelector('.shortcut')).toBeNull();
    expect((await row('shortcut="⌘K" show-shortcut')).shadowRoot!.querySelector('.shortcut')).not.toBeNull();
  });
  it('styles use menu tokens, no raw colours; forced-colors handled', () => {
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|rgb\(/i);
    expect(css).toContain('--ds-menu-item-background-hover');
    expect(css).toContain('forced-colors');
  });
  it('spec matrix covers 40 variants', () => {
    expect(spec.matrix).toHaveLength(40);
  });
});
