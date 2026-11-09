/**
 * switch.test.ts — switch.ac.md turned into tests, one `describe` per testable criterion id (AC2).
 *
 * happy-dom renders shadow DOM and computes attributes, events and focus, but has no layout or paint engine, no
 * accessibility tree, does not resolve `:hover` / `:focus-visible` / `:has()` / `@media`, and has no ElementInternals.
 * So, like input.test.ts, the styling criteria are asserted against the real wiring (the token references baked into
 * `static styles`, cross-checked against packages/tokens/dist/tokens.css and switch.spec.json) and ElementInternals is
 * a small stub that records what the component sends it. Computed styles, the real ring, the accessibility tree, real
 * keys, form submission and the hit area are the browser's job: apps/storybook/scripts/verify-switch-browser.mjs.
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
import { DsSwitch } from './ds-switch.js';

// process.cwd() is this package's root (packages/core) under vitest.
const tokensCss = readFileSync(resolve(process.cwd(), '../tokens/dist/tokens.css'), 'utf8');
const motionCss = readFileSync(resolve(process.cwd(), '../tokens/dist/motion.css'), 'utf8');
const spec = JSON.parse(readFileSync(resolve(process.cwd(), 'src/switch/switch.spec.json'), 'utf8'));

const flat = (styles: unknown): CSSResult[] => [styles].flat(Infinity) as CSSResult[];
const css = flat(DsSwitch.styles).map((s) => s.cssText).join('\n');

/** The declaration block of `selector { … }`. Throws when the rule does not exist. */
function rule(selector: string): string {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`no rule for ${selector}`);
  return css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start));
}
const ruleIndex = (selector: string): number => css.indexOf(`${selector} {`);


/** `:root` for light; the dark block alone for dark (a light island block follows it in the file). */
function block(mode: 'light' | 'dark'): string {
  const i = tokensCss.indexOf('[data-theme="dark"]');
  if (mode === 'light') return tokensCss.slice(0, i);
  const end = tokensCss.indexOf('[data-theme="light"]', i);
  return tokensCss.slice(i, end === -1 ? undefined : end);
}
function readColor(name: string, mode: 'light' | 'dark'): string {
  const pattern = new RegExp(`--${name}:\\s*(#[0-9a-f]{6,8})\\b`, 'i');
  const m = block(mode).match(pattern) ?? (mode === 'dark' ? block('light').match(pattern) : null);
  if (!m) throw new Error(`token --${name} not found for ${mode} in tokens.css`);
  return m[1]!;
}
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

async function mount(attrs: Record<string, string> = {}, props: Partial<DsSwitch> = {}, content = ''): Promise<DsSwitch> {
  const el = document.createElement('ds-switch') as DsSwitch;
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  Object.assign(el, props);
  el.innerHTML = content;
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}
const inner = (el: DsSwitch): HTMLInputElement => el.shadowRoot!.querySelector('input')!;
const root = (el: DsSwitch): HTMLLabelElement => el.shadowRoot!.querySelector('label.root')!;
const thumb = (el: DsSwitch): Element | null => el.shadowRoot!.querySelector('.thumb');
const internals = (el: DsSwitch): InternalsRecord => internalsOf.get(el)!;
function listen(el: DsSwitch, name: string): Array<CustomEvent> {
  const seen: CustomEvent[] = [];
  el.addEventListener(name, (e) => seen.push(e as CustomEvent));
  return seen;
}

afterEach(() => {
  document.body.innerHTML = '';
  vi.restoreAllMocks();
});


