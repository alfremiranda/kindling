/**
 * menu.test.ts — menu.ac.md and menu-item.ac.md turned into tests (AC2).
 *
 * happy-dom has no top layer, no popover, no layout and no ARIA element reflection, so the popover methods are stubbed here and the
 * wiring is tested: roles, the keyboard map, roving tabindex, typeahead, the close reasons, the events, the checkable rows.
 * The geometry (anchor positioning, flip, shift, RTL, the accessibility tree) is the browser's job:
 * apps/storybook/scripts/verify-menu-browser.mjs. The keyboard map and the close behaviour are mutation-checked: the same table is
 * run against subclasses with the map broken, and must report mismatches.
 */
import { describe, it, expect, afterEach, beforeAll, vi } from 'vitest';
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
            this.hide('outside'); // the one reason that gives no focus back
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

describe('menu-qa-1 / host never stretches', () => {
  it('the host hugs the trigger: inline-block and fit-content size (a stretching flex parent must not size the anchor)', () => {
    expect(css).toMatch(/:host\s*\{[^}]*display:\s*inline-block/);
    expect(css).toMatch(/:host\s*\{[^}]*block-size:\s*fit-content/);
    expect(css).toMatch(/:host\s*\{[^}]*inline-size:\s*fit-content/);
    expect(css).not.toMatch(/:host\s*\{[^}]*align-self/); // the parent's own alignment (flex-end, center) must still place the host
  });
});

describe('menu-qa-2 / opened from code does not steal focus', () => {
  it('setting open from code shows the menu and leaves focus where it was', async () => {
    const { menu, trigger } = build();
    await tick(menu);
    const other = document.createElement('input');
    document.body.appendChild(other);
    other.focus();
    menu.open = true;
    await tick(menu);
    expect(menu.open).toBe(true);
    expect(document.activeElement).toBe(other);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    other.remove();
  });
  it('a user open (trigger click) still focuses the first row', async () => {
    const { menu, trigger } = build();
    await tick(menu);
    trigger.click();
    await tick(menu);
    expect(active()).toBe('Edit');
  });
});

describe('menu-rev-3 / the inner button of a ds-* trigger is cleaned up', () => {
  it('aria-haspopup and aria-expanded leave the inner button when the menu disconnects', async () => {
    document.body.insertAdjacentHTML(
      'beforeend',
      `<ds-menu><div id="dsbtn" slot="trigger">Actions</div><ds-menu-item>One</ds-menu-item></ds-menu>`,
    );
    const menu = document.body.lastElementChild as DsMenu;
    const host = menu.querySelector('#dsbtn') as HTMLElement;
    const root = host.attachShadow({ mode: 'open' });
    const inner = document.createElement('button');
    root.appendChild(inner);
    await tick(menu);
    (menu as unknown as { onTriggerSlot: () => void }).onTriggerSlot();
    menu.show('none');
    await tick(menu);
    expect(inner.getAttribute('aria-haspopup')).toBe('menu');
    expect(inner.getAttribute('aria-expanded')).toBe('true');
    menu.remove();
    expect(inner.hasAttribute('aria-haspopup')).toBe(false);
    expect(inner.hasAttribute('aria-expanded')).toBe(false);
    expect(host.hasAttribute('aria-expanded')).toBe(false);
  });
});

describe('menu-rev-7 / every row disabled', () => {
  it('focus goes to the menu itself (tabindex -1), not nowhere', async () => {
    const { menu, trigger } = build(undefined, `<ds-menu-item disabled>One</ds-menu-item><ds-menu-item disabled>Two</ds-menu-item>`);
    await tick(menu);
    trigger.click();
    await tick(menu);
    const popup = menu.shadowRoot!.querySelector('.menu') as HTMLElement;
    expect(popup.getAttribute('tabindex')).toBe('-1');
    expect(menu.shadowRoot!.activeElement).toBe(popup);
  });
});

describe('menu-rev-9 / trigger type', () => {
  it('warns once in dev when the trigger is not a button or ds-button', async () => {
    const warns: string[] = [];
    const orig = console.warn;
    console.warn = (m: string) => warns.push(String(m));
    document.body.insertAdjacentHTML('beforeend', `<ds-menu><div slot="trigger">Actions</div><ds-menu-item>One</ds-menu-item></ds-menu>`);
    const menu = document.body.lastElementChild as DsMenu;
    await tick(menu);
    console.warn = orig;
    expect(warns.some((w) => /trigger slot takes a native <button>/.test(w))).toBe(true);
  });
  it('no warning for a native button', async () => {
    const warns: string[] = [];
    const orig = console.warn;
    console.warn = (m: string) => warns.push(String(m));
    const { menu } = build();
    await tick(menu);
    console.warn = orig;
    expect(warns.filter((w) => /<ds-menu>/.test(w))).toHaveLength(0);
  });
});

