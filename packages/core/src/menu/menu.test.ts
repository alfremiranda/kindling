/**
 * menu.test.ts — menu.ac.md and menu-item.ac.md turned into tests (AC2).
 *
 * happy-dom has no top layer, no popover, no layout and no ARIA element reflection, so the popover methods are stubbed here and the
 * wiring is tested: roles, the keyboard map, roving tabindex, typeahead, the close reasons, the events, the checkable rows.
 * The geometry (anchor positioning, flip, shift, RTL, the accessibility tree) is the browser's job:
 * apps/storybook/scripts/verify-menu-browser.mjs. The keyboard map and the close behaviour are mutation-checked: the same table is
 * run against subclasses with the map broken, and must report mismatches.
 */
import { describe, it, expect, afterEach, beforeAll } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { CSSResult } from 'lit';
import { DsMenu } from './ds-menu.js';
import '../divider/ds-divider.js';

const internalsOf = new WeakMap<HTMLElement, Record<string, unknown>>();
beforeAll(() => {
  (HTMLElement.prototype as unknown as { attachInternals: () => unknown }).attachInternals = function (this: HTMLElement) {
    const record: Record<string, unknown> = { role: null };
    internalsOf.set(this, record);
    return new Proxy(record, {
      get: (t, k: string) => (k in t ? t[k] : () => undefined),
      set: (t, k: string, v) => ((t[k] = v), true),
    });
  };
  // happy-dom refuses focus() on anything with a `disabled` attribute; a browser focuses a custom element with tabindex (R8: disabled rows stay focusable).
  const nativeFocus = HTMLElement.prototype.focus;
  HTMLElement.prototype.focus = function (this: HTMLElement, o?: FocusOptions) {
    const was = this.hasAttribute('disabled') && this.localName === 'ds-menu-item';
    if (was) this.removeAttribute('disabled');
    nativeFocus.call(this, o);
    if (was) this.setAttribute('disabled', '');
  };
  const proto = HTMLElement.prototype as unknown as Record<string, unknown>;
  proto.showPopover = function (this: HTMLElement) {
    this.setAttribute('data-shown', '');
  };
  proto.hidePopover = function (this: HTMLElement) {
    this.removeAttribute('data-shown');
  };
});

const spec = JSON.parse(readFileSync(resolve(process.cwd(), 'src/menu/menu.spec.json'), 'utf8'));
const flat = (s: unknown): CSSResult[] => [s].flat(Infinity) as CSSResult[];
const css = flat(DsMenu.styles).map((s) => s.cssText).join('\n');

type Ctor = typeof DsMenu;
let seq = 0;
function build(Cls?: Ctor, rows = ''): { menu: DsMenu; trigger: HTMLButtonElement; items: HTMLElement[]; events: string[] } {
  let tag = 'ds-menu';
  if (Cls) {
    tag = `ds-menu-mut-${seq++}`;
    customElements.define(tag, Cls as unknown as CustomElementConstructor);
  }
  document.body.insertAdjacentHTML(
    'beforeend',
    `<${tag}><button slot="trigger">Actions</button>${
      rows ||
      `<ds-menu-item value="edit">Edit</ds-menu-item>
       <ds-menu-item value="dup">Duplicate</ds-menu-item>
       <ds-menu-item value="arc" disabled>Archive</ds-menu-item>
       <ds-divider></ds-divider>
       <ds-menu-item type="danger" value="del">Delete</ds-menu-item>`
    }</${tag}>`,
  );
  const menu = document.body.lastElementChild as DsMenu;
  const events: string[] = [];
  menu.addEventListener('ds-open', () => events.push('open'));
  menu.addEventListener('ds-close', (e) => events.push(`close:${(e as CustomEvent).detail.reason}`));
  return { menu, trigger: menu.querySelector('button')!, items: [...menu.querySelectorAll<HTMLElement>('ds-menu-item')], events };
}
const tick = async (m: DsMenu): Promise<void> => {
  await m.updateComplete;
  await Promise.all([...m.querySelectorAll('ds-menu-item')].map((i) => (i as unknown as { updateComplete: Promise<unknown> }).updateComplete));
};
const key = (el: Element | null, k: string, init: KeyboardEventInit = {}): void => {
  // happy-dom does not bubble an event from a slotted row through the slot into the shadow tree, a browser does: aim at the popup.
  const host = el?.closest?.('ds-menu, [class]')?.tagName.toLowerCase().startsWith('ds-menu') ? (el!.closest('ds-menu, [class]') as HTMLElement) : (el?.parentElement as HTMLElement | null);
  const target = host?.shadowRoot?.querySelector('.menu') && el !== el?.closest('button') ? host.shadowRoot.querySelector('.menu')! : (el ?? document.body);
  target.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, composed: true, cancelable: true, ...init }));
};
const active = (): string => (document.activeElement as HTMLElement | null)?.textContent?.trim() ?? '';
const popup = (m: DsMenu): HTMLElement => m.shadowRoot!.querySelector('.menu')!;

