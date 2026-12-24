/**
 * combobox.test.ts — combobox.ac.md, listbox.ac.md and listbox-option.ac.md turned into tests (AC2).
 *
 * happy-dom has no top layer, no popover, no layout and no ARIA element reflection, so the popover methods are stubbed here and the wiring
 * is tested: roles, the keyboard map, the active option, selection, type-ahead, the close reasons and the events.
 * The geometry (anchor positioning, flip, RTL, aria-activedescendant in the accessibility tree) is the browser's job:
 * apps/storybook/scripts/verify-combobox-browser.mjs.
 */
import { describe, it, expect, afterEach, beforeAll, vi } from 'vitest';
import { DsCombobox } from './ds-combobox.js';
import { DsListboxOption } from '../listbox-option/ds-listbox-option.js';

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
  const proto = HTMLElement.prototype as unknown as Record<string, unknown>;
  proto.showPopover = function (this: HTMLElement) {
    this.setAttribute('data-shown', '');
  };
  proto.hidePopover = function (this: HTMLElement) {
    this.removeAttribute('data-shown');
  };
  proto.scrollIntoView = () => undefined;
});

afterEach(() => {
  document.body.innerHTML = '';
});

const OPTIONS = `<ds-listbox-option value="a">Apple</ds-listbox-option>
  <ds-listbox-option value="b">Banana</ds-listbox-option>
  <ds-listbox-option value="c" disabled>Cherry</ds-listbox-option>
  <ds-listbox-option value="d">Date</ds-listbox-option>`;

async function build(attrs = '', options = OPTIONS) {
  document.body.insertAdjacentHTML('beforeend', `<ds-combobox ${attrs}>${options}</ds-combobox>`);
  const box = document.querySelector('ds-combobox') as DsCombobox;
  await box.updateComplete;
  const trigger = box.shadowRoot!.querySelector('.trigger') as HTMLElement;
  const events: Array<{ type: string; detail: unknown }> = [];
  for (const t of ['ds-change', 'ds-open', 'ds-close']) box.addEventListener(t, (e) => events.push({ type: t, detail: (e as CustomEvent).detail }));
  const opts = [...box.querySelectorAll<DsListboxOption>('ds-listbox-option')];
  const key = async (k: string) => {
    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, composed: true, cancelable: true }));
    await box.updateComplete;
  };
  const active = () => opts.find((o) => o.hasAttribute('active'));
  return { box, trigger, opts, events, key, active };
}

describe('roles and attributes', () => {
  it('the trigger is a combobox with a listbox popup', async () => {
    const { trigger, box } = await build();
    expect(trigger.getAttribute('role')).toBe('combobox');
    expect(trigger.getAttribute('aria-haspopup')).toBe('listbox');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(trigger.getAttribute('aria-controls')).toBe('popup');
    expect(trigger.getAttribute('tabindex')).toBe('0');
    expect(box.shadowRoot!.querySelector('ds-listbox')!.getAttribute('popover')).toBe('manual');
  });
  it('options carry role option, an id, aria-selected and aria-disabled', async () => {
    const { opts, box } = await build('value="b"');
    await box.updateComplete;
    expect(opts.every((o) => o.id)).toBe(true);
    expect(new Set(opts.map((o) => o.id)).size).toBe(opts.length);
    expect(internalsOf.get(opts[0]!)!.role).toBe('option');
    expect(internalsOf.get(opts[1]!)!.ariaSelected).toBe('true');
    expect(internalsOf.get(opts[0]!)!.ariaSelected).toBe('false');
    expect(internalsOf.get(opts[2]!)!.ariaDisabled).toBe('true');
  });
  it('shows the placeholder, then the selected label', async () => {
    const { box } = await build();
    const text = () => box.shadowRoot!.querySelector('.value')!.textContent!.trim();
    expect(text()).toBe('Choose an option');
    box.value = 'd';
    await box.updateComplete;
    expect(text()).toBe('Date');
    expect(box.shadowRoot!.querySelector('.trigger')!.classList.contains('is-filled')).toBe(true);
  });
  it('disabled sets aria-disabled and stays focusable; invalid sets aria-invalid', async () => {
    const { trigger } = await build('disabled invalid');
    expect(trigger.getAttribute('aria-disabled')).toBe('true');
    expect(trigger.getAttribute('aria-invalid')).toBe('true');
    expect(trigger.getAttribute('tabindex')).toBe('0');
  });
  it('the label prop names the control', async () => {
    const { trigger } = await build('label="Fruit"');
    expect(trigger.getAttribute('aria-label')).toBe('Fruit');
  });
  it('passes the size to every option', async () => {
    const { opts } = await build('size="sm"');
    expect(opts.every((o) => o.size === 'sm')).toBe(true);
  });
});

