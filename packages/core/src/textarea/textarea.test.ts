/**
 * textarea.test.ts — textarea.ac.md turned into tests, one `describe` per testable criterion id (AC2).
 *
 * happy-dom renders shadow DOM and computes attributes, events and focus, but has no layout or paint engine, no
 * accessibility tree, does not resolve `:hover` / `:focus-visible` / `@media`, and has no ElementInternals. So, like
 * input.test.ts, the styling criteria are asserted against the real wiring (the token references baked into
 * `static styles`, cross-checked against the generated packages/tokens/dist/*.css and textarea.spec.json) and
 * ElementInternals is a small stub that records what the component sends it. Computed styles, the real ring, the
 * accessibility tree, typing, the height and the resize grip are the browser's job:
 * apps/storybook/scripts/verify-textarea-browser.mjs checks them in Chromium, and the criteria only a person can judge
 * are `testable: false` in textarea.ac.md.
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
import { DsTextarea } from './ds-textarea.js';

const SIZES = ['sm', 'md', 'lg'] as const;

// process.cwd() is this package's root (packages/core) under vitest.
const tokensCss = readFileSync(resolve(process.cwd(), '../tokens/dist/tokens.css'), 'utf8');
const motionCss = readFileSync(resolve(process.cwd(), '../tokens/dist/motion.css'), 'utf8');
const spec = JSON.parse(readFileSync(resolve(process.cwd(), 'src/textarea/textarea.spec.json'), 'utf8'));

const flat = (styles: unknown): CSSResult[] => [styles].flat(Infinity) as CSSResult[];
const css = flat(DsTextarea.styles).map((s) => s.cssText).join('\n');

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


async function mount(attrs: Record<string, string> = {}, props: Partial<DsTextarea> = {}): Promise<DsTextarea> {
  const el = document.createElement('ds-textarea') as DsTextarea;
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  Object.assign(el, props);
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}
const inner = (el: DsTextarea): HTMLTextAreaElement => el.shadowRoot!.querySelector('textarea')!;
const internals = (el: DsTextarea): InternalsRecord => internalsOf.get(el)!;
/** Types into the native textarea the way the browser reports it: the value changes, then `input` fires. */
async function type(el: DsTextarea, text: string): Promise<void> {
  const area = inner(el);
  area.value = text;
  area.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
  await el.updateComplete;
}
function listen(el: DsTextarea, name: string): Array<CustomEvent> {
  const seen: CustomEvent[] = [];
  el.addEventListener(name, (e) => seen.push(e as CustomEvent));
  return seen;
}

afterEach(() => {
  document.body.innerHTML = '';
  document.documentElement.removeAttribute('data-theme');
  vi.restoreAllMocks();
});

