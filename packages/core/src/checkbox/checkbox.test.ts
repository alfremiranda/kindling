/**
 * checkbox.test.ts — checkbox.ac.md turned into tests, one `describe` per testable criterion id (AC2).
 *
 * happy-dom renders shadow DOM and computes attributes, events and focus, but has no layout or paint engine, no
 * accessibility tree, does not resolve `:hover` / `:focus-visible` / `:has()` / `@media`, and has no ElementInternals.
 * So, like input.test.ts, the styling criteria are asserted against the real wiring (the token references baked into
 * `static styles`, cross-checked against packages/tokens/dist/tokens.css and checkbox.spec.json) and ElementInternals is
 * a small stub that records what the component sends it. Computed styles, the real ring, the accessibility tree, real
 * keys, form submission and the hit area are the browser's job: apps/storybook/scripts/verify-checkbox-browser.mjs.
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
import { DsCheckbox } from './ds-checkbox.js';
import '../field/ds-field.js';
import type { DsField } from '../field/ds-field.js';

// process.cwd() is this package's root (packages/core) under vitest.
const tokensCss = readFileSync(resolve(process.cwd(), '../tokens/dist/tokens.css'), 'utf8');
const motionCss = readFileSync(resolve(process.cwd(), '../tokens/dist/motion.css'), 'utf8');
const spec = JSON.parse(readFileSync(resolve(process.cwd(), 'src/checkbox/checkbox.spec.json'), 'utf8'));

const flat = (styles: unknown): CSSResult[] => [styles].flat(Infinity) as CSSResult[];
const css = flat(DsCheckbox.styles).map((s) => s.cssText).join('\n');

/** The declaration block of `selector { … }`. Throws when the rule does not exist. */
function rule(selector: string): string {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`no rule for ${selector}`);
  return css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start));
}
const ruleIndex = (selector: string): number => css.indexOf(`${selector} {`);

async function mount(attrs: Record<string, string> = {}, props: Partial<DsCheckbox> = {}, content = ''): Promise<DsCheckbox> {
  const el = document.createElement('ds-checkbox') as DsCheckbox;
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  Object.assign(el, props);
  el.innerHTML = content;
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}
const inner = (el: DsCheckbox): HTMLInputElement => el.shadowRoot!.querySelector('input')!;
const root = (el: DsCheckbox): HTMLLabelElement => el.shadowRoot!.querySelector('label.root')!;
const mark = (el: DsCheckbox): Element | null => el.shadowRoot!.querySelector('.mark');
const internals = (el: DsCheckbox): InternalsRecord => internalsOf.get(el)!;
function listen(el: DsCheckbox, name: string): Array<CustomEvent> {
  const seen: CustomEvent[] = [];
  el.addEventListener(name, (e) => seen.push(e as CustomEvent));
  return seen;
}

afterEach(() => {
  document.body.innerHTML = '';
  vi.restoreAllMocks();
});