describe('opening', () => {
  it('with nothing selected, Enter, Space, ArrowDown, ArrowUp, a click and show() open with no active option', async () => {
    for (const how of ['Enter', ' ', 'ArrowDown', 'ArrowUp', 'z', 'click', 'show'] as const) {
      document.body.innerHTML = '';
      const { box, key, trigger, active } = await build('value="gone"');
      if (how === 'click') trigger.click();
      else if (how === 'show') box.show();
      else await key(how);
      await box.updateComplete;
      expect(box.open, how).toBe(true);
      expect(active(), how).toBeUndefined();
    }
  });
  it('the next key enters the list: down, Page Down and Home at the first option, up, Page Up and End at the last', async () => {
    for (const [k, at] of [['ArrowDown', 0], ['PageDown', 0], ['Home', 0], ['ArrowUp', 3], ['PageUp', 3], ['End', 3]] as const) {
      document.body.innerHTML = '';
      const { key, active, opts } = await build();
      await key('Enter');
      await key(k);
      expect(active(), k).toBe(opts[at]);
    }
  });
  it('with no active option Enter and Space do nothing, and Tab closes without a change', async () => {
    const { box, key, events } = await build();
    await key('Enter');
    await key('Enter');
    await key(' ');
    expect(box.open).toBe(true);
    expect(events.map((e) => e.type)).toEqual(['ds-open']);
    await key('Tab');
    expect(box.value).toBe('');
    expect(events.map((e) => e.type)).toEqual(['ds-open', 'ds-close']);
    expect(events[1]!.detail).toEqual({ reason: 'tab' });
  });
  it('opens on the selected option', async () => {
    const { box, key, active, opts } = await build('value="b"');
    await key('ArrowDown');
    expect(box.open).toBe(true);
    expect(active()).toBe(opts[1]);
  });
  it('ArrowUp opens on the selected option', async () => {
    const { key, active, opts } = await build('value="c"');
    await key('ArrowUp');
    expect(active()).toBe(opts[2]);
  });
  it('Home and End open on the first or last option', async () => {
    const a = await build();
    await a.key('End');
    expect(a.active()).toBe(a.opts[3]);
    document.body.innerHTML = '';
    const b = await build();
    await b.key('Home');
    expect(b.active()).toBe(b.opts[0]);
  });
  it('a click on the trigger toggles', async () => {
    const { box, trigger, events } = await build();
    trigger.click();
    await box.updateComplete;
    expect(box.open).toBe(true);
    trigger.click();
    await box.updateComplete;
    expect(box.open).toBe(false);
    expect(events.map((e) => e.type)).toEqual(['ds-open', 'ds-close']);
    expect(events[1]!.detail).toEqual({ reason: 'trigger' });
  });
  it('a disabled combobox does not open', async () => {
    const { box, key, trigger } = await build('disabled');
    await key('ArrowDown');
    trigger.click();
    await box.updateComplete;
    expect(box.open).toBe(false);
  });
  it('reflects aria-expanded', async () => {
    const { box, trigger, key } = await build();
    await key('ArrowDown');
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(box.shadowRoot!.querySelector('.popup')!.hasAttribute('data-shown')).toBe(true);
  });
});

describe('moving the active option', () => {
  it('arrows move and clamp at the ends (disabled options are reachable)', async () => {
    const { key, active, opts } = await build();
    await key('ArrowDown');
    await key('ArrowDown');
    await key('ArrowDown');
    await key('ArrowDown');
    expect(active()).toBe(opts[2]); // the disabled one is reachable
    await key('ArrowDown');
    await key('ArrowDown');
    expect(active()).toBe(opts[3]); // clamps
    await key('ArrowUp');
    expect(active()).toBe(opts[2]);
  });
  it('Home, End, PageDown and PageUp', async () => {
    const { key, active, opts } = await build();
    await key('ArrowDown');
    await key('End');
    expect(active()).toBe(opts[3]);
    await key('Home');
    expect(active()).toBe(opts[0]);
    await key('PageDown');
    expect(active()).toBe(opts[3]);
    await key('PageUp');
    expect(active()).toBe(opts[0]);
  });
  it('only one option is active at a time', async () => {
    const { key, opts } = await build();
    await key('ArrowDown');
    await key('ArrowDown');
    await key('ArrowDown');
    expect(opts.filter((o) => o.hasAttribute('active'))).toHaveLength(1);
  });
  it('type-ahead jumps to the next matching option and skips disabled ones', async () => {
    const { key, active, opts } = await build();
    await key('ArrowDown');
    await key('ArrowDown');
    await key('c'); // Cherry is disabled: no jump
    expect(active()).toBe(opts[0]);
    await key('d');
    expect(active()).toBe(opts[3]);
  });
  it('typing on a closed combobox opens it and jumps', async () => {
    const { box, key, active, opts } = await build();
    await key('b');
    expect(box.open).toBe(true);
    expect(active()).toBe(opts[1]);
  });
});

