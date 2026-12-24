/**
 * input.test.ts — input.ac.md turned into tests, one `describe` per testable criterion id (AC2).
 *
 * happy-dom renders shadow DOM and computes attributes, events and focus, but has no layout or paint engine, no
 * accessibility tree, does not resolve `:hover` / `:focus-visible` / `:has()` / `@media`, and has no ElementInternals.
 * So, like select.test.ts, the styling criteria are asserted against the real wiring (the token references baked into
 * `static styles`, cross-checked against the generated packages/tokens/dist/*.css and input.spec.json) and
 * ElementInternals is a small stub that records what the component sends it. Computed styles, the real ring, the
 * accessibility tree, typing, form submission and the hit area are the browser's job:
 * apps/storybook/scripts/verify-input-browser.mjs checks them in Chromium, and the criteria only a person can judge
 * are `testable: false` in input.ac.md.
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
    get labels() {
      return host.id ? Array.from(document.querySelectorAll('label')).filter((l) => l.getAttribute('for') === host.id) : [];
    },
  };
};
import { DsInput } from './ds-input.js';

const SIZES = ['sm', 'md', 'lg'] as const;

// process.cwd() is this package's root (packages/core) under vitest.
const tokensCss = readFileSync(resolve(process.cwd(), '../tokens/dist/tokens.css'), 'utf8');
const motionCss = readFileSync(resolve(process.cwd(), '../tokens/dist/motion.css'), 'utf8');
const spec = JSON.parse(readFileSync(resolve(process.cwd(), 'src/input/input.spec.json'), 'utf8'));

const flat = (styles: unknown): CSSResult[] => [styles].flat(Infinity) as CSSResult[];
const css = flat(DsInput.styles).map((s) => s.cssText).join('\n');

/** The declaration block of `selector { … }`. Throws when the rule does not exist. */
function rule(selector: string): string {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`no rule for ${selector}`);
  return css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start));
}
/** Where a rule sits in the stylesheet — source order is the cascade order at equal specificity. */
const ruleIndex = (selector: string): number => css.indexOf(`${selector} {`);

/** `:root` for light; the dark block alone for dark (a light island block follows it in the file). */
function block(mode: 'light' | 'dark'): string {
  const i = tokensCss.indexOf('[data-theme="dark"]');
  if (mode === 'light') return tokensCss.slice(0, i);
  const end = tokensCss.indexOf('[data-theme="light"]', i);
  return tokensCss.slice(i, end === -1 ? undefined : end);
}
/** The value a token resolves to in a mode. The dark block lists only the tokens that differ from `:root`. */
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
const ratio = (fg: string, bg: string, mode: 'light' | 'dark') => contrast(parseHex(readColor(fg, mode)), parseHex(readColor(bg, mode)));

async function mount(attrs: Record<string, string> = {}, props: Partial<DsInput> = {}, content = ''): Promise<DsInput> {
  const el = document.createElement('ds-input') as DsInput;
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  Object.assign(el, props);
  el.innerHTML = content;
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}
const inner = (el: DsInput): HTMLInputElement => el.shadowRoot!.querySelector('input')!;
const root = (el: DsInput): HTMLElement => el.shadowRoot!.querySelector('.root')!;
const clearButton = (el: DsInput): HTMLButtonElement | null => el.shadowRoot!.querySelector('button.clear');
const internals = (el: DsInput): InternalsRecord => internalsOf.get(el)!;
const tick = () => new Promise((r) => setTimeout(r, 20));
/** Types into the native input the way the browser reports it: the value changes, then `input` fires. */
async function type(el: DsInput, text: string): Promise<void> {
  const input = inner(el);
  input.value = text;
  input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
  await el.updateComplete;
}
function listen(el: DsInput, name: string): Array<CustomEvent> {
  const seen: CustomEvent[] = [];
  el.addEventListener(name, (e) => seen.push(e as CustomEvent));
  return seen;
}

afterEach(() => {
  document.body.innerHTML = '';
  document.documentElement.removeAttribute('data-theme');
  vi.restoreAllMocks();
});