afterEach(() => {
  document.body.innerHTML = '';
});

/** The keyboard map from the sheet as one table; returns every mismatch so mutants can be checked. */
async function keyboardMismatches(Cls?: Ctor): Promise<string[]> {
  const bad: string[] = [];
  const { menu, trigger } = build(Cls);
  await tick(menu);
  const expectFocus = (label: string, want: string): void => {
    if (active() !== want) bad.push(`${label}: wanted ${want}, got ${active()}`);
  };
  key(trigger, 'ArrowDown');
  await tick(menu);
  expectFocus('open with ArrowDown', 'Edit');
  const p = popup(menu);
  key(document.activeElement, 'ArrowDown');
  expectFocus('ArrowDown', 'Duplicate');
  key(document.activeElement, 'ArrowDown');
  expectFocus('ArrowDown reaches disabled', 'Archive');
  key(document.activeElement, 'ArrowUp');
  expectFocus('ArrowUp', 'Duplicate');
  key(document.activeElement, 'End');
  expectFocus('End', 'Delete');
  key(document.activeElement, 'ArrowDown');
  expectFocus('ArrowDown wraps', 'Edit');
  key(document.activeElement, 'ArrowUp');
  expectFocus('ArrowUp wraps', 'Delete');
  key(document.activeElement, 'Home');
  expectFocus('Home', 'Edit');
  key(document.activeElement, 'd');
  expectFocus('typeahead d', 'Duplicate');
  key(document.activeElement, 'd');
  expectFocus('typeahead d again cycles', 'Delete');
  key(document.activeElement, 'Escape');
  await tick(menu);
  if (menu.open) bad.push('Escape did not close');
  expectFocus('Escape returns focus', 'Actions');
  void p;
  key(trigger, 'ArrowUp');
  await tick(menu);
  expectFocus('open with ArrowUp', 'Delete');
  return bad;
}

describe('menu-bld / menu-int: keyboard map', () => {
  it('matches the sheet', async () => {
    expect(await keyboardMismatches()).toEqual([]);
  });
  it('mutation: swapped ArrowUp/ArrowDown is caught', async () => {
    class Mut extends DsMenu {
      constructor() {
        super();
        const orig = (this as unknown as { onMenuKeydown: (e: KeyboardEvent) => void }).onMenuKeydown;
        (this as unknown as { onMenuKeydown: (e: KeyboardEvent) => void }).onMenuKeydown = (e) =>
          orig(new KeyboardEvent('keydown', { key: e.key === 'ArrowDown' ? 'ArrowUp' : e.key === 'ArrowUp' ? 'ArrowDown' : e.key, cancelable: true }));
      }
    }
    expect((await keyboardMismatches(Mut as Ctor)).length).toBeGreaterThan(0);
  });
  it('mutation: no wrap at the ends is caught', async () => {
    class Mut extends DsMenu {
      constructor() {
        super();
        const orig = (this as unknown as { onMenuKeydown: (e: KeyboardEvent) => void }).onMenuKeydown;
        (this as unknown as { onMenuKeydown: (e: KeyboardEvent) => void }).onMenuKeydown = (e) => {
          const rows = this.items;
          const i = rows.findIndex((r) => r === document.activeElement);
          if ((e.key === 'ArrowDown' && i === rows.length - 1) || (e.key === 'ArrowUp' && i === 0)) return;
          orig(e);
        };
      }
    }
    expect((await keyboardMismatches(Mut as Ctor)).length).toBeGreaterThan(0);
  });
  it('mutation: Escape that does not return focus is caught', async () => {
    class Mut extends DsMenu {
      constructor() {
        super();
        const orig = (this as unknown as { onMenuKeydown: (e: KeyboardEvent) => void }).onMenuKeydown;
        (this as unknown as { onMenuKeydown: (e: KeyboardEvent) => void }).onMenuKeydown = (e) => {
          if (e.key === 'Escape') {
            this.open = false;
            (document.activeElement as HTMLElement).blur();
            return;
          }
          orig(e);
        };
      }
    }
    expect((await keyboardMismatches(Mut as Ctor)).length).toBeGreaterThan(0);
  });
});

