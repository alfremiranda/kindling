/**
 * radio.test.ts — radio.ac.md turned into tests, one `describe` per testable criterion id (AC2).
 *
 * happy-dom renders shadow DOM and computes attributes, events and focus, but has no layout or paint engine, no
 * accessibility tree, does not resolve `:hover` / `:focus-visible` / `:has()` / `@media`, and has no ElementInternals.
 * So, like checkbox.test.ts, the styling criteria are asserted against the real wiring (the token references baked into
 * `static styles`, cross-checked against packages/tokens/dist/tokens.css and radio.spec.json) and ElementInternals is a
 * small stub that records what the component sends it. Real keys, tab stops, the real ring, the accessibility tree and
 * the hit area are the browser's job: apps/storybook/scripts/verify-radio-browser.mjs.
 */
import { describe, it, expect, vi, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { CSSResult } from 'lit';
import axe from 'axe-core';

type InternalsRecord = { ariaInvalid?: string | null; value: unknown; validity: { flags: Record<string, boolean>; message?: string; anchor?: Element } | undefined };
const internalsOf = new WeakMap<HTMLElement, InternalsRecord>();
(HTMLElement.prototype as unknown as { attachInternals: () => unknown }).attachInternals = function (this: HTMLElement) {
  const record: InternalsRecord = { value: undefined, validity: undefined };
  internalsOf.set(this, record);
  const invalid = () => Object.values(record.validity?.flags ?? {}).some(Boolean);
  return {
    set ariaInvalid(v: string | null) { record.ariaInvalid = v; },
    form: null,
    willValidate: true,
    get validity() { return { valid: !invalid(), ...(record.validity?.flags ?? {}) }; },
    get validationMessage() { return invalid() ? record.validity?.message ?? '' : ''; },
    checkValidity() { return !invalid(); },
    reportValidity() { return !invalid(); },
    setFormValue: (v: unknown) => { record.value = v; },
    setValidity: (flags: Record<string, boolean>, message?: string, anchor?: Element) => { record.validity = { flags, message, anchor }; },
    labels: [],
  };
};
import { DsRadio } from './ds-radio.js';
import '../field/ds-field.js';
import type { DsField } from '../field/ds-field.js';

const tokensCss = readFileSync(resolve(process.cwd(), '../tokens/dist/tokens.css'), 'utf8');
const motionCss = readFileSync(resolve(process.cwd(), '../tokens/dist/motion.css'), 'utf8');
const spec = JSON.parse(readFileSync(resolve(process.cwd(), 'src/radio/radio.spec.json'), 'utf8'));

const flat = (styles: unknown): CSSResult[] => [styles].flat(Infinity) as CSSResult[];
const css = flat(DsRadio.styles).map((s) => s.cssText).join('\n');

function rule(selector: string): string {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`no rule for ${selector}`);
  return css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start));
}
const ruleIndex = (selector: string): number => css.indexOf(`${selector} {`);

async function mount(attrs: Record<string, string> = {}, props: Partial<DsRadio> = {}, parent: HTMLElement = document.body): Promise<DsRadio> {
  const el = document.createElement('ds-radio') as DsRadio;
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  Object.assign(el, props);
  parent.appendChild(el);
  await el.updateComplete;
  return el;
}
/** A set of radios sharing a name, each rendered. */
async function mountSet(names: string[], extra: Array<Partial<DsRadio>> = [], name = 'speed'): Promise<DsRadio[]> {
  const out: DsRadio[] = [];
  for (const [i, label] of names.entries()) out.push(await mount({}, { label, value: label.toLowerCase(), name, ...(extra[i] ?? {}) }));
  await settle(out);
  return out;
}
const settle = async (radios: DsRadio[]) => {
  await Promise.all(radios.map((r) => r.updateComplete));
  await Promise.resolve();
  await Promise.all(radios.map((r) => r.updateComplete));
};
const inner = (el: DsRadio): HTMLInputElement => el.shadowRoot!.querySelector('input')!;
const root = (el: DsRadio): HTMLLabelElement => el.shadowRoot!.querySelector('label.root')!;
const dot = (el: DsRadio): Element | null => el.shadowRoot!.querySelector('.dot');
const internals = (el: DsRadio): InternalsRecord => internalsOf.get(el)!;
function listen(el: DsRadio, name: string): Array<CustomEvent> {
  const seen: CustomEvent[] = [];
  el.addEventListener(name, (e) => seen.push(e as CustomEvent));
  return seen;
}
const key = (el: DsRadio, k: string) => {
  const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, composed: true });
  inner(el).dispatchEvent(e);
  return e;
};

afterEach(() => {
  document.body.innerHTML = '';
  vi.restoreAllMocks();
});