describe('choosing and closing', () => {
  it('Enter selects the active option, fires ds-change and closes with reason select', async () => {
    const { box, key, events } = await build();
    await key('ArrowDown');
    await key('ArrowDown');
    await key('ArrowDown');
    await key('Enter');
    expect(box.value).toBe('b');
    expect(box.open).toBe(false);
    expect(events.map((e) => e.type)).toEqual(['ds-open', 'ds-change', 'ds-close']);
    expect(events[1]!.detail).toEqual({ value: 'b' });
    expect(events[2]!.detail).toEqual({ reason: 'select' });
  });
  it('a disabled option cannot be selected', async () => {
    const { box, key, events } = await build();
    await key('End');
    await key('ArrowUp'); // Cherry (disabled)
    await key('Enter');
    expect(box.value).toBe('');
    expect(box.open).toBe(true);
    expect(events.some((e) => e.type === 'ds-change')).toBe(false);
  });
  it('a click on an option selects it', async () => {
    const { box, key, opts } = await build();
    await key('ArrowDown');
    opts[3]!.click();
    await box.updateComplete;
    expect(box.value).toBe('d');
    expect(box.open).toBe(false);
  });
  it('a click on a disabled option does nothing', async () => {
    const { box, key, opts } = await build();
    await key('ArrowDown');
    opts[2]!.click();
    await box.updateComplete;
    expect(box.value).toBe('');
    expect(box.open).toBe(true);
  });
  it('choosing the current value fires no ds-change', async () => {
    const { key, events } = await build('value="a"');
    await key('ArrowDown');
    await key('Enter');
    expect(events.some((e) => e.type === 'ds-change')).toBe(false);
  });
  it('Escape closes with reason escape and changes nothing', async () => {
    const { box, key, events } = await build();
    await key('ArrowDown');
    await key('ArrowDown');
    await key('ArrowDown');
    await key('Escape');
    expect(box.open).toBe(false);
    expect(box.value).toBe('');
    expect(events.at(-1)).toEqual({ type: 'ds-close', detail: { reason: 'escape' } });
  });
  it('Tab commits the active option and closes with reason tab', async () => {
    const { box, key, events } = await build();
    await key('ArrowDown');
    await key('ArrowDown');
    await key('ArrowDown');
    await key('Tab');
    expect(box.value).toBe('b');
    expect(events.at(-1)).toEqual({ type: 'ds-close', detail: { reason: 'tab' } });
  });
  it('a pointer press outside closes with reason outside and changes nothing', async () => {
    const { box, key, events } = await build();
    await key('ArrowDown');
    await key('ArrowDown');
    await key('ArrowDown');
    document.body.dispatchEvent(new Event('pointerdown', { bubbles: true, composed: true }));
    await box.updateComplete;
    expect(box.open).toBe(false);
    expect(box.value).toBe('');
    expect(events.at(-1)).toEqual({ type: 'ds-close', detail: { reason: 'outside' } });
  });
  it('a pointer press inside does not close it', async () => {
    const { box, key, trigger } = await build();
    await key('ArrowDown');
    trigger.dispatchEvent(new Event('pointerdown', { bubbles: true, composed: true }));
    await box.updateComplete;
    expect(box.open).toBe(true);
  });
  it('a pointer press in the popup keeps focus on the combobox (default prevented)', async () => {
    const { box, key } = await build();
    await key('ArrowDown');
    const e = new Event('pointerdown', { bubbles: true, cancelable: true, composed: true });
    box.shadowRoot!.querySelector('ds-listbox')!.dispatchEvent(e);
    expect(e.defaultPrevented).toBe(true);
  });
  it('the open attribute opens and closes the popup from code', async () => {
    const { box, trigger } = await build();
    box.open = true;
    await box.updateComplete;
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    box.open = false;
    await box.updateComplete;
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
  });
});