// textarea-bld-1 — every matrix cell comes from a component token
describe('textarea-bld-1', () => {
  const wired: Array<[string, string, string]> = [
    ['textarea', '--_bg', 'textarea-background-default'],
    ['textarea', '--_bd', 'textarea-border-default'],
    ['textarea.is-filled', '--_bd', 'textarea-border-filled'],
    ['textarea:hover', '--_bd', 'textarea-border-hover'],
    ['textarea:hover', '--_bg', 'textarea-background-hover'],
    ['textarea.is-readonly', '--_bg', 'textarea-background-readonly'],
    ['textarea.is-readonly', '--_bd', 'textarea-border-readonly'],
    ['textarea.is-invalid', '--_bd', 'textarea-border-error'],
    ['textarea:focus-visible:not(.is-invalid):not(.is-disabled)', '--_bd', 'textarea-border-focus'],
    ['textarea.is-disabled', '--_bg', 'textarea-background-disabled'],
    ['textarea.is-disabled', '--_bd', 'textarea-border-disabled'],
    ['textarea.is-disabled', 'color', 'textarea-foreground-disabled'],
    ['textarea::placeholder', 'color', 'textarea-foreground-placeholder'],
  ];
  it.each(wired)('%s sets %s from --ds-%s', (selector, prop, token) => {
    expect(rule(selector)).toContain(`${prop}: var(--ds-${token})`);
  });
  it('the text colour is the value token, and the box reads its fill and border from the custom properties', () => {
    expect(rule('textarea')).toContain('color: var(--ds-textarea-foreground-value)');
    expect(rule('textarea')).toContain('background: var(--_bg)');
    expect(rule('textarea')).toContain('border: var(--_bw) solid var(--_bd)');
  });
  it('references exactly the textarea/* tokens the spec lists that the component paints (the grip icon is Figma only)', () => {
    const inSpec = new Set<string>(
      spec.tokens.filter((t: { path: string; part: string }) => t.path.startsWith('textarea/') && t.part !== 'grip').map((t: { path: string }) => `--ds-${t.path.replace(/\//g, '-')}`),
    );
    const inCss = new Set(css.match(/--ds-textarea-[a-z]+-[a-z]+/g) ?? []);
    expect([...inCss].sort()).toEqual([...inSpec].sort());
  });
  it.each(['light', 'dark'] as const)('every referenced textarea token resolves in %s', (mode) => {
    for (const name of new Set(css.match(/--ds-textarea-[a-z]+-[a-z]+/g) ?? [])) expect(() => readColor(name.slice(2), mode), name).not.toThrow();
  });
  it('the matrix has 33 cells: 5 states × 2 has-value + read-only, at 3 sizes', () => {
    expect(spec.matrix).toHaveLength(33);
    for (const size of SIZES) expect(spec.matrix.filter((c: { size: string }) => c.size === size)).toHaveLength(11);
    expect(spec.matrix.filter((c: { state: string; booleans?: string[] }) => c.state === 'read-only' && !c.booleans?.includes('has-value'))).toHaveLength(0);
  });
  it('no colour literal, raw px or primitive token appears in the styles', () => {
    expect(css).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
    expect(css).not.toMatch(/--ds-(color|spacing)-[a-z]+-\d+\b/);
    expect(css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\* 1px/g, '')).not.toMatch(/\d+(\.\d+)?px/);
  });
});

// textarea-bld-2..4 — dimensions come from tokens
describe('textarea-bld-2..4', () => {
  it('md is the default: inline padding spacing/inline/lg, vertical spacing/stack/xs', () => {
    expect(css).toContain('--_pad-md: calc(var(--ds-spacing-inline-lg, 16) * 1px)');
    expect(css).toContain('--_pad-y-sm: calc(var(--ds-spacing-stack-xs, 8) * 1px)');
    expect(rule(':host')).toContain('--_pad: var(--_pad-md)');
    expect(rule(':host')).toContain('--_pad-y: var(--_pad-y-sm)');
  });
  it('sm: inline padding spacing/inline/md, body/sm text', () => {
    expect(css).toContain('--_pad-sm: calc(var(--ds-spacing-inline-md, 12) * 1px)');
    const sm = rule(":host([size='sm'])");
    expect(sm).toContain('--_pad: var(--_pad-sm)');
    expect(sm).toContain('--ds-typography-size-body-sm');
    expect(sm).toContain('--ds-typography-line-height-body-sm');
  });
  it('lg: inline padding spacing/inline/xl, vertical spacing/inset/sm, body/md text (unchanged from md)', () => {
    expect(css).toContain('--_pad-lg: calc(var(--ds-spacing-inline-xl, 20) * 1px)');
    expect(css).toContain('--_pad-y-lg: calc(var(--ds-spacing-inset-sm, 12) * 1px)');
    const lg = rule(":host([size='lg'])");
    expect(lg).toContain('--_pad: var(--_pad-lg)');
    expect(lg).toContain('--_pad-y: var(--_pad-y-lg)');
    expect(lg).not.toContain('typography');
  });
  it('the vertical padding is the Semantic value less the border, so the box is rows × line-height + 2 × the padding', () => {
    expect(rule('textarea')).toContain('padding-block: calc(var(--_pad-y) - var(--_bw))');
    expect(rule('textarea')).toContain('padding-inline: var(--_pad)');
  });
  it('the spec values equal the tokens: 12 / 16 / 20 inline, 8 / 8 / 12 vertical, body line heights 20 / 24', () => {
    expect([readNumber('ds-spacing-inline-md'), readNumber('ds-spacing-inline-lg'), readNumber('ds-spacing-inline-xl')]).toEqual([12, 16, 20]);
    expect([readNumber('ds-spacing-stack-xs'), readNumber('ds-spacing-stack-xs'), readNumber('ds-spacing-inset-sm')]).toEqual([8, 8, 12]);
    const lineSm = readNumber('ds-typography-line-height-body-sm');
    const lineMd = readNumber('ds-typography-line-height-body-md');
    // rows 3: 76 / 88 / 96, the heights drawn in Figma (05 · Sizes)
    expect([3 * lineSm + 2 * 8, 3 * lineMd + 2 * 8, 3 * lineMd + 2 * 12]).toEqual([76, 88, 96]);
  });
});