// switch-bld-1 — every matrix cell comes from a component token
describe('switch-bld-1', () => {
  const wired: Array<[string, string, string]> = [
    ['.root', '--_bg', 'switch-track-off'],
    ['.root', '--_th', 'switch-thumb-default'],
    ['.root', '--_lbl', 'switch-label-foreground'],
    ['.root', '--_dsc', 'switch-description-foreground'],
    ['.root:hover:not(.is-disabled)', '--_bg', 'switch-track-off-hover'],
    ['.root.is-on', '--_bg', 'switch-track-on'],
    ['.root.is-on:hover:not(.is-disabled)', '--_bg', 'switch-track-on-hover'],
    ['.root.is-disabled', '--_bg', 'switch-track-disabled'],
    ['.root.is-disabled', '--_th', 'switch-thumb-disabled'],
    ['.root.is-disabled', '--_lbl', 'switch-label-disabled'],
    ['.root.is-disabled', '--_dsc', 'switch-label-disabled'],
    ['.root.is-disabled.is-on', '--_bg', 'switch-track-on-disabled'],
  ];
  it.each(wired)('%s sets %s from --ds-%s', (selector, prop, token) => {
    expect(rule(selector)).toContain(`${prop}: var(--ds-${token})`);
  });
  it('every component token in the spec exists in tokens.css, as the CSS variable the styles use', () => {
    const own = (spec.tokens as Array<{ path: string; tier: string }>).filter((t) => t.tier === 'component' && t.path.startsWith('switch/'));
    expect(own.length).toBeGreaterThan(0);
    for (const t of own) expect(tokensCss, t.path).toContain(`--ds-${t.path.replaceAll('/', '-')}:`);
  });
  it('the state rules follow the precedence in source order: default, hover, on, on hover, disabled', () => {
    const order = ['.root:hover:not(.is-disabled)', '.root.is-on', '.root.is-on:hover:not(.is-disabled)', '.root.is-disabled', '.root.is-disabled.is-on'].map(ruleIndex);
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

// switch-bld-2 — geometry
describe('switch-bld-2', () => {
  it('the track and the thumb come from the switch geometry tokens, md and sm, and the track is round', () => {
    expect(css).toContain('--_track-w-md: calc(var(--ds-switch-track-width-md, 40) * 1px)');
    expect(css).toContain('--_track-h-md: calc(var(--ds-switch-track-height-md, 24) * 1px)');
    expect(css).toContain('--_thumb-md: calc(var(--ds-switch-thumb-size-md, 20) * 1px)');
    expect(css).toContain('--_track-w-sm: calc(var(--ds-switch-track-width-sm, 32) * 1px)');
    expect(css).toContain('--_track-h-sm: calc(var(--ds-switch-track-height-sm, 20) * 1px)');
    expect(css).toContain('--_thumb-sm: calc(var(--ds-switch-thumb-size-sm, 16) * 1px)');
    expect(css).toContain('--_inset: calc(var(--ds-switch-thumb-inset, 2) * 1px)');
    expect(css).toContain('--_rad: calc(var(--ds-radius-full, 9999) * 1px)');
    expect(rule(':host([size=\'sm\'])')).toContain('--_track-w: var(--_track-w-sm)');
    expect(rule(':host([size=\'sm\'])')).toContain('--_thumb: var(--_thumb-sm)');
    expect(rule('.track')).toContain('border-radius: var(--_rad)');
  });
  it('the geometry tokens are the Figma numbers: 40 by 24 with a 20 thumb, 32 by 20 with a 16 thumb, 2 inside', () => {
    for (const [name, value] of [['track-width-md', 40], ['track-height-md', 24], ['thumb-size-md', 20], ['track-width-sm', 32], ['track-height-sm', 20], ['thumb-size-sm', 16], ['thumb-inset', 2]] as const) {
      expect(tokensCss, name).toMatch(new RegExp(`--ds-switch-${name}:\\s*${value}\\s*;`));
    }
  });
  it('the thumb sits at the inset when off and at the far end when on, on the inline axis', () => {
    expect(rule('.thumb')).toContain('inset-inline-start: var(--_inset)');
    expect(rule('.root.is-on .thumb')).toContain('inset-inline-start: calc(var(--_track-w) - var(--_thumb) - var(--_inset))');
  });
  it('the gap to the text is spacing/inline/md (12), as the Figma layout binds it', () => {
    expect(css).toContain('--_gap: calc(var(--ds-spacing-inline-md, 12) * 1px)');
    expect(rule('.root')).toContain('gap: var(--_gap)');
  });
  it('the label-to-description gap is spacing/stack/2xs (2)', () => {
    expect(css).toContain('--_gap-t: calc(var(--ds-spacing-stack-2xs, 2) * 1px)');
    expect(css).toMatch(/\n    \.text \{[^}]*gap: var\(--_gap-t\);/);
    expect(tokensCss).toMatch(/--ds-spacing-stack-2xs:\s*2\s*;/);
  });
});

describe('switch-bld-3', () => {
  it('the label is typography/body/md and body/sm at sm; the description is body/sm', () => {
    expect(css).toContain('--_fs: calc(var(--ds-typography-size-body-md) / 16 * 1rem)');
    expect(rule(':host([size=\'sm\'])')).toContain('--_fs: calc(var(--ds-typography-size-body-sm) / 16 * 1rem)');
    const description = css.slice(css.indexOf('whatever the size */'));
    expect(description).toContain('font-size: calc(var(--ds-typography-size-body-sm) / 16 * 1rem)');
  });
});

describe('switch-bld-4', () => {
  it('the control slot never shrinks, and the row aligns to the top', () => {
    expect(rule('.control')).toContain('flex: none');
    expect(rule('.root')).toContain('align-items: flex-start');
  });
});

describe('switch-bld-5', () => {
  it('defaults: md, off, not disabled, label at the end, value "on"', async () => {
    const el = await mount();
    expect([el.size, el.checked, el.disabled, el.labelPosition, el.value, el.hideLabel]).toEqual(['md', false, false, 'end', 'on', false]);
  });
  it('the native control is a checkbox with role=switch inside the label, and the host carries no role or aria attribute', async () => {
    const el = await mount({}, { label: 'Dark mode' });
    expect(inner(el).type).toBe('checkbox');
    expect(inner(el).getAttribute('role')).toBe('switch');
    expect(root(el).contains(inner(el))).toBe(true);
    expect(el.hasAttribute('role')).toBe(false);
    expect([...el.attributes].filter((a) => a.name.startsWith('aria-'))).toEqual([]);
  });
});

describe('switch-bld-6', () => {
  it('label-position start puts the label first, the switch at the far end, and the row fills its container', async () => {
    const el = await mount({ 'label-position': 'start' }, { label: 'Dark mode' });
    expect(root(el).classList.contains('is-start')).toBe(true);
    expect(el.getAttribute('label-position')).toBe('start');
    expect(rule(':host([label-position=\'start\'])')).toContain('inline-size: 100%');
    expect(rule('.root.is-start')).toContain('justify-content: space-between');
    expect(rule('.root.is-start .text')).toContain('order: -1');
    const end = await mount({}, { label: 'Dark mode' });
    expect(root(end).classList.contains('is-start')).toBe(false);
  });
});

describe('switch-int-1', () => {
  it('clicking the track or the label toggles it and fires ds-change once each', async () => {
    const el = await mount({}, { label: 'Dark mode' });
    const seen = listen(el, 'ds-change');
    inner(el).click();
    await el.updateComplete;
    expect(el.checked).toBe(true);
    expect(seen).toHaveLength(1);
    el.shadowRoot!.querySelector<HTMLElement>('.label')!.click();
    await el.updateComplete;
    expect(el.checked).toBe(false);
    expect(seen).toHaveLength(2);
  });
});

describe('switch-int-2', () => {
  it('Enter toggles it, is cancelled so it never submits a form from here, and Space is the platform\'s', async () => {
    const el = await mount({}, { label: 'Dark mode' });
    const seen = listen(el, 'ds-change');
    const enter = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true, composed: true });
    inner(el).dispatchEvent(enter);
    await el.updateComplete;
    expect(enter.defaultPrevented).toBe(true);
    expect(el.checked).toBe(true);
    expect(seen).toHaveLength(1);
    const other = new KeyboardEvent('keydown', { key: 'a', bubbles: true, cancelable: true, composed: true });
    inner(el).dispatchEvent(other);
    expect(other.defaultPrevented).toBe(false);
  });
  it('Enter on a disabled switch does nothing', async () => {
    const el = await mount({}, { label: 'Dark mode', disabled: true });
    inner(el).dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true, composed: true }));
    await el.updateComplete;
    expect(el.checked).toBe(false);
  });
});