describe('option', () => {
  it('uses its label as the default value', async () => {
    const { box, key } = await build('', '<ds-listbox-option>Plum</ds-listbox-option>');
    await key('ArrowDown');
    await key('ArrowDown');
    await key('Enter');
    expect(box.value).toBe('Plum');
  });
  it('the check shows only on a selected option (css)', () => {
    const css = [DsListboxOption.styles].flat(Infinity).map((s) => (s as { cssText: string }).cssText).join('\n');
    expect(css).toMatch(/:host\(\[selected\]\) \.indicator svg\s*\{\s*display: block/);
  });
  it('an active disabled option keeps the fill and stroke with the disabled label (css)', () => {
    const css = [DsListboxOption.styles].flat(Infinity).map((s) => (s as { cssText: string }).cssText).join('\n');
    expect(css).toMatch(/:host\(\[active\]\)\s*\{[^}]*--_bg: var\(--ds-listbox-option-background-active\)[^}]*--_stroke/);
    expect(css).toMatch(/:host\(\[disabled\]\)\s*\{[^}]*--ds-listbox-option-foreground-disabled/);
  });
  it('the active stroke does not use the box model (inset shadow, no layout shift)', () => {
    const css = [DsListboxOption.styles].flat(Infinity).map((s) => (s as { cssText: string }).cssText).join('\n');
    expect(css).toMatch(/box-shadow: inset 0 0 0 var\(--_stroke\)/);
  });
});

describe('preview slot', () => {
  it('comment nodes (a framework\'s markers) are not part of the label, the trigger text or type-ahead', async () => {
    const { box, opts } = await build('preview value="a"', '<ds-listbox-option value="a"><!--?lit$123$-->Apple</ds-listbox-option><ds-listbox-option value="b"><!--?lit$456$--><span slot="preview">x</span>Banana</ds-listbox-option>');
    expect(opts[0]!.label).toBe('Apple');
    expect(opts[1]!.label).toBe('Banana');
    await box.updateComplete;
    expect(box.shadowRoot!.querySelector('.value')!.textContent!.trim()).toBe('Apple');
  });
  const PV = `<ds-listbox-option value="a"><span slot="preview" id="pa" class="strip">A</span>Apple</ds-listbox-option>
    <ds-listbox-option value="b">Banana</ds-listbox-option>`;
  it('off by default: no preview area in the trigger or the options', async () => {
    const { box, opts } = await build('', PV);
    expect(box.shadowRoot!.querySelector('.preview')).toBeNull();
    await opts[0]!.updateComplete;
    expect(opts[0]!.shadowRoot!.querySelector('.preview')).toBeNull();
  });
  it('on: the trigger reserves the area even with no selection, and the options get it', async () => {
    const { box, opts } = await build('preview', PV);
    const area = box.shadowRoot!.querySelector('.preview') as HTMLElement;
    expect(area).not.toBeNull();
    expect(area.children.length).toBe(0);
    expect(area.getAttribute('aria-hidden')).toBe('true');
    await opts[1]!.updateComplete;
    expect(opts[1]!.hasAttribute('preview')).toBe(true);
    expect(opts[1]!.shadowRoot!.querySelector('.preview')).not.toBeNull();
  });
  it('mirrors the selected option\'s preview into the trigger without ids or the slot attribute', async () => {
    const { box } = await build('preview value="a"', PV);
    await box.updateComplete;
    const area = box.shadowRoot!.querySelector('.preview') as HTMLElement;
    expect(area.children.length).toBe(1);
    const copy = area.firstElementChild as HTMLElement;
    expect(copy.className).toBe('strip');
    expect(copy.hasAttribute('id')).toBe(false);
    expect(copy.hasAttribute('slot')).toBe(false);
    expect(document.getElementById('pa')!.getAttribute('slot')).toBe('preview');
  });
  it('an option without preview content keeps the area but shows nothing; the trigger follows the selection', async () => {
    const { box } = await build('preview value="a"', PV);
    box.value = 'b';
    await box.updateComplete;
    expect((box.shadowRoot!.querySelector('.preview') as HTMLElement).children.length).toBe(0);
  });
  it('the preview is never part of the name, the text shown or type-ahead', async () => {
    const { box, opts } = await build('preview', PV);
    expect(opts[0]!.label).toBe('Apple');
    box.value = 'a';
    await box.updateComplete;
    expect(box.shadowRoot!.querySelector('.value')!.textContent!.trim()).toBe('Apple');
  });
});