describe('textarea-bld-5', () => {
  it('the corners are radius/control-multiline (never a pill under a theme) and the border is size/border/default', () => {
    expect(css).toContain('--_rad: calc(var(--ds-radius-control-multiline, 6) * 1px)');
    expect(css).toContain('--_bw: calc(var(--ds-size-border-default, 1) * 1px)');
    expect(rule('textarea')).toContain('border-radius: var(--_rad)');
  });
});

describe('textarea-bld-6', () => {
  it('has the documented defaults', async () => {
    const el = await mount();
    expect(el.size).toBe('md');
    expect(el.rows).toBe(3);
    expect([el.placeholder, el.value, el.name, el.autocomplete]).toEqual(['', '', '', '']);
    expect([el.maxlength, el.minlength]).toEqual([null, null]);
    expect([el.required, el.disabled, el.readonly, el.invalid]).toEqual([false, false, false, false]);
    const defaults = Object.fromEntries(spec.props.map((p: { name: string; default: unknown }) => [p.name, p.default]));
    expect(defaults).toMatchObject({ size: 'md', rows: 3, maxlength: null, minlength: null, required: false, disabled: false, readonly: false, invalid: false });
  });
});

describe('textarea-bld-7', () => {
  it('rows reaches the native textarea; the height is rows × line-height, with no auto-grow', async () => {
    const el = await mount({}, { rows: 5 });
    expect(inner(el).getAttribute('rows')).toBe('5');
    await type(el, 'a\nb\nc\nd\ne\nf\ng\nh');
    expect(inner(el).getAttribute('rows')).toBe('5');
    expect(css).not.toContain('field-sizing');
  });
  it.each([0, -2, NaN, 1.7])('rows %s falls back to a whole number of at least 1', async (rows) => {
    const el = await mount({}, { rows });
    expect(Number(inner(el).getAttribute('rows'))).toBeGreaterThanOrEqual(1);
    expect(Number.isInteger(Number(inner(el).getAttribute('rows')))).toBe(true);
  });
  it('is reflected as the rows attribute', async () => {
    const el = await mount({}, { rows: 4 });
    expect(el.getAttribute('rows')).toBe('4');
  });
});

describe('textarea-bld-8', () => {
  it('fills its container, has no width of its own and resizes vertically only', () => {
    expect(rule(':host')).toContain('display: block');
    expect(rule(':host')).toContain('min-width: 0');
    expect(rule('textarea')).toContain('inline-size: 100%');
    expect(rule('textarea')).toContain('resize: vertical');
    expect(css).not.toMatch(/(?<![-\w])width:/);
  });
  it('keeps a floor of size/touch/target so a short textarea is still 44 tall', () => {
    expect(rule('textarea')).toContain('min-block-size: var(--_touch)');
    expect(css).toContain('--_touch: calc(var(--ds-size-touch-target, 44) * 1px)');
  });
});