describe('switch-qa fixes', () => {
  it('switch-qa-1: aria-label given as an attribute is mirrored onto the input and taken off the host', async () => {
    const el = await mount({ 'hide-label': '', 'aria-label': 'Sound effects', 'aria-description': 'Plays on every tap' });
    expect(el.ariaLabel).toBe('Sound effects');
    expect(inner(el).getAttribute('aria-label')).toBe('Sound effects');
    expect(inner(el).getAttribute('aria-description')).toBe('Plays on every tap');
    expect(el.hasAttribute('aria-label')).toBe(false);
    expect(el.hasAttribute('aria-description')).toBe(false);
  });
  it('removing the aria-label attribute clears the name again, as a framework dropping the prop means', async () => {
    const el = await mount({ 'hide-label': '', 'aria-label': 'Sound effects' });
    expect(el.ariaLabel).toBe('Sound effects');
    el.removeAttribute('aria-label');
    await el.updateComplete;
    expect(el.ariaLabel).toBeNull();
    expect(inner(el).hasAttribute('aria-label')).toBe(false);
  });
  it('switch-qa-2: a held Enter toggles once, not on every key repeat', async () => {
    const el = await mount({}, { label: 'Dark mode' });
    const seen = listen(el, 'ds-change');
    for (const repeat of [false, true, true, true]) inner(el).dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', repeat, bubbles: true, cancelable: true, composed: true }));
    await el.updateComplete;
    expect(seen).toHaveLength(1);
    expect(el.checked).toBe(true);
  });
  it('switch-qa-4: Enter with Ctrl, Cmd, Alt or Shift does nothing', async () => {
    const el = await mount({}, { label: 'Dark mode' });
    for (const mod of ['ctrlKey', 'metaKey', 'altKey', 'shiftKey']) {
      const e = new KeyboardEvent('keydown', { key: 'Enter', [mod]: true, bubbles: true, cancelable: true, composed: true });
      inner(el).dispatchEvent(e);
      expect(e.defaultPrevented, mod).toBe(false);
    }
    expect(el.checked).toBe(false);
  });
  it('switch-qa-3: the form state is on or off, so a history Back keeps a switch turned off off, and an on one on', async () => {
    const el = await mount({ checked: '' }, { label: 'Dark mode' });
    el.formStateRestoreCallback('off');
    expect(el.checked).toBe(false);
    el.formStateRestoreCallback('on');
    expect(el.checked).toBe(true);
  });
});