// checkbox-bld-1 — every matrix cell comes from a component token
describe('checkbox-bld-1', () => {
  const wired: Array<[string, string, string]> = [
    ['.root', '--_bg', 'checkbox-background-unchecked'],
    ['.root', '--_bd', 'checkbox-border-default'],
    ['.root', '--_mk', 'checkbox-mark-default'],
    ['.root', '--_lbl', 'checkbox-label-foreground'],
    ['.root', '--_dsc', 'checkbox-description-foreground'],
    ['.root.is-on', '--_bg', 'checkbox-background-checked'],
    ['.root.is-on', '--_bd', 'checkbox-border-checked'],
    ['.root:hover:not(.is-on):not(.is-disabled):not(.is-invalid)', '--_bd', 'checkbox-border-hover'],
    ['.root.is-on:hover:not(.is-disabled)', '--_bg', 'checkbox-background-checked-hover'],
    ['.root.is-on:hover:not(.is-disabled)', '--_bd', 'checkbox-border-checked-hover'],
    ['.root.is-invalid:not(.is-on)', '--_bd', 'checkbox-border-error'],
    ['.root.is-disabled', '--_bg', 'checkbox-background-disabled'],
    ['.root.is-disabled', '--_bd', 'checkbox-border-disabled'],
    ['.root.is-disabled', '--_lbl', 'checkbox-label-disabled'],
    ['.root.is-disabled', '--_dsc', 'checkbox-label-disabled'],
    ['.root.is-disabled.is-on', '--_bg', 'checkbox-background-checked-disabled'],
    ['.root.is-disabled.is-on', '--_mk', 'checkbox-mark-disabled'],
  ];
  it.each(wired)('%s sets %s from --ds-%s', (selector, prop, token) => {
    expect(rule(selector)).toContain(`${prop}: var(--ds-${token})`);
  });
  it('every colour token in the spec exists in tokens.css, as the CSS variable the styles use', () => {
    const colour = (spec.tokens as Array<{ path: string; tier: string; property: string }>).filter((t) => t.tier === 'component' && t.path.startsWith('checkbox/'));
    expect(colour.length).toBeGreaterThan(0);
    for (const t of colour) expect(tokensCss, t.path).toContain(`--ds-${t.path.replaceAll('/', '-')}:`);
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

// checkbox-bld-2 — geometry
describe('checkbox-bld-2', () => {
  it('the box is size/icon/md square at md and size/icon/sm at sm, with radius/indicator, a size/border/default border and a size/icon/sm mark', () => {
    expect(css).toContain('--_box-md: calc(var(--ds-size-icon-md, 20) * 1px)');
    expect(css).toContain('--_box-sm: calc(var(--ds-size-icon-sm, 16) * 1px)');
    expect(css).toContain('--_mark: calc(var(--ds-size-icon-sm, 16) * 1px)');
    expect(css).toContain('--_rad: calc(var(--ds-radius-indicator, 4) * 1px)');
    expect(css).toContain('--_bw: calc(var(--ds-size-border-default, 1) * 1px)');
    expect(rule(':host([size=\'sm\'])')).toContain('--_box: var(--_box-sm)');
    expect(rule('.box')).toContain('inline-size: var(--_box)');
    expect(rule('.box')).toContain('block-size: var(--_box)');
    expect(rule('.box')).toContain('border: var(--_bw) solid var(--_bd)');
    expect(rule('.box')).toContain('border-radius: var(--_rad)');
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
  it('the tokens the styles read exist in tokens.css', () => {
    for (const name of ['size-icon-md', 'size-icon-sm', 'size-border-default', 'size-border-focus', 'radius-indicator', 'spacing-inline-sm', 'size-touch-target', 'size-touch-min']) expect(tokensCss, name).toContain(`--ds-${name}:`);
  });
});

// checkbox-bld-3 — typography
describe('checkbox-bld-3', () => {
  it('the label is typography/body/md and body/sm at sm; the description is body/sm', () => {
    expect(css).toContain('--_fs: calc(var(--ds-typography-size-body-md) / 16 * 1rem)');
    expect(rule(':host([size=\'sm\'])')).toContain('--_fs: calc(var(--ds-typography-size-body-sm) / 16 * 1rem)');
    const description = css.slice(css.indexOf('whatever the size */'));
    expect(description).toContain('font-size: calc(var(--ds-typography-size-body-sm) / 16 * 1rem)');
    expect(description).toContain('line-height: calc(var(--ds-typography-line-height-body-sm) / 16 * 1rem)');
  });
});

// checkbox-bld-4 — the box stays on line one
describe('checkbox-bld-4', () => {
  it('the control slot never shrinks, is one label line tall, and the row aligns to the top', () => {
    expect(rule('.control')).toContain('flex: none');
    expect(rule('.control')).toContain('block-size: var(--_lh)');
    expect(rule('.root')).toContain('align-items: flex-start');
  });
});

// checkbox-bld-5 — defaults
describe('checkbox-bld-5', () => {
  it('defaults: md, not checked, not indeterminate, empty label, value "on", not required, disabled or invalid', async () => {
    const el = await mount();
    expect(el.size).toBe('md');
    expect([el.checked, el.indeterminate, el.required, el.disabled, el.invalid, el.hideLabel]).toEqual([false, false, false, false, false, false]);
    expect([el.label, el.description, el.name, el.value]).toEqual(['', '', '', 'on']);
    const props = Object.fromEntries((spec.props as Array<{ name: string; default?: unknown }>).map((p) => [p.name, p.default]));
    expect(props.size).toBe('md');
    expect(props.value).toBe('on');
  });
  it('the native control is a checkbox inside the label, and the host carries no role or aria attribute', async () => {
    const el = await mount({}, { label: 'Email me about orders' });
    expect(inner(el).type).toBe('checkbox');
    expect(root(el).contains(inner(el))).toBe(true);
    expect(el.hasAttribute('role')).toBe(false);
    expect([...el.attributes].filter((a) => a.name.startsWith('aria-'))).toEqual([]);
  });
});

// checkbox-int-1 / -3 — a click toggles and fires ds-change
describe('checkbox-int-1', () => {
  it('clicking the box toggles it and fires ds-change once', async () => {
    const el = await mount({}, { label: 'Email me' });
    const seen = listen(el, 'ds-change');
    inner(el).click();
    await el.updateComplete;
    expect(el.checked).toBe(true);
    expect(inner(el).checked).toBe(true);
    expect(seen).toHaveLength(1);
    inner(el).click();
    await el.updateComplete;
    expect(el.checked).toBe(false);
    expect(seen).toHaveLength(2);
  });
  it('clicking the label text toggles it too: the whole row is the hit area', async () => {
    const el = await mount({}, { label: 'Email me' });
    const seen = listen(el, 'ds-change');
    el.shadowRoot!.querySelector<HTMLElement>('.label')!.click();
    await el.updateComplete;
    expect(el.checked).toBe(true);
    expect(seen).toHaveLength(1);
  });
});

// checkbox-int-2 — keyboard
describe('checkbox-int-2', () => {
  it('nothing in the component handles Enter or Space: the platform toggles on Space only', async () => {
    const el = await mount({}, { label: 'Email me' });
    const down = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true, composed: true });
    inner(el).dispatchEvent(down);
    expect(down.defaultPrevented).toBe(false);
    expect(el.checked).toBe(false);
    expect(css).not.toContain('keydown');
  });
});

// checkbox-int-3 — the event
describe('checkbox-int-3', () => {
  it('ds-change carries { checked, indeterminate, value } and bubbles and is composed', async () => {
    const el = await mount({ value: 'news' }, { label: 'Email me' });
    const seen = listen(el, 'ds-change');
    inner(el).click();
    expect(seen[0]!.detail).toEqual({ checked: true, indeterminate: false, value: 'news' });
    expect(seen[0]!.bubbles).toBe(true);
    expect(seen[0]!.composed).toBe(true);
  });
  it('the native change does not leave the shadow root', async () => {
    const el = await mount({}, { label: 'Email me' });
    const native: Event[] = [];
    document.body.addEventListener('change', (e) => native.push(e));
    inner(el).click();
    expect(native).toHaveLength(0);
  });
});

// checkbox-int-4 — mixed
describe('checkbox-int-4', () => {
  it('activating a mixed checkbox checks it and clears indeterminate, even when it was already checked', async () => {
    const el = await mount({}, { label: 'All', indeterminate: true });
    const seen = listen(el, 'ds-change');
    inner(el).click();
    await el.updateComplete;
    expect(el.checked).toBe(true);
    expect(el.indeterminate).toBe(false);
    expect(inner(el).indeterminate).toBe(false);
    expect(seen[0]!.detail).toEqual({ checked: true, indeterminate: false, value: 'on' });
    const both = await mount({}, { label: 'Both', checked: true, indeterminate: true });
    inner(both).click();
    await both.updateComplete;
    expect(both.checked).toBe(true);
    expect(both.indeterminate).toBe(false);
  });
});

// checkbox-int-5 — disabled
describe('checkbox-int-5', () => {
  it('disabled renders aria-disabled and not the native attribute, and ignores activation without an event', async () => {
    const el = await mount({}, { label: 'Email me', disabled: true });
    const seen = listen(el, 'ds-change');
    expect(inner(el).getAttribute('aria-disabled')).toBe('true');
    expect(inner(el).hasAttribute('disabled')).toBe(false);
    inner(el).click();
    await el.updateComplete;
    expect(el.checked).toBe(false);
    expect(inner(el).checked).toBe(false);
    expect(seen).toHaveLength(0);
  });
  it('a disabled checkbox keeps keyboard focus (R8)', async () => {
    const el = await mount({}, { label: 'Email me', disabled: true });
    el.focus();
    expect(el.shadowRoot!.activeElement).toBe(inner(el));
  });
});

// checkbox-int-6 — forms
describe('checkbox-int-6', () => {
  it('a checked box submits its value and an unchecked one nothing; a disabled one nothing', async () => {
    const el = await mount({ name: 'news', value: 'yes' }, { label: 'Email me' });
    expect(internals(el).value).toBe(null);
    inner(el).click();
    await el.updateComplete;
    expect(internals(el).value).toBe('yes');
    el.disabled = true;
    await el.updateComplete;
    expect(internals(el).value).toBe(null);
  });
  it('a checked value set from code is submitted without an event', async () => {
    const el = await mount({}, { label: 'Email me' });
    const seen = listen(el, 'ds-change');
    el.checked = true;
    await el.updateComplete;
    expect(internals(el).value).toBe('on');
    expect(seen).toHaveLength(0);
  });
  it('a form reset goes back to the attributes as written', async () => {
    const el = await mount({ checked: '' }, { label: 'Email me' });
    inner(el).click();
    await el.updateComplete;
    expect(el.checked).toBe(false);
    el.formResetCallback();
    await el.updateComplete;
    expect(el.checked).toBe(true);
    const plain = await mount({}, { label: 'Plain' });
    inner(plain).click();
    await plain.updateComplete;
    plain.formResetCallback();
    await plain.updateComplete;
    expect(plain.checked).toBe(false);
  });
});

// checkbox-int-7 — required
describe('checkbox-int-7', () => {
  it('required is value-missing while unchecked, with the browser message, and valid once checked', async () => {
    const el = await mount({ required: '' }, { label: 'I agree' });
    expect(el.checkValidity()).toBe(false);
    expect(el.validity.valueMissing).toBe(true);
    expect(el.validationMessage).not.toBe('');
    expect(internals(el).validity?.anchor).toBe(inner(el));
    inner(el).click();
    await el.updateComplete;
    expect(el.checkValidity()).toBe(true);
  });
  it('the native input carries aria-required, never the native required attribute', async () => {
    const el = await mount({ required: '' }, { label: 'I agree' });
    expect(inner(el).getAttribute('aria-required')).toBe('true');
    expect(inner(el).hasAttribute('required')).toBe(false);
  });
});

// checkbox-int-8 — hide-label
describe('checkbox-int-8', () => {
  it('hide-label hides the visible label, and warns once when there is no aria-label', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = await mount({ 'hide-label': '' }, { label: 'Select row' });
    expect(el.shadowRoot!.querySelector<HTMLElement>('.label')!.hidden).toBe(true);
    el.requestUpdate();
    await el.updateComplete;
    expect(warn).toHaveBeenCalledTimes(1);
  });
  it('with an aria-label there is no warning, and the native input is named by it', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = await mount({ 'hide-label': '' }, { ariaLabel: 'Select row 3' });
    expect(warn).not.toHaveBeenCalled();
    expect(inner(el).getAttribute('aria-label')).toBe('Select row 3');
  });
});

// checkbox-int-9 — description
describe('checkbox-int-9', () => {
  it('the description prop is the control\'s description through aria-describedby', async () => {
    const el = await mount({}, { label: 'Email me', description: 'Shipping updates and receipts only.' });
    const id = inner(el).getAttribute('aria-describedby')!;
    const target = el.shadowRoot!.getElementById(id)!;
    expect(target.textContent).toContain('Shipping updates and receipts only.');
    expect(target.hidden).toBe(false);
  });
  it('a slotted description counts, and with none there is no aria-describedby', async () => {
    const el = await mount({}, { label: 'Email me' }, '<span slot="description">Receipts only.</span>');
    const slot = el.shadowRoot!.querySelector<HTMLSlotElement>('slot[name="description"]')!;
    slot.dispatchEvent(new Event('slotchange'));
    await el.updateComplete;
    expect(inner(el).getAttribute('aria-describedby')).toBe('description');
    const none = await mount({}, { label: 'Email me' });
    expect(inner(none).hasAttribute('aria-describedby')).toBe(false);
  });
  it('an aria-description set by ds-field is mirrored onto the native input', async () => {
    const el = await mount({}, { label: 'Email me', ariaDescription: 'Pick at least one' });
    expect(inner(el).getAttribute('aria-description')).toBe('Pick at least one');
  });
});

// checkbox-int-10 — invalid
describe('checkbox-int-10', () => {
  it('invalid sets aria-invalid on the native input and the error class, and only an unchecked box draws the red border', async () => {
    const el = await mount({}, { label: 'I agree', invalid: true });
    expect(inner(el).getAttribute('aria-invalid')).toBe('true');
    expect(root(el).classList.contains('is-invalid')).toBe(true);
    expect(rule('.root.is-invalid:not(.is-on)')).toContain('--ds-checkbox-border-error');
  });
  it('the host is never invalid to assistive technology on its own', async () => {
    const el = await mount({}, { label: 'I agree', required: true });
    expect(internals(el).ariaInvalid).toBe('false');
  });
});

// checkbox-int-11 — from code
describe('checkbox-int-11', () => {
  it('checked and indeterminate set from code are shown with no event, and the mark is a check or a minus', async () => {
    const el = await mount({}, { label: 'All' });
    const seen = listen(el, 'ds-change');
    expect(mark(el)).toBeNull();
    el.checked = true;
    await el.updateComplete;
    expect(mark(el)!.getAttribute('name')).toBe('check');
    expect(inner(el).checked).toBe(true);
    el.indeterminate = true;
    await el.updateComplete;
    expect(mark(el)!.getAttribute('name')).toBe('minus');
    expect(inner(el).indeterminate).toBe(true);
    expect(seen).toHaveLength(0);
  });
  it('the mark is decorative', async () => {
    const el = await mount({}, { label: 'All', checked: true });
    expect(mark(el)!.getAttribute('aria-hidden')).toBe('true');
  });
});

// checkbox-trn-1 — transition
describe('checkbox-trn-1', () => {
  it('the box fill and border change over duration/fast with easing/standard, and nothing else moves', () => {
    const box = rule('.box');
    expect(box).toContain('transition-property: background-color, border-color');
    expect(box).toContain('transition-duration: var(--ds-duration-fast, 120ms)');
    expect(box).toContain('transition-timing-function: var(--ds-easing-standard, ease)');
    expect(css).not.toContain('animation');
    expect(css).not.toContain('transform');
  });
  it('duration/fast resolves to 0ms under prefers-reduced-motion (motion.css)', () => {
    const reduced = motionCss.slice(motionCss.indexOf('prefers-reduced-motion: reduce'));
    expect(reduced).toMatch(/--ds-duration-fast:\s*0ms/);
  });
});

// checkbox-rsp-1 — target size
describe('checkbox-rsp-1', () => {
  it('below 1280 px a transparent extender takes the row to size/touch/target; desktop removes it', () => {
    expect(css).toContain('--_touch: calc(var(--ds-size-touch-target, 44) * 1px)');
    expect(rule('.root::after')).toContain('inset-block: min(0px, calc((100% - var(--_touch)) / 2))');
    expect(css).toMatch(/@media \(min-width: 1280px\)\s*\{\s*\.root::after\s*\{\s*content: none;/);
  });
  it('a label-less checkbox keeps a 24 by 24 target', () => {
    expect(css).toContain('--_touch-min: calc(var(--ds-size-touch-min, 24) * 1px)');
    expect(rule('.root.no-label .control')).toContain('min-inline-size: max(var(--_box), var(--_touch-min))');
    expect(rule('.root.no-label .control')).toContain('block-size: max(var(--_lh), var(--_touch-min))');
  });
  it('a label-less checkbox gets the no-label class and a labelled one does not', async () => {
    expect(root(await mount({ 'hide-label': '' }, { ariaLabel: 'x' })).classList.contains('no-label')).toBe(true);
    expect(root(await mount({}, { label: 'Email me' })).classList.contains('no-label')).toBe(false);
  });
});

// checkbox-rsp-2 — wrapping
describe('checkbox-rsp-2', () => {
  it('the host hugs its content but never exceeds its container, and a long word wraps', () => {
    expect(rule(':host')).toContain('inline-size: fit-content');
    expect(rule(':host')).toContain('max-inline-size: 100%');
    expect(rule('.label,\n    .description')).toContain('overflow-wrap: anywhere');
    expect(rule('.text')).toContain('min-width: 0');
  });
});

// checkbox-a11y-1 / -2 — role, name, mixed
describe('checkbox-a11y-1', () => {
  it('one native checkbox, named by the wrapping label; a hidden label is named by aria-label', async () => {
    const el = await mount({}, { label: 'Email me about orders' });
    expect(el.shadowRoot!.querySelectorAll('input')).toHaveLength(1);
    expect(root(el).tagName).toBe('LABEL');
    expect(root(el).textContent).toContain('Email me about orders');
    expect(inner(el).hasAttribute('aria-label')).toBe(false);
  });
  it('the name is the label alone, not the label and the description the wrapping label also holds', async () => {
    const el = await mount({}, { label: 'Email me about orders', description: 'Shipping updates and receipts only.' });
    const labelledBy = inner(el).getAttribute('aria-labelledby')!;
    expect(el.shadowRoot!.getElementById(labelledBy)!.textContent).toContain('Email me about orders');
    expect(el.shadowRoot!.getElementById(labelledBy)!.textContent).not.toContain('Shipping');
    expect(inner(el).getAttribute('aria-describedby')).toBe('description');
  });
  it('a hidden label or an aria-label takes the place of aria-labelledby', async () => {
    const hidden = await mount({ 'hide-label': '' }, { label: 'Select row', ariaLabel: 'Select row 3' });
    expect(inner(hidden).hasAttribute('aria-labelledby')).toBe(false);
    const named = await mount({}, { label: 'Email me', ariaLabel: 'Notifications by email' });
    expect(inner(named).hasAttribute('aria-labelledby')).toBe(false);
    expect(inner(named).getAttribute('aria-label')).toBe('Notifications by email');
  });
  it('the label can be slotted text instead of the attribute', async () => {
    const el = await mount({}, {}, 'Email me <a href="#">(terms)</a>');
    const slot = el.shadowRoot!.querySelector<HTMLSlotElement>('slot:not([name])')!;
    slot.dispatchEvent(new Event('slotchange'));
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector<HTMLElement>('.label')!.hidden).toBe(false);
  });
});

describe('checkbox-a11y-2', () => {
  it('indeterminate is the native indeterminate property, which assistive technology reads as mixed', async () => {
    const el = await mount({}, { label: 'All', indeterminate: true });
    expect(inner(el).indeterminate).toBe(true);
    expect(el.hasAttribute('indeterminate')).toBe(true);
  });
});

// checkbox-a11y-3 — focus ring
describe('checkbox-a11y-3', () => {
  it('keyboard focus draws the double ring around the box only, in color/action/primary/focus', () => {
    const ring = rule('.root:has(input:focus-visible) .box');
    expect(ring).toContain('outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus)');
    expect(ring).toContain('outline-offset: var(--_bw-focus)');
  });
  it('focus is delegated to the native input (R7)', async () => {
    expect(DsCheckbox.shadowRootOptions.delegatesFocus).toBe(true);
    const el = await mount({}, { label: 'Email me' });
    el.focus();
    expect(el.shadowRoot!.activeElement).toBe(inner(el));
  });
  it('focus() before the first render waits for it, as a native control would just focus', async () => {
    const el = document.createElement('ds-checkbox') as DsCheckbox;
    el.label = 'Email me';
    document.body.appendChild(el);
    el.focus();
    await el.updateComplete;
    await Promise.resolve();
    expect(el.shadowRoot!.activeElement).toBe(inner(el));
  });
});

// checkbox-qa-5 — forced colours
describe('checkbox-a11y-3 (forced colours)', () => {
  it('in forced colours the states survive: Highlight when selected or mixed (the mark takes HighlightText), ButtonText when not, GrayText when disabled', () => {
    const forced = css.slice(css.indexOf('@media (forced-colors: active)'));
    expect(forced).toMatch(/\.root\.is-on \.box \{[^}]*background: Highlight;[^}]*--ds-icon-foreground-default: HighlightText;/);
    expect(forced).toMatch(/\.box \{[^}]*border-color: ButtonText;/);
    expect(forced).toContain('GrayText');
  });
});

// switch-qa-1 / -3 on Checkbox
describe('checkbox-a11y-1 (host)', () => {
  it('aria-label given as an attribute is mirrored onto the input and taken off the host, so the host is not a second named node', async () => {
    const el = await mount({ 'hide-label': '', 'aria-label': 'Select row 3', 'aria-description': 'Row 3 of 20' });
    expect(el.ariaLabel).toBe('Select row 3');
    expect(inner(el).getAttribute('aria-label')).toBe('Select row 3');
    expect(el.hasAttribute('aria-label')).toBe(false);
    expect(el.hasAttribute('aria-description')).toBe(false);
  });
  it('removing the aria-label attribute clears the name again, as a framework dropping the prop means (checkbox-qa-11)', async () => {
    const el = await mount({ 'hide-label': '', 'aria-label': 'Select row 3' });
    el.removeAttribute('aria-label');
    await el.updateComplete;
    expect(el.ariaLabel).toBeNull();
    expect(inner(el).hasAttribute('aria-label')).toBe(false);
  });
  it('checkbox-qa-12: a box that was mixed in the markup and then clicked comes back from Back as the user left it, and mixed comes back mixed', async () => {
    const el = await mount({ indeterminate: '' }, { label: 'All' });
    el.formStateRestoreCallback('on');
    expect([el.checked, el.indeterminate]).toEqual([true, false]);
    el.formStateRestoreCallback('mixed');
    expect([el.checked, el.indeterminate]).toEqual([false, true]);
    el.formStateRestoreCallback('off');
    expect([el.checked, el.indeterminate]).toEqual([false, false]);
  });
  it('the form state is on or off, so a history Back keeps a box turned off off', async () => {
    const el = await mount({ checked: '' }, { label: 'News' });
    el.formStateRestoreCallback('off');
    expect(el.checked).toBe(false);
    el.formStateRestoreCallback('on');
    expect(el.checked).toBe(true);
  });
});

// checkbox-a11y-4 — target size
describe('checkbox-a11y-4', () => {
  it('a checkbox with no label keeps a 24 by 24 target; a labelled row is its whole label, as drawn (sm is 20 tall on desktop)', () => {
    expect(css).toContain('--_touch-min: calc(var(--ds-size-touch-min, 24) * 1px)');
    expect(rule('.root.no-label .control')).toContain('min-inline-size: max(var(--_box), var(--_touch-min))');
    expect(rule('.root.no-label .control')).toContain('block-size: max(var(--_lh), var(--_touch-min))');
    expect(rule('.control')).toContain('block-size: var(--_lh)');
  });
  it('size/touch/min is 24 in tokens.css', () => {
    expect(tokensCss).toMatch(/--ds-size-touch-min:\s*24\s*;/);
  });
});

// checkbox-qa-1 — hover never overrides the error border of an unchecked box
describe('checkbox-int-10 (hover)', () => {
  it('the hover rule leaves an invalid unchecked box alone, so its border stays checkbox/border/error', () => {
    expect(ruleIndex('.root:hover:not(.is-on):not(.is-disabled):not(.is-invalid)')).toBeGreaterThan(-1);
    expect(css).not.toContain('.root:hover:not(.is-on):not(.is-disabled) {');
  });
});

// checkbox-a11y-5 — invalid is not colour alone
describe('checkbox-a11y-5', () => {
  it('invalid is aria-invalid on the control, not only a colour', async () => {
    const el = await mount({}, { label: 'I agree', invalid: true });
    expect(inner(el).getAttribute('aria-invalid')).toBe('true');
  });
});

// checkbox-cmp-1 / -2 — in a ds-field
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
describe('checkbox-cmp-1', () => {
  it('several checkboxes in a ds-field are a fieldset named by the field label, with one message', async () => {
    const field = await mountField({ label: 'Notify me about', message: 'Pick at least one.' }, '<ds-checkbox label="Orders"></ds-checkbox><ds-checkbox label="Offers"></ds-checkbox>');
    const fieldset = field.shadowRoot!.querySelector('fieldset')!;
    expect(fieldset.querySelector('legend')!.textContent).toContain('Notify me about');
    expect(field.shadowRoot!.querySelectorAll('.message')).toHaveLength(1);
    expect(fieldset.getAttribute('aria-describedby')).toBe('message');
  });
  it('required on the field is at least one: the first checkbox carries the error until one is checked', async () => {
    const field = await mountField({ group: '', required: '' }, '<ds-checkbox label="Orders"></ds-checkbox><ds-checkbox label="Offers"></ds-checkbox>');
    const [a, b] = Array.from(field.querySelectorAll<DsCheckbox>('ds-checkbox'));
    expect(a!.checkValidity()).toBe(false);
    inner(b!).click();
    await b!.updateComplete;
    expect(a!.checkValidity()).toBe(true);
  });
});

describe('checkbox-cmp-2', () => {
  it('the field sets in-field and the size on a checkbox and invalid when the form does, and puts them back when it leaves', async () => {
    const field = await mountField({ size: 'sm', invalid: '' }, '<ds-checkbox label="Orders"></ds-checkbox><ds-checkbox label="Offers"></ds-checkbox>');
    const [a] = Array.from(field.querySelectorAll<DsCheckbox>('ds-checkbox'));
    expect(a!.hasAttribute('in-field')).toBe(true);
    expect(a!.getAttribute('size')).toBe('sm');
    expect(a!.hasAttribute('invalid')).toBe(true);
    field.remove();
    await new Promise((r) => setTimeout(r, 20));
    expect(a!.hasAttribute('in-field')).toBe(false);
    expect(a!.hasAttribute('invalid')).toBe(false);
  });
  it('a field around ONE checkbox leaves its visible label as its name (SC 2.5.3)', async () => {
    const field = await mountField({ label: 'Terms', message: 'Required.' }, '<ds-checkbox label="I agree"></ds-checkbox>');
    const box = field.querySelector<DsCheckbox>('ds-checkbox')!;
    expect(box.ariaLabel).toBeNull();
    expect(inner(box).hasAttribute('aria-label')).toBe(false);
  });
});

// checkbox-a11y-6 — axe
describe('checkbox-a11y-6', () => {
  it('axe finds nothing on a labelled, checked, mixed, disabled and hidden-label checkbox', async () => {
    const wrapper = document.createElement('div');
    document.body.appendChild(wrapper);
    const variants: Array<Partial<DsCheckbox>> = [{ label: 'One' }, { label: 'Two', checked: true }, { label: 'Three', indeterminate: true }, { label: 'Four', disabled: true }, { hideLabel: true, ariaLabel: 'Select row', description: '' }];
    for (const props of variants) {
      const el = document.createElement('ds-checkbox') as DsCheckbox;
      Object.assign(el, props);
      wrapper.appendChild(el);
    }
    await Promise.all([...wrapper.children].map((c) => (c as DsCheckbox).updateComplete));
    const result = await axe.run(wrapper, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(' | ')}`)).toEqual([]);
  });
});