describe('textarea-bld-9', () => {
  it('uses typography/body/md, and body/sm at size sm', () => {
    expect(rule(':host')).toContain('--ds-typography-size-body-md');
    expect(rule(":host([size='sm'])")).toContain('--ds-typography-size-body-sm');
    expect(rule('textarea')).toContain('font-size: var(--_fs)');
    expect(rule('textarea')).toContain('line-height: var(--_lh)');
  });
});

// textarea-int-1..6 — states
describe('textarea-int-1..6', () => {
  it('hover is a CSS rule, not a prop, and a disabled or read-only textarea overrides it', () => {
    expect('hover' in new DsTextarea()).toBe(false);
    expect(ruleIndex('textarea:hover')).toBeLessThan(ruleIndex('textarea.is-readonly'));
    expect(ruleIndex('textarea:hover')).toBeLessThan(ruleIndex('textarea.is-disabled'));
  });
  it('focus applies the focus border and the double ring', () => {
    const ring = rule('textarea:focus-visible');
    expect(ring).toContain('var(--_bw-focus) solid var(--ds-color-action-primary-focus)');
    expect(ring).toContain('outline-offset: var(--_bw-focus)');
  });
  it('a value adds is-filled; none removes it', async () => {
    const el = await mount();
    expect(inner(el).classList.contains('is-filled')).toBe(false);
    el.value = 'hello';
    await el.updateComplete;
    expect(inner(el).classList.contains('is-filled')).toBe(true);
    expect(inner(el).value).toBe('hello');
  });
  it('disabled renders aria-disabled, never the native attribute, and the class', async () => {
    const el = await mount({}, { disabled: true });
    expect(inner(el).getAttribute('aria-disabled')).toBe('true');
    expect(inner(el).hasAttribute('disabled')).toBe(false);
    expect(inner(el).classList.contains('is-disabled')).toBe(true);
    expect(rule('textarea.is-disabled')).toContain('resize: none');
  });
  it('read-only is the native attribute and removes the resize', async () => {
    const el = await mount({}, { readonly: true, value: 'x' });
    expect(inner(el).hasAttribute('readonly')).toBe(true);
    expect(inner(el).classList.contains('is-readonly')).toBe(true);
    expect(rule('textarea.is-readonly')).toContain('resize: none');
  });
  it('invalid sets aria-invalid and the error class', async () => {
    const el = await mount({}, { invalid: true });
    expect(inner(el).getAttribute('aria-invalid')).toBe('true');
    expect(inner(el).classList.contains('is-invalid')).toBe(true);
    el.invalid = false;
    await el.updateComplete;
    expect(inner(el).hasAttribute('aria-invalid')).toBe(false);
  });
});

describe('textarea-int-7', () => {
  it('Enter is not intercepted: a textarea adds a line and the component adds no key handler', async () => {
    const el = await mount();
    const press = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true, composed: true });
    inner(el).dispatchEvent(press);
    expect(press.defaultPrevented).toBe(false);
    expect(DsTextarea.prototype).not.toHaveProperty('submitLikeNative');
  });
});

describe('textarea-int-9', () => {
  it('ds-input follows every edit with the new value, bubbling and composed', async () => {
    const el = await mount();
    const seen = listen(el, 'ds-input');
    await type(el, 'a');
    await type(el, 'a\nb');
    expect(seen.map((e) => e.detail.value)).toEqual(['a', 'a\nb']);
    expect(seen[0].bubbles && seen[0].composed).toBe(true);
    expect(el.value).toBe('a\nb');
  });
});

describe('textarea-int-10', () => {
  it('ds-change follows the native change (blur) with the value', async () => {
    const el = await mount();
    const seen = listen(el, 'ds-change');
    await type(el, 'hello');
    expect(seen).toHaveLength(0);
    inner(el).dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    expect(seen.map((e) => e.detail.value)).toEqual(['hello']);
  });
  it('the native change does not leave the component, and nothing is dispatched while disabled', async () => {
    const el = await mount({}, { disabled: true });
    const native: Event[] = [];
    document.body.addEventListener('change', (e) => native.push(e));
    const seen = listen(el, 'ds-change');
    inner(el).dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    expect(native).toHaveLength(0);
    expect(seen).toHaveLength(0);
  });
});