describe('switch-int-3', () => {
  it('ds-change carries { checked } and bubbles and is composed; the native change does not leave', async () => {
    const el = await mount({}, { label: 'Dark mode' });
    const seen = listen(el, 'ds-change');
    const native: Event[] = [];
    document.body.addEventListener('change', (e) => native.push(e));
    inner(el).click();
    expect(seen[0]!.detail).toEqual({ checked: true });
    expect(seen[0]!.bubbles && seen[0]!.composed).toBe(true);
    expect(native).toHaveLength(0);
  });
});

describe('switch-int-4', () => {
  it('disabled renders aria-disabled and not the native attribute, ignores activation without an event, and keeps focus', async () => {
    const el = await mount({}, { label: 'Dark mode', disabled: true });
    const seen = listen(el, 'ds-change');
    expect(inner(el).getAttribute('aria-disabled')).toBe('true');
    expect(inner(el).hasAttribute('disabled')).toBe(false);
    inner(el).click();
    await el.updateComplete;
    expect(el.checked).toBe(false);
    expect(seen).toHaveLength(0);
    el.focus();
    expect(el.shadowRoot!.activeElement).toBe(inner(el));
  });
});

describe('switch-int-5', () => {
  it('an on switch submits its value; an off and a disabled one submit nothing', async () => {
    const el = await mount({ name: 'dark', value: 'yes' }, { label: 'Dark mode' });
    expect(internals(el).value).toBe(null);
    inner(el).click();
    await el.updateComplete;
    expect(internals(el).value).toBe('yes');
    el.disabled = true;
    await el.updateComplete;
    expect(internals(el).value).toBe(null);
  });
  it('a form reset goes back to the attributes as written', async () => {
    const el = await mount({ checked: '' }, { label: 'Dark mode' });
    inner(el).click();
    await el.updateComplete;
    expect(el.checked).toBe(false);
    el.formResetCallback();
    await el.updateComplete;
    expect(el.checked).toBe(true);
  });
});