describe('menu-a11y-3 / Safari reads the rows', () => {
  const SAFARI = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0 Safari/605.1.15';
  const CHROME = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36';
  /** Opens, closes and opens again; returns what happened to the popup, in order. */
  const run = async (ua: string) => {
    const spy = vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue(ua);
    try {
      const { menu, trigger, items, events } = build();
      await tick(menu);
      const root = menu.shadowRoot!;
      const popup = root.querySelector<HTMLElement>('.menu')!;
      const place = [...root.children].indexOf(popup);
      const log: string[] = [];
      const [remove, show] = [popup.remove.bind(popup), popup.showPopover.bind(popup)];
      popup.remove = () => { log.push('out'); remove(); };
      popup.showPopover = () => { log.push(popup.isConnected ? 'shown' : 'shown while out'); show(); };
      trigger.click();
      await tick(menu);
      expect(document.activeElement).toBe(items[0]);
      expect([...root.children].indexOf(popup)).toBe(place);
      menu.hide('escape');
      await tick(menu);
      menu.show('last');
      await tick(menu);
      expect(document.activeElement).toBe(items[3]);
      expect(events).toEqual(['open', 'close:escape', 'open']);
      return log;
    } finally {
      spy.mockRestore();
    }
  };
  it('on WebKit the popup is put in again before each show; same place, focus and events', async () => {
    expect(await run(SAFARI)).toEqual(['out', 'shown', 'out', 'shown']);
  });
  it('in other browsers it is left alone', async () => {
    expect(await run(CHROME)).toEqual(['shown', 'shown']);
  });
});

describe('menu-int-10 / moved in the page', () => {
  it('moved while closed: the trigger still opens it, by click and by Arrow Down', async () => {
    const { menu, trigger, items } = build();
    await tick(menu);
    document.body.prepend(menu);
    await tick(menu);
    expect([trigger.getAttribute('aria-haspopup'), trigger.getAttribute('aria-expanded')]).toEqual(['menu', 'false']);
    trigger.click();
    await tick(menu);
    expect(menu.open).toBe(true);
    expect(document.activeElement).toBe(items[0]);
    menu.hide('escape');
    await tick(menu);
    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }));
    await tick(menu);
    expect(menu.open).toBe(true);
  });
  it('moved while open: shown again, focus back on its row, and one ds-open with one ds-close', async () => {
    const { menu, trigger, items, events } = build();
    await tick(menu);
    trigger.click();
    await tick(menu);
    const popup = menu.shadowRoot!.querySelector('.menu')!;
    popup.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true })); // happy-dom does not route a slotted row's key through the shadow tree
    expect(document.activeElement).toBe(items[1]);
    menu.remove();
    popup.removeAttribute('data-shown'); // a browser hides a popover that leaves the page
    document.body.append(menu);
    await tick(menu);
    expect(popup.hasAttribute('data-shown')).toBe(true);
    expect(document.activeElement).toBe(items[1]);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    trigger.click();
    await tick(menu);
    expect(events).toEqual(['open', 'close:trigger']);
  });
  it('opened from code and moved: shown again without taking focus', async () => {
    const { menu, items } = build();
    await tick(menu);
    menu.open = true;
    await tick(menu);
    document.body.prepend(menu);
    await tick(menu);
    expect(menu.shadowRoot!.querySelector('.menu')!.hasAttribute('data-shown')).toBe(true);
    expect(items).not.toContain(document.activeElement);
  });
  it('opened while out of the page: shown once it is back; closed while out: stays closed', async () => {
    const { menu, items, events } = build();
    await tick(menu);
    menu.remove();
    menu.show();
    await tick(menu);
    expect(events).toEqual([]);
    document.body.append(menu);
    await tick(menu);
    expect(events).toEqual(['open']);
    expect(document.activeElement).toBe(items[0]);
    menu.remove();
    menu.open = false;
    await tick(menu);
    document.body.append(menu);
    await tick(menu);
    expect(events.filter((e) => e.startsWith('close'))).toHaveLength(1);
    expect(menu.shadowRoot!.querySelector('.menu')!.hasAttribute('data-shown')).toBe(false);
  });
  it('never takes focus from a field in use (menu-qa-6): moved, and opened while out of the page', async () => {
    const { menu, trigger } = build();
    document.body.insertAdjacentHTML('beforeend', '<input>');
    const input = document.querySelector('input')!;
    await tick(menu);
    trigger.click();
    await tick(menu);
    menu.remove();
    input.focus();
    document.body.append(menu);
    await tick(menu);
    expect([menu.open, document.activeElement === input]).toEqual([true, true]);
    menu.hide('select');
    await tick(menu);
    expect(document.activeElement).toBe(input);
    menu.remove();
    menu.show();
    await tick(menu);
    document.body.append(menu);
    await tick(menu);
    expect([menu.open, document.activeElement === input]).toEqual([true, true]);
  });
  it('moved as it closes, focus still goes to the trigger (menu-qa-7)', async () => {
    const { menu, trigger, items } = build();
    await tick(menu);
    trigger.click();
    await tick(menu);
    items[0]!.click();
    items[0]!.blur(); // a browser drops the focus of an element that leaves the page
    document.body.prepend(menu);
    await tick(menu);
    expect(menu.open).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });
  it('every row disabled: the menu itself gets its focus back (menu-qa-7)', async () => {
    const { menu, trigger } = build(undefined, `<ds-menu-item disabled>One</ds-menu-item>`);
    await tick(menu);
    trigger.click();
    await tick(menu);
    menu.remove();
    document.body.append(menu);
    await tick(menu);
    expect(menu.shadowRoot!.activeElement).toBe(menu.shadowRoot!.querySelector('.menu'));
  });
  it('letters typed before the move are forgotten (menu-qa-8)', async () => {
    const { menu, trigger, items } = build();
    await tick(menu);
    trigger.click();
    await tick(menu);
    key(items[0]!, 'd');
    expect(active()).toBe('Duplicate');
    document.body.append(document.createElement('hr'), menu); // happy-dom ignores a move to the same place
    await tick(menu);
    key(items[1]!, 'e');
    expect(active()).toBe('Edit');
  });
  it('moved by its own ds-open handler, focus is still on the first row (menu-qa-9)', async () => {
    const { menu, trigger, items, events } = build();
    await tick(menu);
    menu.addEventListener('ds-open', () => document.body.append(document.createElement('hr'), menu), { once: true });
    trigger.click();
    await tick(menu);
    expect(document.activeElement).toBe(items[0]);
    expect(events).toEqual(['open']);
  });
  it('a row focused by the mouse is the row that gets focus back (menu-qa-11)', async () => {
    for (const how of ['trigger', 'code']) {
      const { menu, trigger, items } = build(undefined, `<ds-menu-item>One</ds-menu-item><ds-menu-item type="checkbox">Two</ds-menu-item>`);
      await tick(menu);
      if (how === 'code') menu.open = true;
      else trigger.click();
      await tick(menu);
      items[1]!.focus(); // what a mouse press does
      expect(items.map((i) => i.getAttribute('tabindex'))).toEqual(['-1', '0']);
      items[1]!.blur(); // a browser drops the focus of an element that leaves the page
      document.body.append(document.createElement('hr'), menu);
      await tick(menu);
      expect(document.activeElement, how).toBe(items[1]);
      menu.remove();
    }
  });
});