describe('textarea-int-11', () => {
  it('disabled blocks typing (beforeinput is cancelled) and keeps the text', async () => {
    const el = await mount({}, { disabled: true, value: 'kept' });
    const before = new InputEvent('beforeinput', { cancelable: true, bubbles: true, data: 'x', inputType: 'insertText' });
    inner(el).dispatchEvent(before);
    expect(before.defaultPrevented).toBe(true);
    const seen = listen(el, 'ds-input');
    inner(el).value = 'changed by a platform path';
    inner(el).dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    expect(seen).toHaveLength(0);
    expect(inner(el).value).toBe('kept');
    expect(el.value).toBe('kept');
  });
  it('is focusable: no tabindex=-1 and no native disabled, and focus is delegated into the shadow root', async () => {
    const el = await mount({}, { disabled: true });
    expect(inner(el).hasAttribute('disabled')).toBe(false);
    expect(inner(el).getAttribute('tabindex')).toBeNull();
    expect((DsTextarea.shadowRootOptions as ShadowRootInit).delegatesFocus).toBe(true);
  });
});

describe('textarea-int-12..15 — precedence is source order', () => {
  it('default → filled → hover → read-only → error → focus → disabled', () => {
    const order = ['textarea.is-filled', 'textarea:hover', 'textarea.is-readonly', 'textarea.is-invalid', 'textarea:focus-visible:not(.is-invalid):not(.is-disabled)', 'textarea.is-disabled'].map(ruleIndex);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });
  it('focus does not replace the error border or the disabled border, but the ring stays for both', () => {
    expect(css).toContain('textarea:focus-visible:not(.is-invalid):not(.is-disabled)');
    expect(rule('textarea:focus-visible')).toContain('outline');
  });
  it('disabled with a value, read-only, invalid and focus all together renders as disabled', async () => {
    const el = await mount({}, { disabled: true, readonly: true, invalid: true, value: 'x' });
    const cls = inner(el).classList;
    expect(cls.contains('is-disabled') && cls.contains('is-readonly') && cls.contains('is-invalid')).toBe(true);
    expect(ruleIndex('textarea.is-disabled')).toBeGreaterThan(ruleIndex('textarea.is-invalid'));
  });
});

describe('textarea-int-16', () => {
  it('name, autocomplete and rows reach the native textarea', async () => {
    const el = await mount({ name: 'notes', autocomplete: 'off' });
    expect(inner(el).getAttribute('name')).toBe('notes');
    expect(inner(el).getAttribute('autocomplete')).toBe('off');
  });
  it('the form value is the text, and a reset restores the initial value', async () => {
    const el = await mount({ name: 'notes', value: 'start' });
    expect(internals(el).value).toBe('start');
    await type(el, 'ana\nsouza');
    expect(internals(el).value).toBe('ana\nsouza');
    el.formResetCallback();
    await el.updateComplete;
    expect(el.value).toBe('start');
    expect(inner(el).value).toBe('start');
  });
  it('a disabled textarea contributes no form value', async () => {
    const el = await mount({ value: 'x' }, { disabled: true });
    expect(internals(el).value).toBeNull();
  });
  it('a required empty textarea is value-missing to the form, but nothing is native-required', async () => {
    const el = await mount({}, { required: true });
    expect(internals(el).validity?.flags.valueMissing).toBe(true);
    expect(el.checkValidity()).toBe(false);
    expect(inner(el).hasAttribute('required')).toBe(false);
    expect(inner(el).getAttribute('aria-required')).toBe('true');
    await type(el, 'a');
    expect(el.checkValidity()).toBe(true);
  });
  it('a standalone textarea shows its error after a failed submit; inside a field it never does', async () => {
    const standalone = await mount({}, { required: true });
    expect(inner(standalone).hasAttribute('aria-invalid')).toBe(false);
    standalone.dispatchEvent(new Event('invalid'));
    await standalone.updateComplete;
    expect(inner(standalone).getAttribute('aria-invalid')).toBe('true');
    const inField = await mount({ 'in-field': '' }, { required: true });
    inField.dispatchEvent(new Event('invalid'));
    await inField.updateComplete;
    expect(inner(inField).hasAttribute('aria-invalid')).toBe(false);
  });
});