describe('switch-int-6', () => {
  it('hide-label hides the visible label and warns once when there is no aria-label; with one, no warning', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = await mount({ 'hide-label': '' }, { label: 'Dark mode' });
    expect(el.shadowRoot!.querySelector<HTMLElement>('.label')!.hidden).toBe(true);
    el.requestUpdate();
    await el.updateComplete;
    expect(warn).toHaveBeenCalledTimes(1);
    const named = await mount({ 'hide-label': '' }, { ariaLabel: 'Dark mode' });
    expect(inner(named).getAttribute('aria-label')).toBe('Dark mode');
    expect(inner(named).hasAttribute('aria-labelledby')).toBe(false);
    expect(warn).toHaveBeenCalledTimes(1);
  });
});

describe('switch-int-7', () => {
  it('the name is the label alone and the description is the description', async () => {
    const el = await mount({}, { label: 'Dark mode', description: 'Applies to this device only.' });
    const label = el.shadowRoot!.getElementById(inner(el).getAttribute('aria-labelledby')!)!;
    expect(label.textContent).toContain('Dark mode');
    expect(label.textContent).not.toContain('Applies');
    expect(inner(el).getAttribute('aria-describedby')).toBe('description');
    const none = await mount({}, { label: 'Dark mode' });
    expect(inner(none).hasAttribute('aria-describedby')).toBe(false);
  });
  it('an aria-description set by a field is mirrored', async () => {
    const el = await mount({}, { label: 'Dark mode', ariaDescription: 'Saved on this device' });
    expect(inner(el).getAttribute('aria-description')).toBe('Saved on this device');
  });
});

describe('switch-int-8', () => {
  it('checked set from code moves the thumb, follows into the form value and fires no event', async () => {
    const el = await mount({}, { label: 'Dark mode' });
    const seen = listen(el, 'ds-change');
    el.checked = true;
    await el.updateComplete;
    expect(root(el).classList.contains('is-on')).toBe(true);
    expect(inner(el).checked).toBe(true);
    expect(internals(el).value).toBe('on');
    expect(thumb(el)).not.toBeNull();
    expect(seen).toHaveLength(0);
  });
});

describe('switch-trn-1', () => {
  it('the thumb slides and the track changes colour over duration/fast with easing/standard, and nothing else moves', () => {
    for (const selector of ['.track', '.thumb']) {
      const block = rule(selector);
      expect(block).toContain('transition-duration: var(--ds-duration-fast, 120ms)');
      expect(block).toContain('transition-timing-function: var(--ds-easing-standard, ease)');
    }
    expect(rule('.thumb')).toContain('transition-property: inset-inline-start, background-color');
    expect(rule('.track')).toContain('transition-property: background-color');
    expect(css).not.toContain('animation');
  });
  it('duration/fast resolves to 0ms under prefers-reduced-motion (motion.css)', () => {
    expect(motionCss.slice(motionCss.indexOf('prefers-reduced-motion: reduce'))).toMatch(/--ds-duration-fast:\s*0ms/);
  });
});

describe('switch-trn-2', () => {
  it('the thumb moves on the inline axis, so right-to-left puts off at the right end and on at the left', () => {
    expect(rule('.thumb')).toContain('inset-inline-start');
    expect(css).not.toMatch(/\bleft:|\bright:|translateX/);
  });
});