describe('radio-bld-1', () => {
  const wired: Array<[string, string, string]> = [
    ['.root', '--_bg', 'radio-background-unchecked'],
    ['.root', '--_bd', 'radio-border-default'],
    ['.root', '--_dt', 'radio-dot-default'],
    ['.root', '--_lbl', 'radio-label-foreground'],
    ['.root', '--_dsc', 'radio-description-foreground'],
    ['.root.is-on', '--_bg', 'radio-background-checked'],
    ['.root.is-on', '--_bd', 'radio-border-checked'],
    ['.root:hover:not(.is-on):not(.is-disabled):not(.is-invalid)', '--_bd', 'radio-border-hover'],
    ['.root.is-on:hover:not(.is-disabled)', '--_bg', 'radio-background-checked-hover'],
    ['.root.is-on:hover:not(.is-disabled)', '--_bd', 'radio-border-checked-hover'],
    ['.root.is-invalid:not(.is-on)', '--_bd', 'radio-border-error'],
    ['.root.is-disabled', '--_bg', 'radio-background-disabled'],
    ['.root.is-disabled', '--_bd', 'radio-border-disabled'],
    ['.root.is-disabled', '--_lbl', 'radio-label-disabled'],
    ['.root.is-disabled', '--_dsc', 'radio-label-disabled'],
    ['.root.is-disabled.is-on', '--_bg', 'radio-background-checked-disabled'],
    ['.root.is-disabled.is-on', '--_dt', 'radio-dot-disabled'],
  ];
  it.each(wired)('%s sets %s from --ds-%s', (selector, prop, token) => {
    expect(rule(selector)).toContain(`${prop}: var(--ds-${token})`);
  });
  it('every component token in the spec exists in tokens.css, as the CSS variable the styles use', () => {
    const own = (spec.tokens as Array<{ path: string; tier: string }>).filter((t) => t.tier === 'component' && t.path.startsWith('radio/'));
    expect(own.length).toBeGreaterThan(0);
    for (const t of own) expect(tokensCss, t.path).toContain(`--ds-${t.path.replaceAll('/', '-')}:`);
  });
  it('the state rules follow the precedence in source order: default, on, hover, error, disabled', () => {
    const order = ['.root.is-on', '.root:hover:not(.is-on):not(.is-disabled):not(.is-invalid)', '.root.is-on:hover:not(.is-disabled)', '.root.is-invalid:not(.is-on)', '.root.is-disabled', '.root.is-disabled.is-on'].map(ruleIndex);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });
  it('R2/R1: no colour literal, no raw px, no primitive token anywhere in the styles', () => {
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b/i);
    expect(css).not.toMatch(/\brgba?\(|\bhsla?\(/i);
    expect(css).not.toContain('--ds-color-primitive');
    expect(css).not.toContain('--ds-primitive');
    const withoutAllowed = css.replace(/\*\s*1px/g, '').replace(/min\(0px/g, 'min(0').replace(/min-width:\s*1280px/g, '');
    expect(withoutAllowed).not.toMatch(/\d+(\.\d+)?px/);
  });
});

describe('radio-bld-2', () => {
  it('the circle is size/icon/md or sm, round, with a size/border/default border; the dot is the component dot size, half the circle', () => {
    expect(css).toContain('--_circle-md: calc(var(--ds-size-icon-md, 20) * 1px)');
    expect(css).toContain('--_circle-sm: calc(var(--ds-size-icon-sm, 16) * 1px)');
    expect(css).toContain('--_dot-md: calc(var(--ds-radio-dot-size-md, 10) * 1px)');
    expect(css).toContain('--_dot-sm: calc(var(--ds-radio-dot-size-sm, 8) * 1px)');
    expect(css).toContain('--_rad: calc(var(--ds-radius-full, 9999) * 1px)');
    expect(rule(':host([size=\'sm\'])')).toContain('--_circle: var(--_circle-sm)');
    expect(rule(':host([size=\'sm\'])')).toContain('--_dot: var(--_dot-sm)');
    expect(rule('.circle')).toContain('border: var(--_bw) solid var(--_bd)');
    expect(rule('.circle')).toContain('border-radius: var(--_rad)');
    expect(rule('.dot')).toContain('inline-size: var(--_dot)');
  });
  it('the dot is half the circle in the tokens: 10 in 20, 8 in 16', () => {
    expect(tokensCss).toMatch(/--ds-radio-dot-size-md:\s*10\s*;/);
    expect(tokensCss).toMatch(/--ds-radio-dot-size-sm:\s*8\s*;/);
    expect(tokensCss).toMatch(/--ds-size-icon-md:\s*20\s*;/);
    expect(tokensCss).toMatch(/--ds-size-icon-sm:\s*16\s*;/);
  });
  it('the gap to the text is spacing/inline/md (12), so the focus ring keeps clear of the label', () => {
    expect(css).toContain('--_gap: calc(var(--ds-spacing-inline-md, 12) * 1px)');
    expect(rule('.root')).toContain('gap: var(--_gap)');
  });
  it('the label-to-description gap is spacing/stack/2xs (2)', () => {
    expect(css).toContain('--_gap-t: calc(var(--ds-spacing-stack-2xs, 2) * 1px)');
    expect(rule('.text')).toContain('gap: var(--_gap-t)');
    expect(tokensCss).toMatch(/--ds-spacing-stack-2xs:\s*2\s*;/);
  });
});

describe('radio-bld-3', () => {
  it('the label is typography/body/md and body/sm at sm; the description is body/sm', () => {
    expect(css).toContain('--_fs: calc(var(--ds-typography-size-body-md) / 16 * 1rem)');
    expect(rule(':host([size=\'sm\'])')).toContain('--_fs: calc(var(--ds-typography-size-body-sm) / 16 * 1rem)');
    const description = css.slice(css.indexOf('whatever the size */'));
    expect(description).toContain('font-size: calc(var(--ds-typography-size-body-sm) / 16 * 1rem)');
  });
});

describe('radio-bld-4', () => {
  it('the control slot never shrinks, is one label line tall, and the row aligns to the top', () => {
    expect(rule('.control')).toContain('flex: none');
    expect(rule('.control')).toContain('block-size: var(--_lh)');
    expect(rule('.root')).toContain('align-items: flex-start');
  });
});

describe('radio-bld-5', () => {
  it('defaults: md, not checked, disabled or invalid, value on and no name', async () => {
    const el = await mount({}, { label: 'Standard' });
    expect(el.size).toBe('md');
    expect([el.checked, el.disabled, el.invalid]).toEqual([false, false, false]);
    expect([el.value, el.name, el.description]).toEqual(['on', '', '']);
  });
  it('the native control is a radio inside the label, and the host carries no role or aria attribute', async () => {
    const el = await mount({}, { label: 'Standard' });
    expect(inner(el).type).toBe('radio');
    expect(root(el).contains(inner(el))).toBe(true);
    expect(el.hasAttribute('role')).toBe(false);
    expect([...el.attributes].filter((a) => a.name.startsWith('aria-'))).toEqual([]);
  });
});

describe('radio-int-1', () => {
  it('clicking the circle or the label selects it and fires ds-change once with { value }', async () => {
    const [a, b] = await mountSet(['Standard', 'Express']);
    const seen = listen(b!, 'ds-change');
    inner(b!).click();
    await settle([a!, b!]);
    expect(b!.checked).toBe(true);
    expect(seen).toHaveLength(1);
    expect(seen[0]!.detail).toEqual({ value: 'express' });
    expect(seen[0]!.bubbles && seen[0]!.composed).toBe(true);
    a!.shadowRoot!.querySelector<HTMLElement>('.label')!.click();
    await settle([a!, b!]);
    expect(a!.checked).toBe(true);
  });
  it('the native change does not leave the shadow root', async () => {
    const [a] = await mountSet(['Standard', 'Express']);
    const native: Event[] = [];
    document.body.addEventListener('change', (e) => native.push(e));
    inner(a!).click();
    expect(native).toHaveLength(0);
  });
});

describe('radio-int-2', () => {
  it('a checked radio cannot be unchecked by clicking it, and fires no event', async () => {
    const [a] = await mountSet(['Standard', 'Express'], [{ checked: true }]);
    const seen = listen(a!, 'ds-change');
    inner(a!).click();
    await a!.updateComplete;
    expect(a!.checked).toBe(true);
    expect(inner(a!).checked).toBe(true);
    expect(seen).toHaveLength(0);
  });
});

describe('radio-int-3', () => {
  it('one checked per set: selecting another clears the first, with no event of its own', async () => {
    const [a, b, c] = await mountSet(['Standard', 'Express', 'Pickup']);
    const aSeen = listen(a!, 'ds-change');
    inner(a!).click();
    await settle([a!, b!, c!]);
    inner(c!).click();
    await settle([a!, b!, c!]);
    expect([a!.checked, b!.checked, c!.checked]).toEqual([false, false, true]);
    expect(aSeen).toHaveLength(1);
  });
  it('a radio with another name is not touched', async () => {
    const [a, b] = await mountSet(['Standard', 'Express'], [], 'speed');
    const [x] = await mountSet(['Red'], [], 'colour');
    inner(x!).click();
    inner(a!).click();
    await settle([a!, b!, x!]);
    expect([a!.checked, x!.checked]).toEqual([true, true]);
  });
  it('radios in different roots are different sets, even with one name', async () => {
    const host = document.createElement('div');
    document.body.appendChild(host);
    const shadow = host.attachShadow({ mode: 'open' });
    const inside = document.createElement('ds-radio') as DsRadio;
    inside.name = 'speed';
    inside.label = 'Inside';
    shadow.appendChild(inside);
    const [outside] = await mountSet(['Outside']);
    await inside.updateComplete;
    inner(inside).click();
    inner(outside!).click();
    await settle([inside, outside!]);
    expect([inside.checked, outside!.checked]).toEqual([true, true]);
  });
  it('an unnamed radio is a set of one', async () => {
    const a = await mount({}, { label: 'One' });
    const b = await mount({}, { label: 'Two' });
    inner(a).click();
    inner(b).click();
    await settle([a, b]);
    expect([a.checked, b.checked]).toEqual([true, true]);
  });
});

describe('radio-int-4', () => {
  it('ArrowDown and ArrowRight select the next radio and move focus; ArrowUp and ArrowLeft the previous', async () => {
    const [a, b, c] = await mountSet(['Standard', 'Express', 'Pickup'], [{ checked: true }]);
    const seen = listen(b!, 'ds-change');
    expect(key(a!, 'ArrowDown').defaultPrevented).toBe(true);
    await settle([a!, b!, c!]);
    expect([a!.checked, b!.checked, c!.checked]).toEqual([false, true, false]);
    expect(b!.shadowRoot!.activeElement).toBe(inner(b!));
    expect(seen).toHaveLength(1);
    key(b!, 'ArrowRight');
    await settle([a!, b!, c!]);
    expect(c!.checked).toBe(true);
    key(c!, 'ArrowLeft');
    await settle([a!, b!, c!]);
    expect(b!.checked).toBe(true);
    key(b!, 'ArrowUp');
    await settle([a!, b!, c!]);
    expect(a!.checked).toBe(true);
  });
  it('the keys wrap at both ends', async () => {
    const [a, b, c] = await mountSet(['Standard', 'Express', 'Pickup'], [{ checked: true }]);
    key(a!, 'ArrowUp');
    await settle([a!, b!, c!]);
    expect(c!.checked).toBe(true);
    key(c!, 'ArrowDown');
    await settle([a!, b!, c!]);
    expect(a!.checked).toBe(true);
  });
  it('disabled radios are skipped', async () => {
    const [a, b, c] = await mountSet(['Standard', 'Express', 'Pickup'], [{ checked: true }, { disabled: true }]);
    key(a!, 'ArrowDown');
    await settle([a!, b!, c!]);
    expect([a!.checked, b!.checked, c!.checked]).toEqual([false, false, true]);
  });
  it('in right-to-left ArrowRight goes to the previous radio and ArrowLeft to the next', async () => {
    const [a, b, c] = await mountSet(['Standard', 'Express', 'Pickup'], [{ checked: true }]);
    for (const r of [a!, b!, c!]) r.style.direction = 'rtl';
    key(a!, 'ArrowRight');
    await settle([a!, b!, c!]);
    expect(c!.checked).toBe(true);
    key(c!, 'ArrowLeft');
    await settle([a!, b!, c!]);
    expect(a!.checked).toBe(true);
  });
  it('a modified arrow key and other keys do nothing', async () => {
    const [a, b] = await mountSet(['Standard', 'Express'], [{ checked: true }]);
    const e = new KeyboardEvent('keydown', { key: 'ArrowDown', altKey: true, bubbles: true, cancelable: true, composed: true });
    inner(a!).dispatchEvent(e);
    expect(e.defaultPrevented).toBe(false);
    expect(key(a!, 'Enter').defaultPrevented).toBe(false);
    expect(b!.checked).toBe(false);
  });
  it('a lone radio has nowhere to go', async () => {
    const [a] = await mountSet(['Standard'], [{ checked: true }]);
    expect(key(a!, 'ArrowDown').defaultPrevented).toBe(false);
    expect(a!.checked).toBe(true);
  });
});

describe('radio-int-5', () => {
  it('the set is one tab stop: the checked radio, else the first enabled one', async () => {
    const [a, b, c] = await mountSet(['Standard', 'Express', 'Pickup']);
    expect([a, b, c].map((r) => inner(r!).getAttribute('tabindex'))).toEqual(['0', '-1', '-1']);
    inner(c!).click();
    await settle([a!, b!, c!]);
    expect([a, b, c].map((r) => inner(r!).getAttribute('tabindex'))).toEqual(['-1', '-1', '0']);
  });
  it('with the first disabled and none checked, the first enabled one is the stop', async () => {
    const [a, b, c] = await mountSet(['Standard', 'Express', 'Pickup'], [{ disabled: true }]);
    expect([a, b, c].map((r) => inner(r!).getAttribute('tabindex'))).toEqual(['-1', '0', '-1']);
  });
  it('a checked radio that is disabled is still the stop', async () => {
    const [a, b] = await mountSet(['Standard', 'Express'], [{ checked: true, disabled: true }]);
    expect([a, b].map((r) => inner(r!).getAttribute('tabindex'))).toEqual(['0', '-1']);
  });
  it('removing the stop radio hands the stop to the next one', async () => {
    const [a, b] = await mountSet(['Standard', 'Express']);
    a!.remove();
    await settle([b!]);
    expect(inner(b!).getAttribute('tabindex')).toBe('0');
  });
});

describe('radio-int-6', () => {
  it('disabled renders aria-disabled and not the native attribute, ignores activation without an event, and keeps focus', async () => {
    const [a, b] = await mountSet(['Standard', 'Express'], [{}, { disabled: true }]);
    const seen = listen(b!, 'ds-change');
    expect(inner(b!).getAttribute('aria-disabled')).toBe('true');
    expect(inner(b!).hasAttribute('disabled')).toBe(false);
    inner(b!).click();
    await settle([a!, b!]);
    expect(b!.checked).toBe(false);
    expect(seen).toHaveLength(0);
    b!.focus();
    expect(b!.shadowRoot!.activeElement).toBe(inner(b!));
  });
});

describe('radio-int-7', () => {
  it('the checked radio submits its value; an unchecked and a disabled one submit nothing', async () => {
    const [a, b, c] = await mountSet(['Standard', 'Express', 'Pickup'], [{}, {}, { disabled: true, checked: true }]);
    expect([a, b].map((r) => internals(r!).value)).toEqual([null, null]);
    inner(b!).click();
    await settle([a!, b!, c!]);
    expect(internals(b!).value).toBe('express');
    expect(internals(c!).value).toBe(null);
  });
  it('a form reset goes back to the attributes as written', async () => {
    const a = await mount({ checked: '', name: 'speed' }, { label: 'Standard', value: 'standard' });
    const b = await mount({ name: 'speed' }, { label: 'Express', value: 'express' });
    await settle([a, b]);
    inner(b).click();
    await settle([a, b]);
    expect([a.checked, b.checked]).toEqual([false, true]);
    a.formResetCallback();
    b.formResetCallback();
    await settle([a, b]);
    expect([a.checked, b.checked]).toEqual([true, false]);
  });
});

describe('radio-int-8', () => {
  it('the name is the label alone, and the description is the description', async () => {
    const el = await mount({}, { label: 'Standard · 5–7 days', description: 'Free on orders over $50.' });
    expect(el.shadowRoot!.getElementById(inner(el).getAttribute('aria-labelledby')!)!.textContent).toContain('Standard');
    expect(el.shadowRoot!.getElementById(inner(el).getAttribute('aria-labelledby')!)!.textContent).not.toContain('Free');
    expect(inner(el).getAttribute('aria-describedby')).toBe('description');
    const none = await mount({}, { label: 'Express' });
    expect(inner(none).hasAttribute('aria-describedby')).toBe(false);
  });
  it('an aria-description set by ds-field is mirrored, and an aria-label replaces the label as the name', async () => {
    const el = await mount({}, { label: 'Standard', ariaDescription: 'Pick one', ariaLabel: 'Delivery speed: standard' });
    expect(inner(el).getAttribute('aria-description')).toBe('Pick one');
    expect(inner(el).hasAttribute('aria-labelledby')).toBe(false);
    expect(inner(el).getAttribute('aria-label')).toBe('Delivery speed: standard');
  });
});

describe('radio-int-9', () => {
  it('invalid sets aria-invalid, and only an unchecked radio draws the red border', async () => {
    const el = await mount({}, { label: 'Standard', invalid: true });
    expect(inner(el).getAttribute('aria-invalid')).toBe('true');
    expect(root(el).classList.contains('is-invalid')).toBe(true);
    expect(rule('.root.is-invalid:not(.is-on)')).toContain('--ds-radio-border-error');
    expect(internals(el).ariaInvalid).toBe('false');
  });
  it('hover never overrides the error border of an unchecked radio', () => {
    expect(css).not.toContain('.root:hover:not(.is-on):not(.is-disabled) {');
  });
});

describe('radio-int-10', () => {
  it('checked set from code is shown with no event, clears the rest of the set and follows into the form value', async () => {
    const [a, b] = await mountSet(['Standard', 'Express'], [{ checked: true }]);
    const seen = listen(b!, 'ds-change');
    b!.checked = true;
    await settle([a!, b!]);
    expect([a!.checked, b!.checked]).toEqual([false, true]);
    expect(dot(b!)).not.toBeNull();
    expect(dot(a!)).toBeNull();
    expect(inner(b!).checked).toBe(true);
    expect(internals(b!).value).toBe('express');
    expect(seen).toHaveLength(0);
  });
  it('the dot is decorative', async () => {
    const el = await mount({}, { label: 'Standard', checked: true });
    expect(dot(el)!.getAttribute('aria-hidden')).toBe('true');
  });
});

describe('radio-qa fixes', () => {
  it('radio-qa-1: in forced colours the selected state survives: Highlight when selected, ButtonText when not, GrayText when disabled', () => {
    const forced = css.slice(css.indexOf('@media (forced-colors: active)'));
    expect(forced).toContain('.root.is-on .circle {\n        border-color: Highlight;');
    expect(forced).toMatch(/\.dot \{[^}]*forced-color-adjust: none;[^}]*background: Highlight;/);
    expect(forced).toMatch(/\.circle \{[^}]*border-color: ButtonText;/);
    expect(forced).toContain('GrayText');
  });
  it('radio-qa-4: radios that arrive checked in the markup leave the last one checked, as natively', async () => {
    const a = await mount({ name: 'speed', checked: '' }, { label: 'A' });
    const b = await mount({ name: 'speed', checked: '' }, { label: 'B' });
    await settle([a, b]);
    expect([a.checked, b.checked]).toEqual([false, true]);
  });
  it('radio-qa-3: a choice restored from history wins over a radio that is checked in the markup', async () => {
    const a = await mount({ name: 'speed', checked: '' }, { label: 'A', value: 'a' });
    const b = await mount({ name: 'speed' }, { label: 'B', value: 'b' });
    await settle([a, b]);
    b.formStateRestoreCallback('on');
    await settle([a, b]);
    expect([a.checked, b.checked]).toEqual([false, true]);
  });
  it('radio-qa-3: a restored choice wins whichever radio connects first, including over a later radio checked in the markup', async () => {
    const a = await mount({ name: 'speed' }, { label: 'A', value: 'a' });
    a.formStateRestoreCallback('on');
    const c = await mount({ name: 'speed', checked: '' }, { label: 'C', value: 'c' });
    await settle([a, c]);
    expect([a.checked, c.checked]).toEqual([true, false]);
  });
  it('radio-qa-4: renaming a checked radio into a set that has a checked radio leaves one checked', async () => {
    const [a, b] = await mountSet(['A', 'B'], [{ checked: true }], 'g');
    const x = await mount({}, { label: 'X', name: 'h', checked: true });
    await settle([a!, b!, x]);
    x.name = 'g';
    await settle([a!, b!, x]);
    expect([a!.checked, b!.checked, x.checked]).toEqual([false, false, true]);
  });
  it('switch-qa-1: aria-label given as an attribute is mirrored onto the input and taken off the host, so the host is not a second named node', async () => {
    const el = await mount({ 'aria-label': 'Delivery speed: standard', 'aria-description': 'Free over $50' }, { label: 'Standard' });
    expect(el.ariaLabel).toBe('Delivery speed: standard');
    expect(inner(el).getAttribute('aria-label')).toBe('Delivery speed: standard');
    expect(inner(el).getAttribute('aria-description')).toBe('Free over $50');
    expect(el.hasAttribute('aria-label')).toBe(false);
    expect(el.hasAttribute('aria-description')).toBe(false);
  });
  it('radio-qa-16: removing the aria-label attribute clears the name again, as a framework dropping the prop means', async () => {
    const el = await mount({ 'aria-label': 'Delivery speed: standard' }, { label: 'Standard' });
    el.removeAttribute('aria-label');
    await el.updateComplete;
    expect(el.ariaLabel).toBeNull();
    expect(inner(el).hasAttribute('aria-label')).toBe(false);
    expect(inner(el).getAttribute('aria-labelledby')).toBe('label');
  });
  it('switch-qa-3: the form state is on or off, so a history Back keeps an unchecked radio unchecked', async () => {
    const a = await mount({ name: 'speed', checked: '' }, { label: 'A', value: 'a' });
    const b = await mount({ name: 'speed' }, { label: 'B', value: 'b' });
    await settle([a, b]);
    b.formStateRestoreCallback('off');
    expect(b.checked).toBe(false);
    a.formStateRestoreCallback('off');
    expect(a.checked).toBe(false);
  });
  it('radio-qa-5: a radio that is not visible is skipped by the arrow keys', async () => {
    const [a, b, c] = await mountSet(['Standard', 'Express', 'Pickup'], [{ checked: true }]);
    (b! as unknown as { checkVisibility: () => boolean }).checkVisibility = () => false;
    key(a!, 'ArrowDown');
    await settle([a!, b!, c!]);
    expect([a!.checked, b!.checked, c!.checked]).toEqual([false, false, true]);
  });
});

describe('radio-trn-1', () => {
  it('the circle fill and border change over duration/fast with easing/standard, and nothing else moves', () => {
    const circle = rule('.circle');
    expect(circle).toContain('transition-property: background-color, border-color');
    expect(circle).toContain('transition-duration: var(--ds-duration-fast, 120ms)');
    expect(circle).toContain('transition-timing-function: var(--ds-easing-standard, ease)');
    expect(css).not.toContain('animation');
    expect(css).not.toContain('transform');
  });
  it('duration/fast resolves to 0ms under prefers-reduced-motion (motion.css)', () => {
    expect(motionCss.slice(motionCss.indexOf('prefers-reduced-motion: reduce'))).toMatch(/--ds-duration-fast:\s*0ms/);
  });
});

describe('radio-rsp-1', () => {
  it('below 1280 px a transparent extender takes each row to size/touch/target; desktop removes it', () => {
    expect(css).toContain('--_touch: calc(var(--ds-size-touch-target, 44) * 1px)');
    expect(rule('.root::after')).toContain('inset-block: min(0px, calc((100% - var(--_touch)) / 2))');
    expect(css).toMatch(/@media \(min-width: 1280px\)\s*\{\s*\.root::after\s*\{\s*content: none;/);
  });
});

describe('radio-rsp-2', () => {
  it('the host hugs its content but never exceeds its container, and a long word wraps', () => {
    expect(rule(':host')).toContain('inline-size: fit-content');
    expect(rule(':host')).toContain('max-inline-size: 100%');
    expect(rule('.label,\n    .description')).toContain('overflow-wrap: anywhere');
    expect(rule('.text')).toContain('min-width: 0');
  });
});

describe('radio-a11y-1', () => {
  it('one native radio, named by the label, with no ARIA on the host', async () => {
    const el = await mount({}, { label: 'Standard' });
    expect(el.shadowRoot!.querySelectorAll('input')).toHaveLength(1);
    expect(root(el).tagName).toBe('LABEL');
    expect(el.hasAttribute('role')).toBe(false);
  });
});

describe('radio-a11y-3', () => {
  it('a label-less radio keeps a 24 by 24 target', () => {
    expect(css).toContain('--_touch-min: calc(var(--ds-size-touch-min, 24) * 1px)');
    expect(rule('.root.no-label .control')).toContain('min-inline-size: max(var(--_circle), var(--_touch-min))');
    expect(rule('.root.no-label .control')).toContain('block-size: max(var(--_lh), var(--_touch-min))');
  });
});

describe('radio-a11y-4', () => {
  it('invalid is aria-invalid on the control, not only a colour', async () => {
    const el = await mount({}, { label: 'Standard', invalid: true });
    expect(inner(el).getAttribute('aria-invalid')).toBe('true');
  });
});

describe('radio-a11y-5', () => {
  it('axe finds nothing on labelled, checked, disabled and described radios', async () => {
    const wrapper = document.createElement('div');
    document.body.appendChild(wrapper);
    const variants: Array<Partial<DsRadio>> = [{ label: 'One', name: 'n' }, { label: 'Two', name: 'n', checked: true }, { label: 'Three', name: 'n', disabled: true }, { label: 'Four', name: 'n', description: 'Detail' }];
    for (const props of variants) {
      const el = document.createElement('ds-radio') as DsRadio;
      Object.assign(el, props);
      wrapper.appendChild(el);
    }
    await Promise.all([...wrapper.children].map((c) => (c as DsRadio).updateComplete));
    const result = await axe.run(wrapper, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(' | ')}`)).toEqual([]);
  });
});

async function mountField(attrs: Record<string, string>, content: string): Promise<DsField> {
  const el = document.createElement('ds-field') as DsField;
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.innerHTML = content;
  document.body.appendChild(el);
  await el.updateComplete;
  await new Promise((r) => setTimeout(r, 20));
  await Promise.resolve();
  await el.updateComplete;
  return el;
}

describe('radio-cmp-1', () => {
  it('radios in a ds-field are a fieldset named by the field label, with one message and one shared name', async () => {
    const field = await mountField({ label: 'Delivery speed', message: 'Choose one.' }, '<ds-radio label="Standard" value="standard"></ds-radio><ds-radio label="Express" value="express"></ds-radio>');
    const fieldset = field.shadowRoot!.querySelector('fieldset')!;
    expect(fieldset.querySelector('legend')!.textContent).toContain('Delivery speed');
    expect(field.shadowRoot!.querySelectorAll('.message')).toHaveLength(1);
    const names = Array.from(field.querySelectorAll('ds-radio')).map((r) => r.getAttribute('name'));
    expect(names[0]).toMatch(/^ds-group-\d+$/);
    expect(names[1]).toBe(names[0]);
  });
  it('a lone radio in a field is still a group', async () => {
    const field = await mountField({ label: 'Delivery speed' }, '<ds-radio label="Standard"></ds-radio>');
    expect(field.shadowRoot!.querySelector('fieldset')).not.toBeNull();
  });
  it('required on the field is one selected: the first enabled radio carries the browser\'s own message until one is selected', async () => {
    const field = await mountField({ group: '', required: '' }, '<ds-radio label="Standard" value="a" disabled></ds-radio><ds-radio label="Express" value="b"></ds-radio><ds-radio label="Pickup" value="c"></ds-radio>');
    const [a, b, c] = Array.from(field.querySelectorAll<DsRadio>('ds-radio'));
    expect(a!.validity.customError).toBeFalsy();
    expect(b!.validity.customError).toBe(true);
    expect(b!.validationMessage).not.toBe('');
    expect(b!.validationMessage).not.toBe('Choose at least one');
    expect(c!.validity.customError).toBeFalsy();
    inner(c!).click();
    await settle([a!, b!, c!]);
    expect(b!.checkValidity()).toBe(true);
  });
  it('radio-qa-2: a radio set is a radiogroup and a required one says so before any submit; a checkbox set stays a group', async () => {
    const field = await mountField({ group: '', required: '' }, '<ds-radio label="Standard"></ds-radio><ds-radio label="Express"></ds-radio>');
    const fieldset = field.shadowRoot!.querySelector('fieldset')!;
    expect(fieldset.getAttribute('role')).toBe('radiogroup');
    expect(fieldset.getAttribute('aria-required')).toBe('true');
    const optional = await mountField({ group: '' }, '<ds-radio label="Standard"></ds-radio><ds-radio label="Express"></ds-radio>');
    expect(optional.shadowRoot!.querySelector('fieldset')!.hasAttribute('aria-required')).toBe(false);
    const boxes = await mountField({ group: '', required: '' }, '<ds-checkbox label="A"></ds-checkbox><ds-checkbox label="B"></ds-checkbox>');
    expect(boxes.shadowRoot!.querySelector('fieldset')!.hasAttribute('role')).toBe(false);
    expect(boxes.shadowRoot!.querySelector('fieldset')!.hasAttribute('aria-required')).toBe(false);
  });
  it('field-qa-39: adding a radio to a populated group changes the fieldset role', async () => {
    const field = await mountField({ group: '' }, '<ds-checkbox label="A"></ds-checkbox><ds-checkbox label="B"></ds-checkbox>');
    expect(field.shadowRoot!.querySelector('fieldset')!.hasAttribute('role')).toBe(false);
    const radio = document.createElement('ds-radio');
    radio.setAttribute('label', 'C');
    field.appendChild(radio);
    await new Promise((r) => setTimeout(r, 30));
    await field.updateComplete;
    await Promise.resolve();
    await field.updateComplete;
    expect(field.shadowRoot!.querySelector('fieldset')!.getAttribute('role')).toBe('radiogroup');
    radio.remove();
    await new Promise((r) => setTimeout(r, 30));
    await field.updateComplete;
    await Promise.resolve();
    await field.updateComplete;
    expect(field.shadowRoot!.querySelector('fieldset')!.hasAttribute('role')).toBe(false);
  });
  it('radio-qa-10: an error the field raised ends when a radio is selected from code', async () => {
    const field = await mountField({ group: '', required: '' }, '<ds-radio label="Standard" value="a"></ds-radio><ds-radio label="Express" value="b"></ds-radio>');
    const [a, b] = Array.from(field.querySelectorAll<DsRadio>('ds-radio'));
    a!.dispatchEvent(new Event('invalid', { bubbles: false, cancelable: true, composed: true }));
    await new Promise((r) => setTimeout(r, 150));
    await settle([a!, b!]);
    expect(field.invalid).toBe(true);
    b!.checked = true;
    await settle([a!, b!]);
    await new Promise((r) => setTimeout(r, 30));
    expect(field.invalid).toBe(false);
  });
  it('invalid on the field marks every radio, and the field adds no name of its own to an option', async () => {
    const field = await mountField({ group: '', invalid: '', message: 'Choose one.' }, '<ds-radio label="Standard"></ds-radio><ds-radio label="Express"></ds-radio>');
    const radios = Array.from(field.querySelectorAll<DsRadio>('ds-radio'));
    expect(radios.every((r) => r.hasAttribute('invalid') && r.hasAttribute('in-field'))).toBe(true);
    expect(radios.every((r) => r.ariaLabel === null && r.ariaDescription === null)).toBe(true);
  });
});

describe('radio-int-5 (the set\'s one tab stop, ruled 2026-11-09 and radio-qa-17, -21)', () => {
  const stops = (radios: DsRadio[]) => radios.map((r) => r.shadowRoot!.querySelector('input')!.tabIndex);
  const key = (shiftKey: boolean) => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey, bubbles: true }));
  const settleAll = async (radios: DsRadio[]) => {
    await new Promise((r) => setTimeout(r, 5)); // the tracker lets go of Shift+Tab on the next task
    await settle(radios);
  };

  it('an unchecked set has its first enabled radio as the stop; going backwards the last enabled one is', async () => {
    const radios = await mountSet(['Alpha', 'Beta', 'Gamma'], [{}, {}, { disabled: true }]);
    await settleAll(radios);
    expect(stops(radios)).toEqual([0, -1, -1]);
    key(true);
    await settle(radios);
    expect(stops(radios)).toEqual([-1, 0, -1]); // the last ENABLED radio: Gamma is disabled
    await settleAll(radios);
    expect(stops(radios)).toEqual([0, -1, -1]);
  });

  it('a plain Tab keeps the first radio as the stop', async () => {
    const radios = await mountSet(['Alpha', 'Beta']);
    key(false);
    await settleAll(radios);
    expect(stops(radios)).toEqual([0, -1]);
  });

  it('once focus has visited a radio of an unchecked set it is the set\'s stop, so one Shift+Tab walks back out and Tab returns to it', async () => {
    const radios = await mountSet(['Alpha', 'Beta', 'Gamma']);
    radios[2]!.dispatchEvent(new FocusEvent('focusin', { bubbles: true, composed: true }));
    await settleAll(radios);
    expect(stops(radios)).toEqual([-1, -1, 0]);
    key(true);
    await settle(radios);
    expect(stops(radios)).toEqual([-1, -1, 0]);
    await settleAll(radios);
    expect(stops(radios)).toEqual([-1, -1, 0]);
  });

  it('a radio that is not rendered is never the stop: the first rendered one is (radio-qa-21)', async () => {
    const radios = await mountSet(['Alpha', 'Beta', 'Gamma']);
    (radios[0] as unknown as { checkVisibility: () => boolean }).checkVisibility = () => false;
    radios.forEach((r) => r.requestUpdate());
    await settleAll(radios);
    expect(stops(radios)).toEqual([-1, 0, -1]);
    key(true);
    await settle(radios);
    expect(stops(radios)).toEqual([-1, -1, 0]);
    await settleAll(radios);
  });

  it('a checked radio stays the stop whatever the direction', async () => {
    const radios = await mountSet(['Alpha', 'Beta', 'Gamma'], [{}, { checked: true }, {}]);
    key(true);
    await settle(radios);
    expect(stops(radios)).toEqual([-1, 0, -1]);
    await settleAll(radios);
  });

  it('a checked radio that is not rendered, or an inert one, does not take the set out of the Tab order (radio-qa-25, -26)', async () => {
    const radios = await mountSet(['Alpha', 'Beta', 'Gamma'], [{}, { checked: true }, {}]);
    (radios[1] as unknown as { checkVisibility: () => boolean }).checkVisibility = () => false;
    radios.forEach((r) => r.requestUpdate());
    await settleAll(radios);
    expect(stops(radios)).toEqual([0, -1, -1]); // Beta is checked but hidden: the first usable radio is the stop
    const inert = await mountSet(['One', 'Two'], [], 'other');
    inert[0]!.setAttribute('inert', '');
    inert.forEach((r) => r.requestUpdate());
    await settleAll(inert);
    expect(stops(inert)).toEqual([-1, 0]);
  });

  it('two focus visits in one task still order: the later one is the stop (radio-qa-28)', async () => {
    const radios = await mountSet(['Alpha', 'Beta', 'Gamma']);
    const visit = (r: DsRadio) => r.dispatchEvent(new FocusEvent('focusin', { bubbles: true, composed: true }));
    visit(radios[0]!);
    visit(radios[2]!);
    visit(radios[1]!);
    await settleAll(radios);
    expect(stops(radios)).toEqual([-1, 0, -1]);
  });

  it('<ds-radio hidden> is not displayed', () => {
    expect(css).toContain(':host([hidden]) {');
  });
});