describe('textarea-int-17', () => {
  it('maxlength is not on the native control, so typing past it is allowed; the text is kept and the validity is tooLong', async () => {
    const el = await mount({}, { maxlength: 10 });
    expect(inner(el).hasAttribute('maxlength')).toBe(false);
    await type(el, 'x'.repeat(14));
    expect(el.value).toHaveLength(14);
    expect(internals(el).value).toBe('x'.repeat(14));
    expect(internals(el).validity?.flags.tooLong).toBe(true);
    expect(el.checkValidity()).toBe(false);
    expect(internals(el).validity?.message).toBe('Please shorten this text to 10 characters or less (you are currently using 14 characters).');
  });
  it('back under the limit clears it, and exactly at the limit is valid', async () => {
    const el = await mount({}, { maxlength: 10 });
    await type(el, 'x'.repeat(11));
    expect(el.checkValidity()).toBe(false);
    await type(el, 'x'.repeat(10));
    expect(el.checkValidity()).toBe(true);
  });
  it('is read from the maxlength attribute, and a standalone textarea shows the error once touched', async () => {
    const el = await mount({ maxlength: '5' });
    expect(el.maxlength).toBe(5);
    await type(el, 'abcdefg');
    expect(inner(el).getAttribute('aria-invalid')).toBe('true');
  });
});

describe('textarea-int-18', () => {
  it('minlength reaches the native textarea', async () => {
    const el = await mount({}, { minlength: 5 });
    expect(inner(el).getAttribute('minlength')).toBe('5');
    const none = await mount();
    expect(inner(none).hasAttribute('minlength')).toBe(false);
  });
  it('a tooShort result from the native control is passed on to the form', async () => {
    const el = await mount({}, { minlength: 5 });
    Object.defineProperty(inner(el), 'validity', { value: { tooShort: true }, configurable: true });
    Object.defineProperty(inner(el), 'validationMessage', { value: 'Please lengthen this text to 5 characters or more.', configurable: true });
    await type(el, 'ab');
    expect(internals(el).validity?.flags.tooShort).toBe(true);
    expect(internals(el).validity?.message).toBe('Please lengthen this text to 5 characters or more.');
  });
});

describe('textarea-trn-1 / textarea-a11y-9', () => {
  it('the border colour transitions over duration/fast with easing/standard', () => {
    const r = rule('textarea');
    expect(r).toContain('transition-property: border-color, background-color');
    expect(r).toContain('transition-duration: var(--ds-duration-fast, 120ms)');
    expect(r).toContain('transition-timing-function: var(--ds-easing-standard, ease)');
  });
  it('duration/fast resolves to 0 under reduced motion', () => {
    const motion = motionCss;
    expect(motion).toMatch(/prefers-reduced-motion: reduce[\s\S]*--ds-duration-fast:\s*0/);
  });
  it('nothing else moves', () => {
    expect(css).not.toContain('animation');
    expect(css.match(/transition-property: ([^;]+);/g)).toEqual(['transition-property: border-color, background-color;']);
  });
});