describe('switch-rsp-1', () => {
  it('below 1280 px a transparent extender takes the row to size/touch/target; desktop removes it', () => {
    expect(css).toContain('--_touch: calc(var(--ds-size-touch-target, 44) * 1px)');
    expect(rule('.root::after')).toContain('inset-block: min(0px, calc((100% - var(--_touch)) / 2))');
    expect(css).toMatch(/@media \(min-width: 1280px\)\s*\{\s*\.root::after\s*\{\s*content: none;/);
  });
});

describe('switch-rsp-2', () => {
  it('the host hugs its content but never exceeds its container, and a long word wraps', () => {
    expect(rule(':host')).toContain('inline-size: fit-content');
    expect(rule(':host')).toContain('max-inline-size: 100%');
    expect(rule('.label,\n    .description')).toContain('overflow-wrap: anywhere');
    expect(css).toMatch(/\n    \.text \{\s*display: flex;\s*flex-direction: column;\s*gap: var\(--_gap-t\);\s*min-width: 0;/);
  });
});

describe('switch-a11y-1', () => {
  it('one native switch, named by the label, with no ARIA on the host', async () => {
    const el = await mount({}, { label: 'Dark mode' });
    expect(el.shadowRoot!.querySelectorAll('input')).toHaveLength(1);
    expect(root(el).tagName).toBe('LABEL');
    expect(inner(el).getAttribute('role')).toBe('switch');
    expect(el.hasAttribute('role')).toBe(false);
  });
});

describe('switch-a11y-2', () => {
  it('keyboard focus draws the double ring around the track only, in color/action/primary/focus', () => {
    const ring = rule('.root:has(input:focus-visible) .track');
    expect(ring).toContain('outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus)');
    expect(ring).toContain('outline-offset: var(--_bw-focus)');
  });
  it('focus is delegated to the native input (R7), and focus() before the first render waits for it', async () => {
    expect(DsSwitch.shadowRootOptions.delegatesFocus).toBe(true);
    const el = document.createElement('ds-switch') as DsSwitch;
    el.label = 'Dark mode';
    document.body.appendChild(el);
    el.focus();
    await el.updateComplete;
    await Promise.resolve();
    expect(el.shadowRoot!.activeElement).toBe(inner(el));
  });
});

describe('switch-a11y-3', () => {
  it.each(['light', 'dark'] as const)('the off track is at least 3:1 against the page in %s, and the thumb against the off and the on track', (mode) => {
    expect(ratio('ds-color-border-default', 'ds-color-background-default', mode)).toBeGreaterThanOrEqual(3);
    expect(ratio('ds-color-foreground-inverse', 'ds-color-border-default', mode)).toBeGreaterThanOrEqual(3);
    expect(ratio('ds-color-foreground-inverse', 'ds-color-action-primary-default', mode)).toBeGreaterThanOrEqual(3);
  });
  it('switch/track/off is the alias of color/border/default in the tokens', () => {
    expect(spec.tokens.find((t: { path: string }) => t.path === 'switch/track/off').aliasOf).toBe('color/border/default');
  });
});

describe('switch-a11y-4', () => {
  it('a label-less switch keeps its track as the target: 40 by 24 and 32 by 20', async () => {
    const el = await mount({ 'hide-label': '' }, { ariaLabel: 'Dark mode' });
    expect(root(el).classList.contains('no-label')).toBe(true);
    expect(rule('.control')).toContain('block-size: max(var(--_lh), var(--_track-h))');
    expect(rule('.control')).toContain('inline-size: var(--_track-w)');
  });
});

describe('switch-a11y-5', () => {
  it('axe finds nothing on labelled, on, disabled, described, label-start and hidden-label switches', async () => {
    const wrapper = document.createElement('div');
    document.body.appendChild(wrapper);
    const variants: Array<Partial<DsSwitch>> = [{ label: 'One' }, { label: 'Two', checked: true }, { label: 'Three', disabled: true }, { label: 'Four', description: 'Detail' }, { label: 'Five', labelPosition: 'start' }, { hideLabel: true, ariaLabel: 'Six' }];
    for (const props of variants) {
      const el = document.createElement('ds-switch') as DsSwitch;
      Object.assign(el, props);
      wrapper.appendChild(el);
    }
    await Promise.all([...wrapper.children].map((c) => (c as DsSwitch).updateComplete));
    const result = await axe.run(wrapper, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(' | ')}`)).toEqual([]);
  });
});

describe('switch-cmp-1', () => {
  it('several switches with label-position start each fill the container width', async () => {
    const list = document.createElement('div');
    document.body.appendChild(list);
    const switches: DsSwitch[] = [];
    for (const label of ['Dark mode', 'Notifications', 'Sounds']) {
      const el = document.createElement('ds-switch') as DsSwitch;
      el.label = label;
      el.labelPosition = 'start';
      list.appendChild(el);
      switches.push(el);
    }
    await Promise.all(switches.map((s) => s.updateComplete));
    expect(switches.every((s) => s.getAttribute('label-position') === 'start')).toBe(true);
    expect(rule(':host([label-position=\'start\'])')).toContain('inline-size: 100%');
  });
});