/** The close behaviour from the sheet; returns mismatches so mutants can be checked. */
async function closeMismatches(Cls?: Ctor): Promise<string[]> {
  const bad: string[] = [];
  const { menu, trigger, items, events } = build(
    Cls,
    `<ds-menu-item value="a">Act</ds-menu-item><ds-menu-item type="checkbox" value="c">Check</ds-menu-item><ds-menu-item type="radio" value="r" checked>Radio</ds-menu-item>`,
  );
  await tick(menu);
  trigger.click();
  await tick(menu);
  if (!menu.open) bad.push('trigger click did not open');
  items[1]!.click();
  await tick(menu);
  if (!menu.open) bad.push('checkbox row closed the menu');
  items[2]!.click();
  await tick(menu);
  if (!menu.open) bad.push('radio row closed the menu');
  items[0]!.click();
  await tick(menu);
  if (menu.open) bad.push('action row did not close the menu');
  if (!events.includes('close:select')) bad.push(`no close:select in ${events.join()}`);
  trigger.click();
  await tick(menu);
  document.body.dispatchEvent(new Event('pointerdown', { bubbles: true, composed: true }));
  await tick(menu);
  if (menu.open) bad.push('outside pointerdown did not close');
  if (!events.includes('close:outside')) bad.push('no close:outside');
  return bad;
}

describe('menu-int: close behaviour', () => {
  it('action closes, checkable keeps open, outside closes', async () => {
    expect(await closeMismatches()).toEqual([]);
  });
  it('mutation: checkbox rows that close the menu are caught', async () => {
    class Mut extends DsMenu {
      constructor() {
        super();
        this.addEventListener('ds-activate', () => this.hide('select'));
      }
    }
    expect((await closeMismatches(Mut as Ctor)).length).toBeGreaterThan(0);
  });
  it('mutation: action rows that stay open are caught', async () => {
    class Mut extends DsMenu {
      constructor() {
        super();
        (this as unknown as { onActivate: () => void }).onActivate = () => undefined;
      }
    }
    expect((await closeMismatches(Mut as Ctor)).length).toBeGreaterThan(0);
  });
});

describe('menu-bld: structure and aria', () => {
  it('popup is role=menu, trigger has aria-haspopup and aria-expanded', async () => {
    const { menu, trigger } = build();
    await tick(menu);
    expect(popup(menu).getAttribute('role')).toBe('menu');
    expect(trigger.getAttribute('aria-haspopup')).toBe('menu');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    trigger.click();
    await tick(menu);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
  });
  it('roving tabindex: exactly one row at 0 while open', async () => {
    const { menu, trigger, items } = build();
    await tick(menu);
    trigger.click();
    await tick(menu);
    expect(items.filter((i) => i.getAttribute('tabindex') === '0')).toHaveLength(1);
  });
  it('size is passed to every row; a gutter is reserved on action rows only when a row is checkable', async () => {
    const { menu, trigger, items } = build(undefined, `<ds-menu-item>One</ds-menu-item><ds-menu-item type="checkbox">Two</ds-menu-item>`);
    menu.size = 'sm';
    await tick(menu);
    trigger.click();
    await tick(menu);
    expect(items.map((i) => (i as unknown as { size: string }).size)).toEqual(['sm', 'sm']);
    expect(items.map((i) => (i as unknown as { reserveIndicatorSpace: boolean }).reserveIndicatorSpace)).toEqual([true, false]);
  });
  it('events: ds-open and ds-close with a reason', async () => {
    const { menu, trigger, events } = build();
    await tick(menu);
    trigger.click();
    await tick(menu);
    key(document.activeElement, 'Escape');
    await tick(menu);
    expect(events).toEqual(['open', 'close:escape']);
  });
  it('Tab closes and returns focus to the trigger', async () => {
    const { menu, trigger, events } = build();
    await tick(menu);
    trigger.click();
    await tick(menu);
    key(document.activeElement, 'Tab');
    await tick(menu);
    expect(events).toContain('close:tab');
    expect(document.activeElement).toBe(trigger);
  });
  it('disabled rows are skipped by typeahead', async () => {
    const { menu, trigger } = build();
    await tick(menu);
    trigger.click();
    await tick(menu);
    key(document.activeElement, 'a');
    expect(active()).not.toBe('Archive');
  });
});

describe('menu-trn / tokens', () => {
  it('styles use only --ds-menu-* and shared tokens, no raw colours', () => {
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|rgb\(/i);
    expect(css).toContain('--ds-menu-background');
    expect(css).toContain('prefers-reduced-motion');
    expect(css).toContain('forced-colors');
  });
  it('spec names the component and its events', () => {
    expect(spec.name).toBe('Menu');
    expect(JSON.stringify(spec.events)).toContain('ds-close');
  });
});