describe('textarea-a11y-1 / 2 / cnt-2', () => {
  it('has no role attribute and takes its name from ariaLabel; the placeholder is never the name', async () => {
    const named = await mount({ placeholder: 'Leave it at the front desk' }, { ariaLabel: 'Delivery notes' });
    expect(inner(named).hasAttribute('role')).toBe(false);
    expect(inner(named).getAttribute('aria-label')).toBe('Delivery notes');
    const bare = await mount({ placeholder: 'Leave it at the front desk' });
    expect(inner(bare).hasAttribute('aria-label')).toBe(false);
  });
  it('mirrors the states and the field\'s description onto the native textarea, and puts none on the host', async () => {
    const el = await mount({}, { disabled: true, readonly: true, invalid: true, ariaRequired: 'true', ariaDescription: 'Anything the courier should know.' });
    const area = inner(el);
    expect(area.getAttribute('aria-disabled')).toBe('true');
    expect(area.hasAttribute('readonly')).toBe(true);
    expect(area.getAttribute('aria-invalid')).toBe('true');
    expect(area.getAttribute('aria-required')).toBe('true');
    expect(area.getAttribute('aria-description')).toBe('Anything the courier should know.');
    for (const name of ['aria-disabled', 'aria-invalid', 'aria-required', 'aria-description', 'role']) expect(el.hasAttribute(name)).toBe(false);
  });
  it('the name of an associated <label for> is copied onto the control', async () => {
    const label = document.createElement('label');
    label.htmlFor = 'notes';
    label.textContent = 'Delivery notes';
    document.body.appendChild(label);
    const el = await mount({ id: 'notes' });
    await el.updateComplete;
    expect(inner(el).getAttribute('aria-label')).toBe('Delivery notes');
  });
  it('warns once for an aria-label attribute on the host', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = await mount({ 'aria-label': 'x' });
    el.value = 'a';
    await el.updateComplete;
    expect(warn).toHaveBeenCalledTimes(1);
  });
});

describe('textarea-a11y-3', () => {
  it.each(['light', 'dark'] as const)('%s: text, placeholder and read-only text ≥ 4.5:1 on their fills', (mode) => {
    expect(ratio('ds-textarea-foreground-value', 'ds-textarea-background-default', mode)).toBeGreaterThanOrEqual(4.5);
    expect(ratio('ds-textarea-foreground-placeholder', 'ds-textarea-background-default', mode)).toBeGreaterThanOrEqual(4.5);
    expect(ratio('ds-textarea-foreground-value', 'ds-textarea-background-readonly', mode)).toBeGreaterThanOrEqual(4.5);
  });
  it.each(['light', 'dark'] as const)('%s: every border and the ring ≥ 3:1', (mode) => {
    for (const state of ['default', 'hover', 'focus', 'error', 'filled']) {
      expect(ratio(`ds-textarea-border-${state}`, 'ds-textarea-background-default', mode), `border ${state}`).toBeGreaterThanOrEqual(3);
    }
    expect(ratio('ds-textarea-border-readonly', 'ds-textarea-background-readonly', mode), 'readonly on its fill').toBeGreaterThanOrEqual(3);
    expect(ratio('ds-textarea-border-readonly', 'ds-color-background-default', mode), 'readonly on the page').toBeGreaterThanOrEqual(3);
    expect(ratio('ds-color-action-primary-focus', 'ds-color-background-default', mode), 'ring').toBeGreaterThanOrEqual(3);
  });
  it.each(['light', 'dark'] as const)('%s: hover is a visible step past filled', (mode) => {
    expect(ratio('ds-textarea-border-hover', 'ds-textarea-border-filled', mode)).toBeGreaterThanOrEqual(1.5);
  });
});

describe('textarea-a11y-4', () => {
  it('the ring is size/border/focus in color/action/primary/focus, outside the box with a gap of the same width', () => {
    expect(css).toContain('--_bw-focus: calc(var(--ds-size-border-focus, 3) * 1px)');
    expect(rule('textarea:focus-visible')).toContain('outline-offset: var(--_bw-focus)');
  });
});