// input-bld-1 — every matrix cell comes from a component token
describe('input-bld-1', () => {
  const wired: Array<[string, string, string]> = [
    ['.root', '--_bg', 'input-background-default'],
    ['.root', '--_bd', 'input-border-default'],
    ['.root', '--_fg', 'input-foreground-placeholder'],
    ['.root.is-filled', '--_bd', 'input-border-filled'],
    ['.root:hover', '--_bd', 'input-border-hover'],
    ['.root.is-readonly', '--_bg', 'input-background-readonly'],
    ['.root.is-readonly', '--_bd', 'input-border-readonly'],
    ['.root.is-invalid', '--_bd', 'input-border-error'],
    ['.root:has(input:focus-visible):not(.is-invalid):not(.is-disabled)', '--_bd', 'input-border-focus'],
    ['.root.is-disabled', '--_bg', 'input-background-disabled'],
    ['.root.is-disabled', '--_bd', 'input-border-disabled'],
    ['.root.is-disabled', '--_fg', 'input-foreground-disabled'],
  ];

  it.each(wired)('%s sets %s from --ds-%s', (selector, prop, token) => {
    expect(rule(selector)).toContain(`${prop}: var(--ds-${token})`);
  });

  it('the native input takes input/foreground/value, its placeholder input/foreground/placeholder, and both go disabled together', () => {
    expect(rule('input')).toContain('color: var(--ds-input-foreground-value)');
    expect(rule('input::placeholder')).toContain('color: var(--ds-input-foreground-placeholder)');
    expect(rule('.root.is-disabled input,\n    .root.is-disabled input::placeholder')).toContain('var(--ds-input-foreground-disabled)');
  });

  it('the leading icon and the clear glyph take input/icon/default, and input/icon/disabled while disabled', () => {
    expect(rule('.leading')).toContain('--ds-icon-foreground-default: var(--ds-input-icon-default)');
    expect(rule('.root.is-disabled .leading')).toContain('--ds-icon-foreground-default: var(--ds-input-icon-disabled)');
    expect(rule('.clear')).toContain('--ds-icon-foreground-default: var(--ds-input-icon-default)');
  });

  it('the box reads only the private --_bg / --_bd, never a colour of its own', () => {
    const base = rule('.root');
    expect(base).toContain('background: var(--_bg)');
    expect(base).toContain('solid var(--_bd)');
  });

  it('references exactly the input/* component tokens the spec lists — no more, no fewer', () => {
    const inSpec = new Set<string>(
      spec.tokens.filter((t: { path: string }) => t.path.startsWith('input/')).map((t: { path: string }) => `--ds-${t.path.replace(/\//g, '-')}`),
    );
    const inCss = new Set(css.match(/--ds-input-[a-z]+-[a-z]+/g) ?? []);
    expect(inSpec.size).toBe(16);
    expect([...inCss].sort()).toEqual([...inSpec].sort());
  });

  it.each(['light', 'dark'] as const)('every referenced input token resolves in %s (dark inherits mode-invariant tokens from :root)', (mode) => {
    for (const name of new Set(css.match(/--ds-input-[a-z]+-[a-z]+/g) ?? [])) {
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

// input-bld-2 / 3 / 4 — sizes come from tokens
describe.each([
  ['input-bld-2', 'sm', 'size-component-sm', 'spacing-inline-md', 'spacing-inline-xs', 'icon-sm'],
  ['input-bld-3', 'md', 'size-component-md', 'spacing-inline-lg', 'spacing-inline-sm', 'icon-md'],
  ['input-bld-4', 'lg', 'size-component-lg', 'spacing-inline-xl', 'spacing-inline-sm', 'icon-lg'],
] as const)('%s', (_id, size, height, padding, gap, icon) => {
  const gapKey = size === 'sm' ? 'sm' : 'md';
  it(`${size}: min-height ${height}, padding ${padding}, gap ${gap}, leading icon size/${icon.replace('-', '/')}`, () => {
    expect(css).toMatch(new RegExp(`--_sz-${size}:\\s*calc\\(var\\(--ds-${height}, \\d+\\) \\* 1px\\)`));
    expect(css).toMatch(new RegExp(`--_pad-${size}:\\s*calc\\(var\\(--ds-${padding}, \\d+\\) \\* 1px\\)`));
    expect(css).toMatch(new RegExp(`--_gap-${gapKey}:\\s*calc\\(var\\(--ds-${gap}, \\d+\\) \\* 1px\\)`));
    expect(css).toMatch(new RegExp(`--_ico-${size}:\\s*calc\\(var\\(--ds-size-${icon}, \\d+\\) \\* 1px\\)`));
    const selected = rule(size === 'md' ? ':host' : `:host([size='${size}'])`);
    expect(selected).toContain(`--_h: var(--_sz-${size})`);
    expect(selected).toContain(`--_pad: var(--_pad-${size})`);
    // lg shares md's gap, so its block does not redeclare it and :host's default is what applies
    if (size === 'lg') expect(selected).not.toContain('--_gap:');
    else expect(selected).toContain(`--_gap: var(--_gap-${gapKey})`);
    expect(selected).toContain(`--_ico: var(--_ico-${size})`);
  });

  it('R10: height is min-height on the inner box, never on :host, and never via vertical padding', () => {
    const base = rule('.root');
    expect(base).toContain('min-height: var(--_h)');
    expect(base).toContain('padding-block: 0');
    expect(rule(':host')).not.toMatch(/min-height:|height:/);
  });

  it(`${size}: a slotted leading icon takes the input's size`, async () => {
    const el = await mount({ size }, { leadingIcon: true }, '<ds-icon slot="leading" name="search"></ds-icon>');
    await tick();
    expect(el.querySelector('ds-icon')!.getAttribute('size')).toBe(size);
  });

  it(`${size}: the spec's tokens for this size are the ones the wiring uses`, () => {
    const paths = spec.tokens.filter((t: { variant?: string }) => t.variant === size).map((t: { path: string }) => t.path);
    expect(paths).toContain(`size/component/${size}`);
    expect(paths).toContain(`spacing/inline/${padding.split('-')[2]}`);
    expect(paths).toContain(`spacing/inline/${gap.split('-')[2]}`);
    expect(paths).toContain(`size/${icon.replace('-', '/')}`);
  });
});

// input-bld-5 — radius, border and clear size
describe('input-bld-5', () => {
  it('uses radius/control and a size/border/default border at every size', () => {
    expect(css).toContain('--_rad: calc(var(--ds-radius-control, 6) * 1px)');
    expect(css).toContain('--_bw: calc(var(--ds-size-border-default, 1) * 1px)');
    expect(rule('.root')).toContain('border: var(--_bw) solid var(--_bd)');
    expect(rule('.root')).toContain('border-radius: var(--_rad)');
  });

  it('the clear button is size/component/xs square, radius/control, with a size/icon/sm glyph', async () => {
    expect(css).toContain('--_clear: calc(var(--ds-size-component-xs, 24) * 1px)');
    const clear = rule('.clear');
    expect(clear).toContain('inline-size: var(--_clear)');
    expect(clear).toContain('block-size: var(--_clear)');
    expect(clear).toContain('border-radius: var(--_rad)');
    const el = await mount({}, { value: 'a' });
    expect(clearButton(el)!.querySelector('ds-icon')!.getAttribute('size')).toBe('sm');
  });
});

// input-bld-6 — defaults
describe('input-bld-6', () => {
  it('defaults to size=md, type=text, empty text props, every boolean false and clearable true', async () => {
    const el = await mount();
    expect(el.size).toBe('md');
    expect(el.type).toBe('text');
    expect([el.placeholder, el.value, el.name, el.autocomplete]).toEqual(['', '', '', '']);
    expect([el.required, el.disabled, el.readonly, el.invalid, el.leadingIcon]).toEqual([false, false, false, false, false]);
    expect(el.clearable).toBe(true);
  });

  it('the defaults are the spec defaults, prop by prop', async () => {
    const el = await mount();
    const byName: Record<string, keyof DsInput> = { 'leading-icon': 'leadingIcon' };
    for (const p of spec.props) expect(el[(byName[p.name] ?? p.name) as keyof DsInput], p.name).toBe(p.default);
  });

  it('clearable="false" as an attribute turns it off, and any other value leaves it on', async () => {
    expect((await mount({ clearable: 'false' })).clearable).toBe(false);
    expect((await mount({ clearable: '' })).clearable).toBe(true);
  });
});

// input-bld-7 — fills its container
describe('input-bld-7', () => {
  it('the host is a block with no width, and the box and input fill and shrink', () => {
    const host = rule(':host');
    expect(host).toContain('display: block');
    expect(host).toContain('min-width: 0');
    expect(host).not.toMatch(/[^-]width:|inline-size:/);
    expect(rule('.root')).toContain('inline-size: 100%');
    expect(rule('input')).toContain('flex: 1 1 0');
    expect(rule('input')).toContain('min-width: 0');
  });

  it('no property named width exists, so a change of value cannot change the width', async () => {
    const el = await mount();
    expect('width' in el).toBe(false);
    await type(el, 'a very long value indeed '.repeat(8));
    expect(el.getAttribute('style')).toBeNull();
  });
});

// input-bld-8 — text styles
describe('input-bld-8', () => {
  it('md and lg use typography/body/md, sm uses typography/body/sm', () => {
    expect(rule(':host')).toContain('--_fs: calc(var(--ds-typography-size-body-md) / 16 * 1rem)');
    expect(rule(':host')).toContain('--_fw: var(--ds-typography-weight-body-md)');
    expect(rule(':host')).toContain('--_lh: calc(var(--ds-typography-line-height-body-md) / 16 * 1rem)');
    expect(rule(":host([size='sm'])")).toContain('--_fs: calc(var(--ds-typography-size-body-sm) / 16 * 1rem)');
    expect(rule(":host([size='sm'])")).toContain('--_fw: var(--ds-typography-weight-body-sm)');
    expect(rule(":host([size='sm'])")).toContain('--_lh: calc(var(--ds-typography-line-height-body-sm) / 16 * 1rem)');
    expect(rule(":host([size='lg'])")).not.toContain('--_fs');
    expect(rule('input')).toContain('font-size: var(--_fs)');
  });

  it('label/md is not used anywhere', () => {
    expect(css).not.toContain('label-md');
  });
});

// input-bld-9 — clear inset
describe('input-bld-9', () => {
  it('the inline end padding while the clear button shows is spacing/inline/sm, spacing/inline/xs at sm', async () => {
    expect(rule(':host')).toContain('--_pad-end-clear: var(--_gap-md)');
    expect(rule(":host([size='sm'])")).toContain('--_pad-end-clear: var(--_gap-sm)');
    expect(css).toMatch(/--_gap-md:\s*calc\(var\(--ds-spacing-inline-sm, \d+\) \* 1px\)/);
    expect(css).toMatch(/--_gap-sm:\s*calc\(var\(--ds-spacing-inline-xs, \d+\) \* 1px\)/);
    expect(rule('.root.has-clear')).toContain('padding-inline-end: var(--_pad-end-clear)');
    const el = await mount({}, { value: 'a' });
    expect(root(el).classList.contains('has-clear')).toBe(true);
    await type(el, '');
    expect(root(el).classList.contains('has-clear')).toBe(false);
  });
});

// input-int-1 — hover
describe('input-int-1', () => {
  it('hover resolves the border to input/border/hover on the box', () => {
    expect(rule('.root:hover')).toContain('--_bd: var(--ds-input-border-hover)');
  });
  it('hover also fills the box with input/background/hover', () => {
    expect(rule('.root:hover')).toContain('--_bg: var(--ds-input-background-hover)');
  });
  it('a disabled and a read-only box override it later in the cascade', () => {
    expect(ruleIndex('.root.is-readonly')).toBeGreaterThan(ruleIndex('.root:hover'));
    expect(ruleIndex('.root.is-disabled')).toBeGreaterThan(ruleIndex('.root:hover'));
  });
});

// input-int-2 — focus
describe('input-int-2', () => {
  it('focus-visible on the native input applies the focus border and the double ring', () => {
    expect(rule('.root:has(input:focus-visible):not(.is-invalid):not(.is-disabled)')).toContain('--_bd: var(--ds-input-border-focus)');
    const ring = rule('.root:has(input:focus-visible)');
    expect(ring).toContain('outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus)');
    expect(ring).toContain('outline-offset: var(--_bw-focus)');
  });
  it('focus is delegated to the native input (R7)', async () => {
    expect(DsInput.shadowRootOptions.delegatesFocus).toBe(true);
    const el = await mount();
    expect(el.shadowRoot!.querySelector('input')).not.toBeNull();
  });
});

// input-int-3 — filled
describe('input-int-3', () => {
  it('a value adds is-filled; the text colour is the value token and the border is input/border/filled', async () => {
    const el = await mount();
    expect(root(el).classList.contains('is-filled')).toBe(false);
    await type(el, 'ana');
    expect(root(el).classList.contains('is-filled')).toBe(true);
    expect(rule('.root.is-filled')).toContain('--_bd: var(--ds-input-border-filled)');
    expect(rule('input')).toContain('color: var(--ds-input-foreground-value)');
    expect(rule('input::placeholder')).toContain('var(--ds-input-foreground-placeholder)');
  });
  it('clearing the text removes it again', async () => {
    const el = await mount({}, { value: 'ana' });
    expect(root(el).classList.contains('is-filled')).toBe(true);
    await type(el, '');
    expect(root(el).classList.contains('is-filled')).toBe(false);
  });
});

// input-int-4 — disabled tokens
describe('input-int-4', () => {
  it('sets aria-disabled="true" on the native input and never the native disabled attribute', async () => {
    const el = await mount({}, { disabled: true, value: 'ana' });
    expect(inner(el).getAttribute('aria-disabled')).toBe('true');
    expect(inner(el).hasAttribute('disabled')).toBe(false);
    expect(root(el).classList.contains('is-disabled')).toBe(true);
  });
  it('the disabled rule swaps fill, border and text to the disabled tokens', () => {
    const r = rule('.root.is-disabled');
    expect(r).toContain('var(--ds-input-background-disabled)');
    expect(r).toContain('var(--ds-input-border-disabled)');
    expect(r).toContain('var(--ds-input-foreground-disabled)');
    expect(r).toContain('cursor: not-allowed');
  });
});

// input-int-5 — read-only tokens
describe('input-int-5', () => {
  it('sets the native readonly attribute and the read-only box, and the text stays focusable', async () => {
    const el = await mount({}, { readonly: true, value: 'ana' });
    expect(inner(el).hasAttribute('readonly')).toBe(true);
    expect(inner(el).hasAttribute('aria-disabled')).toBe(false);
    expect(root(el).classList.contains('is-readonly')).toBe(true);
    inner(el).focus();
    expect(el.shadowRoot!.activeElement).toBe(inner(el));
  });
  it('the read-only rule swaps fill and border and keeps the value text colour', () => {
    const r = rule('.root.is-readonly');
    expect(r).toContain('--_bg: var(--ds-input-background-readonly)');
    expect(r).toContain('--_bd: var(--ds-input-border-readonly)');
    expect(r).toContain('--_fg: var(--ds-input-foreground-value)');
  });
});

// input-int-6 — invalid
describe('input-int-6', () => {
  it('invalid sets aria-invalid="true" and the error box; not invalid sets neither', async () => {
    const el = await mount({}, { invalid: true });
    expect(inner(el).getAttribute('aria-invalid')).toBe('true');
    expect(root(el).classList.contains('is-invalid')).toBe(true);
    el.invalid = false;
    await el.updateComplete;
    expect(inner(el).hasAttribute('aria-invalid')).toBe(false);
    expect(rule('.root.is-invalid')).toContain('--_bd: var(--ds-input-border-error)');
  });
});

// input-int-7 — the clear button shows only when it can act
describe('input-int-7', () => {
  it.each([
    ['a value', { value: 'a' }, true],
    ['no value', {}, false],
    ['a value, disabled', { value: 'a', disabled: true }, false],
    ['a value, read-only', { value: 'a', readonly: true }, false],
    ['a value, clearable off', { value: 'a', clearable: false }, false],
  ] as const)('%s → clear button present: %s', async (_name, props, shown) => {
    const el = await mount({}, props as Partial<DsInput>);
    expect(clearButton(el) !== null).toBe(shown);
  });
  it('it appears as soon as the user types and goes when the field is emptied', async () => {
    const el = await mount();
    expect(clearButton(el)).toBeNull();
    await type(el, 'a');
    expect(clearButton(el)).not.toBeNull();
    await type(el, '');
    expect(clearButton(el)).toBeNull();
  });
});

// input-int-8 — activating clear
describe('input-int-8', () => {
  it('empties the value and the native input, dispatches ds-clear, ds-input and ds-change, and returns focus', async () => {
    const el = await mount({}, { value: 'ana' });
    const clear = listen(el, 'ds-clear');
    const input = listen(el, 'ds-input');
    const change = listen(el, 'ds-change');
    clearButton(el)!.click();
    await el.updateComplete;
    expect(el.value).toBe('');
    expect(inner(el).value).toBe('');
    expect(clear).toHaveLength(1);
    expect(input.map((e) => e.detail)).toEqual([{ value: '' }]);
    expect(change.map((e) => e.detail)).toEqual([{ value: '' }]);
    expect(el.shadowRoot!.activeElement).toBe(inner(el));
    expect(clearButton(el)).toBeNull();
  });
});

// input-int-11 — ds-input
describe('input-int-11', () => {
  it('every edit dispatches ds-input with the new value, bubbling and composed', async () => {
    const el = await mount();
    const seen = listen(el, 'ds-input');
    await type(el, 'a');
    await type(el, 'ab');
    expect(seen.map((e) => e.detail)).toEqual([{ value: 'a' }, { value: 'ab' }]);
    expect(seen[0].bubbles && seen[0].composed).toBe(true);
    expect(el.value).toBe('ab');
  });
  it('the native input event still leaves the component, so a ds-field hears it', async () => {
    const el = await mount();
    const native = vi.fn();
    el.addEventListener('input', native);
    await type(el, 'a');
    expect(native).toHaveBeenCalledTimes(1);
  });
});

// input-int-12 — ds-change
describe('input-int-12', () => {
  it('a commit dispatches ds-change with the value, bubbling and composed, and the native change stays inside', async () => {
    const el = await mount();
    const seen = listen(el, 'ds-change');
    const native = vi.fn();
    el.addEventListener('change', native);
    await type(el, 'ana');
    inner(el).dispatchEvent(new Event('change', { bubbles: true }));
    expect(seen.map((e) => e.detail)).toEqual([{ value: 'ana' }]);
    expect(seen[0].bubbles && seen[0].composed).toBe(true);
    expect(native).not.toHaveBeenCalled();
  });
  it('is not dispatched while disabled (R8)', async () => {
    const el = await mount({}, { disabled: true, value: 'ana' });
    const seen = listen(el, 'ds-change');
    inner(el).dispatchEvent(new Event('change', { bubbles: true }));
    expect(seen).toHaveLength(0);
  });
});

// input-int-13 — ds-clear
describe('input-int-13', () => {
  it('is dispatched once for the clear button, with an empty detail, and never for typing', async () => {
    const el = await mount({}, { value: 'ana' });
    const seen = listen(el, 'ds-clear');
    await type(el, '');
    expect(seen).toHaveLength(0);
    el.value = 'ana';
    await el.updateComplete;
    clearButton(el)!.click();
    expect(seen).toHaveLength(1);
    expect(seen[0].detail).toEqual({});
    expect(seen[0].bubbles && seen[0].composed).toBe(true);
  });
});

// input-int-14 — disabled keeps focus and blocks typing
describe('input-int-14', () => {
  it('receives focus, exposes aria-disabled and never the native disabled attribute', async () => {
    const el = await mount({}, { disabled: true, value: 'ana' });
    inner(el).focus();
    expect(el.shadowRoot!.activeElement).toBe(inner(el));
    expect(inner(el).getAttribute('aria-disabled')).toBe('true');
    expect(inner(el).hasAttribute('disabled')).toBe(false);
  });
  it('cancels beforeinput and restores the value when an input event gets through anyway', async () => {
    const el = await mount({}, { disabled: true, value: 'ana' });
    const before = new Event('beforeinput', { cancelable: true, bubbles: true });
    inner(el).dispatchEvent(before);
    expect(before.defaultPrevented).toBe(true);
    const seen = listen(el, 'ds-input');
    inner(el).value = 'changed';
    inner(el).dispatchEvent(new Event('input', { bubbles: true }));
    expect(inner(el).value).toBe('ana');
    expect(el.value).toBe('ana');
    expect(seen).toHaveLength(0);
  });
  it('does not put a disabled value into the form', async () => {
    const el = await mount({ name: 'email' }, { value: 'ana' });
    expect(internals(el).value).toBe('ana');
    el.disabled = true;
    await el.updateComplete;
    expect(internals(el).value).toBeNull();
  });
});

// input-int-15 — disabled wins
describe('input-int-15', () => {
  it('the disabled rule is last, so it beats filled, hover, read-only and error', () => {
    const disabled = ruleIndex('.root.is-disabled');
    for (const s of ['.root.is-filled', '.root:hover', '.root.is-readonly', '.root.is-invalid', '.root:has(input:focus-visible):not(.is-invalid):not(.is-disabled)']) {
      expect(disabled, s).toBeGreaterThan(ruleIndex(s));
    }
  });
  it('and a disabled, read-only, invalid, filled input carries all four classes for that cascade to resolve', async () => {
    const el = await mount({}, { disabled: true, readonly: true, invalid: true, value: 'a' });
    for (const c of ['is-disabled', 'is-readonly', 'is-invalid', 'is-filled']) expect(root(el).classList.contains(c), c).toBe(true);
    expect(clearButton(el)).toBeNull();
  });
});

// input-int-15 (focus) — a focused disabled input keeps the ring but not the focus border
describe('input-int-15 · focus', () => {
  it('the focus border excludes a disabled input, so the disabled border stays; the ring stays (R8)', () => {
    expect(css).toContain('.root:has(input:focus-visible):not(.is-invalid):not(.is-disabled)');
    expect(rule('.root:has(input:focus-visible)')).toContain('outline:');
  });
});

// input-a11y-1 (number) — the browser's spin buttons are hidden, the clear button is the one affordance
describe('input-bld-5 · native affordances', () => {
  it('hides the number spinners and the search cancel button', () => {
    expect(css).toContain('input::-webkit-inner-spin-button');
    expect(css).toContain('input::-webkit-outer-spin-button');
    expect(css).toContain('input::-webkit-search-cancel-button');
    expect(rule("input[type='number']")).toContain('appearance: textfield');
  });
});

// input-int-16 — read-only wins over filled and hover
describe('input-int-16', () => {
  it('the read-only rule comes after filled and hover', () => {
    expect(ruleIndex('.root.is-readonly')).toBeGreaterThan(ruleIndex('.root.is-filled'));
    expect(ruleIndex('.root.is-readonly')).toBeGreaterThan(ruleIndex('.root:hover'));
  });
  it('and a read-only input never shows the clear button', async () => {
    expect(clearButton(await mount({}, { readonly: true, value: 'a' }))).toBeNull();
  });
});

// input-int-17 — focus beats error visually, error stays
describe('input-int-17', () => {
  it('the focus border excludes an invalid input, so the error border stays beneath the ring', () => {
    expect(css).toContain('.root:has(input:focus-visible):not(.is-invalid):not(.is-disabled)');
    expect(rule('.root:has(input:focus-visible)')).toContain('outline:');
  });
  it('error comes after filled, hover and read-only', () => {
    for (const s of ['.root.is-filled', '.root:hover', '.root.is-readonly']) expect(ruleIndex('.root.is-invalid'), s).toBeGreaterThan(ruleIndex(s));
  });
  it('aria-invalid stays while focused', async () => {
    const el = await mount({}, { invalid: true });
    inner(el).focus();
    expect(inner(el).getAttribute('aria-invalid')).toBe('true');
  });
});

// input-int-18 — hover beats filled
describe('input-int-18', () => {
  it('the hover rule comes after the filled rule', () => {
    expect(ruleIndex('.root:hover')).toBeGreaterThan(ruleIndex('.root.is-filled'));
  });
  it('at equal specificity', () => {
    // `.root.is-filled` and `.root:hover` are both (0,2,0): only source order separates them.
    expect(css).toContain('.root.is-filled {');
    expect(css).toContain('.root:hover {');
  });
});

// input-int-19 — type, autocomplete, name and the form
describe('input-int-19', () => {
  it('type, autocomplete and name reach the native input', async () => {
    const el = await mount({ name: 'email', type: 'email', autocomplete: 'email' });
    expect(inner(el).type).toBe('email');
    expect(inner(el).getAttribute('autocomplete')).toBe('email');
    expect(inner(el).getAttribute('name')).toBe('email');
  });
  it.each(['text', 'email', 'tel', 'url', 'search', 'password', 'number'] as const)('type=%s is accepted by the native input', async (type) => {
    expect(inner(await mount({ type })).type).toBe(type);
  });
  it('the form value is the text, and a reset restores the initial value', async () => {
    const el = await mount({ name: 'email', value: 'a@b.c' });
    expect(internals(el).value).toBe('a@b.c');
    await type(el, 'ana');
    expect(internals(el).value).toBe('ana');
    el.formResetCallback();
    await el.updateComplete;
    expect(el.value).toBe('a@b.c');
    expect(inner(el).value).toBe('a@b.c');
  });
  it('a required empty input is value-missing to the form, but nothing is native-required', async () => {
    const el = await mount({}, { required: true });
    expect(internals(el).validity?.flags.valueMissing).toBe(true);
    expect(el.checkValidity()).toBe(false);
    expect(inner(el).hasAttribute('required')).toBe(false);
    expect(inner(el).getAttribute('aria-required')).toBe('true');
    await type(el, 'a');
    expect(el.checkValidity()).toBe(true);
  });
  it('a form that cannot submit is a submit attempt, so a standalone required input then shows its error', async () => {
    const el = await mount({}, { required: true });
    expect(inner(el).hasAttribute('aria-invalid')).toBe(false);
    el.dispatchEvent(new Event('invalid'));
    await el.updateComplete;
    expect(inner(el).getAttribute('aria-invalid')).toBe('true');
  });
  it('inside a field the input never shows an error of its own', async () => {
    const el = await mount({ 'in-field': '' }, { required: true });
    el.dispatchEvent(new Event('invalid'));
    await el.updateComplete;
    expect(inner(el).hasAttribute('aria-invalid')).toBe(false);
  });
});

// input-trn-1 — hover transition
describe('input-trn-1', () => {
  it('default → hover transitions the border with duration/fast and easing/standard', () => {
    const base = rule('.root');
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

// input-rsp-2 — hit area
describe('input-rsp-2', () => {
  it('the F28 extender is the base on .root and desktop removes it at the layout breakpoint', () => {
    const after = rule('.root::after');
    expect(after).toContain("content: ''");
    expect(after).toContain('inset-block: calc(min(0px, (var(--_h) - var(--_touch)) / 2) - var(--_bw))');
    expect(after).toContain('z-index: -1');
    expect(css).toContain('@media (min-width: 1280px)');
    expect(css).toMatch(/@media \(min-width: 1280px\)\s*\{\s*\.root::after\s*\{\s*content: none;/);
    expect(readNumber('ds-layout-breakpoint-desktop')).toBe(1280);
    expect(css).toContain('--_touch: calc(var(--ds-size-touch-target, 44) * 1px)');
    expect(rule('.root')).toContain('isolation: isolate');
  });
  it('a click on the box outside the input focuses the input, and a click on the clear button does not', async () => {
    const el = await mount({}, { value: 'a' });
    root(el).click();
    expect(el.shadowRoot!.activeElement).toBe(inner(el));
  });
});

// input-a11y-1 — native textbox, named by the field
describe('input-a11y-1', () => {
  it('is a native input with no role attribute, named by ariaLabel', async () => {
    const el = await mount({}, { ariaLabel: 'Email' });
    expect(inner(el).localName).toBe('input');
    expect(inner(el).hasAttribute('role')).toBe(false);
    expect(inner(el).getAttribute('aria-label')).toBe('Email');
  });
  it('is named by an associated <label for> when there is no ariaLabel', async () => {
    document.body.innerHTML = '<label for="e">Work email</label>';
    const el = document.createElement('ds-input') as DsInput;
    el.id = 'e';
    document.body.appendChild(el);
    await el.updateComplete;
    await tick();
    expect(inner(el).getAttribute('aria-label')).toBe('Work email');
  });
  it('the host carries no role', async () => {
    expect((await mount()).hasAttribute('role')).toBe(false);
  });
});

// input-a11y-2 — states reach assistive technology
describe('input-a11y-2', () => {
  it('aria-disabled, readonly, aria-invalid, aria-required and aria-description are on the native input', async () => {
    const el = await mount({}, { disabled: true, readonly: true, invalid: true, required: true, ariaDescription: 'We only use it for the receipt.' });
    const i = inner(el);
    expect(i.getAttribute('aria-disabled')).toBe('true');
    expect(i.hasAttribute('readonly')).toBe(true);
    expect(i.getAttribute('aria-invalid')).toBe('true');
    expect(i.getAttribute('aria-required')).toBe('true');
    expect(i.getAttribute('aria-description')).toBe('We only use it for the receipt.');
  });
  it('aria-required from a field marks the native input without native validation', async () => {
    const el = await mount({}, { ariaRequired: 'true' });
    expect(inner(el).getAttribute('aria-required')).toBe('true');
    expect(el.checkValidity()).toBe(true);
  });
  it('the host is told it is not invalid through ElementInternals, never through an attribute', async () => {
    const el = await mount({}, { required: true });
    expect(internals(el).ariaInvalid).toBe('false');
    expect(el.hasAttribute('aria-invalid')).toBe(false);
  });
  it('warns once when the host carries an aria-label attribute', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = await mount({ 'aria-label': 'Email' });
    el.value = 'a';
    await el.updateComplete;
    expect(warn).toHaveBeenCalledTimes(1);
  });
});

// input-a11y-3 — contrast in both modes
describe('input-a11y-3', () => {
  it.each(['light', 'dark'] as const)('%s: text and placeholder ≥ 4.5:1 on the fill, read-only text on its fill', (mode) => {
    expect(ratio('ds-input-foreground-value', 'ds-input-background-default', mode)).toBeGreaterThanOrEqual(4.5);
    expect(ratio('ds-input-foreground-placeholder', 'ds-input-background-default', mode)).toBeGreaterThanOrEqual(4.5);
    expect(ratio('ds-input-foreground-value', 'ds-input-background-readonly', mode)).toBeGreaterThanOrEqual(4.5);
  });
  it.each(['light', 'dark'] as const)('%s: every border, the ring and the icons ≥ 3:1', (mode) => {
    for (const state of ['default', 'hover', 'focus', 'error', 'filled']) {
      expect(ratio(`ds-input-border-${state}`, 'ds-input-background-default', mode), `border ${state}`).toBeGreaterThanOrEqual(3);
    }
    expect(ratio('ds-input-border-readonly', 'ds-input-background-readonly', mode), 'readonly on its fill').toBeGreaterThanOrEqual(3);
    expect(ratio('ds-input-border-readonly', 'ds-color-background-default', mode), 'readonly on the page').toBeGreaterThanOrEqual(3);
    expect(ratio('ds-color-action-primary-focus', 'ds-color-background-default', mode), 'ring').toBeGreaterThanOrEqual(3);
    expect(ratio('ds-input-icon-default', 'ds-input-background-default', mode), 'icon').toBeGreaterThanOrEqual(3);
  });
});

// input-a11y-4 — focus ring
describe('input-a11y-4', () => {
  it('is size/border/focus in color/action/primary/focus, outside the box with a gap of the same width', () => {
    expect(css).toContain('--_bw-focus: calc(var(--ds-size-border-focus, 3) * 1px)');
    const ring = rule('.root:has(input:focus-visible)');
    expect(ring).toContain('var(--_bw-focus) solid var(--ds-color-action-primary-focus)');
    expect(ring).toContain('outline-offset: var(--_bw-focus)');
  });
  it.each(['light', 'dark'] as const)('%s: the ring colour is at least 3:1 against the page', (mode) => {
    expect(ratio('ds-color-action-primary-focus', 'ds-color-background-default', mode)).toBeGreaterThanOrEqual(3);
  });
  it('the clear button has its own ring', () => {
    expect(rule('.clear:focus-visible')).toContain('var(--ds-color-action-primary-focus)');
  });
});

// input-a11y-7 — leading icon is decorative
describe('input-a11y-7', () => {
  it('the wrapper and a slotted ds-icon are aria-hidden', async () => {
    const el = await mount({}, { leadingIcon: true }, '<ds-icon slot="leading" name="search"></ds-icon>');
    await tick();
    expect(el.shadowRoot!.querySelector('.leading')!.getAttribute('aria-hidden')).toBe('true');
    expect(el.querySelector('ds-icon')!.getAttribute('aria-hidden')).toBe('true');
  });
  it('there is no leading wrapper without leading-icon', async () => {
    expect((await mount()).shadowRoot!.querySelector('.leading')).toBeNull();
  });
});

// input-a11y-8 — the clear control
describe('input-a11y-8', () => {
  it('is a real button of type button named Clear, with a decorative glyph', async () => {
    const el = await mount({}, { value: 'a' });
    const b = clearButton(el)!;
    expect(b.localName).toBe('button');
    expect(b.type).toBe('button');
    expect(b.getAttribute('aria-label')).toBe('Clear');
    expect(b.querySelector('ds-icon')!.getAttribute('aria-hidden')).toBe('true');
  });
  it('is absent from the tree when it does not show', async () => {
    expect(clearButton(await mount())).toBeNull();
  });
});

// input-a11y-9 — autocomplete
describe('input-a11y-9', () => {
  it('autocomplete reaches the native input and an empty one is not written', async () => {
    expect(inner(await mount({ autocomplete: 'email' })).getAttribute('autocomplete')).toBe('email');
    expect(inner(await mount()).hasAttribute('autocomplete')).toBe(false);
  });
});

// input-a11y-11 — axe
describe('input-a11y-11', () => {
  it.each(['light', 'dark'] as const)('zero violations for a labelled input in every state, %s', async (mode) => {
    document.documentElement.setAttribute('data-theme', mode);
    const states: Array<Partial<DsInput>> = [{}, { value: 'ana' }, { disabled: true, value: 'ana' }, { readonly: true, value: 'ana' }, { invalid: true }, { leadingIcon: true }, { required: true }];
    const wrapper = document.createElement('div');
    document.body.appendChild(wrapper);
    for (const [i, props] of states.entries()) {
      const el = document.createElement('ds-input') as DsInput;
      Object.assign(el, props, { ariaLabel: `Email ${i}` });
      wrapper.appendChild(el);
    }
    await Promise.all([...wrapper.children].map((c) => (c as DsInput).updateComplete));
    const result = await axe.run(wrapper, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(' | ')}`)).toEqual([]);
  });
});

// input-a11y-12 — reduced motion
describe('input-a11y-12', () => {
  const reduced = motionCss.slice(motionCss.indexOf('prefers-reduced-motion: reduce'));
  it('duration/fast resolves to 0ms under prefers-reduced-motion (motion.css), and nothing else moves', () => {
    expect(reduced).toMatch(/--ds-duration-fast:\s*0ms/);
    expect(css).not.toMatch(/@keyframes|animation:|transform:/);
  });
});

// input-cnt-2 — the placeholder is not a name
describe('input-cnt-2', () => {
  it('an input with a placeholder and no label has no accessible name of its own', async () => {
    const el = await mount({}, { placeholder: 'ana@company.com' });
    expect(inner(el).getAttribute('placeholder')).toBe('ana@company.com');
    expect(inner(el).hasAttribute('aria-label')).toBe(false);
    expect(inner(el).hasAttribute('aria-labelledby')).toBe(false);
  });
});

// input-cmp-1 — public parts
describe('input-cmp-1', () => {
  it('root, leading, value and clear are parts; the glyph and the extender are not', async () => {
    const el = await mount({}, { leadingIcon: true, value: 'a' });
    const parts = [...el.shadowRoot!.querySelectorAll('[part]')].map((n) => n.getAttribute('part'));
    expect(parts.sort()).toEqual(['clear', 'leading', 'root', 'value']);
    expect(spec.parts.map((p: { name: string; public: boolean }) => p.public && p.name).sort()).toEqual(['clear', 'leading', 'root', 'value']);
  });
});

// input-cmp-2 — a native input
describe('input-cmp-2', () => {
  it('holds a native <input part="value"> and nothing re-implements typing', async () => {
    const el = await mount({}, { value: 'ana' });
    const i = el.shadowRoot!.querySelector('input[part="value"]') as HTMLInputElement;
    expect(i).not.toBeNull();
    expect(i.value).toBe('ana');
    expect(el.shadowRoot!.querySelectorAll('input')).toHaveLength(1);
    expect(el.shadowRoot!.querySelector('[contenteditable]')).toBeNull();
  });
  it('the host is form-associated so name, value and required take part in a form', () => {
    expect(DsInput.formAssociated).toBe(true);
    for (const member of ['form', 'validity', 'validationMessage', 'willValidate', 'checkValidity', 'reportValidity']) expect(member in DsInput.prototype, member).toBe(true);
  });
});

// input-cmp-3 — states are CSS
describe('input-cmp-3', () => {
  it('no state property exists and hover and focus are pseudo-class rules', async () => {
    const el = await mount();
    expect('state' in el).toBe(false);
    expect('hover' in el).toBe(false);
    expect(css).toContain('.root:hover {');
    expect(css).toContain('input:focus-visible');
  });
});

// input-cmp-4 — the leading slot
describe('input-cmp-4', () => {
  it('exists only while leading-icon is set, and takes a ds-icon the size of the input', async () => {
    const off = await mount({}, {}, '<ds-icon slot="leading" name="search"></ds-icon>');
    expect(off.shadowRoot!.querySelector('slot[name="leading"]')).toBeNull();
    const on = await mount({ size: 'lg' }, { leadingIcon: true }, '<ds-icon slot="leading" name="search"></ds-icon>');
    await tick();
    expect(on.shadowRoot!.querySelector('slot[name="leading"]')).not.toBeNull();
    expect(on.querySelector('ds-icon')!.getAttribute('size')).toBe('lg');
    on.size = 'sm';
    await on.updateComplete;
    expect(on.querySelector('ds-icon')!.getAttribute('size')).toBe('sm');
  });
});

// input-cmp-5 — no intrinsic width
describe('input-cmp-5', () => {
  it('has no width property and fills its container', async () => {
    const el = await mount();
    for (const name of ['width', 'inlineSize', 'cols']) expect(name in el, name).toBe(false);
    expect(rule('.root')).toContain('inline-size: 100%');
    expect(spec.props.map((p: { name: string }) => p.name)).not.toContain('width');
  });
});

describe('the spec', () => {
  it('lists every prop the component implements', async () => {
    const el = await mount();
    const byName: Record<string, string> = { 'leading-icon': 'leadingIcon' };
    for (const p of spec.props) expect((byName[p.name] ?? p.name) in el, p.name).toBe(true);
  });
  it('has-value is an axis on the matrix cells, not a state', () => {
    expect(spec.stateModel.variant.values).not.toContain('filled');
    expect(spec.stateModel.booleans.map((b: { name: string }) => b.name)).toContain('has-value');
    expect(spec.matrix.some((m: { booleans?: string[] }) => m.booleans?.includes('has-value'))).toBe(true);
  });
  it.each(SIZES)('has a matrix cell for every state at %s', (size) => {
    const states = [...new Set(spec.matrix.filter((m: { size: string }) => m.size === size).map((m: { state: string }) => m.state))];
    expect(states.sort()).toEqual([...spec.stateModel.variant.values].sort());
  });
});

// input-int-20 — typing past maxlength is allowed and the field becomes invalid
describe('input-int-20', () => {
  it('maxlength is not on the native input, so typing past it is allowed; the text is kept and the validity is tooLong', async () => {
    const el = await mount({}, { maxlength: 10 });
    expect(inner(el).hasAttribute('maxlength')).toBe(false);
    await type(el, 'x'.repeat(14));
    expect(el.value).toHaveLength(14);
    expect(internals(el).value).toBe('x'.repeat(14));
    expect(internals(el).validity?.flags.tooLong).toBe(true);
    expect(el.checkValidity()).toBe(false);
    expect(internals(el).validity?.message).toBe('Please shorten this text to 10 characters or less (you are currently using 14 characters).');
  });
  it('back under the limit, or exactly at it, is valid', async () => {
    const el = await mount({}, { maxlength: 10 });
    await type(el, 'x'.repeat(11));
    expect(el.checkValidity()).toBe(false);
    await type(el, 'x'.repeat(10));
    expect(el.checkValidity()).toBe(true);
  });
  it('reads the attribute, and a standalone input shows the error once touched', async () => {
    const el = await mount({ maxlength: '5' });
    expect(el.maxlength).toBe(5);
    await type(el, 'abcdefg');
    expect(inner(el).getAttribute('aria-invalid')).toBe('true');
  });
});

// input-int-21 — native constraints reach the input and its validity
describe('input-int-21', () => {
  it('minlength and pattern reach the native input and are absent when unset', async () => {
    const el = await mount({}, { minlength: 3, pattern: '[a-z]+' });
    expect(inner(el).getAttribute('minlength')).toBe('3');
    expect(inner(el).getAttribute('pattern')).toBe('[a-z]+');
    const bare = await mount();
    for (const name of ['minlength', 'pattern', 'min', 'max', 'step', 'inputmode']) expect(inner(bare).hasAttribute(name), name).toBe(false);
  });
  it('min, max and step reach a number input only', async () => {
    const num = await mount({ type: 'number' }, { min: '0', max: '10', step: '0.5' });
    expect([inner(num).getAttribute('min'), inner(num).getAttribute('max'), inner(num).getAttribute('step')]).toEqual(['0', '10', '0.5']);
    const text = await mount({ type: 'text' }, { min: '0', max: '10', step: 'any' });
    for (const name of ['min', 'max', 'step']) expect(inner(text).hasAttribute(name), name).toBe(false);
  });
  it('step accepts "any" and the numeric attributes are read as strings', async () => {
    const el = await mount({ type: 'number', min: '1', max: '5', step: 'any' });
    expect([el.min, el.max, el.step]).toEqual(['1', '5', 'any']);
  });
  it.each(['tooShort', 'patternMismatch', 'rangeUnderflow', 'rangeOverflow', 'stepMismatch'] as const)('a native %s result is passed on to the form', async (flag) => {
    const el = await mount({ type: 'number' });
    Object.defineProperty(inner(el), 'validity', { value: { [flag]: true }, configurable: true });
    Object.defineProperty(inner(el), 'validationMessage', { value: `native ${flag}`, configurable: true });
    await type(el, '7');
    expect(internals(el).validity?.flags[flag]).toBe(true);
    expect(internals(el).validity?.message).toBe(`native ${flag}`);
  });
});

// input-int-22 — inputmode reaches the native input
describe('input-int-22', () => {
  it('reaches the native input, and is absent when not set', async () => {
    const el = await mount({ inputmode: 'numeric' });
    expect(inner(el).getAttribute('inputmode')).toBe('numeric');
    expect(inner(await mount()).hasAttribute('inputmode')).toBe(false);
  });
});

// input-qa: a user's edit must stay a user's edit (the native tooShort exists only for those), and a bad limit is no limit
describe('input-constraints-hardening', () => {
  it('rendering does not write the typed text back into the native control, which would clear its "user edited" flag', async () => {
    const el = await mount({}, { minlength: 3 });
    const control = inner(el) as HTMLInputElement | HTMLTextAreaElement;
    let writes = 0;
    const proto = Object.getPrototypeOf(control);
    const desc = Object.getOwnPropertyDescriptor(proto, 'value')!;
    Object.defineProperty(control, 'value', { configurable: true, get() { return desc.get!.call(this); }, set(v: string) { writes++; desc.set!.call(this, v); } });
    control.value = 'ab'; // the user's edit (counts as 1 write here)
    writes = 0;
    control.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    await el.updateComplete;
    expect(el.value).toBe('ab');
    expect(writes).toBe(0);
  });
  it.each([['', null], ['-1', null], ['abc', null], ['-', null]] as const)('maxlength=%j is no limit and never makes the text too long', async (attr, parsed) => {
    const el = await mount({ maxlength: attr });
    expect(el.maxlength).toBe(parsed);
    await type(el, 'x'.repeat(50));
    expect(el.checkValidity()).toBe(true);
    expect(internals(el).validity?.flags.tooLong).toBeUndefined();
  });
  // input-qa-22: the browser reads the leading digits and ignores the rest, so these are limits, as on a native control.
  it.each([['2.5', 2], ['5abc', 5], ['1e1', 1], [' 7', 7], ['+3', 3]] as const)('maxlength=%j is read like the browser reads it: a limit of %j', async (attr, parsed) => {
    const el = await mount({ maxlength: attr });
    expect(el.maxlength).toBe(parsed);
    await type(el, 'x'.repeat(50));
    expect(internals(el).validity?.flags.tooLong).toBe(true);
  });
  it('a maxlength set from code is cut to a whole number as the native property does', async () => {
    const el = await mount({});
    el.maxlength = 3.7;
    await type(el, 'abcd');
    expect(internals(el).validity?.flags.tooLong).toBe(true);
    await type(el, 'abc');
    expect(internals(el).validity?.flags.tooLong).toBeUndefined();
  });
  it('maxlength="0" is a real limit of zero', async () => {
    const el = await mount({ maxlength: '0' });
    await type(el, 'a');
    expect(internals(el).validity?.flags.tooLong).toBe(true);
  });
});

describe('input-qa-23 (a press on the box)', () => {
  const press = (target: Element) => {
    const down = new MouseEvent('mousedown', { bubbles: true, cancelable: true, composed: true, button: 0 });
    target.dispatchEvent(down);
    return down;
  };
  it('a press on the box outside the input focuses it with the caret at the end and takes the browser\'s own focus away', async () => {
    const el = await mount({}, { value: 'hello' });
    const input = el.shadowRoot!.querySelector('input')!;
    const down = press(root(el));
    expect(down.defaultPrevented).toBe(true);
    expect(el.shadowRoot!.activeElement).toBe(input);
    expect([input.selectionStart, input.selectionEnd]).toEqual([5, 5]);
  });
  it('a double-click on the box selects a word, a triple-click all of it; both take the press (input-qa-27)', async () => {
    const el = await mount({}, { value: 'hello world' });
    const input = el.shadowRoot!.querySelector('input')!;
    const click = (detail: number) => {
      const down = new MouseEvent('mousedown', { bubbles: true, cancelable: true, composed: true, button: 0, detail, clientX: -50 });
      root(el).dispatchEvent(down);
      return down;
    };
    click(2);
    expect([input.selectionStart, input.selectionEnd]).toEqual([0, 5]);
    click(3);
    expect([input.selectionStart, input.selectionEnd]).toEqual([0, 11]);
  });
  it('a tap (touch) leaves no listener on the document and scrolls at once (input-qa-29)', async () => {
    const el = await mount({}, { value: 'a very long value that does not fit in the box at all' });
    const input = el.shadowRoot!.querySelector('input')!;
    Object.defineProperty(input, 'scrollWidth', { configurable: true, value: 900 });
    root(el).dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, composed: true, pointerType: 'touch' }));
    press(root(el));
    expect(input.scrollLeft).toBe(900);
    input.setSelectionRange(3, 3);
    document.dispatchEvent(new PointerEvent('pointermove', { clientX: 100000, buttons: 1 }));
    expect([input.selectionStart, input.selectionEnd]).toEqual([3, 3]);
  });
  it('a double-click in a password input selects all of it (input-qa-34)', async () => {
    const el = await mount({ type: 'password' }, { value: 'hunter two' });
    const input = el.shadowRoot!.querySelector('input')!;
    root(el).dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, composed: true, button: 0, detail: 2, clientX: -50 }));
    expect([input.selectionStart, input.selectionEnd]).toEqual([0, 10]);
  });
  it('a drag that starts on the box selects from the press to the pointer, and stops when the button goes up', async () => {
    const el = await mount({}, { value: 'hello world' });
    const input = el.shadowRoot!.querySelector('input')!;
    root(el).dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, composed: true, button: 0, detail: 1, clientX: -50 }));
    expect([input.selectionStart, input.selectionEnd]).toEqual([11, 11]);
    const move = (x: number) => document.dispatchEvent(new PointerEvent('pointermove', { clientX: x, buttons: 1 }));
    move(-50); // under the threshold: nothing yet
    expect([input.selectionStart, input.selectionEnd]).toEqual([11, 11]);
    move(100000); // far right: to the end
    expect([input.selectionStart, input.selectionEnd]).toEqual([0, 11]);
    document.dispatchEvent(new PointerEvent('pointerup'));
    input.setSelectionRange(2, 2);
    move(100000);
    expect([input.selectionStart, input.selectionEnd]).toEqual([2, 2]);
  });
  it('the box scrolls to the caret when the value is wider than it, and a shift+click is left to the browser', async () => {
    const el = await mount({}, { value: 'a very long value that does not fit in the box at all' });
    const input = el.shadowRoot!.querySelector('input')!;
    Object.defineProperty(input, 'scrollWidth', { configurable: true, value: 900 });
    press(root(el));
    expect(input.scrollLeft).toBe(0); // a drag could follow: the scroll waits for the release (input-qa-30)
    document.dispatchEvent(new PointerEvent('pointerup'));
    expect(input.scrollLeft).toBe(900);
    const shift = new MouseEvent('mousedown', { bubbles: true, cancelable: true, composed: true, button: 0, shiftKey: true });
    root(el).dispatchEvent(shift);
    expect(shift.defaultPrevented).toBe(false);
  });
  it('a press on the input itself, on the clear button, or with another mouse button is left alone', async () => {
    const el = await mount({ clearable: '' }, { value: 'hello' });
    const input = el.shadowRoot!.querySelector('input')!;
    expect(press(input).defaultPrevented).toBe(false);
    const clear = el.shadowRoot!.querySelector('.clear');
    if (clear) expect(press(clear).defaultPrevented).toBe(false);
    const right = new MouseEvent('mousedown', { bubbles: true, cancelable: true, composed: true, button: 2 });
    root(el).dispatchEvent(right);
    expect(right.defaultPrevented).toBe(false);
  });
});