describe('menu-int-4 / each close stands on its own (menu-qa-10)', () => {
  it('open = false after an outside click gives focus back to the trigger', async () => {
    const { menu, trigger, events } = build();
    await tick(menu);
    trigger.click();
    await tick(menu);
    menu.hide('outside');
    await tick(menu);
    trigger.click();
    await tick(menu);
    menu.open = false;
    await tick(menu);
    expect(events.filter((e) => e.startsWith('close'))).toEqual(['close:outside', 'close:select']);
    expect(document.activeElement).toBe(trigger);
  });
  it('open = false after a Tab leaves a field in use alone', async () => {
    const { menu, trigger, events } = build();
    document.body.insertAdjacentHTML('beforeend', '<input>');
    const input = document.querySelector('input')!;
    await tick(menu);
    trigger.click();
    await tick(menu);
    menu.hide('tab');
    await tick(menu);
    input.focus();
    menu.open = true;
    await tick(menu);
    menu.open = false;
    await tick(menu);
    expect(events.at(-1)).toBe('close:select');
    expect(document.activeElement).toBe(input);
  });
});

describe('menu-int-1 / show() on a menu that is already open (menu-qa-12)', () => {
  const fromCode = async () => {
    const b = build();
    await tick(b.menu);
    b.menu.open = true;
    await tick(b.menu);
    b.trigger.focus();
    return b;
  };
  it('opened from code, Arrow Down and Arrow Up on the trigger go to the first and the last row', async () => {
    for (const [k, i] of [['ArrowDown', 0], ['ArrowUp', 3]] as const) {
      const { menu, trigger, items, events } = await fromCode();
      key(trigger, k);
      await tick(menu);
      expect(document.activeElement).toBe(items[i]);
      expect(events).toEqual(['open']);
      menu.remove();
    }
  });
  it('that request does not come back at the next opening from code', async () => {
    const { menu, trigger } = await fromCode();
    document.body.insertAdjacentHTML('beforeend', '<input>');
    const input = document.querySelector('input')!;
    key(trigger, 'ArrowDown');
    menu.open = false;
    await tick(menu);
    input.focus();
    menu.open = true;
    await tick(menu);
    expect(document.activeElement).toBe(input);
  });
});

describe('menu-int-10 / a menu inside a menu (menu-qa-13)', () => {
  it('the outer menu keeps its own current row', async () => {
    const { menu, items } = build(undefined, `<ds-menu-item>One</ds-menu-item><ds-menu-item>Two</ds-menu-item><ds-menu><button slot="trigger">More</button><ds-menu-item>Inner</ds-menu-item></ds-menu>`);
    await tick(menu);
    menu.show();
    await tick(menu);
    items[2]!.dispatchEvent(new FocusEvent('focusin', { bubbles: true, composed: true }));
    expect(items[0]!.getAttribute('tabindex')).toBe('0');
  });
});