describe('textarea-a11y-8', () => {
  const cases: Array<[string, Record<string, string>, Partial<DsTextarea>]> = [
    ['default', {}, { ariaLabel: 'Delivery notes' }],
    ['small filled', { size: 'sm', value: 'Leave it at the front desk.' }, { ariaLabel: 'Delivery notes' }],
    ['large', { size: 'lg' }, { ariaLabel: 'Delivery notes' }],
    ['rows 6', {}, { ariaLabel: 'Delivery notes', rows: 6 }],
    ['disabled', {}, { ariaLabel: 'Delivery notes', disabled: true }],
    ['read-only', { value: 'Fixed text' }, { ariaLabel: 'Delivery notes', readonly: true }],
    ['invalid', {}, { ariaLabel: 'Delivery notes', invalid: true }],
    ['required', {}, { ariaLabel: 'Delivery notes', required: true }],
  ];
  it.each(['light', 'dark'] as const)('reports zero axe violations for every configuration in %s mode', async (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    const main = document.createElement('main');
    document.body.appendChild(main);
    for (const [name, attrs, props] of cases) {
      const el = document.createElement('ds-textarea') as DsTextarea;
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      Object.assign(el, props);
      main.appendChild(el);
      await el.updateComplete;
      // no layout engine here, so color-contrast is off; textarea-a11y-3 asserts contrast from the tokens instead
      const results = await axe.run(main, { rules: { 'color-contrast': { enabled: false } } });
      expect(results.violations, `axe violations for "${name}" in ${theme}`).toEqual([]);
      el.remove();
    }
  });
});

describe('textarea-cmp-1..3', () => {
  it('root is the only part and is the native textarea; the spec lists the grip as internal', async () => {
    const el = await mount();
    const parts = Array.from(el.shadowRoot!.querySelectorAll('[part]'));
    expect(parts.map((p) => p.getAttribute('part'))).toEqual(['root']);
    expect(parts[0].localName).toBe('textarea');
    expect(spec.parts.filter((p: { public: boolean }) => p.public).map((p: { name: string }) => p.name)).toEqual(['root']);
  });
  it('is form-associated, with focus delegated and no createRenderRoot override', () => {
    expect(DsTextarea.formAssociated).toBe(true);
    expect(Object.prototype.hasOwnProperty.call(DsTextarea.prototype, 'createRenderRoot')).toBe(false);
  });
  it('has no state property: hover and focus are CSS', () => {
    for (const name of ['state', 'hover']) expect(name in new DsTextarea()).toBe(false);
  });
});

describe('textarea-cmp-4', () => {
  it('has the form surface ds-field reads', async () => {
    const el = await mount({}, { required: true });
    expect(el.form).toBeNull();
    expect(el.willValidate).toBe(true);
    expect(el.validity.valid).toBe(false);
    expect(typeof el.validationMessage).toBe('string');
    expect(typeof el.select).toBe('function');
  });
});

// textarea-qa: a user's edit must stay a user's edit (the native tooShort exists only for those), and a bad limit is no limit
describe('textarea-constraints-hardening', () => {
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

describe('textarea-int (focus keeps the caret, maxlength is read like the browser; spec 0.3.0)', () => {
  it('focus() focuses the native textarea itself with the options it was given, so the caret and selection are kept', async () => {
    const el = await mount({}, { value: 'hello' });
    const native = inner(el);
    const focus = vi.spyOn(native, 'focus');
    el.focus({ preventScroll: true });
    expect(focus).toHaveBeenCalledWith({ preventScroll: true });
    native.setSelectionRange(2, 2);
    el.focus();
    expect([native.selectionStart, native.selectionEnd]).toEqual([2, 2]);
  });
  it("maxlength and minlength are read like the browser: '5abc' is 5, '3.7' is 3, '1e1' is 1, '' and '-1' are no limit", async () => {
    const read = async (value: string) => (await mount({ maxlength: value })).maxlength;
    expect(await read('5abc')).toBe(5);
    expect(await read('3.7')).toBe(3);
    expect(await read('1e1')).toBe(1);
    expect(await read('')).toBeNull();
    expect(await read('-1')).toBeNull();
    expect(await read('0')).toBe(0);
  });
});
