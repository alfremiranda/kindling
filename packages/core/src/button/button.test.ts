/**
 * button.test.ts — button.ac.md turned into tests, one `describe` per testable criterion id (AC2).
 *
 * happy-dom renders shadow DOM and computes attributes, events and focus, but has no layout or paint
 * engine and does not resolve `:hover` / `:focus-visible` / `@media`. So, like icon.test.ts, the styling
 * criteria are asserted against the real wiring instead of pixels: the token references baked into
 * `static styles`, cross-checked against the real generated packages/tokens/dist/*.css and against
 * button.spec.json. Computed styles, pseudo-classes, keyboard activation, the tab stop, the hit-area
 * extender and overflow are the browser's job and were checked in Chromium (see button.qa.md); the
 * criteria that only a browser can prove are `testable: false` in button.ac.md.
 */
import { describe, it, expect, vi, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { CSSResult } from 'lit';
import axe from 'axe-core';
import { DsButton } from './ds-button.js';
import { DsIcon } from '../icon/ds-icon.js';

const VARIANTS = ['primary', 'secondary', 'outline', 'ghost', 'danger'] as const;
const STATES = ['default', 'hover', 'focus', 'active', 'disabled', 'loading'] as const;
const PROPERTIES = ['background', 'foreground', 'border'] as const;
const SIZES = ['sm', 'md', 'lg'] as const;

// process.cwd() is this package's root (packages/core) under vitest.
const tokensCss = readFileSync(resolve(process.cwd(), '../tokens/dist/tokens.css'), 'utf8');
const motionCss = readFileSync(resolve(process.cwd(), '../tokens/dist/motion.css'), 'utf8');
const spec = JSON.parse(readFileSync(resolve(process.cwd(), 'src/button/button.spec.json'), 'utf8'));

const flat = (styles: unknown): CSSResult[] => [styles].flat(Infinity) as CSSResult[];
const css = flat(DsButton.styles).map((s) => s.cssText).join('\n');

const STATE_SELECTOR: Record<(typeof STATES)[number], string> = {
  default: '',
  hover: ':hover',
  focus: ':focus-visible',
  active: ':active',
  loading: "[aria-busy='true']",
  disabled: "[aria-disabled='true']",
};

/** The declaration block of `:host([variant='v']) button<state selector> { … }`, or undefined. */
function variantRule(variant: string, state: (typeof STATES)[number]): string | undefined {
  const selector = `:host([variant='${variant}']) button${STATE_SELECTOR[state]}`;
  const start = css.indexOf(`${selector} {`);
  if (start === -1) return undefined;
  return css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start));
}

/** Where a rule sits in the stylesheet — source order is the cascade order at equal specificity. */
const ruleIndex = (variant: string, state: (typeof STATES)[number]): number =>
  css.indexOf(`:host([variant='${variant}']) button${STATE_SELECTOR[state]} {`);

const tokenVar = (property: string, variant: string, state: string): string => `--ds-button-${property}-${variant}-${state}`;

