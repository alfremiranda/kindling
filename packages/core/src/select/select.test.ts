/**
 * select.test.ts — select.ac.md turned into tests, one `describe` per testable criterion id (AC2).
 *
 * happy-dom renders shadow DOM and computes attributes, events, focus and the option list, but has no layout
 * or paint engine, no native picker, no accessibility tree, does not resolve `:hover` / `:focus-visible` /
 * `@media`, and has no ElementInternals. So, like button.test.ts, the styling criteria are asserted against
 * the real wiring (the token references baked into `static styles`, cross-checked against the generated
 * packages/tokens/dist/*.css and select.spec.json) and ElementInternals is a small stub that records what the
 * component sends it. Computed styles, the real ring, the picker, the accessibility tree, form submission and
 * the hit area are the browser's job: apps/storybook/scripts/verify-select-browser.mjs checks them in Chromium,
 * and the criteria only a person can judge are `testable: false` in select.ac.md.
 */
import { describe, it, expect, vi, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { CSSResult } from 'lit';
import axe from 'axe-core';

// happy-dom has no ElementInternals. The stub keeps what the component sends so the wiring can be asserted;
// `labels` follows `<label for>` the way the platform does for a form-associated element.
type InternalsRecord = { ariaInvalid?: string | null; value: unknown; validity: { flags: Record<string, boolean>; message?: string; anchor?: Element } | undefined };
const internalsOf = new WeakMap<HTMLElement, InternalsRecord>();
(HTMLElement.prototype as unknown as { attachInternals: () => unknown }).attachInternals = function (this: HTMLElement) {
  const host = this;
  const record: InternalsRecord = { value: undefined, validity: undefined };
  internalsOf.set(host, record);
  return {
    set ariaInvalid(v: string | null) { record.ariaInvalid = v; },
    form: null,
    willValidate: true,
    get validity() { const bad = record.validity?.flags.valueMissing === true; return { valid: !bad, valueMissing: bad }; },
    get validationMessage() { return record.validity?.flags.valueMissing ? record.validity.message ?? '' : ''; },
    checkValidity() { return !record.validity?.flags.valueMissing; },
    reportValidity() { return !record.validity?.flags.valueMissing; },
    setFormValue: (v: unknown) => { record.value = v; },
    setValidity: (flags: Record<string, boolean>, message?: string, anchor?: Element) => { record.validity = { flags, message, anchor }; },
    get labels() {
      return host.id ? Array.from(document.querySelectorAll('label')).filter((l) => l.getAttribute('for') === host.id) : [];
    },
  };
};
import { DsSelect } from './ds-select.js';
import { DsIcon } from '../icon/ds-icon.js';

const SIZES = ['sm', 'md', 'lg'] as const;

// process.cwd() is this package's root (packages/core) under vitest.
const tokensCss = readFileSync(resolve(process.cwd(), '../tokens/dist/tokens.css'), 'utf8');
const motionCss = readFileSync(resolve(process.cwd(), '../tokens/dist/motion.css'), 'utf8');
const spec = JSON.parse(readFileSync(resolve(process.cwd(), 'src/select/select.spec.json'), 'utf8'));

const flat = (styles: unknown): CSSResult[] => [styles].flat(Infinity) as CSSResult[];
const css = flat(DsSelect.styles).map((s) => s.cssText).join('\n');

/** The declaration block of `selector { … }`. Throws when the rule does not exist. */
function rule(selector: string): string {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`no rule for ${selector}`);
  return css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start));
}
/** Where a rule sits in the stylesheet — source order is the cascade order at equal specificity. */
const ruleIndex = (selector: string): number => css.indexOf(`${selector} {`);

function block(mode: 'light' | 'dark'): string {
  const i = tokensCss.indexOf('[data-theme="dark"]');
  return mode === 'light' ? tokensCss.slice(0, i) : tokensCss.slice(i);
}
/**
 * The value a token resolves to in a mode. The dark block lists only the tokens that differ from `:root`;
 * a mode-invariant token is inherited from `:root`, exactly as in the cascade.
 */
function readColor(name: string, mode: 'light' | 'dark'): string {
  const pattern = new RegExp(`--${name}:\\s*(#[0-9a-f]{6,8})\\b`, 'i');
  const m = block(mode).match(pattern) ?? (mode === 'dark' ? block('light').match(pattern) : null);
  if (!m) throw new Error(`token --${name} not found for ${mode} in tokens.css`);
  return m[1];
}
function readNumber(name: string): number {
  const m = tokensCss.match(new RegExp(`--${name}:\\s*(\\d+(?:\\.\\d+)?)\\s*;`));
  if (!m) throw new Error(`token --${name} not found in tokens.css`);
  return Number(m[1]);
}