describe('combobox-a11y-7: Safari says the active option', () => {
  const SAFARI = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0 Safari/605.1.15';
  const CHROME = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36';
  const as = (ua: string) => vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue(ua);
  const said = (box: DsCombobox, how: string) => Array.from(box.shadowRoot!.querySelector(`.announce[aria-live='${how}']`)!.children, (e) => e.textContent);
  afterEach(() => vi.restoreAllMocks());

  it('says the starting option politely and every keyboard move assertively, label only', async () => {
    as(SAFARI);
    const { box, trigger, key } = await build('label="Fruit" value="a"');
    expect([said(box, 'polite'), said(box, 'assertive')]).toEqual([[], []]);
    trigger.focus();
    await key('ArrowDown');
    expect([said(box, 'polite'), said(box, 'assertive')]).toEqual([['Apple'], []]);
    for (const [k, label] of [['ArrowDown', 'Banana'], ['ArrowDown', 'Cherry'], ['End', 'Date'], ['Home', 'Apple'], ['b', 'Banana']] as const) {
      await key(k);
      expect([said(box, 'polite'), said(box, 'assertive')], k).toEqual([[], [label]]);
    }
  });
  it('says nothing on open when no option is active, then the first one', async () => {
    as(SAFARI);
    const { box, trigger, key } = await build();
    trigger.focus();
    await key('ArrowDown');
    expect([said(box, 'polite'), said(box, 'assertive')]).toEqual([[], []]);
    await key('ArrowDown');
    expect(said(box, 'assertive')).toEqual(['Apple']);
  });
  it('a key that does not move says nothing new, and two options with one label are two insertions', async () => {
    as(SAFARI);
    const { box, trigger, key } = await build('', '<ds-listbox-option value="1">Same</ds-listbox-option><ds-listbox-option value="2">Same</ds-listbox-option>');
    trigger.focus();
    await key('Home');
    const region = box.shadowRoot!.querySelector(`.announce[aria-live='assertive']`)!;
    await key('Home');
    expect(region.childElementCount).toBe(0);
    await key('ArrowDown');
    const first = region.firstElementChild;
    await key('ArrowUp');
    expect(region.firstElementChild).not.toBe(first);
    expect(region.textContent).toBe('Same');
  });
  it.each(['Escape', 'Tab', 'Enter'])('%s empties both regions', async (k) => {
    as(SAFARI);
    const { box, trigger, key } = await build();
    trigger.focus();
    await key('ArrowDown');
    await key('ArrowDown');
    await key('ArrowDown');
    await key(k);
    expect([said(box, 'polite'), said(box, 'assertive')]).toEqual([[], []]);
  });
  it('leaving the page empties both regions', async () => {
    as(SAFARI);
    const { box, trigger, key } = await build();
    trigger.focus();
    await key('ArrowDown');
    await key('ArrowDown');
    await key('ArrowDown');
    box.remove();
    expect(said(box, 'assertive')).toEqual([]);
  });
  it('Chrome is never told: it speaks the option itself', async () => {
    as(CHROME);
    const { box, trigger, key } = await build();
    trigger.focus();
    await key('ArrowDown');
    await key('ArrowDown');
    await key('ArrowDown');
    expect([said(box, 'polite'), said(box, 'assertive')]).toEqual([[], []]);
  });
  it('an active option that is removed is not left in the region', async () => {
    as(SAFARI);
    const { box, trigger, opts, key } = await build();
    trigger.focus();
    await key('ArrowDown');
    await key('ArrowDown');
    await key('ArrowDown');
    opts[1]!.remove();
    box.shadowRoot!.querySelector('slot')!.dispatchEvent(new Event('slotchange'));
    expect(said(box, 'assertive')).toEqual([]);
  });
});

describe('combobox-qa-11', () => {
  it('a combobox moved while open shows its popup again', async () => {
    const { box } = await build();
    box.show();
    await box.updateComplete;
    const popup = box.shadowRoot!.querySelector('.popup')!;
    popup.removeAttribute('data-shown');
    const parent = box.parentNode!;
    box.remove();
    parent.append(box);
    expect(box.open).toBe(true);
    expect(popup.hasAttribute('data-shown')).toBe(true);
  });
  it('combobox-qa-15: every ds-open has one ds-close, also when it is moved or closes while leaving the page', async () => {
    const { box, events } = await build();
    const names = () => events.map((e) => e.type);
    box.show();
    await box.updateComplete;
    const parent = box.parentNode!;
    box.remove();
    parent.append(box);
    await box.updateComplete;
    expect(names()).toEqual(['ds-open']);
    box.remove();
    box.hide('outside');
    await box.updateComplete;
    parent.append(box);
    await box.updateComplete;
    expect(names()).toEqual(['ds-open', 'ds-close']);
    expect(box.querySelector('[active]')).toBeNull();
  });
});