function block(mode: 'light' | 'dark'): string {
  const i = tokensCss.indexOf('[data-theme="dark"]');
  return mode === 'light' ? tokensCss.slice(0, i) : tokensCss.slice(i);
}
/**
 * The value a token resolves to in a mode. The dark block lists only the tokens that differ from `:root`;
 * a mode-invariant token (e.g. a transparent border) is inherited from `:root`, exactly as in the cascade.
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

// — colour maths (WCAG 2.x relative luminance), alpha composited over the page background (F16b) —
type RGB = [number, number, number];
function parseHex(hex: string): { rgb: RGB; a: number } {
  const h = hex.replace('#', '');
  const n = parseInt(h.slice(0, 6), 16);
  return { rgb: [(n >> 16) & 255, (n >> 8) & 255, n & 255], a: h.length === 8 ? parseInt(h.slice(6), 16) / 255 : 1 };
}
const over = (top: string, bottom: RGB): RGB => {
  const { rgb, a } = parseHex(top);
  return rgb.map((c, i) => Math.round(c * a + bottom[i] * (1 - a))) as RGB;
};
const luminance = ([r, g, b]: RGB): number => {
  const f = (c: number) => ((c /= 255) <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const contrast = (a: RGB, b: RGB): number => {
  const [hi, lo] = luminance(a) > luminance(b) ? [luminance(a), luminance(b)] : [luminance(b), luminance(a)];
  return (hi + 0.05) / (lo + 0.05);
};

async function mount(attrs: Record<string, string> = {}, content = 'Save changes'): Promise<DsButton> {
  const el = document.createElement('ds-button') as DsButton;
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.innerHTML = content;
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}
const inner = (el: DsButton): HTMLButtonElement => el.shadowRoot!.querySelector('button')!;

afterEach(() => {
  document.body.innerHTML = '';
  document.documentElement.removeAttribute('data-theme');
  vi.restoreAllMocks();
});

// button-bld-1 — every matrix cell comes from a component token
describe('button-bld-1', () => {
  it('wires background, foreground and border to button/<property>/<variant>/<state> for all 90 cells', () => {
    for (const variant of VARIANTS) {
      for (const state of STATES) {
        const rule = variantRule(variant, state);
        expect(rule, `no rule for ${variant} · ${state}`).toBeDefined();
        expect(rule).toContain(`--_bg: var(${tokenVar('background', variant, state)})`);
        expect(rule).toContain(`--_fg: var(${tokenVar('foreground', variant, state)})`);
        expect(rule).toContain(`--_bd: var(${tokenVar('border', variant, state)})`);
      }
    }
  });

  it('references exactly the button/* component tokens the spec lists — no more, no fewer', () => {
    const inSpec = new Set<string>(
      spec.tokens
        .filter((t: { path: string }) => t.path.startsWith('button/'))
        .map((t: { path: string }) => `--ds-${t.path.replace(/\//g, '-')}`),
    );
    const inCss = new Set(css.match(/--ds-button-[a-z]+-[a-z]+-[a-z]+/g) ?? []);
    expect(inSpec.size).toBe(90);
    expect([...inCss].sort()).toEqual([...inSpec].sort());
  });

  it('every referenced button token resolves in light and in dark (dark inherits mode-invariant tokens from :root)', () => {
    for (const property of PROPERTIES) {
      for (const variant of VARIANTS) {
        for (const state of STATES) {
          const name = tokenVar(property, variant, state).slice(2);
          expect(() => readColor(name, 'light'), `${name} light`).not.toThrow();
          expect(() => readColor(name, 'dark'), `${name} dark`).not.toThrow();
        }
      }
    }
  });

  it('the base rule reads only the private --_bg / --_fg / --_bd, never a colour of its own', () => {
    const base = css.slice(css.indexOf('\n      button {'), css.indexOf('}', css.indexOf('\n      button {')));
    expect(base).toContain('background: var(--_bg)');
    expect(base).toContain('color: var(--_fg)');
    expect(base).toContain('solid var(--_bd)');
  });

  it('R2/R1: no colour literal, no raw px, no primitive token anywhere in the styles', () => {
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b/i);
    expect(css).not.toMatch(/\brgba?\(|\bhsla?\(/i);
    expect(css).not.toContain('--ds-color-primitive');
    expect(css).not.toContain('--ds-primitive');
    // px may only appear as the unit of the calc() wrapper, the 0px in min(), and the breakpoint.
    const withoutAllowed = css
      .replace(/\*\s*1px/g, '')
      .replace(/min\(0px/g, 'min(0')
      .replace(/min-width:\s*1280px/g, '');
    expect(withoutAllowed).not.toMatch(/\d+(\.\d+)?px/);
  });

  it('every var() fallback equals the value the token build actually emits (no silent drift)', () => {
    const fallbacks = [...css.matchAll(/var\((--ds-[a-z-]+),\s*(\d+(?:\.\d+)?)\)/g)];
    expect(fallbacks.length).toBeGreaterThan(10);
    for (const [, name, value] of fallbacks) {
      expect(readNumber(name.slice(2)), `${name} fallback`).toBe(Number(value));
    }
  });
});

// button-bld-2 / 3 / 4 — sizes come from tokens
describe.each([
  ['button-bld-2', 'sm', 'size-component-sm', 'spacing-inline-md', 'spacing-inline-xs'],
  ['button-bld-3', 'md', 'size-component-md', 'spacing-inline-lg', 'spacing-inline-sm'],
  ['button-bld-4', 'lg', 'size-component-lg', 'spacing-inline-xl', 'spacing-inline-sm'],
] as const)('%s', (_id, size, height, padding, gap) => {
  it(`${size}: min-height ${height}, padding ${padding}, gap ${gap}`, () => {
    expect(css).toMatch(new RegExp(`--_sz-${size}:\\s*calc\\(var\\(--ds-${height}, \\d+\\) \\* 1px\\)`));
    expect(css).toMatch(new RegExp(`--_pad-${size}:\\s*calc\\(var\\(--ds-${padding}, \\d+\\) \\* 1px\\)`));
    expect(css).toMatch(new RegExp(`--_gap-${size === 'sm' ? 'sm' : 'md'}:\\s*calc\\(var\\(--ds-${gap}, \\d+\\) \\* 1px\\)`));
    const selected = size === 'md' ? ':host {' : `:host([size='${size}']) {`;
    const rule = css.slice(css.indexOf(selected));
    expect(rule.slice(0, rule.indexOf('}'))).toContain(`--_h: var(--_sz-${size})`);
    expect(rule.slice(0, rule.indexOf('}'))).toContain(`--_pad: var(--_pad-${size})`);
    expect(rule.slice(0, rule.indexOf('}'))).toContain(`--_gap: var(--_gap-${size === 'sm' ? 'sm' : 'md'})`);
  });

  it('R10: height is min-height on the inner button, never on :host, and never via vertical padding', () => {
    const base = css.slice(css.indexOf('\n      button {'), css.indexOf('}', css.indexOf('\n      button {')));
    expect(base).toContain('min-height: var(--_h)');
    expect(base).toContain('padding-block: 0');
    expect(base).toContain('align-items: center');
    const host = css.slice(css.indexOf(':host {'), css.indexOf('}', css.indexOf(':host {')));
    expect(host).not.toMatch(/min-height:|height:/);
  });

  it(`${size}: the spec's tokens for this size are the ones the wiring uses`, () => {
    const paths = spec.tokens.filter((t: { variant?: string }) => t.variant === size).map((t: { path: string }) => t.path);
    expect(paths).toContain(`size/component/${size}`);
    expect(paths).toContain(`spacing/inline/${padding.split('-')[2]}`);
    expect(paths).toContain(`spacing/inline/${gap.split('-')[2]}`);
  });
});

// button-bld-5 — defaults
describe('button-bld-5', () => {
  it('defaults to variant=primary, size=md, type=button and every boolean false', async () => {
    const el = await mount();
    expect(el.variant).toBe('primary');
    expect(el.size).toBe('md');
    expect(el.type).toBe('button');
    for (const flag of ['disabled', 'loading', 'leadingIcon', 'trailingIcon', 'fullWidth'] as const) {
      expect(el[flag], flag).toBe(false);
    }
  });

  it('the defaults match button.spec.json props[].default', () => {
    const byName = Object.fromEntries(spec.props.map((p: { name: string; default: unknown }) => [p.name, p.default]));
    expect(byName).toMatchObject({ variant: 'primary', size: 'md', type: 'button', disabled: false, loading: false, 'leading-icon': false, 'trailing-icon': false, 'full-width': false });
  });

  it('R11: booleans are kebab-case attributes and camelCase properties', async () => {
    const el = await mount({ 'leading-icon': '', 'trailing-icon': '', 'full-width': '' });
    expect([el.leadingIcon, el.trailingIcon, el.fullWidth]).toEqual([true, true, true]);
    expect(el.hasAttribute('leadingIcon')).toBe(false);
  });
});

// button-bld-6 — full-width
describe('button-bld-6 / button-cmp-6', () => {
  it('reflects the attribute and sizes the host and the inner button to the inline axis', async () => {
    const el = await mount({ 'full-width': '' });
    expect(el.fullWidth).toBe(true);
    const hostRule = css.slice(css.indexOf(":host([full-width]) {"), css.indexOf('}', css.indexOf(":host([full-width]) {")));
    expect(hostRule).toContain('display: flex');
    expect(hostRule).toContain('width: 100%');
    expect(css).toMatch(/:host\(\[full-width\]\) button \{\s*width: 100%;/);
  });

  it('hugs its content by default (inline-flex host, no width set)', () => {
    const host = css.slice(css.indexOf(':host {'), css.indexOf('}', css.indexOf(':host {')));
    expect(host).toContain('display: inline-flex');
    expect(host).not.toMatch(/(?<![-\w])width:/); // max-width is fine; a fixed width is not
    expect(host).toContain('max-width: 100%');
  });
});

// button-bld-7 / 8 — icon slots reveal by their booleans, no reserved gap
describe.each([
  ['button-bld-7', 'leading'],
  ['button-bld-8', 'trailing'],
] as const)('%s', (_id, slot) => {
  it(`renders the ${slot} slot only while ${slot}-icon is true, with no wrapper when false`, async () => {
    const off = await mount();
    expect(off.shadowRoot!.querySelector(`[part='${slot}']`)).toBeNull();
    expect(off.shadowRoot!.querySelector(`slot[name='${slot}']`)).toBeNull();

    const on = await mount({ [`${slot}-icon`]: '' });
    expect(on.shadowRoot!.querySelector(`[part='${slot}'] > slot[name='${slot}']`)).not.toBeNull();
  });

  it(`sizes a slotted ${slot} icon with size/icon/<size> through the alias block`, () => {
    expect(css).toMatch(/::slotted\(\*\)\s*\{[^}]*inline-size: var\(--_ico\)[^}]*block-size: var\(--_ico\)/);
    for (const [size, token] of [['sm', 'icon-sm'], ['md', 'icon-md'], ['lg', 'icon-lg']] as const) {
      expect(css).toMatch(new RegExp(`--_ico-${size}:\\s*calc\\(var\\(--ds-size-${token}, \\d+\\) \\* 1px\\)`));
    }
  });
});

// button-int-1 / 2 / 3 — pointer, keyboard focus and active apply their tokens
describe('button-int-1 / button-int-2 / button-int-3', () => {
  it.each([
    ['hover', ':hover'],
    ['focus', ':focus-visible'],
    ['active', ':active'],
  ] as const)('%s applies its tokens through %s on the inner button, for every variant', (state, pseudo) => {
    for (const variant of VARIANTS) {
      const rule = variantRule(variant, state);
      expect(rule, `${variant} ${state}`).toContain(tokenVar('background', variant, state));
      expect(css).toContain(`:host([variant='${variant}']) button${pseudo} {`);
    }
  });

  it('focus is :focus-visible only — a mouse click never draws the ring or applies the focus tokens', () => {
    expect(css).not.toMatch(/button:focus[^-]/);
    expect(css).toMatch(/button:focus-visible \{\s*outline: var\(--_bw-focus\) solid var\(--ds-color-action-primary-focus\);\s*outline-offset: var\(--_bw-focus\);/);
  });
});

// button-int-4 / int-10 / a11y-2 — disabled
describe('button-int-4 / button-int-10 / button-a11y-2', () => {
  it('sets aria-disabled="true" and never the disabled attribute on the inner button (R8)', async () => {
    const el = await mount({ disabled: '' });
    expect(inner(el).getAttribute('aria-disabled')).toBe('true');
    expect(inner(el).hasAttribute('disabled')).toBe(false);
    expect((inner(el) as HTMLButtonElement).disabled).toBe(false);
  });

  it('omits aria-disabled entirely when not disabled (not "false")', async () => {
    const el = await mount();
    expect(inner(el).hasAttribute('aria-disabled')).toBe(false);
  });

  it('a disabled button stays focusable by keyboard: not tabindex=-1 and it takes focus', async () => {
    const el = await mount({ disabled: '' });
    const button = inner(el);
    expect(button.getAttribute('tabindex')).not.toBe('-1');
    button.focus();
    expect(el.shadowRoot!.activeElement).toBe(button);
  });

  it('delegates focus and never overrides createRenderRoot (R7)', () => {
    expect(DsButton.shadowRootOptions.delegatesFocus).toBe(true);
    expect(Object.prototype.hasOwnProperty.call(DsButton.prototype, 'createRenderRoot')).toBe(false);
  });

  it('applies the disabled tokens (last rule for the variant wins)', () => {
    for (const variant of VARIANTS) {
      expect(variantRule(variant, 'disabled')).toContain(tokenVar('foreground', variant, 'disabled'));
    }
  });
});

// button-int-5 / a11y-2 — loading
describe('button-int-5 / button-a11y-2', () => {
  it('sets aria-busy="true" and shows an aria-hidden spinner that is a ds-icon loader', async () => {
    const el = await mount({ loading: '' });
    expect(inner(el).getAttribute('aria-busy')).toBe('true');
    const spinner = el.shadowRoot!.querySelector('ds-icon.spinner') as DsIcon;
    expect(spinner).not.toBeNull();
    expect(spinner.getAttribute('name')).toBe('loader');
    expect(spinner.getAttribute('aria-hidden')).toBe('true');
    expect(spinner.tagName.toLowerCase()).toBe(DsIcon.tagName);
  });

  it('omits aria-busy and the spinner when not loading', async () => {
    const el = await mount();
    expect(inner(el).hasAttribute('aria-busy')).toBe(false);
    expect(el.shadowRoot!.querySelector('ds-icon')).toBeNull();
  });

  it('the spinner takes the button size and applies the loading tokens', async () => {
    const el = await mount({ loading: '', size: 'lg' });
    expect(el.shadowRoot!.querySelector('ds-icon.spinner')!.getAttribute('size')).toBe('lg');
    for (const variant of VARIANTS) expect(variantRule(variant, 'loading')).toContain(tokenVar('foreground', variant, 'loading'));
  });
});

// button-int-6 / int-7 — manual (button.ac.md): keyboard activation and the tab stop are the browser's

// button-int-8 — ds-click
describe('button-int-8', () => {
  it('dispatches ds-click once per activation, bubbling and composed, with an empty detail', async () => {
    const el = await mount();
    const seen: CustomEvent[] = [];
    document.body.addEventListener('ds-click', (e) => seen.push(e as CustomEvent));
    inner(el).click();
    expect(seen).toHaveLength(1);
    expect(seen[0].bubbles).toBe(true);
    expect(seen[0].composed).toBe(true);
    expect(seen[0].detail).toEqual({});
    expect(seen[0].target).toBe(el);
  });

  it('let the native click through so plain click listeners still work', async () => {
    const el = await mount();
    const onClick = vi.fn();
    el.addEventListener('click', onClick);
    inner(el).click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('forwards type to the inner button (default button, not submit)', async () => {
    expect(inner(await mount()).getAttribute('type')).toBe('button');
    expect(inner(await mount({ type: 'submit' })).getAttribute('type')).toBe('submit');
  });

  it('type=submit and type=reset act on the nearest ancestor form', async () => {
    const form = document.createElement('form');
    form.requestSubmit = vi.fn();
    form.reset = vi.fn();
    document.body.appendChild(form);
    const submit = document.createElement('ds-button') as DsButton;
    submit.setAttribute('type', 'submit');
    const reset = document.createElement('ds-button') as DsButton;
    reset.setAttribute('type', 'reset');
    form.append(submit, reset);
    await Promise.all([submit.updateComplete, reset.updateComplete]);
    inner(submit).click();
    inner(reset).click();
    expect(form.requestSubmit).toHaveBeenCalledTimes(1);
    expect(form.reset).toHaveBeenCalledTimes(1);
  });
});

// button-int-9 — blocked while disabled or loading
describe('button-int-9', () => {
  it.each([['disabled'], ['loading']] as const)('no ds-click, no native click on the host and no form action while %s', async (flag) => {
    const form = document.createElement('form');
    form.requestSubmit = vi.fn();
    document.body.appendChild(form);
    const el = document.createElement('ds-button') as DsButton;
    el.setAttribute('type', 'submit');
    el.setAttribute(flag, '');
    form.appendChild(el);
    await el.updateComplete;

    const onDsClick = vi.fn();
    const onClick = vi.fn();
    el.addEventListener('ds-click', onDsClick);
    el.addEventListener('click', onClick);
    document.body.addEventListener('ds-click', onDsClick);
    inner(el).click();

    expect(onDsClick).not.toHaveBeenCalled();
    expect(onClick).not.toHaveBeenCalled();
    expect(form.requestSubmit).not.toHaveBeenCalled();
  });

  it('resumes as soon as the flag is cleared', async () => {
    const el = await mount({ disabled: '' });
    const onDsClick = vi.fn();
    el.addEventListener('ds-click', onDsClick);
    inner(el).click();
    el.disabled = false;
    await el.updateComplete;
    inner(el).click();
    expect(onDsClick).toHaveBeenCalledTimes(1);
  });
});

// button-int-11 — loading swaps or prepends the spinner
describe('button-int-11', () => {
  it('with leading-icon: the spinner replaces the leading slot; label and trailing stay', async () => {
    const el = await mount({ loading: '', 'leading-icon': '', 'trailing-icon': '' });
    const root = el.shadowRoot!;
    expect(root.querySelector('ds-icon.spinner')).not.toBeNull();
    expect(root.querySelector("[part='leading']")).toBeNull();
    expect(root.querySelector("[part='label']")).not.toBeNull();
    expect(root.querySelector("[part='trailing']")).not.toBeNull();
  });

  it('without leading-icon: the spinner is prepended before the label', async () => {
    const el = await mount({ loading: '' });
    const kids = Array.from(inner(el).children).map((c) => (c.matches('ds-icon.spinner') ? 'spinner' : c.getAttribute('part')));
    expect(kids).toEqual(['spinner', 'label']);
  });
});

// button-int-12 — disabled wins over loading
describe('button-int-12', () => {
  it('both aria-disabled and aria-busy stay true in the DOM', async () => {
    const el = await mount({ disabled: '', loading: '' });
    expect(inner(el).getAttribute('aria-disabled')).toBe('true');
    expect(inner(el).getAttribute('aria-busy')).toBe('true');
  });

  it('the disabled rule comes after the loading rule, for every variant, so disabled tokens win', () => {
    for (const variant of VARIANTS) {
      expect(ruleIndex(variant, 'disabled')).toBeGreaterThan(ruleIndex(variant, 'loading'));
    }
  });

  it('precedence order in the stylesheet is default → hover → focus → active → loading → disabled', () => {
    const cascade = ['default', 'hover', 'focus', 'active', 'loading', 'disabled'] as const;
    for (const variant of VARIANTS) {
      const order = cascade.map((s) => ruleIndex(variant, s));
      expect(order).toEqual([...order].sort((a, b) => a - b));
      expect(order.every((i) => i > -1)).toBe(true);
    }
  });
});

// button-trn-1 / trn-2 — transitions
describe('button-trn-1 / button-trn-2', () => {
  it('default → hover transitions background, foreground and border with duration/fast and easing/standard', () => {
    const base = css.slice(css.indexOf('\n      button {'), css.indexOf('}', css.indexOf('\n      button {')));
    expect(base).toContain('transition-property: background-color, color, border-color');
    expect(base).toContain('transition-duration: var(--ds-duration-fast, 120ms)');
    expect(base).toContain('transition-timing-function: var(--ds-easing-standard, ease)');
  });

  it('default → active uses duration/instant (09 M19)', () => {
    expect(css).toMatch(/button:active \{\s*transition-duration: var\(--ds-duration-instant, 0ms\);/);
  });

  it('the fallbacks match the motion tokens the build emits', () => {
    expect(motionCss).toMatch(/--ds-duration-fast:\s*120ms/);
    expect(motionCss).toMatch(/--ds-duration-instant:\s*0ms/);
    expect(motionCss).toMatch(/--ds-easing-standard:\s*cubic-bezier\(0\.2, 0, 0, 1\)/);
  });

  it('spec motion[] declares exactly these two transitions', () => {
    expect(spec.motion.map((m: { to: string; duration: string; easing: string }) => [m.to, m.duration, m.easing])).toEqual([
      ['hover', 'duration/fast', 'easing/standard'],
      ['active', 'duration/instant', 'easing/standard'],
    ]);
  });
});

// button-trn-3 / button-a11y-8 — reduced motion
describe('button-trn-3 / button-a11y-8', () => {
  const reduced = motionCss.slice(motionCss.indexOf('prefers-reduced-motion: reduce'));

  it.each(['fast', 'instant', 'loop'])('duration/%s resolves to 0ms under prefers-reduced-motion (motion.css)', (name) => {
    expect(reduced).toMatch(new RegExp(`--ds-duration-${name}:\\s*0ms`));
  });

  it('the spinner is a ds-icon loader whose rotation runs on duration/loop, so it stops with no second code path (09 M12)', () => {
    const iconCss = flat(DsIcon.styles).map((s) => s.cssText).join('\n');
    expect(iconCss).toContain("[name='loader']");
    expect(iconCss).toContain('var(--ds-duration-loop, 1000ms)');
    expect(iconCss).toContain('var(--ds-easing-linear, linear)');
  });

  it('no transform-based motion and no opacity pulse is defined by the button (09 M12; 07 T-c)', () => {
    expect(css).not.toMatch(/@keyframes|animation:|transform:|opacity:/);
  });
});

// button-rsp-2 — the hit area reaches size/touch/target on tablet and mobile
describe('button-rsp-2', () => {
  it('extends the hit area with a transparent ::after in the mobile-first base, visual size untouched', () => {
    const at = css.indexOf("button::after {\n        content: '';");
    expect(at).toBeGreaterThan(-1);
    const rule = css.slice(at, css.indexOf('}', at) + 1);
    expect(rule).toMatch(/button::after\s*\{\s*content: '';\s*position: absolute;\s*inset-inline: 0;\s*inset-block: min\(0px, calc\(\(var\(--_h\) - var\(--_touch\)\) \/ 2 - var\(--_bw\)\)\);\s*\}/);
    expect(rule).not.toMatch(/background|border|outline/);
    // the rule sits at brace depth 0 (in the base, not inside any @media) -- 10 D1: mobile is the base
    const before = css.slice(0, at);
    expect(before.split('{').length - before.split('}').length).toBe(0);
  });

  it('desktop removes the extender with one min-width block, and no max-width media query exists (10 D1)', () => {
    expect(css).not.toMatch(/@media\s*\(\s*max-width/);
    const medias = [...css.matchAll(/@media\s*\(min-width:\s*(\d+)px\)\s*\{([^@]*?\n {6}\})/g)];
    const desktop = medias.filter((m) => m[1] === '1280');
    expect(desktop).toHaveLength(1);
    expect(desktop[0][2]).toMatch(/button::after\s*\{\s*content: none;\s*\}/);
    // the removal must follow the base rule, or the base would win the cascade
    expect(css.indexOf('@media (min-width: 1280px)')).toBeGreaterThan(css.indexOf("button::after {\n        content: '';"));
  });

  it('the breakpoint is the Layout-mode boundary the token build uses; the target is size/touch/target', () => {
    expect(readNumber('ds-layout-breakpoint-desktop')).toBe(1280);
    expect(css).toContain('@media (min-width: 1280px)');
    expect(css).toContain('--_touch: calc(var(--ds-size-touch-target, 44) * 1px)');
    expect(readNumber('ds-size-touch-target')).toBe(44);
  });
});

// button-cnt-1 — manual (button.ac.md): overflow needs a layout engine; the wrapping rules are asserted here
describe('button-cnt-1 (wiring)', () => {
  it('lets a long label wrap, even an unbreakable one, and never wider than its container', () => {
    const label = css.slice(css.indexOf("[part='label'] {"), css.indexOf('}', css.indexOf("[part='label'] {")));
    expect(label).toContain('min-width: 0');
    expect(label).toContain('overflow-wrap: anywhere');
    expect(css).toMatch(/:host \{[^}]*max-width: 100%/);
    expect(css).toMatch(/\n      button \{[^}]*max-width: 100%/);
  });
});

// button-a11y-1 — role and accessible name
describe('button-a11y-1', () => {
  it('is a native <button> with no role attribute, named by its label', async () => {
    const el = await mount({}, 'Save changes');
    const button = inner(el);
    expect(button.tagName).toBe('BUTTON');
    expect(button.hasAttribute('role')).toBe(false);
    expect(el.textContent).toBe('Save changes');
    expect(el.shadowRoot!.querySelector("[part='label'] > slot")).not.toBeNull();
  });
});

// button-a11y-3 — contrast, every variant × state, both modes
describe('button-a11y-3', () => {
  const page = (mode: 'light' | 'dark'): RGB => parseHex(readColor('ds-color-background-default', mode)).rgb;

  // `disabled` is exempt (SC 1.4.3 / 1.4.11 exclude inactive components) — button-a11y-3 says "every state except disabled".
  const cells = VARIANTS.flatMap((variant) => (['light', 'dark'] as const).flatMap((mode) => STATES.filter((s) => s !== 'disabled').map((state) => ({ variant, mode, state }))));

  it.each(cells)('$variant · $state · $mode: label ≥ 4.5:1 on its fill; a visible border ≥ 3:1', ({ variant, mode, state }) => {
    const bg = over(readColor(tokenVar('background', variant, state).slice(2), mode), page(mode));
    const fg = over(readColor(tokenVar('foreground', variant, state).slice(2), mode), bg);
    expect(contrast(fg, bg), `label on fill`).toBeGreaterThanOrEqual(4.5);

    const border = readColor(tokenVar('border', variant, state).slice(2), mode);
    if (parseHex(border).a > 0) {
      expect(contrast(over(border, page(mode)), page(mode)), 'border on page').toBeGreaterThanOrEqual(3);
    }
  });

  it('the colours actually change between light and dark (guards a component-tier alias frozen at its light value)', () => {
    for (const variant of VARIANTS) {
      const name = tokenVar('background', variant, 'default').slice(2);
      if (variant === 'ghost' || variant === 'outline') continue; // transparent in both modes by design (modeInvariant)
      expect(readColor(name, 'dark')).not.toBe(readColor(name, 'light'));
    }
  });
});

// button-a11y-4 — focus ring contrast
describe('button-a11y-4', () => {
  it.each(['light', 'dark'] as const)('the ring (color/action/primary/focus) is ≥ 3:1 against background/default in %s', (mode) => {
    const page = parseHex(readColor('ds-color-background-default', mode)).rgb;
    const ring = parseHex(readColor('ds-color-action-primary-focus', mode)).rgb;
    expect(contrast(ring, page)).toBeGreaterThanOrEqual(3);
  });

  it('is size/border/focus wide with a gap of the same width (F13a double ring)', () => {
    expect(readNumber('ds-size-border-focus')).toBe(3);
    expect(css).toContain('outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus)');
    expect(css).toContain('outline-offset: var(--_bw-focus)');
    expect(css).toContain('--_bw-focus: calc(var(--ds-size-border-focus, 3) * 1px)');
  });

  it('the ring is drawn while loading and while disabled too (focus survives, R8)', () => {
    expect(css).not.toMatch(/aria-(disabled|busy)[^{]*\{[^}]*outline: none/);
  });
});

// button-a11y-5 — target size
describe('button-a11y-5', () => {
  it.each(SIZES)('size %s has a visual height of at least 24 px (SC 2.5.8)', (size) => {
    expect(readNumber(`ds-size-component-${size}`)).toBeGreaterThanOrEqual(24);
  });
});

// button-a11y-7 — zero axe violations
describe('button-a11y-7', () => {
  const cases: Array<[string, Record<string, string>, string]> = [
    ['default', {}, 'Save changes'],
    ['every variant: secondary', { variant: 'secondary' }, 'Save changes'],
    ['every variant: outline', { variant: 'outline' }, 'Save changes'],
    ['every variant: ghost', { variant: 'ghost' }, 'Save changes'],
    ['every variant: danger', { variant: 'danger' }, 'Delete'],
    ['disabled', { disabled: '' }, 'Save changes'],
    ['loading', { loading: '' }, 'Save changes'],
    ['disabled and loading', { disabled: '', loading: '' }, 'Save changes'],
    ['leading icon', { 'leading-icon': '' }, '<ds-icon slot="leading" name="plus"></ds-icon>Add item'],
    ['both icons', { 'leading-icon': '', 'trailing-icon': '' }, '<ds-icon slot="leading" name="plus"></ds-icon>Add item<ds-icon slot="trailing" name="arrow-right"></ds-icon>'],
    ['full width', { 'full-width': '' }, 'Save changes'],
    ['icon only with aria-label', { 'leading-icon': '', 'aria-label': 'Add item' }, '<ds-icon slot="leading" name="plus"></ds-icon>'],
  ];

  it.each(['light', 'dark'] as const)('reports zero axe violations for every configuration in %s mode', async (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    // Landmark wrapper: axe's page-level `region` rule is about the harness page, not the component.
    const main = document.createElement('main');
    document.body.appendChild(main);
    for (const [name, attrs, content] of cases) {
      const el = document.createElement('ds-button') as DsButton;
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      el.innerHTML = content;
      main.appendChild(el);
      await el.updateComplete;
      // no layout engine here, so color-contrast is off; button-a11y-3 asserts contrast from the tokens instead
      const results = await axe.run(main, { rules: { 'color-contrast': { enabled: false } } });
      expect(results.violations, `axe violations for "${name}" in ${theme}`).toEqual([]);
      el.remove();
    }
  });
});

// button-cnt-2 — an icon with no label needs an aria-label
describe('button-cnt-2', () => {
  it('warns once, in dev, when an icon is set with no label and no aria-label', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = await mount({ 'leading-icon': '' }, '<ds-icon slot="leading" name="plus"></ds-icon>');
    expect(warn).toHaveBeenCalledTimes(1);
    expect(String(warn.mock.calls[0][0])).toContain('aria-label');
    el.disabled = true;
    await el.updateComplete;
    expect(warn).toHaveBeenCalledTimes(1);
  });

  it('does not warn with a label, or with an aria-label, and mirrors the aria-label onto the inner button', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await mount({ 'leading-icon': '' }, '<ds-icon slot="leading" name="plus"></ds-icon>Add item');
    const named = await mount({ 'leading-icon': '', 'aria-label': 'Add item' }, '<ds-icon slot="leading" name="plus"></ds-icon>');
    expect(warn).not.toHaveBeenCalled();
    expect(inner(named).getAttribute('aria-label')).toBe('Add item');
  });

  it('does not warn when a name comes from outside through ariaLabelledByElements (a tooltip with purpose="label")', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const name = document.createElement('span');
    document.body.appendChild(name);
    const el = document.createElement('ds-button') as DsButton;
    el.setAttribute('leading-icon', '');
    el.innerHTML = '<ds-icon slot="leading" name="plus"></ds-icon>';
    el.ariaLabelledByElements = [name];
    document.body.appendChild(el);
    await el.updateComplete;
    expect(warn).not.toHaveBeenCalled();
  });

  it('does not warn for a plain text button', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await mount();
    expect(warn).not.toHaveBeenCalled();
  });
});

// button-cmp-1 — public parts are addressable
describe('button-cmp-1', () => {
  it('exposes root and label as ::part names and leading and trailing as named slots', async () => {
    const el = await mount({ 'leading-icon': '', 'trailing-icon': '' });
    const root = el.shadowRoot!;
    expect(root.querySelector("button[part='root']")).not.toBeNull();
    expect(root.querySelector("[part='label']")).not.toBeNull();
    expect(root.querySelector("[part='leading'] > slot[name='leading']")).not.toBeNull();
    expect(root.querySelector("[part='trailing'] > slot[name='trailing']")).not.toBeNull();
  });

  it('keeps the spinner internal: it is never a part, and exists only while loading', async () => {
    const el = await mount({ loading: '' });
    expect(el.shadowRoot!.querySelector("[part~='spinner']")).toBeNull();
    expect(el.shadowRoot!.querySelector('ds-icon.spinner')).not.toBeNull();
  });

  it('the public parts match button.spec.json parts[]', () => {
    const pub = spec.parts.filter((p: { public: boolean }) => p.public).map((p: { name: string }) => p.name);
    expect(pub).toEqual(['root', 'label', 'leading', 'trailing']);
    expect(spec.parts.find((p: { name: string }) => p.name === 'spinner').public).toBe(false);
  });
});

// button-cmp-2 — a native button with slots
describe('button-cmp-2', () => {
  it('renders <button part=root> with the label in the default slot and the icon slots revealed by their booleans', async () => {
    const el = await mount({ 'leading-icon': '', 'trailing-icon': '' }, '<ds-icon slot="leading" name="plus"></ds-icon>Next<ds-icon slot="trailing" name="arrow-right"></ds-icon>');
    const kids = Array.from(inner(el).children).map((c) => c.getAttribute('part'));
    expect(kids).toEqual(['leading', 'label', 'trailing']);
    const labelSlot = el.shadowRoot!.querySelector("[part='label'] > slot") as HTMLSlotElement;
    expect(labelSlot.hasAttribute('name')).toBe(false);
  });
});

// button-cmp-2 (icon colour) — every icon in the button takes the label's colour, not icon/foreground/default.
// ds-icon colours itself with --ds-icon-foreground-default, which tokens.css defines on :root, so a slotted
// icon only reaches currentColor if ds-button resets the property on the slot wrappers. Figma binds every
// glyph to button/foreground/<variant>/<state>.
// happy-dom inherits a slotted node from its light-DOM parent, not from its slot (the flat tree the browser
// uses), so it cannot show the wrapper's reset reaching a slotted icon: that is asserted in Chromium
// (verify-button-browser.mjs, section 2b, every variant × state × mode). Here: the spinner, which lives in the
// button's own shadow tree and so does resolve, and the wiring of the rule that covers the slot wrappers.
describe('button-cmp-2 (icon colour)', () => {
  it('the premise holds: tokens.css defines icon/foreground/default on :root, so an unreset ds-icon would not follow the label', () => {
    expect(block('light')).toMatch(/--ds-icon-foreground-default:/);
  });

  it.each(VARIANTS)('%s · loading: the spinner computes to the button foreground, not the icon token', async (variant) => {
    const sheet = document.createElement('style');
    sheet.textContent = tokensCss;
    document.head.appendChild(sheet);
    try {
      const el = await mount({ variant, loading: '' }, 'Save');
      const spinner = el.shadowRoot!.querySelector('ds-icon.spinner')!;
      const resolve = (node: Element): string => {
        const c = getComputedStyle(node).color;
        return c.toLowerCase() === 'currentcolor' ? resolve(node.parentElement ?? (node.getRootNode() as ShadowRoot).host) : c;
      };
      expect(resolve(spinner)).toBe(getComputedStyle(inner(el)).color);
    } finally {
      sheet.remove();
    }
  });

  it('resets the icon token to currentColor on both slot wrappers and the spinner, in one rule', () => {
    const rule = css.match(/\[part='leading'\],\s*\[part='trailing'\],\s*ds-icon\.spinner\s*\{([^}]*)\}/);
    expect(rule, 'one rule covering leading, trailing and the spinner').not.toBeNull();
    expect(rule![1]).toContain('--ds-icon-foreground-default: currentColor');
  });
});

// button-cmp-3 — states are CSS, not a prop
describe('button-cmp-3', () => {
  it('has no state property or attribute, and hover, active and focus are pseudo-class rules on the inner button', async () => {
    const el = await mount();
    expect('state' in el).toBe(false);
    for (const pseudo of [':hover', ':active', ':focus-visible']) {
      expect(css).toContain(`button${pseudo}`);
    }
  });
});

// button-cmp-4 — loading keeps the label
describe('button-cmp-4', () => {
  it('keeps the label rendered while aria-busy is set and the leading slot is swapped for the spinner', async () => {
    const el = await mount({ loading: '', 'leading-icon': '' });
    expect(inner(el).getAttribute('aria-busy')).toBe('true');
    expect(el.shadowRoot!.querySelector("[part='label'] > slot")).not.toBeNull();
    expect(el.shadowRoot!.querySelector("[part='leading']")).toBeNull();
  });
});

// button-cmp-4 / button-qa-2 — loading keeps the width. Layout is the browser's job (the measured widths
// are in button.qa.md and apps/storybook/scripts/verify-button-browser.mjs); this asserts the wiring.
describe('button-cmp-4 (width)', () => {
  const selector = ":host(:not([leading-icon])) button:not([aria-busy='true']) [part='label']";
  const rule = (): string => css.slice(css.indexOf(`${selector} {`), css.indexOf('}', css.indexOf(`${selector} {`)));

  it('reserves the spinner box on an idle button with no leading icon, and nowhere else', () => {
    expect(css).toContain(`${selector} {`);
    // Not with a leading icon (the spinner takes that slot's box) and not while busy (the spinner is there).
    expect(selector).toContain(':not([leading-icon])');
    expect(selector).toContain(":not([aria-busy='true'])");
  });

  it('derives the reserved amount from the spinner box and the flex gap, split across both label sides', () => {
    expect(rule()).toContain('margin-inline: calc((var(--_ico) + var(--_gap)) / 2)');
    expect(rule()).not.toMatch(/\d+(\.\d+)?px/);
  });

  it('the spinner is rendered at size/icon/<size>, the same --_ico the reservation reads', async () => {
    const el = await mount({ loading: '', size: 'lg' });
    expect(el.shadowRoot!.querySelector('ds-icon.spinner')?.getAttribute('size')).toBe('lg');
    expect(css).toContain('--_ico-lg: calc(var(--ds-size-icon-lg, 24) * 1px)');
  });
});

// button-cmp-5 — disabled behaviour
describe('button-cmp-5', () => {
  it('keeps keyboard focus, blocks activation and shows the disabled foreground', async () => {
    const el = await mount({ disabled: '' });
    const onDsClick = vi.fn();
    el.addEventListener('ds-click', onDsClick);
    inner(el).focus();
    inner(el).click();
    expect(el.shadowRoot!.activeElement).toBe(inner(el));
    expect(onDsClick).not.toHaveBeenCalled();
    for (const variant of VARIANTS) expect(variantRule(variant, 'disabled')).toContain(`--_fg: var(${tokenVar('foreground', variant, 'disabled')})`);
  });
});