// — colour maths (WCAG 2.x relative luminance) —
type RGB = [number, number, number];
const parseHex = (hex: string): RGB => {
  const n = parseInt(hex.replace('#', '').slice(0, 6), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const luminance = ([r, g, b]: RGB): number => {
  const f = (c: number) => ((c /= 255) <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const contrast = (a: RGB, b: RGB): number => {
  const [hi, lo] = luminance(a) > luminance(b) ? [luminance(a), luminance(b)] : [luminance(b), luminance(a)];
  return (hi + 0.05) / (lo + 0.05);
};

const OPTIONS = '<option value="ar">Argentina</option><option value="br">Brazil</option><option value="ca">Canada</option>';

async function mount(attrs: Record<string, string> = {}, content = OPTIONS): Promise<DsSelect> {
  const el = document.createElement('ds-select') as DsSelect;
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.innerHTML = content;
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}
const inner = (el: DsSelect): HTMLSelectElement => el.shadowRoot!.querySelector('select')!;
const tick = () => new Promise((r) => setTimeout(r, 20));
const internals = (el: DsSelect): InternalsRecord => internalsOf.get(el)!;

afterEach(() => {
  document.body.innerHTML = '';
  document.documentElement.removeAttribute('data-theme');
  vi.restoreAllMocks();
});

// select-bld-1 — every matrix cell comes from a component token
describe('select-bld-1', () => {
  const wired: Array<[string, string, string]> = [
    ['select', '--_bg', 'select-background-default'],
    ['select', '--_bd', 'select-border-default'],
    ['select', '--_fg', 'select-foreground-placeholder'],
    ['select.is-filled', '--_fg', 'select-foreground-value'],
    ['select.is-filled', '--_bd', 'select-border-filled'],
    ['select:hover', '--_bd', 'select-border-hover'],
    ["select[aria-invalid='true']", '--_bd', 'select-border-error'],
    ["select:focus-visible:not([aria-invalid='true'])", '--_bd', 'select-border-focus'],
    ["select[aria-disabled='true']", '--_bg', 'select-background-disabled'],
    ["select[aria-disabled='true']", '--_bd', 'select-border-disabled'],
    ["select[aria-disabled='true']", '--_fg', 'select-foreground-disabled'],
  ];

  it.each(wired)('%s sets %s from --ds-%s', (selector, prop, token) => {
    expect(rule(selector)).toContain(`${prop}: var(--ds-${token})`);
  });

  it('the chevron takes select/icon/default, and select/icon/disabled while disabled', () => {
    expect(rule('.chevron')).toContain('--ds-icon-foreground-default: var(--ds-select-icon-default)');
    expect(rule(':host([disabled]) .chevron')).toContain('--ds-icon-foreground-default: var(--ds-select-icon-disabled)');
  });

  it('the base rule reads only the private --_bg / --_fg / --_bd, never a colour of its own', () => {
    const base = rule('select');
    expect(base).toContain('background: var(--_bg)');
    expect(base).toContain('color: var(--_fg)');
    expect(base).toContain('solid var(--_bd)');
  });

  it('references exactly the select/* component tokens the spec lists — no more, no fewer', () => {
    const inSpec = new Set<string>(
      spec.tokens.filter((t: { path: string }) => t.path.startsWith('select/')).map((t: { path: string }) => `--ds-${t.path.replace(/\//g, '-')}`),
    );
    const inCss = new Set(css.match(/--ds-select-[a-z]+-[a-z]+/g) ?? []);
    expect(inSpec.size).toBe(14);
    expect([...inCss].sort()).toEqual([...inSpec].sort());
  });

  it.each(['light', 'dark'] as const)('every referenced select token resolves in %s (dark inherits mode-invariant tokens from :root)', (mode) => {
    for (const name of new Set(css.match(/--ds-select-[a-z]+-[a-z]+/g) ?? [])) {
      expect(() => readColor(name.slice(2), mode), `${name} ${mode}`).not.toThrow();
    }
  });

  it('R2/R1: no colour literal, no raw px, no primitive token anywhere in the styles', () => {
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b/i);
    expect(css).not.toMatch(/\brgba?\(|\bhsla?\(/i);
    expect(css).not.toContain('--ds-color-primitive');
    expect(css).not.toContain('--ds-primitive');
    // px may only appear as the unit of the calc() wrapper, the 0px in min(), and the breakpoint.
    const withoutAllowed = css.replace(/\*\s*1px/g, '').replace(/min\(0px/g, 'min(0').replace(/min-width:\s*1280px/g, '');
    expect(withoutAllowed).not.toMatch(/\d+(\.\d+)?px/);
  });

  it('every numeric var() fallback equals the value the token build actually emits (no silent drift)', () => {
    const fallbacks = [...css.matchAll(/var\((--ds-[a-z-]+),\s*(\d+(?:\.\d+)?)\)/g)];
    expect(fallbacks.length).toBeGreaterThan(10);
    for (const [, name, value] of fallbacks) expect(readNumber(name.slice(2)), `${name} fallback`).toBe(Number(value));
  });
});

// select-bld-2 / 3 / 4 — sizes come from tokens
describe.each([
  ['select-bld-2', 'sm', 'size-component-sm', 'spacing-inline-md', 'spacing-inline-xs', 'icon-sm'],
  ['select-bld-3', 'md', 'size-component-md', 'spacing-inline-lg', 'spacing-inline-sm', 'icon-md'],
  ['select-bld-4', 'lg', 'size-component-lg', 'spacing-inline-xl', 'spacing-inline-sm', 'icon-lg'],
] as const)('%s', (_id, size, height, padding, gap, icon) => {
  const gapKey = size === 'sm' ? 'sm' : 'md';
  it(`${size}: min-height ${height}, padding ${padding}, gap ${gap}, chevron size/${icon.replace('-', '/')}`, () => {
    expect(css).toMatch(new RegExp(`--_sz-${size}:\\s*calc\\(var\\(--ds-${height}, \\d+\\) \\* 1px\\)`));
    expect(css).toMatch(new RegExp(`--_pad-${size}:\\s*calc\\(var\\(--ds-${padding}, \\d+\\) \\* 1px\\)`));
    expect(css).toMatch(new RegExp(`--_gap-${gapKey}:\\s*calc\\(var\\(--ds-${gap}, \\d+\\) \\* 1px\\)`));
    expect(css).toMatch(new RegExp(`--_ico-${size}:\\s*calc\\(var\\(--ds-size-${icon}, \\d+\\) \\* 1px\\)`));
    const selected = rule(size === 'md' ? ':host' : `:host([size='${size}'])`);
    expect(selected).toContain(`--_h: var(--_sz-${size})`);
    expect(selected).toContain(`--_pad: var(--_pad-${size})`);
    expect(selected).toContain(`--_gap: var(--_gap-${gapKey})`);
    expect(selected).toContain(`--_ico: var(--_ico-${size})`);
  });

  it('R10: height is min-height on the inner select, never on :host, and never via vertical padding', () => {
    const base = rule('select');
    expect(base).toContain('min-height: var(--_h)');
    expect(base).toContain('padding-block: 0');
    expect(rule(':host')).not.toMatch(/min-height:|height:/);
  });

  it(`${size}: the chevron is sized by the control's own size`, async () => {
    const el = await mount({ size });
    expect(el.shadowRoot!.querySelector('ds-icon.chevron')!.getAttribute('size')).toBe(size);
  });

  it(`${size}: the spec's tokens for this size are the ones the wiring uses`, () => {
    const paths = spec.tokens.filter((t: { variant?: string }) => t.variant === size).map((t: { path: string }) => t.path);
    expect(paths).toContain(`size/component/${size}`);
    expect(paths).toContain(`spacing/inline/${padding.split('-')[2]}`);
    expect(paths).toContain(`spacing/inline/${gap.split('-')[2]}`);
    expect(paths).toContain(`size/${icon.replace('-', '/')}`);
  });
});

// select-bld-8 — text styles
describe('select-bld-8', () => {
  it('md and lg use typography/body/md, sm uses typography/body/sm', () => {
    expect(rule(':host')).toContain('--_fs: calc(var(--ds-typography-size-body-md) / 16 * 1rem)');
    expect(rule(':host')).toContain('--_fw: var(--ds-typography-weight-body-md)');
    expect(rule(':host')).toContain('--_lh: calc(var(--ds-typography-line-height-body-md) / 16 * 1rem)');
    expect(rule(":host([size='sm'])")).toContain('--_fs: calc(var(--ds-typography-size-body-sm) / 16 * 1rem)');
    expect(rule(":host([size='sm'])")).toContain('--_fw: var(--ds-typography-weight-body-sm)');
    expect(rule(":host([size='sm'])")).toContain('--_lh: calc(var(--ds-typography-line-height-body-sm) / 16 * 1rem)');
    expect(rule(":host([size='lg'])")).not.toContain('--_fs');
    expect(rule('select')).toContain('font-size: var(--_fs)');
    expect(rule('select')).toContain('font-weight: var(--_fw)');
    expect(rule('select')).toContain('line-height: var(--_lh)');
  });

  it('label/md is not used anywhere', () => {
    expect(css).not.toContain('label-md');
  });

  it("the spec's text bindings are the ones the wiring uses", () => {
    expect(spec.typography.bindings).toEqual({ sm: 'typography/body/sm', md: 'typography/body/md', lg: 'typography/body/md' });
  });
});

// select-bld-5 — radius and border
describe('select-bld-5', () => {
  it('uses radius/control and a size/border/default border at every size', () => {
    expect(css).toContain('--_rad: calc(var(--ds-radius-control, 6) * 1px)');
    expect(css).toContain('--_bw: calc(var(--ds-size-border-default, 1) * 1px)');
    expect(rule('select')).toContain('border: var(--_bw) solid var(--_bd)');
    expect(rule('select')).toContain('border-radius: var(--_rad)');
  });
});

// select-bld-6 — defaults
describe('select-bld-6', () => {
  it('defaults to size=md, label "Choose an option", empty value and name, and every boolean false', async () => {
    const el = await mount();
    expect(el.size).toBe('md');
    expect(el.label).toBe('Choose an option');
    expect(el.value).toBe('');
    expect(el.name).toBe('');
    for (const flag of ['required', 'disabled', 'invalid'] as const) expect(el[flag], flag).toBe(false);
  });

  it('the defaults match select.spec.json props[].default', () => {
    const byName = Object.fromEntries(spec.props.map((p: { name: string; default: unknown }) => [p.name, p.default]));
    expect(byName).toMatchObject({ size: 'md', label: 'Choose an option', value: '', name: '', required: false, disabled: false, invalid: false });
  });
});

// select-bld-7 / select-cmp-7 — fills its container, no intrinsic width
describe('select-bld-7 / select-cmp-7', () => {
  it('the host is a block and the control is 100% of it; nothing sets a width of its own', () => {
    expect(rule(':host')).toContain('display: block');
    expect(rule(':host')).not.toMatch(/(?<![-\w])width:/);
    expect(rule('select')).toContain('inline-size: 100%');
  });

  it('has no width prop, and select.spec.json declares none (the 240 px in Figma is a drawing convenience)', async () => {
    const el = await mount();
    expect('fullWidth' in el).toBe(false);
    expect(spec.props.map((p: { name: string }) => p.name)).not.toContain('full-width');
  });

  it('a long option is clipped inside the control, so the value can never widen it', () => {
    const base = rule('select');
    expect(base).toContain('overflow: hidden');
    expect(base).toContain('text-overflow: ellipsis');
    expect(base).toContain('white-space: nowrap');
    expect(rule(':host')).toContain('min-width: 0');
  });
});

// select-int-1 / 2 / 3 — hover, keyboard focus and filled apply their tokens
describe('select-int-1 / select-int-2', () => {
  it('hover applies select/border/hover through :hover on the native control', () => {
    expect(ruleIndex('select:hover')).toBeGreaterThan(-1);
    expect(rule('select:hover')).toContain('--_bd: var(--ds-select-border-hover)');
  });
  it('hover also fills the control with select/background/hover', () => {
    expect(rule('select:hover')).toContain('--_bg: var(--ds-select-background-hover)');
  });

  it('focus is :focus-visible only — there is no :focus rule — and draws the F13a ring', () => {
    expect(css).not.toMatch(/select:focus[^-]/);
    expect(rule('select:focus-visible:not([aria-invalid=\'true\'])')).toContain('--_bd: var(--ds-select-border-focus)');
    expect(css).toMatch(/select:focus-visible \{\s*outline: var\(--_bw-focus\) solid var\(--ds-color-action-primary-focus\);\s*outline-offset: var\(--_bw-focus\);/);
  });
});

describe('select-int-3 / select-cmp-4', () => {
  it('shows the placeholder colour until a value is chosen, then the value colour', async () => {
    const empty = await mount();
    expect(inner(empty).classList.contains('is-filled')).toBe(false);
    expect(inner(empty).selectedOptions[0].text).toBe('Choose an option');
    const filled = await mount({ value: 'br' });
    expect(inner(filled).classList.contains('is-filled')).toBe(true);
    expect(inner(filled).value).toBe('br');
    expect(rule('select.is-filled')).toContain('--_fg: var(--ds-select-foreground-value)');
    expect(rule('select.is-filled')).toContain('--_bd: var(--ds-select-border-filled)');
  });

  it('follows the value property both ways', async () => {
    const el = await mount();
    el.value = 'ca';
    await el.updateComplete;
    expect(inner(el).classList.contains('is-filled')).toBe(true);
    el.value = '';
    await el.updateComplete;
    expect(inner(el).classList.contains('is-filled')).toBe(false);
    expect(inner(el).selectedOptions[0].text).toBe('Choose an option');
  });

  it('a value that matches no option falls back to the placeholder instead of a blank control', async () => {
    const el = await mount({ value: 'nope' });
    expect(inner(el).selectedIndex).toBe(0);
    expect(inner(el).classList.contains('is-filled')).toBe(false);
  });

  it('the label prop is the placeholder text', async () => {
    const el = await mount({ label: 'Choose a country' });
    expect(inner(el).options[0].text).toBe('Choose a country');
  });

  it('honours `selected` on a child option when no value was given', async () => {
    const el = await mount({}, '<option value="ar">Argentina</option><option value="br" selected>Brazil</option>');
    expect(el.value).toBe('br');
  });
});

// select-int-4 / a11y-2 — disabled
describe('select-int-4 / select-int-14 / select-a11y-2 (disabled)', () => {
  it('sets aria-disabled="true" and never the native disabled attribute on the control (R8)', async () => {
    const el = await mount({ disabled: '' });
    expect(inner(el).getAttribute('aria-disabled')).toBe('true');
    expect(inner(el).hasAttribute('disabled')).toBe(false);
    expect(inner(el).disabled).toBe(false);
  });

  it('omits aria-disabled entirely when not disabled (not "false")', async () => {
    expect(inner(await mount()).hasAttribute('aria-disabled')).toBe(false);
  });

  it('a disabled select stays focusable by keyboard: not tabindex=-1 and it takes focus', async () => {
    const el = await mount({ disabled: '' });
    expect(inner(el).getAttribute('tabindex')).not.toBe('-1');
    inner(el).focus();
    expect(el.shadowRoot!.activeElement).toBe(inner(el));
  });

  it('delegates focus and never overrides createRenderRoot (R7)', () => {
    expect(DsSelect.shadowRootOptions.delegatesFocus).toBe(true);
    expect(Object.prototype.hasOwnProperty.call(DsSelect.prototype, 'createRenderRoot')).toBe(false);
  });

  it('applies the disabled tokens (fill, border, text, chevron)', () => {
    const r = rule("select[aria-disabled='true']");
    for (const t of ['background', 'border']) expect(r).toContain(`select-${t}-disabled`);
    expect(r).toContain('select-foreground-disabled');
    expect(r).toContain('cursor: not-allowed');
  });
});

// select-int-5 / a11y-2 / cmp-6 — invalid
describe('select-int-5 / select-a11y-2 / select-cmp-6 (invalid)', () => {
  it('sets aria-invalid="true" on the control and omits it when valid', async () => {
    expect(inner(await mount({ invalid: '' })).getAttribute('aria-invalid')).toBe('true');
    expect(inner(await mount()).hasAttribute('aria-invalid')).toBe(false);
  });

  it('follows the property, so a parent (ds-field) can set it', async () => {
    const el = await mount();
    el.invalid = true;
    await el.updateComplete;
    expect(inner(el).getAttribute('aria-invalid')).toBe('true');
    expect(el.hasAttribute('invalid')).toBe(true);
  });

  it('applies select/border/error', () => {
    expect(rule("select[aria-invalid='true']")).toContain('--_bd: var(--ds-select-border-error)');
  });

  it('does not describe the error itself: aria-describedby is ds-field\'s and cannot cross the shadow boundary from here', async () => {
    expect(inner(await mount({ invalid: '' })).hasAttribute('aria-describedby')).toBe(false);
  });
});

// select-int-12 / 13 — ds-change
describe('select-int-12 / select-int-13', () => {
  const choose = (el: DsSelect, value: string) => {
    inner(el).value = value;
    inner(el).dispatchEvent(new Event('change', { bubbles: true }));
  };

  it('dispatches ds-change once per committed change with { value }, bubbling and composed', async () => {
    const el = await mount();
    const seen: CustomEvent[] = [];
    document.body.addEventListener('ds-change', (e) => seen.push(e as CustomEvent));
    choose(el, 'br');
    expect(seen).toHaveLength(1);
    expect(seen[0].detail).toEqual({ value: 'br' });
    expect(seen[0].bubbles).toBe(true);
    expect(seen[0].composed).toBe(true);
    expect(seen[0].target).toBe(el);
    expect(el.value).toBe('br');
  });

  it('does not let the native change event out of the shadow root', async () => {
    const el = await mount();
    const onChange = vi.fn();
    el.addEventListener('change', onChange);
    choose(el, 'br');
    expect(onChange).not.toHaveBeenCalled();
  });

  it('dispatches nothing when the user re-selects the current option', async () => {
    const el = await mount({ value: 'br' });
    const onChange = vi.fn();
    el.addEventListener('ds-change', onChange);
    choose(el, 'br');
    expect(onChange).not.toHaveBeenCalled();
  });

  it('dispatches nothing while disabled, and puts the previous value back', async () => {
    const el = await mount({ disabled: '', value: 'ar' });
    const onChange = vi.fn();
    el.addEventListener('ds-change', onChange);
    choose(el, 'ca');
    expect(onChange).not.toHaveBeenCalled();
    expect(el.value).toBe('ar');
    expect(inner(el).value).toBe('ar');
  });

  it('resumes as soon as disabled is cleared', async () => {
    const el = await mount({ disabled: '' });
    const onChange = vi.fn();
    el.addEventListener('ds-change', onChange);
    el.disabled = false;
    await el.updateComplete;
    choose(el, 'ca');
    expect(onChange).toHaveBeenCalledTimes(1);
  });
});

// select-int-15 / select-int-16 / select-cmp-5 — precedence, and what disabled blocks
describe('select-int-15 / select-int-16 / select-cmp-5', () => {
  it('source order is precedence: default → filled → hover → error → focus → disabled', () => {
    const order = ['select', 'select.is-filled', 'select:hover', "select[aria-invalid='true']", "select:focus-visible:not([aria-invalid='true'])", "select[aria-disabled='true']"].map(ruleIndex);
    expect(order.every((i) => i > -1)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });

  it('error AND focus: the ring is drawn for every :focus-visible, and the focus border excludes an invalid control, so the error border stays', () => {
    expect(css).toMatch(/select:focus-visible \{\s*outline:/);
    expect(css).toContain("select:focus-visible:not([aria-invalid='true'])");
    expect(css).not.toMatch(/select\[aria-invalid='true'\][^{]*:focus-visible[^{]*\{[^}]*--_bd/);
  });

  it('the ring is never removed while disabled (focus survives, R8)', () => {
    expect(css).not.toMatch(/aria-disabled[^{]*\{[^}]*outline: none/);
    expect(css).not.toMatch(/select:focus-visible:not\(\[aria-disabled/);
  });

  const key = (el: DsSelect, k: string, init: KeyboardEventInit = {}) => {
    const e = new KeyboardEvent('keydown', { key: k, cancelable: true, bubbles: true, ...init });
    inner(el).dispatchEvent(e);
    return e.defaultPrevented;
  };

  it.each([' ', 'Enter', 'ArrowDown', 'ArrowUp', 'Home', 'End', 'PageDown', 'b'])('blocks %j while disabled', async (k) => {
    expect(key(await mount({ disabled: '' }), k)).toBe(true);
  });

  it('never blocks Tab, or a key with Ctrl or Meta, so focus can leave and the page keeps its shortcuts', async () => {
    const el = await mount({ disabled: '' });
    expect(key(el, 'Tab')).toBe(false);
    expect(key(el, 'r', { metaKey: true })).toBe(false);
    expect(key(el, 'ArrowDown', { ctrlKey: true })).toBe(false);
  });

  it('blocks nothing while enabled', async () => {
    const el = await mount();
    for (const k of [' ', 'Enter', 'ArrowDown', 'b']) expect(key(el, k), k).toBe(false);
  });

  it('a pointer press is stopped from opening the list while disabled, and still focuses the control', async () => {
    const el = await mount({ disabled: '' });
    const down = new MouseEvent('mousedown', { cancelable: true, bubbles: true });
    inner(el).dispatchEvent(down);
    expect(down.defaultPrevented).toBe(true);
    expect(el.shadowRoot!.activeElement).toBe(inner(el));
    const enabled = await mount();
    const down2 = new MouseEvent('mousedown', { cancelable: true, bubbles: true });
    inner(enabled).dispatchEvent(down2);
    expect(down2.defaultPrevented).toBe(false);
  });

  it('a native input event does not leave a disabled control', async () => {
    const el = await mount({ disabled: '' });
    const onInput = vi.fn();
    el.addEventListener('input', onInput);
    inner(el).dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    expect(onInput).not.toHaveBeenCalled();
  });
});

// select-trn-1 — hover transition
describe('select-trn-1', () => {
  it('default → hover transitions the border with duration/fast and easing/standard', () => {
    const base = rule('select');
    expect(base).toContain('transition-property: border-color, background-color');
    expect(base).toContain('transition-duration: var(--ds-duration-fast, 120ms)');
    expect(base).toContain('transition-timing-function: var(--ds-easing-standard, ease)');
  });

  it('the fallbacks match the motion tokens the build emits', () => {
    expect(motionCss).toMatch(/--ds-duration-fast:\s*120ms/);
    expect(motionCss).toMatch(/--ds-easing-standard:\s*cubic-bezier\(0\.2, 0, 0, 1\)/);
  });

  it('spec motion[] declares exactly this one transition', () => {
    expect(spec.motion.map((m: { from: string; to: string; duration: string; easing: string; properties: string[] }) => [m.from, m.to, m.duration, m.easing, m.properties])).toEqual([
      ['default', 'hover', 'duration/fast', 'easing/standard', ['border']],
    ]);
  });
});

// select-trn-2 / select-a11y-10 — reduced motion
describe('select-trn-2 / select-a11y-10', () => {
  const reduced = motionCss.slice(motionCss.indexOf('prefers-reduced-motion: reduce'));

  it('duration/fast resolves to 0ms under prefers-reduced-motion (motion.css)', () => {
    expect(reduced).toMatch(/--ds-duration-fast:\s*0ms/);
  });

  it('the chevron never animates: it is the chevron-down glyph, not the loader, and the component defines no animation', async () => {
    expect(css).not.toMatch(/@keyframes|animation:|transform:|opacity:/);
    const el = await mount();
    expect(el.shadowRoot!.querySelector('ds-icon.chevron')!.getAttribute('name')).toBe('chevron-down');
  });
});

// select-rsp-2 — the hit area reaches size/touch/target on tablet and mobile
describe('select-rsp-2', () => {
  it('extends the hit area with a transparent ::after on .control in the mobile-first base, visual size untouched', () => {
    const at = css.indexOf(".control::after {\n      content: '';");
    expect(at).toBeGreaterThan(-1);
    const r = css.slice(at, css.indexOf('}', at) + 1);
    expect(r).toMatch(/\.control::after\s*\{\s*content: '';\s*position: absolute;\s*z-index: -1;\s*inset-inline: 0;\s*inset-block: min\(0px, calc\(\(var\(--_h\) - var\(--_touch\)\) \/ 2\)\);\s*\}/);
    expect(r).not.toMatch(/background|border|outline/);
    // the rule sits at brace depth 0 (in the base, not inside any @media) -- 10 D1: mobile is the base
    const before = css.slice(0, at);
    expect(before.split('{').length - before.split('}').length).toBe(0);
  });

  it('the extender sits above neighbours but below the control: an isolated stacking context and a negative z-index', () => {
    expect(rule('.control')).toContain('isolation: isolate');
    expect(rule('.control')).toContain('position: relative');
  });

  it('desktop removes the extender with one min-width block, and no max-width media query exists (10 D1)', () => {
    expect(css).not.toMatch(/@media\s*\(\s*max-width/);
    const medias = [...css.matchAll(/@media\s*\(min-width:\s*(\d+)px\)\s*\{([^@]*?\n {4}\})/g)];
    const desktop = medias.filter((m) => m[1] === '1280');
    expect(desktop).toHaveLength(1);
    expect(desktop[0][2]).toMatch(/\.control::after\s*\{\s*content: none;\s*\}/);
    expect(css.indexOf('@media (min-width: 1280px)')).toBeGreaterThan(css.indexOf(".control::after {\n      content: '';"));
  });

  it('the breakpoint is the Layout-mode boundary the token build uses; the target is size/touch/target', () => {
    expect(readNumber('ds-layout-breakpoint-desktop')).toBe(1280);
    expect(css).toContain('--_touch: calc(var(--ds-size-touch-target, 44) * 1px)');
    expect(readNumber('ds-size-touch-target')).toBe(44);
  });

  it('a tap on the extender (the control wrapper itself) focuses and opens the control; one on the control itself is left to the platform', async () => {
    const el = await mount();
    const select = inner(el);
    const showPicker = vi.fn();
    (select as unknown as { showPicker: () => void }).showPicker = showPicker;
    const control = el.shadowRoot!.querySelector('.control')!;
    control.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(showPicker).toHaveBeenCalledTimes(1);
    expect(el.shadowRoot!.activeElement).toBe(select);
    showPicker.mockClear();
    select.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(showPicker).not.toHaveBeenCalled();
  });

  it('a tap on the extender while disabled focuses the control but does not open it', async () => {
    const el = await mount({ disabled: '' });
    const showPicker = vi.fn();
    (inner(el) as unknown as { showPicker: () => void }).showPicker = showPicker;
    el.shadowRoot!.querySelector('.control')!.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(showPicker).not.toHaveBeenCalled();
    expect(el.shadowRoot!.activeElement).toBe(inner(el));
  });
});

// select-a11y-1 / select-cnt-2 — role and accessible name
describe('select-a11y-1 / select-cnt-2', () => {
  it('is a native <select> with no role attribute (implicit combobox)', async () => {
    const el = await mount();
    expect(inner(el).tagName).toBe('SELECT');
    expect(inner(el).hasAttribute('role')).toBe(false);
  });

  it('mirrors aria-label onto the control, because the host\'s own would not name the element with the role', async () => {
    const el = await mount({ 'aria-label': 'Country' });
    expect(inner(el).getAttribute('aria-label')).toBe('Country');
  });

  it('with no aria-label, copies the text of the associated <label for> onto the control', async () => {
    const label = document.createElement('label');
    label.setAttribute('for', 'c');
    label.textContent = '  Shipping   country ';
    document.body.appendChild(label);
    const el = document.createElement('ds-select') as DsSelect;
    el.id = 'c';
    document.body.appendChild(el);
    (el as unknown as { syncLabels: () => void }).syncLabels();
    await el.updateComplete;
    expect(inner(el).getAttribute('aria-label')).toBe('Shipping country');
  });

  it('aria-label wins over a label association', async () => {
    const label = document.createElement('label');
    label.setAttribute('for', 'c2');
    label.textContent = 'From the label';
    document.body.appendChild(label);
    const el = document.createElement('ds-select') as DsSelect;
    el.id = 'c2';
    el.setAttribute('aria-label', 'From aria-label');
    document.body.appendChild(el);
    (el as unknown as { syncLabels: () => void }).syncLabels();
    await el.updateComplete;
    expect(inner(el).getAttribute('aria-label')).toBe('From aria-label');
  });

  it('the placeholder is never used as a name: an unlabelled select has no aria-label or aria-labelledby', async () => {
    const el = await mount({ label: 'Choose a country' });
    expect(inner(el).hasAttribute('aria-label')).toBe(false);
    expect(inner(el).hasAttribute('aria-labelledby')).toBe(false);
    expect(inner(el).options[0].text).toBe('Choose a country');
  });
});

// select-a11y-3 — contrast, both modes
describe('select-a11y-3', () => {
  const page = (mode: 'light' | 'dark'): RGB => parseHex(readColor('ds-color-background-default', mode));
  const modes = ['light', 'dark'] as const;

  it.each(modes)('value text (placeholder and has-value) is ≥ 4.5:1 on the fill · %s', (mode) => {
    const fill = parseHex(readColor('ds-select-background-default', mode));
    for (const t of ['placeholder', 'value']) {
      expect(contrast(parseHex(readColor(`ds-select-foreground-${t}`, mode)), fill), t).toBeGreaterThanOrEqual(4.5);
    }
  });

  it.each(modes)('the visible border (default, hover, focus, error, filled) is ≥ 3:1 against the page · %s', (mode) => {
    for (const t of ['default', 'hover', 'focus', 'error', 'filled']) {
      expect(contrast(parseHex(readColor(`ds-select-border-${t}`, mode)), page(mode)), t).toBeGreaterThanOrEqual(3);
    }
  });

  it('the chevron (default) is ≥ 3:1 against the fill in both modes (SC 1.4.11)', () => {
    for (const mode of modes) {
      expect(contrast(parseHex(readColor('ds-select-icon-default', mode)), parseHex(readColor('ds-select-background-default', mode)))).toBeGreaterThanOrEqual(3);
    }
  });

  it('the colours actually change between light and dark (guards a component-tier alias frozen at its light value)', () => {
    for (const t of ['background-default', 'border-default', 'foreground-value', 'icon-default']) {
      expect(readColor(`ds-select-${t}`, 'dark')).not.toBe(readColor(`ds-select-${t}`, 'light'));
    }
  });

  it('disabled is exempt (SC 1.4.3 / 1.4.11 exclude inactive components) and stays inside the 1.5–3:1 "reads as disabled" band', () => {
    for (const mode of modes) {
      const ratio = contrast(parseHex(readColor('ds-select-foreground-disabled', mode)), parseHex(readColor('ds-select-background-disabled', mode)));
      expect(ratio).toBeGreaterThanOrEqual(1.5);
      expect(ratio).toBeLessThanOrEqual(3);
    }
  });
});

// select-a11y-4 — focus ring contrast
describe('select-a11y-4', () => {
  it.each(['light', 'dark'] as const)('the ring (color/action/primary/focus) is ≥ 3:1 against background/default, /subtle and /muted in %s', (mode) => {
    const ring = parseHex(readColor('ds-color-action-primary-focus', mode));
    for (const bg of ['default', 'subtle', 'muted']) {
      expect(contrast(ring, parseHex(readColor(`ds-color-background-${bg}`, mode))), bg).toBeGreaterThanOrEqual(3);
    }
  });

  it('is size/border/focus wide with a gap of the same width (F13a double ring)', () => {
    expect(readNumber('ds-size-border-focus')).toBe(3);
    expect(css).toContain('outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus)');
    expect(css).toContain('outline-offset: var(--_bw-focus)');
    expect(css).toContain('--_bw-focus: calc(var(--ds-size-border-focus, 3) * 1px)');
  });
});

// select-a11y-5 — target size
describe('select-a11y-5', () => {
  it.each(SIZES)('size %s has a visual height of at least 24 px (SC 2.5.8)', (size) => {
    expect(readNumber(`ds-size-component-${size}`)).toBeGreaterThanOrEqual(24);
  });
});

// select-a11y-7 / select-cmp-1 — the chevron is decorative and internal; public parts
describe('select-a11y-7 / select-cmp-1', () => {
  it('the chevron is a ds-icon, aria-hidden, without pointer events and without a part name', async () => {
    const el = await mount();
    const chevron = el.shadowRoot!.querySelector('ds-icon.chevron') as DsIcon;
    expect(chevron.tagName.toLowerCase()).toBe(DsIcon.tagName);
    expect(chevron.getAttribute('aria-hidden')).toBe('true');
    expect(chevron.hasAttribute('part')).toBe(false);
    expect(rule('.chevron')).toContain('pointer-events: none');
  });

  it('root and value are public parts of the native select; the chevron is internal', async () => {
    const el = await mount();
    expect(inner(el).getAttribute('part')?.split(/\s+/).sort()).toEqual(['root', 'value']);
    expect(spec.parts.filter((p: { public: boolean }) => p.public).map((p: { name: string }) => p.name)).toEqual(['root', 'value']);
    expect(spec.parts.find((p: { name: string }) => p.name === 'chevron').public).toBe(false);
  });
});

// select-a11y-9 — zero axe violations
describe('select-a11y-9', () => {
  const cases: Array<[string, Record<string, string>, string]> = [
    ['default', { 'aria-label': 'Country' }, OPTIONS],
    ['sm', { 'aria-label': 'Country', size: 'sm' }, OPTIONS],
    ['lg', { 'aria-label': 'Country', size: 'lg' }, OPTIONS],
    ['filled', { 'aria-label': 'Country', value: 'br' }, OPTIONS],
    ['disabled', { 'aria-label': 'Country', disabled: '', value: 'br' }, OPTIONS],
    ['invalid', { 'aria-label': 'Country', invalid: '' }, OPTIONS],
    ['required', { 'aria-label': 'Country', required: '' }, OPTIONS],
    ['option groups', { 'aria-label': 'City' }, '<optgroup label="Argentina"><option value="bue">Buenos Aires</option></optgroup><optgroup label="Brazil"><option value="sao">São Paulo</option></optgroup>'],
  ];

  it.each(['light', 'dark'] as const)('reports zero axe violations for every configuration in %s mode', async (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    // Landmark wrapper: axe's page-level `region` rule is about the harness page, not the component.
    const main = document.createElement('main');
    document.body.appendChild(main);
    for (const [name, attrs, content] of cases) {
      const el = document.createElement('ds-select') as DsSelect;
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      el.innerHTML = content;
      main.appendChild(el);
      await el.updateComplete;
      // no layout engine here, so color-contrast is off; select-a11y-3 asserts contrast from the tokens instead
      const results = await axe.run(main, { rules: { 'color-contrast': { enabled: false } } });
      expect(results.violations, `axe violations for "${name}" in ${theme}`).toEqual([]);
      el.remove();
    }
  });
});

// select-cnt-1 — manual (select.ac.md): overflow needs a layout engine; the clipping rules are asserted in select-bld-7

// select-cmp-2 — a native select with mirrored options
describe('select-cmp-2', () => {
  it('a native <select part="root"> holds a disabled, hidden placeholder first, then the host\'s options', async () => {
    const el = await mount({ label: 'Pick' });
    const options = Array.from(inner(el).options);
    expect(options.map((o) => o.text)).toEqual(['Pick', 'Argentina', 'Brazil', 'Canada']);
    expect(options[0].value).toBe('');
    expect(options[0].disabled).toBe(true);
    expect(options[0].hidden).toBe(true);
  });

  it('mirrors optgroups with their options', async () => {
    const el = await mount({}, '<optgroup label="Argentina"><option value="bue">Buenos Aires</option></optgroup><optgroup label="Brazil"><option value="sao">São Paulo</option><option value="rio">Rio</option></optgroup>');
    const groups = Array.from(inner(el).querySelectorAll('optgroup'));
    expect(groups.map((g) => g.label)).toEqual(['Argentina', 'Brazil']);
    expect(groups[1].querySelectorAll('option')).toHaveLength(2);
  });

  it('keeps the control in sync when children are added, removed or renamed', async () => {
    const el = await mount();
    const added = document.createElement('option');
    added.value = 'uy';
    added.textContent = 'Uruguay';
    el.appendChild(added);
    await tick();
    expect(Array.from(inner(el).options).map((o) => o.text)).toContain('Uruguay');
    added.textContent = 'Uruguay (UY)';
    await tick();
    expect(Array.from(inner(el).options).map((o) => o.text)).toContain('Uruguay (UY)');
    added.remove();
    await tick();
    expect(Array.from(inner(el).options).map((o) => o.text)).not.toContain('Uruguay (UY)');
  });

  it('keeps the chosen value when the options are re-mirrored', async () => {
    const el = await mount({ value: 'br' });
    el.appendChild(Object.assign(document.createElement('option'), { value: 'uy', textContent: 'Uruguay' }));
    await tick();
    await el.updateComplete;
    expect(inner(el).value).toBe('br');
  });

  it('ignores children that are not options', async () => {
    const el = await mount({}, `${OPTIONS}<div>stray</div>`);
    expect(inner(el).options).toHaveLength(4);
  });
});

// select-cmp-3 — states are CSS, not a prop
describe('select-cmp-3', () => {
  it('has no state property; hover and focus are :hover and :focus-visible rules on the native control', async () => {
    const el = await mount();
    expect('state' in el).toBe(false);
    expect(css).toContain('select:hover {');
    expect(css).toContain('select:focus-visible {');
  });
});

// form association — not an AC id of its own (name, value and required are code-only props), asserted so the wiring cannot rot
describe('form association (wiring)', () => {
  it('is form-associated', () => {
    expect((DsSelect as unknown as { formAssociated: boolean }).formAssociated).toBe(true);
  });

  it('sends the chosen value to the form, and nothing while disabled', async () => {
    const el = await mount({ value: 'br' });
    expect(internals(el).value).toBe('br');
    el.disabled = true;
    await el.updateComplete;
    expect(internals(el).value).toBeNull();
    el.disabled = false;
    el.value = '';
    await el.updateComplete;
    expect(internals(el).value).toBe('');
  });

  it('required + empty is invalid (valueMissing, anchored on the control); choosing a value clears it', async () => {
    const el = await mount({ required: '' });
    expect(internals(el).validity?.flags).toEqual({ valueMissing: true });
    expect(internals(el).validity?.anchor).toBe(inner(el));
    el.value = 'br';
    await el.updateComplete;
    expect(internals(el).validity?.flags).toEqual({});
  });

  it('not required is never invalid', async () => {
    expect((await mount()).name).toBe('');
    expect(internals(await mount()).validity?.flags).toEqual({});
  });

  it('forwards name to the control, and omits it when empty', async () => {
    expect(inner(await mount({ name: 'country' })).getAttribute('name')).toBe('country');
    expect(inner(await mount()).hasAttribute('name')).toBe(false);
  });

  it('reset returns to the initial value attribute; state restore takes a string', async () => {
    const el = await mount({ value: 'ar' });
    el.value = 'ca';
    el.formResetCallback();
    expect(el.value).toBe('ar');
    el.formStateRestoreCallback('br');
    expect(el.value).toBe('br');
    el.formStateRestoreCallback(null);
    expect(el.value).toBe('br');
  });

  it('required marks the native select aria-required and never makes it natively required', async () => {
    const el = await mount({ required: '' });
    expect(inner(el).getAttribute('aria-required')).toBe('true');
    expect(inner(el).required).toBe(false);
    expect(inner(await mount()).hasAttribute('aria-required')).toBe(false);
  });

  it('the value-missing message is the browser\'s own text or the fallback, never empty', async () => {
    const el = await mount({ required: '' });
    expect(typeof internals(el).validity?.message).toBe('string');
    expect(internals(el).validity!.message!.length).toBeGreaterThan(0);
  });
});

// ds-field sets aria-description on the host; the native select is the element that has the role, so it is mirrored
describe('aria-required (set by ds-field)', () => {
  it('is mirrored onto the native select without making it natively required', async () => {
    const el = await mount({ 'aria-required': 'true' });
    expect(inner(el).getAttribute('aria-required')).toBe('true');
    expect(inner(el).required).toBe(false);
    el.removeAttribute('aria-required');
    await el.updateComplete;
    expect(inner(el).hasAttribute('aria-required')).toBe(false);
  });
});

describe('aria-description (set by ds-field)', () => {
  it('is mirrored onto the native select and follows a change', async () => {
    const el = await mount({ 'aria-description': 'Choose where we ship' });
    expect(inner(el).getAttribute('aria-description')).toBe('Choose where we ship');
    el.setAttribute('aria-description', 'Choose a country');
    await el.updateComplete;
    expect(inner(el).getAttribute('aria-description')).toBe('Choose a country');
  });

  it('is absent when empty or never set', async () => {
    const el = await mount();
    expect(inner(el).hasAttribute('aria-description')).toBe(false);
    el.setAttribute('aria-description', 'x');
    await el.updateComplete;
    el.removeAttribute('aria-description');
    await el.updateComplete;
    expect(inner(el).hasAttribute('aria-description')).toBe(false);
  });
});

// required is enforced through ElementInternals, but the error is shown only after the control is touched or a submit fails
describe('required: shown only after interaction', () => {
  const blur = (el: DsSelect) => inner(el).dispatchEvent(new Event('blur'));

  it('a pristine required select is invalid to the form but not marked aria-invalid', async () => {
    const el = await mount({ required: '' });
    expect(internals(el).validity?.flags).toEqual({ valueMissing: true });
    expect(inner(el).hasAttribute('aria-invalid')).toBe(false);
  });

  it('is marked aria-invalid once the control has been blurred empty', async () => {
    const el = await mount({ required: '' });
    blur(el);
    await el.updateComplete;
    expect(inner(el).getAttribute('aria-invalid')).toBe('true');
  });

  it('is marked aria-invalid when a form reports the failed submit (the invalid event)', async () => {
    const el = await mount({ required: '' });
    el.dispatchEvent(new Event('invalid'));
    await el.updateComplete;
    expect(inner(el).getAttribute('aria-invalid')).toBe('true');
  });

  it('clears when a value is chosen, and comes back if the value is emptied again', async () => {
    const el = await mount({ required: '' });
    blur(el);
    inner(el).value = 'br';
    inner(el).dispatchEvent(new Event('change', { bubbles: true }));
    await el.updateComplete;
    expect(inner(el).hasAttribute('aria-invalid')).toBe(false);
    expect(internals(el).validity?.flags).toEqual({});
    el.value = '';
    await el.updateComplete;
    expect(inner(el).getAttribute('aria-invalid')).toBe('true');
  });

  it('a form reset puts it back to pristine', async () => {
    const el = await mount({ required: '' });
    blur(el);
    await el.updateComplete;
    el.formResetCallback();
    await el.updateComplete;
    expect(inner(el).hasAttribute('aria-invalid')).toBe(false);
  });

  it('a select that is not required never shows it, and the invalid property still wins', async () => {
    const plain = await mount();
    blur(plain);
    plain.dispatchEvent(new Event('invalid'));
    await plain.updateComplete;
    expect(inner(plain).hasAttribute('aria-invalid')).toBe(false);
    const flagged = await mount({ invalid: '' });
    expect(inner(flagged).getAttribute('aria-invalid')).toBe('true');
  });

  it('the error border follows aria-invalid, so it shows with it and not before', () => {
    expect(rule("select[aria-invalid='true']")).toContain('--_bd: var(--ds-select-border-error)');
  });
});

// The host is a wrapper: the state that matters lives on the native select
describe('the host never exposes validity', () => {
  it('says through ElementInternals that the host is not invalid, even while the form is blocked', async () => {
    const el = await mount({ required: '' });
    expect(internals(el).validity?.flags).toEqual({ valueMissing: true });
    expect(internals(el).ariaInvalid).toBe('false');
  });

  it('puts no ARIA attribute on the host itself when named through the properties', async () => {
    const el = await mount();
    el.ariaLabel = 'Country';
    el.ariaDescription = 'Hint';
    el.ariaRequired = 'true';
    await el.updateComplete;
    expect(inner(el).getAttribute('aria-label')).toBe('Country');
    expect(inner(el).getAttribute('aria-description')).toBe('Hint');
    expect(inner(el).getAttribute('aria-required')).toBe('true');
    for (const name of ['aria-label', 'aria-description', 'aria-required']) expect(el.hasAttribute(name), name).toBe(false);
  });
});

// Inside a field the field owns the error state: the select shows one only when `invalid` is set
describe('in-field: no error of its own', () => {
  const touch = (el: DsSelect) => {
    inner(el).dispatchEvent(new Event('blur'));
    el.dispatchEvent(new Event('invalid'));
  };

  it('a touched or failed-submit empty required select shows no aria-invalid inside a field', async () => {
    const el = await mount({ required: '', 'in-field': '' });
    touch(el);
    await el.updateComplete;
    expect(inner(el).hasAttribute('aria-invalid')).toBe(false);
    expect(internals(el).validity?.flags).toEqual({ valueMissing: true });
  });

  it('the invalid property still shows the error there, so the field can set it', async () => {
    const el = await mount({ required: '', 'in-field': '' });
    el.invalid = true;
    await el.updateComplete;
    expect(inner(el).getAttribute('aria-invalid')).toBe('true');
    el.invalid = false;
    await el.updateComplete;
    expect(inner(el).hasAttribute('aria-invalid')).toBe(false);
  });

  it('the same select outside a field still shows its own error after a touch', async () => {
    const el = await mount({ required: '' });
    touch(el);
    await el.updateComplete;
    expect(inner(el).getAttribute('aria-invalid')).toBe('true');
  });
});

// A parent (ds-field) reads the validity and the browser's own message from the host
describe('the form-associated surface a parent reads', () => {
  it('validity, validationMessage and checkValidity follow the required state', async () => {
    const el = await mount({ required: '' });
    expect(el.validity.valid).toBe(false);
    expect(el.validity.valueMissing).toBe(true);
    expect(el.validationMessage.length).toBeGreaterThan(0);
    expect(el.checkValidity()).toBe(false);
    inner(el).value = 'br';
    inner(el).dispatchEvent(new Event('change', { bubbles: true }));
    await el.updateComplete;
    expect(el.validity.valid).toBe(true);
    expect(el.validationMessage).toBe('');
    expect(el.checkValidity()).toBe(true);
  });

  it('a select that is not required is valid and has no message', async () => {
    const el = await mount();
    expect(el.validity.valid).toBe(true);
    expect(el.validationMessage).toBe('');
  });
});

// Naming the host with an attribute exposes it as a second named node; the select warns, once, and moves nothing
describe('a name on the host', () => {
  it('warns once when the host carries aria-label or aria-labelledby, and leaves the attribute alone', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = await mount({ 'aria-label': 'Country' });
    el.setAttribute('label', 'Pick');
    await el.updateComplete;
    expect(warn).toHaveBeenCalledTimes(1);
    expect(String(warn.mock.calls[0][0])).toMatch(/ds-field|label for|ariaLabel/);
    expect(el.getAttribute('aria-label')).toBe('Country');
    const other = await mount({ 'aria-labelledby': 'x' });
    expect(other.getAttribute('aria-labelledby')).toBe('x');
    expect(warn).toHaveBeenCalledTimes(2);
    warn.mockRestore();
  });

  it('does not warn when named through the ariaLabel property, a label, or not at all', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = await mount();
    el.ariaLabel = 'Country';
    await el.updateComplete;
    await mount();
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });
});
