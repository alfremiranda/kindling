/**
 * field.test.ts — field.ac.md turned into tests, one `describe` per testable criterion id (AC2).
 *
 * happy-dom renders shadow DOM and slots and computes attributes, events and focus, but has no layout or paint
 * engine, no `:hover` / `@media`, no accessibility tree and no ElementInternals. So the styling criteria are
 * asserted against the token references baked into `static styles` (cross-checked with the generated
 * packages/tokens/dist/*.css and field.spec.json), and what the field does to the slotted control is asserted as
 * the attributes it sets on it. What a screen reader is told (the accessibility tree), the computed colours and
 * the layout are the browser's job: apps/storybook/scripts/verify-field-browser.mjs checks them in Chromium with a
 * real ds-select in the slot, and the criteria only a person can judge are `testable: false` in field.ac.md.
 */
import { describe, it, expect, afterEach, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { CSSResult } from 'lit';
import axe from 'axe-core';

// ds-select (used as a real control below) is form-associated; happy-dom has no ElementInternals.
(HTMLElement.prototype as unknown as { attachInternals: () => unknown }).attachInternals = function () {
  // Records the validity so validity, validationMessage and checkValidity follow the required state, as the real ones do.
  let missing = false;
  let custom = false;
  let message = '';
  return {
    set ariaInvalid(_v: string | null) {},
    setFormValue() {},
    setValidity(flags: Record<string, boolean>, text?: string) { missing = flags.valueMissing === true; custom = flags.customError === true; message = missing || custom ? text ?? '' : ''; },
    labels: [],
    form: null,
    willValidate: true,
    get validity() { return { valid: !(missing || custom), valueMissing: missing, customError: custom }; },
    get validationMessage() { return message; },
    checkValidity() { return !(missing || custom); },
    reportValidity() { return !(missing || custom); },
  };
};
import { DsField } from './ds-field.js';
import '../select/ds-select.js';
import '../textarea/ds-textarea.js';
import '../checkbox/ds-checkbox.js';
import type { DsCheckbox } from '../checkbox/ds-checkbox.js';
import type { DsTextarea } from '../textarea/ds-textarea.js';
import type { DsSelect } from '../select/ds-select.js';

// process.cwd() is this package's root (packages/core) under vitest.
const tokensCss = readFileSync(resolve(process.cwd(), '../tokens/dist/tokens.css'), 'utf8');
const spec = JSON.parse(readFileSync(resolve(process.cwd(), 'src/field/field.spec.json'), 'utf8'));

const css = ([DsField.styles].flat(Infinity) as CSSResult[]).map((s) => s.cssText).join('\n');

/** The declaration block of `selector { … }`. Throws when the rule does not exist. */
function rule(selector: string): string {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`no rule for ${selector}`);
  return css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start));
}

function block(mode: 'light' | 'dark'): string {
  const i = tokensCss.indexOf('[data-theme="dark"]');
  return mode === 'light' ? tokensCss.slice(0, i) : tokensCss.slice(i);
}
/** Dark lists only the tokens that differ from `:root`; a mode-invariant token is inherited, as in the cascade. */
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

const SELECT = '<ds-select label="Choose a country"><option value="ar">Argentina</option><option value="br">Brazil</option></ds-select>';

async function mount(attrs: Record<string, string> = {}, control = '<input type="text" placeholder="Placeholder">'): Promise<DsField> {
  const el = document.createElement('ds-field') as DsField;
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.innerHTML = control;
  document.body.appendChild(el);
  await el.updateComplete;
  await tick();
  return el;
}
const tick = () => new Promise((r) => setTimeout(r, 20));
const root = (el: DsField) => el.shadowRoot!;
const ctl = (el: DsField) => el.firstElementChild as HTMLElement;
const labelEl = (el: DsField) => root(el).querySelector('label')!;
const messageEl = (el: DsField) => root(el).querySelector('.message');
const innerSelect = (el: DsField) => (ctl(el) as DsSelect).shadowRoot!.querySelector('select')!;

afterEach(() => {
  document.body.innerHTML = '';
  document.documentElement.removeAttribute('data-theme');
});

describe('field-bld-1', () => {
  const wired: Array<[string, string, string]> = [
    ['.label', 'color', 'field-label-foreground'],
    ['.required', 'color', 'field-required-foreground'],
    ['.message', 'color', 'field-helper-foreground'],
    [':host([invalid]) .message', 'color', 'field-error-foreground'],
  ];
  it.each(wired)('%s sets %s from --ds-%s', (selector, prop, token) => {
    expect(rule(selector)).toContain(`${prop}: var(--ds-${token})`);
  });

  it('the error icon takes field/error/icon through the icon colour property', () => {
    expect(rule('.icon')).toContain('--ds-icon-foreground-default: var(--ds-field-error-icon)');
  });

  it('references exactly the field/* tokens the spec lists — no more, no fewer', () => {
    const inSpec = new Set<string>(
      spec.tokens.filter((t: { path: string }) => t.path.startsWith('field/')).map((t: { path: string }) => `--ds-${t.path.replace(/\//g, '-')}`),
    );
    const inCss = new Set(css.match(/--ds-field-[a-z]+-[a-z]+/g) ?? []);
    expect(inSpec.size).toBe(7);
    expect([...inCss].sort()).toEqual([...inSpec].sort());
  });

  it.each(['light', 'dark'] as const)('every referenced field token resolves in %s', (mode) => {
    for (const name of new Set(css.match(/--ds-field-[a-z]+-[a-z]+/g) ?? [])) expect(() => readColor(name.slice(2), mode), name).not.toThrow();
  });

  it('the colours change between light and dark (guards an alias frozen at its light value)', () => {
    for (const t of ['label-foreground', 'helper-foreground', 'error-foreground']) {
      expect(readColor(`ds-field-${t}`, 'dark')).not.toBe(readColor(`ds-field-${t}`, 'light'));
    }
  });

  it('R2/R1: no colour literal, no raw px, no primitive token anywhere in the styles', () => {
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b/i);
    expect(css).not.toMatch(/\brgba?\(|\bhsla?\(/i);
    expect(css).not.toContain('--ds-color-primitive');
    expect(css.replace(/\*\s*1px/g, '')).not.toMatch(/\d+(\.\d+)?px/);
  });

  it('every numeric var() fallback equals the value the token build actually emits (no silent drift)', () => {
    const fallbacks = [...css.matchAll(/var\((--ds-[a-z-]+),\s*(\d+(?:\.\d+)?)\)/g)];
    expect(fallbacks.length).toBeGreaterThanOrEqual(2);
    for (const [, name, value] of fallbacks) expect(readNumber(name.slice(2)), `${name} fallback`).toBe(Number(value));
  });
});

describe('field-bld-2', () => {
  it('the rows are spacing/stack/xs apart and the inline parts spacing/inline/xs apart, through the alias block', () => {
    expect(css).toContain('--_gap-rows: calc(var(--ds-spacing-stack-xs, 8) * 1px)');
    expect(css).toContain('--_gap-inline: calc(var(--ds-spacing-inline-xs, 4) * 1px)');
    expect(rule('.root')).toContain('gap: var(--_gap-rows)');
    expect(rule('.label-row')).toContain('gap: var(--_gap-inline)');
    expect(rule('.message')).toContain('gap: var(--_gap-inline)');
  });

  it('the error icon is a ds-icon at size sm (size/icon/sm)', async () => {
    const icon = root(await mount({ invalid: '', message: 'Choose a country' })).querySelector('ds-icon.icon')!;
    expect(icon.getAttribute('size')).toBe('sm');
    expect(icon.getAttribute('name')).toBe('alert-circle');
  });
});

describe('field-bld-3', () => {
  it('the label and asterisk use label/md, and label/sm at size sm', () => {
    const base = rule('.label-row');
    for (const t of ['weight', 'size', 'line-height']) expect(base).toContain(`--ds-typography-${t}-label-md`);
    const sm = rule(":host([size='sm']) .label-row");
    for (const t of ['weight', 'size', 'line-height']) expect(sm).toContain(`--ds-typography-${t}-label-sm`);
    expect(sm).not.toContain('label-md');
  });

  it('the message uses body/sm at every size: no size-dependent rule touches it', () => {
    const message = rule('.message');
    for (const t of ['weight', 'size', 'line-height']) expect(message).toContain(`--ds-typography-${t}-body-sm`);
    expect(css).not.toMatch(/size='[a-z]+'\)\s*\.message/);
  });

  it('the typography tokens exist in the build', () => {
    for (const t of ['label-md', 'label-sm', 'body-sm']) for (const k of ['size', 'weight', 'line-height']) expect(() => readNumber(`ds-typography-${k}-${t}`)).not.toThrow();
  });
});

describe('field-bld-4', () => {
  it('defaults with no props', async () => {
    const el = document.createElement('ds-field') as DsField;
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.size).toBe('md');
    expect(el.label).toBe('Label');
    expect(el.message).toBe('');
    expect(el.showMessage).toBe(true);
    expect(el.required).toBe(false);
    expect(el.invalid).toBe(false);
    expect(el.for).toBe('');
  });

  it('shows no message row and gives the control no description until someone writes a message', async () => {
    const el = await mount({}, TEXTAREA(null));
    const area = ctl(el) as DsTextarea;
    expect(root(el).querySelector('.message')).toBeNull();
    expect(root(el).querySelector('.status')).toBeNull();
    expect(root(el).textContent).not.toContain('Helper text');
    expect(area.ariaDescription ?? '').toBe('');
        el.message = 'Use your work address.';
    await el.updateComplete;
    expect(root(el).querySelector('.message')!.textContent).toContain('Use your work address.');
    await area.updateComplete;
    expect(area.ariaDescription).toBe('Use your work address.');
  });

  it('the defaults match field.spec.json props[].default', () => {
    const byName = Object.fromEntries(spec.props.map((p: { name: string; default: unknown }) => [p.name, p.default]));
    expect(byName).toMatchObject({ size: 'md', label: 'Label', required: false, message: '', 'show-message': true, invalid: false, for: '' });
  });
});

describe('field-bld-5 / field-a11y-11', () => {
  it('paints no background, border, padding or minimum height, and adds no hit-area extender', () => {
    // Group mode resets the browser's own fieldset box (border 0, padding 0); that is the absence of a box, not a box.
    const withoutGroupReset = css.replace(/\.group \{[^}]*\}/, '').replace(/\.group legend \{[^}]*\}/, '');
    expect(withoutGroupReset).not.toMatch(/background|border|padding|min-height|::after|::before/);
    expect(rule('.root')).not.toMatch(/background|border|padding|height/);
    expect(rule('.group')).toMatch(/margin: 0;\s*padding: 0;\s*border: 0;/);
  });
});

describe('field-bld-6', () => {
  it('is a block that fills its container and has no width of its own', () => {
    expect(rule(':host')).toContain('display: block');
    expect(rule(':host')).toContain('min-width: 0');
    expect(css).not.toMatch(/(?<![-\w])(inline-size|width):/);
  });
});

describe('field-int-1 / field-cmp-4', () => {
  it('invalid swaps the message colour rule and reveals the icon; the message node and its text stay', async () => {
    const el = await mount({ message: 'Choose a country' });
    const node = messageEl(el)!;
    expect(root(el).querySelector('ds-icon')).toBeNull();
    el.invalid = true;
    await el.updateComplete;
    expect(messageEl(el)).toBe(node);
    expect(node.querySelector('.message-text')!.textContent).toBe('Choose a country');
    expect(root(el).querySelector('ds-icon.icon')).not.toBeNull();
    expect(el.hasAttribute('invalid')).toBe(true);
    el.invalid = false;
    await el.updateComplete;
    expect(messageEl(el)).toBe(node);
    expect(root(el).querySelector('ds-icon')).toBeNull();
  });

  it('there is never more than one message node', async () => {
    const el = await mount({ invalid: '', message: 'Choose a country' });
    expect(root(el).querySelectorAll('.message')).toHaveLength(1);
    expect(root(el).querySelectorAll('[part~="message"]')).toHaveLength(1);
  });
});

describe('field-int-2 / field-a11y-3', () => {
  it('show-message="false" removes the row and the control loses its description', async () => {
    const el = await mount({ message: 'Hint' });
    expect(messageEl(el)).not.toBeNull();
    expect(ctl(el).getAttribute('aria-description')).toBe('Hint');
    el.setAttribute('show-message', 'false');
    await el.updateComplete;
    expect(el.showMessage).toBe(false);
    expect(messageEl(el)).toBeNull();
    expect(ctl(el).hasAttribute('aria-description')).toBe(false);
    el.removeAttribute('show-message');
    await el.updateComplete;
    expect(el.showMessage).toBe(true);
    expect(ctl(el).getAttribute('aria-description')).toBe('Hint');
  });

  it('the property works without any attribute (React sets properties)', async () => {
    const el = await mount();
    el.showMessage = false;
    await el.updateComplete;
    expect(messageEl(el)).toBeNull();
  });

  it('an empty message renders no row and no description', async () => {
    const el = await mount();
    el.message = '';
    await el.updateComplete;
    expect(messageEl(el)).toBeNull();
    expect(ctl(el).hasAttribute('aria-description')).toBe(false);
  });

  it('the description is the message text, helper or error, and follows it', async () => {
    const el = await mount({ message: 'Helper' });
    expect(ctl(el).getAttribute('aria-description')).toBe('Helper');
    el.invalid = true;
    el.message = 'Choose a country';
    await el.updateComplete;
    expect(ctl(el).getAttribute('aria-description')).toBe('Choose a country');
  });

  it('the row takes no space when hidden: nothing of it is rendered', async () => {
    const el = await mount({ 'show-message': 'false' });
    expect(root(el).querySelector('.message, ds-icon, .message-text')).toBeNull();
  });
});

describe('field-int-3 / field-a11y-5', () => {
  it('required shows the aria-hidden asterisk and sets required and aria-required on the control', async () => {
    const el = await mount();
    expect(root(el).querySelector('.required')).toBeNull();
    expect(ctl(el).hasAttribute('aria-required')).toBe(false);
    expect(ctl(el).hasAttribute('required')).toBe(false);
    el.required = true;
    await el.updateComplete;
    const star = root(el).querySelector('.required')!;
    expect(star.textContent).toBe('*');
    expect(star.getAttribute('aria-hidden')).toBe('true');
    expect(ctl(el).getAttribute('aria-required')).toBe('true');
    expect(ctl(el).hasAttribute('required')).toBe(true);
    el.required = false;
    await el.updateComplete;
    expect(ctl(el).hasAttribute('aria-required')).toBe(false);
    expect(ctl(el).hasAttribute('required')).toBe(false);
  });

  it('the alert-circle icon is aria-hidden', async () => {
    expect(root(await mount({ invalid: '', message: 'Choose a country' })).querySelector('ds-icon')!.getAttribute('aria-hidden')).toBe('true');
  });
});

describe('field-int-4', () => {
  it('clicking the label focuses the control', async () => {
    const el = await mount();
    expect(document.activeElement).not.toBe(ctl(el));
    labelEl(el).dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(document.activeElement).toBe(ctl(el));
  });

  it('a disabled control still takes the focus (R8): the field does not look at disabled', async () => {
    const el = await mount({}, '<input aria-disabled="true">');
    labelEl(el).dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(document.activeElement).toBe(ctl(el));
  });
});

describe('field-int-5', () => {
  it('the label, asterisk, message and icon have no tabindex and are not natively focusable', async () => {
    const el = await mount({ required: '', invalid: '', message: 'Choose a country' });
    for (const node of root(el).querySelectorAll('label, .required, .message, .message-text, ds-icon, .label-row, .root')) {
      expect(node.hasAttribute('tabindex'), node.className || node.tagName).toBe(false);
      expect(['A', 'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA']).not.toContain(node.tagName);
    }
  });
});

describe('field-int-6', () => {
  it('nothing in the field depends on the control being disabled', async () => {
    expect(css).not.toMatch(/disabled|opacity/);
    const el = await mount({}, '<input disabled>');
    expect(labelEl(el).getAttribute('class')).toBe('label');
  });
});

describe('field-int-7', () => {
  it.each(['sm', 'md', 'lg'])('size %s is forwarded to the control', async (size) => {
    const el = await mount({ size });
    expect(ctl(el).getAttribute('size')).toBe(size);
    expect(el.getAttribute('size')).toBe(size);
  });

  it('follows a change', async () => {
    const el = await mount({ size: 'sm' });
    el.size = 'lg';
    await el.updateComplete;
    expect(ctl(el).getAttribute('size')).toBe('lg');
  });
});

describe('field-int-8', () => {
  it('invalid reaches the control and is cleared', async () => {
    const el = await mount();
    expect(ctl(el).hasAttribute('invalid')).toBe(false);
    el.invalid = true;
    await el.updateComplete;
    expect(ctl(el).hasAttribute('invalid')).toBe(true);
    el.invalid = false;
    await el.updateComplete;
    expect(ctl(el).hasAttribute('invalid')).toBe(false);
  });
});

describe('field-a11y-1', () => {
  it('the root has no role and no tabindex, and the control keeps its own', async () => {
    const el = await mount();
    const r = root(el).querySelector('.root')!;
    expect(r.hasAttribute('role')).toBe(false);
    expect(r.hasAttribute('tabindex')).toBe(false);
    expect(el.hasAttribute('role')).toBe(false);
    expect(ctl(el).hasAttribute('role')).toBe(false);
    expect(ctl(el).tagName).toBe('INPUT');
  });
});

describe('field-a11y-2', () => {
  it('the label text is the control\'s accessible name, follows a change, and the placeholder is not the name', async () => {
    const el = await mount({ label: 'Country' });
    expect(ctl(el).getAttribute('aria-label')).toBe('Country');
    el.label = 'Shipping country';
    await el.updateComplete;
    expect(ctl(el).getAttribute('aria-label')).toBe('Shipping country');
    expect(ctl(el).getAttribute('aria-label')).not.toBe(ctl(el).getAttribute('placeholder'));
    expect(labelEl(el).textContent).toBe('Shipping country');
  });

  it('an empty label renders no label and sets no name', async () => {
    const el = await mount({ label: '' });
    expect(root(el).querySelector('label')).toBeNull();
    expect(ctl(el).hasAttribute('aria-label')).toBe(false);
  });

  it('the label is a real <label> element in the part', async () => {
    const el = await mount();
    expect(labelEl(el).getAttribute('part')).toBe('label');
  });
});

describe('field-a11y-6', () => {
  const modes = ['light', 'dark'] as const;
  const page = (mode: 'light' | 'dark', bg: string): RGB => parseHex(readColor(`ds-color-background-${bg}`, mode));

  it.each(modes)('label, asterisk, helper and error text are ≥ 4.5:1 on background/default and /subtle · %s', (mode) => {
    for (const t of ['label', 'required', 'helper', 'error']) {
      for (const bg of ['default', 'subtle']) {
        expect(contrast(parseHex(readColor(`ds-field-${t}-foreground`, mode)), page(mode, bg)), `${t} on ${bg}`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it.each(modes)('the error icon is ≥ 3:1 on background/default and /subtle · %s', (mode) => {
    for (const bg of ['default', 'subtle']) expect(contrast(parseHex(readColor('ds-field-error-icon', mode)), page(mode, bg))).toBeGreaterThanOrEqual(3);
  });
});

describe('field-a11y-7', () => {
  it('the error is an icon and text, not a colour change alone', async () => {
    const el = await mount({ invalid: '', message: 'Choose a country' });
    const message = messageEl(el)!;
    expect(message.querySelector('ds-icon[name="alert-circle"]')).not.toBeNull();
    expect(message.querySelector('.message-text')!.textContent).toBe('Choose a country');
  });
});

describe('field-a11y-12', () => {
  it('the field announces nothing itself: no role, no live region anywhere in it (without counter)', async () => {
    const el = await mount({ required: '', invalid: '', message: 'Choose a country' });
    expect(root(el).querySelectorAll('[role], [aria-live], [aria-atomic], [aria-relevant]')).toHaveLength(0);
    expect(css).not.toMatch(/aria-live|role=/);
    el.invalid = false;
    await el.updateComplete;
    el.invalid = true;
    await el.updateComplete;
    expect(root(el).querySelectorAll('[role], [aria-live]')).toHaveLength(0);
  });
});

describe('field-a11y-10', () => {
  it('the field defines no transition, animation or transform', () => {
    expect(css).not.toMatch(/transition|animation|@keyframes|transform/);
  });
});

describe('field-cmp-1', () => {
  it('root, label and message are public parts; the asterisk and the icon are internal', async () => {
    const el = await mount({ required: '', invalid: '', message: 'Choose a country' });
    const parts = Array.from(root(el).querySelectorAll('[part]')).map((n) => n.getAttribute('part')).sort();
    expect(parts).toEqual(['label', 'message', 'root']); // no counter on this field
    expect(root(el).querySelector('.required')!.hasAttribute('part')).toBe(false);
    expect(root(el).querySelector('ds-icon')!.hasAttribute('part')).toBe(false);
    expect(spec.parts.filter((p: { public: boolean }) => p.public).map((p: { name: string }) => p.name)).toEqual(['root', 'label', 'message', 'counter']);
  });
});

describe('field-cmp-2', () => {
  it('renders one label, the default slot and one message node', async () => {
    const el = await mount({ message: 'Choose a country' });
    expect(root(el).querySelectorAll('label')).toHaveLength(1);
    expect(root(el).querySelectorAll('slot')).toHaveLength(1);
    expect(root(el).querySelector('slot')!.hasAttribute('name')).toBe(false);
    expect(root(el).querySelectorAll('.message')).toHaveLength(1);
  });
});

describe('field-cmp-3', () => {
  it('the wiring does not depend on ids: none is generated, and an existing one is left alone', async () => {
    const a = await mount();
    expect(ctl(a).hasAttribute('id')).toBe(false);
    expect(ctl(a).getAttribute('aria-label')).toBe('Label');
    const c = await mount({}, '<input id="mine">');
    expect(ctl(c).id).toBe('mine');
  });

  it('`for` picks the control when there are several candidates; with no `for` several controls make a group', async () => {
    const el = await mount({}, '<input id="one"><input id="two">');
    // No `for`: more than one control is a group, so no option is named from here: the fieldset is named by its legend.
    expect(el.shadowRoot!.querySelector('fieldset')).not.toBeNull();
    expect((el.querySelector('#one') as HTMLElement).hasAttribute('aria-label')).toBe(false);
    el.for = 'two';
    await el.updateComplete;
    await Promise.resolve();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('fieldset')).toBeNull();
    expect((el.querySelector('#two') as HTMLElement).getAttribute('aria-label')).toBe('Label');
    expect((el.querySelector('#one') as HTMLElement).hasAttribute('aria-label')).toBe(false);
  });
});

describe('field-cmp-5', () => {
  it('what the field set is put back when the control is removed', async () => {
    const el = await mount({ required: '', invalid: '', size: 'lg' }, '<input id="x" aria-label="Mine" aria-required="false" size="7" required>');
    const input = ctl(el);
    expect(input.getAttribute('aria-label')).toBe('Label');
    el.removeChild(input);
    await tick();
    expect(input.getAttribute('aria-label')).toBe('Mine');
    expect(input.getAttribute('size')).toBe('7');
    expect(input.getAttribute('aria-required')).toBe('false');
    expect(input.hasAttribute('required')).toBe(true);
    expect(input.hasAttribute('invalid')).toBe(false);
    expect(input.hasAttribute('aria-description')).toBe(false);
  });

  it('and when the field itself leaves the page', async () => {
    const el = await mount({ required: '' });
    const input = ctl(el);
    expect(input.getAttribute('aria-required')).toBe('true');
    expect(input.hasAttribute('required')).toBe(true);
    el.remove();
    expect(input.hasAttribute('aria-required')).toBe(false);
    expect(input.hasAttribute('required')).toBe(false);
    expect(input.hasAttribute('aria-label')).toBe(false);
  });

  it('and wires again when the field is put back', async () => {
    const el = await mount({ label: 'Country' });
    const input = ctl(el);
    el.remove();
    document.body.appendChild(el);
    await el.updateComplete;
    expect(input.getAttribute('aria-label')).toBe('Country');
  });
});

describe('field-cmp-6', () => {
  it('works with a native input: name, description, aria-required and size', async () => {
    const el = await mount({ label: 'Email', message: 'We never share it', required: '', size: 'sm' });
    const input = ctl(el);
    expect(input.getAttribute('aria-label')).toBe('Email');
    expect(input.getAttribute('aria-description')).toBe('We never share it');
    expect(input.getAttribute('aria-required')).toBe('true');
    expect(input.getAttribute('size')).toBe('sm');
  });
});

describe('wiring with a real ds-select (what happy-dom can see)', () => {
  it('the select\'s native element gets the label as its name, the message as its description, aria-required and invalid', async () => {
    const el = await mount({ label: 'Country', message: 'Choose where we ship', required: '', invalid: '' }, SELECT);
    await (ctl(el) as DsSelect).updateComplete;
    const native = innerSelect(el);
    expect(native.getAttribute('aria-label')).toBe('Country');
    expect(native.getAttribute('aria-description')).toBe('Choose where we ship');
    expect(native.getAttribute('aria-required')).toBe('true');
    expect(native.getAttribute('aria-invalid')).toBe('true');
  });

  it('follows the field: the size, the invalid state and the message', async () => {
    const el = await mount({ label: 'Country' }, SELECT);
    el.size = 'lg';
    el.invalid = true;
    el.message = 'Choose a country';
    await el.updateComplete;
    await (ctl(el) as DsSelect).updateComplete;
    expect((ctl(el) as DsSelect).size).toBe('lg');
    expect(innerSelect(el).getAttribute('aria-invalid')).toBe('true');
    expect(innerSelect(el).getAttribute('aria-description')).toBe('Choose a country');
  });
});

describe('field-int-10', () => {
  const touch = (el: DsField) => {
    const select = ctl(el) as DsSelect;
    innerSelect(el).dispatchEvent(new Event('blur'));
    select.dispatchEvent(new Event('invalid'));
  };

  it('a touched, empty required select inside the field shows no error of its own: no aria-invalid, the helper still shows', async () => {
    const el = await mount({ required: '', message: 'Choose where we ship' }, SELECT);
    await (ctl(el) as DsSelect).updateComplete;
    expect(ctl(el).hasAttribute('in-field')).toBe(true);
    touch(el);
    await (ctl(el) as DsSelect).updateComplete;
    expect(innerSelect(el).hasAttribute('aria-invalid')).toBe(false);
    expect(root(el).querySelector('ds-icon')).toBeNull();
    expect(messageEl(el)!.querySelector('.message-text')!.textContent).toBe('Choose where we ship');
  });

  it('when the form sets invalid and the message, the border state, the icon and the message appear together', async () => {
    const el = await mount({ required: '', message: 'Choose where we ship' }, SELECT);
    touch(el);
    el.invalid = true;
    el.message = 'Choose a country';
    await el.updateComplete;
    await (ctl(el) as DsSelect).updateComplete;
    expect(innerSelect(el).getAttribute('aria-invalid')).toBe('true');
    expect(root(el).querySelector('ds-icon.icon')).not.toBeNull();
    expect(messageEl(el)!.querySelector('.message-text')!.textContent).toBe('Choose a country');
    expect(innerSelect(el).getAttribute('aria-description')).toBe('Choose a country');
  });

  it('choosing a value clears them together once the form clears invalid', async () => {
    const el = await mount({ required: '', invalid: '', message: 'Choose a country' }, SELECT);
    await (ctl(el) as DsSelect).updateComplete;
    el.invalid = false;
    el.message = 'Choose where we ship';
    await el.updateComplete;
    await (ctl(el) as DsSelect).updateComplete;
    expect(innerSelect(el).hasAttribute('aria-invalid')).toBe(false);
    expect(root(el).querySelector('ds-icon')).toBeNull();
  });
});

// What the form does when a control fails: the browser's popup never shows, and the field goes into Error
const rAF = () => new Promise((r) => setTimeout(r, 150));
const FIELD_WITH_SELECT = (attrs: string) => `<ds-field label="Country" message="Choose where we ship" ${attrs}>${SELECT}</ds-field>`;
const fail = (el: DsField): Event => {
  const event = new Event('invalid', { cancelable: true });
  ctl(el).dispatchEvent(event);
  return event;
};

describe('field-int-11', () => {
  it('prevents the control\'s invalid event, so the browser shows no popup', async () => {
    const el = await mount({ required: '' }, SELECT);
    await (ctl(el) as DsSelect).updateComplete;
    expect(fail(el).defaultPrevented).toBe(true);
    await rAF();
  });

  it('prevents only its own control\'s event', async () => {
    const el = await mount({ required: '' }, SELECT);
    const other = document.createElement('input');
    document.body.appendChild(other);
    const event = new Event('invalid', { cancelable: true });
    other.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
    await rAF();
    expect(el.invalid).toBe(false);
  });

  it('focuses the control itself, since cancelling the event cancels the browser\'s own focus move', async () => {
    const el = await mount({ required: '' }, SELECT);
    await (ctl(el) as DsSelect).updateComplete;
    fail(el);
    await rAF();
    expect(document.activeElement).toBe(ctl(el));
  });
});

describe('field-int-12', () => {
  it('goes into Error with the control\'s own message, the icon and aria-invalid, and describes the control with it', async () => {
    const el = await mount({ required: '', message: 'Choose where we ship' }, SELECT);
    const select = ctl(el) as DsSelect;
    await select.updateComplete;
    const own = select.validationMessage;
    expect(own.length).toBeGreaterThan(0);
    fail(el);
    expect(el.invalid).toBe(false);
    await rAF();
    await el.updateComplete;
    await select.updateComplete;
    expect(el.invalid).toBe(true);
    expect(messageEl(el)!.querySelector('.message-text')!.textContent).toBe(own);
    expect(root(el).querySelector('ds-icon.icon')).not.toBeNull();
    expect(innerSelect(el).getAttribute('aria-invalid')).toBe('true');
    expect(innerSelect(el).getAttribute('aria-description')).toBe(own);
    expect(el.message).toBe('Choose where we ship');
  });

  it('does nothing when the control has no message of its own', async () => {
    const el = await mount({ required: '' }, '<span tabindex="0"></span>');
    fail(el);
    await rAF();
    expect(el.invalid).toBe(false);
  });
});

describe('field-int-13', () => {
  const watch = (el: DsField, seen: string[]) => {
    const record = (n: Node | null) => { const v = (n as Element | null)?.getAttribute?.('aria-description'); if (v) seen.push(v); };
    new MutationObserver((list) => { for (const m of list) { if (m.type === 'attributes') record(m.target); } seen.push(...[messageEl(el)?.textContent?.trim() ?? ''].filter(Boolean)); })
      .observe(innerSelect(el), { attributes: true, attributeFilter: ['aria-description'] });
    new MutationObserver(() => seen.push(messageEl(el)?.textContent?.trim() ?? '')).observe(root(el), { childList: true, subtree: true, characterData: true });
  };

  it.each([
    ['a capture listener on the form, which runs before the field', 'form'],
    ['a listener on the control itself, which runs after the field', 'control'],
  ])('the form\'s message wins and the control\'s own text never shows or describes it: %s', async (_name, where) => {
    const form = document.createElement('form');
    form.innerHTML = FIELD_WITH_SELECT('required');
    document.body.appendChild(form);
    const el = form.querySelector('ds-field') as DsField;
    await el.updateComplete;
    const select = ctl(el) as DsSelect;
    await select.updateComplete;
    const own = select.validationMessage;
    const handler = () => { el.invalid = true; el.message = 'Choose a country'; };
    if (where === 'form') form.addEventListener('invalid', handler, true);
    else select.addEventListener('invalid', handler);
    const seen: string[] = [];
    watch(el, seen);
    fail(el);
    await rAF();
    await el.updateComplete;
    await select.updateComplete;
    expect(messageEl(el)!.querySelector('.message-text')!.textContent).toBe('Choose a country');
    expect(innerSelect(el).getAttribute('aria-description')).toBe('Choose a country');
    expect(seen.some((v) => v.includes(own))).toBe(false);
  });
});

describe('field-int-14', () => {
  it('choosing a value clears the field\'s own error together and brings the helper text back', async () => {
    const el = await mount({ required: '', message: 'Choose where we ship' }, SELECT);
    const select = ctl(el) as DsSelect;
    await select.updateComplete;
    fail(el);
    await rAF();
    await el.updateComplete;
    expect(el.invalid).toBe(true);
    innerSelect(el).value = 'br';
    innerSelect(el).dispatchEvent(new Event('change', { bubbles: true }));
    await el.updateComplete;
    await select.updateComplete;
    expect(el.invalid).toBe(false);
    expect(root(el).querySelector('ds-icon')).toBeNull();
    expect(messageEl(el)!.querySelector('.message-text')!.textContent).toBe('Choose where we ship');
    expect(innerSelect(el).hasAttribute('aria-invalid')).toBe(false);
    expect(innerSelect(el).getAttribute('aria-description')).toBe('Choose where we ship');
  });

  it('an error the form set is left to the form: choosing a value does not clear it', async () => {
    const el = await mount({ required: '', invalid: '', message: 'Choose a country' }, SELECT);
    const select = ctl(el) as DsSelect;
    await select.updateComplete;
    innerSelect(el).value = 'br';
    innerSelect(el).dispatchEvent(new Event('change', { bubbles: true }));
    await el.updateComplete;
    expect(el.invalid).toBe(true);
  });

  it('a message the form sets while the field is in its own error replaces the fallback', async () => {
    const el = await mount({ required: '', message: 'Choose where we ship' }, SELECT);
    await (ctl(el) as DsSelect).updateComplete;
    fail(el);
    await rAF();
    await el.updateComplete;
    el.message = 'Pick a destination';
    await el.updateComplete;
    expect(messageEl(el)!.querySelector('.message-text')!.textContent).toBe('Pick a destination');
  });
});

describe('field-cmp-8 / field-cmp-5 (wiring): nothing lands on the host as an attribute', () => {
  it('a ds-select gets its name, description and required through properties, so the host is not a second named node', async () => {
    const el = await mount({ label: 'Country', message: 'Hint', required: '' }, SELECT);
    await (ctl(el) as DsSelect).updateComplete;
    for (const name of ['aria-label', 'aria-description', 'aria-required']) expect(ctl(el).hasAttribute(name), name).toBe(false);
    expect((ctl(el) as DsSelect).ariaLabel).toBe('Country');
    expect((ctl(el) as DsSelect).ariaDescription).toBe('Hint');
    expect(innerSelect(el).getAttribute('aria-label')).toBe('Country');
  });

  it('waits for a control that is not defined yet, then sets its own properties and no attribute', async () => {
    const el = await mount({ label: 'Late' }, '<x-late-control></x-late-control>');
    const late = ctl(el);
    expect(late.hasAttribute('aria-label')).toBe(false);
    class XLate extends HTMLElement {
      ariaLabel: string | null = null;
      ariaDescription: string | null = null;
      ariaRequired: string | null = null;
    }
    customElements.define('x-late-control', XLate);
    await tick();
    expect((late as unknown as XLate).ariaLabel).toBe('Late');
    expect(late.hasAttribute('aria-label')).toBe(false);
  });

  it('in-field is set on the control and put back when it leaves', async () => {
    const el = await mount({}, '<input>');
    const input = ctl(el);
    expect(input.hasAttribute('in-field')).toBe(true);
    el.removeChild(input);
    await tick();
    expect(input.hasAttribute('in-field')).toBe(false);
  });
});

describe('field-a11y-9', () => {
  const cases: Array<[string, Record<string, string>, string]> = [
    ['default', {}, SELECT],
    ['small required', { size: 'sm', required: '' }, SELECT],
    ['large', { size: 'lg' }, SELECT],
    ['error', { invalid: '', message: 'Choose a country' }, SELECT],
    ['no message', { 'show-message': 'false' }, SELECT],
    ['disabled control', {}, '<ds-select disabled label="Choose a country"><option value="ar">Argentina</option></ds-select>'],
    ['native input', { required: '' }, '<input type="text">'],
  ];

  it.each(['light', 'dark'] as const)('reports zero axe violations for every configuration in %s mode', async (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    const main = document.createElement('main');
    document.body.appendChild(main);
    for (const [name, attrs, content] of cases) {
      const el = document.createElement('ds-field') as DsField;
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      el.innerHTML = content;
      main.appendChild(el);
      await el.updateComplete;
      await tick();
      // no layout engine here, so color-contrast is off; field-a11y-6 asserts contrast from the tokens instead
      const results = await axe.run(main, { rules: { 'color-contrast': { enabled: false } } });
      expect(results.violations, `axe violations for "${name}" in ${theme}`).toEqual([]);
      el.remove();
    }
  });
});

// — the character counter (field-int-15..17, field-a11y-14..15) —
const TEXTAREA = (max: number | null, value = ''): string => `<ds-textarea${max === null ? '' : ` maxlength="${max}"`}>${value}</ds-textarea>`;
async function mountCounter(attrs: Record<string, string>, max: number | null, value = ''): Promise<{ el: DsField; area: DsTextarea }> {
  const el = await mount({ counter: '', ...attrs }, TEXTAREA(max));
  const area = ctl(el) as DsTextarea;
  area.value = value;
  await area.updateComplete;
  area.dispatchEvent(new CustomEvent('ds-input', { bubbles: true, composed: true }));
  await el.updateComplete;
  return { el, area };
}
const counterEl = (el: DsField) => root(el).querySelector<HTMLElement>('.counter');
const live = (el: DsField) => root(el).querySelector<HTMLElement>('[role="status"]');

describe('field-int-15', () => {
  it('shows n / max in the counter part, tabular figures, field/counter/foreground', async () => {
    const { el } = await mountCounter({}, 200, 'x'.repeat(14));
    expect(counterEl(el)!.textContent).toBe('14 / 200');
    expect(counterEl(el)!.getAttribute('part')).toBe('counter');
    expect(rule('.counter')).toContain('color: var(--ds-field-counter-foreground)');
    expect(rule('.counter')).toContain('font-variant-numeric: tabular-nums');
    expect(rule('.counter')).toContain('margin-inline-start: auto');
  });
  it('shows the length alone when the control has no maxlength, and nothing without the attribute', async () => {
    const { el } = await mountCounter({}, null, 'abc');
    expect(counterEl(el)!.textContent).toBe('3');
    const plain = await mount({}, TEXTAREA(200));
    expect(counterEl(plain)).toBeNull();
    expect(live(plain)).toBeNull();
  });
  it('follows the typing', async () => {
    const { el, area } = await mountCounter({}, 200, 'abc');
    area.value = 'abcdef';
    await area.updateComplete;
    area.dispatchEvent(new CustomEvent('ds-input', { bubbles: true, composed: true }));
    await el.updateComplete;
    expect(counterEl(el)!.textContent).toBe('6 / 200');
  });
  it('is shown with no message row text and with show-message off', async () => {
    const { el } = await mountCounter({ 'show-message': 'false' }, 200, 'abc');
    expect(messageEl(el)).toBeNull();
    expect(counterEl(el)!.textContent).toBe('3 / 200');
  });
});

describe('field-int-16', () => {
  it('over the limit: error line, "Shorten by n characters", counter over, control invalid; back under clears all', async () => {
    const { el, area } = await mountCounter({ message: 'Helper text' }, 60, 'x'.repeat(74));
    expect(messageEl(el)!.textContent).toContain('Shorten by 14 characters');
    expect(messageEl(el)!.querySelector('ds-icon')).not.toBeNull();
    expect(root(el).querySelector('.root')!.classList.contains('is-over')).toBe(true);
    expect(rule('.root.is-over .counter')).toContain('color: var(--ds-field-counter-over)');
    expect(area.hasAttribute('invalid')).toBe(true);
    expect(el.invalid).toBe(false); // the public prop is the form's; the over state is derived
    area.value = 'x'.repeat(60);
    await area.updateComplete;
    area.dispatchEvent(new CustomEvent('ds-input', { bubbles: true, composed: true }));
    await el.updateComplete;
    expect(messageEl(el)!.textContent).toContain('Helper text');
    expect(messageEl(el)!.querySelector('ds-icon')).toBeNull();
    expect(area.hasAttribute('invalid')).toBe(false);
  });
  it('says "1 character" in the singular', async () => {
    const { el } = await mountCounter({}, 5, 'abcdef');
    expect(messageEl(el)!.textContent).toContain('Shorten by 1 character');
    expect(messageEl(el)!.textContent).not.toContain('characters');
  });
  it('with no counter the same text is not an error', async () => {
    const el = await mount({}, TEXTAREA(5, 'abcdefgh'));
    expect(ctl(el).hasAttribute('invalid')).toBe(false);
  });
});

describe('field-int-17', () => {
  it("the form's invalid and message win over the counter's", async () => {
    const { el } = await mountCounter({ invalid: '', message: 'Add the gate code' }, 60, 'x'.repeat(74));
    expect(messageEl(el)!.textContent).toContain('Add the gate code');
    expect(messageEl(el)!.textContent).not.toContain('Shorten');
    expect(counterEl(el)!.textContent).toBe('74 / 60');
  });
});

describe('field-a11y-14', () => {
  afterEach(() => vi.useRealTimers());
  const type = async (el: DsField, area: DsTextarea, n: number) => {
    area.value = 'x'.repeat(n);
    await area.updateComplete;
    area.dispatchEvent(new CustomEvent('ds-input', { bubbles: true, composed: true }));
    await el.updateComplete;
  };
  it('announces at the thresholds, once typing pauses, and not on ordinary keystrokes', async () => {
    const { el, area } = await mountCounter({}, 200);
    vi.useFakeTimers();
    await type(el, area, 100);
    await vi.advanceTimersByTimeAsync(1500);
    await el.updateComplete;
    expect(live(el)!.textContent).toBe('');
    await type(el, area, 180);
    await vi.advanceTimersByTimeAsync(1500);
    await el.updateComplete;
    expect(live(el)!.textContent).toBe('20 characters left');
    await type(el, area, 185);
    await vi.advanceTimersByTimeAsync(1500);
    await el.updateComplete;
    expect(live(el)!.textContent).toBe('20 characters left'); // same band: nothing new
    await type(el, area, 200);
    await vi.advanceTimersByTimeAsync(1500);
    await el.updateComplete;
    expect(live(el)!.textContent).toBe('No characters left');
    await type(el, area, 201);
    await vi.advanceTimersByTimeAsync(1500);
    await el.updateComplete;
    expect(live(el)!.textContent).toBe('1 character over the limit');
  });
  it('waits for typing to pause: nothing is said while keystrokes keep coming', async () => {
    const { el, area } = await mountCounter({}, 200);
    vi.useFakeTimers();
    for (const n of [195, 196, 197, 198]) {
      await type(el, area, n);
      await vi.advanceTimersByTimeAsync(300);
    }
    await el.updateComplete;
    expect(live(el)!.textContent).toBe('');
    await vi.advanceTimersByTimeAsync(1000);
    await el.updateComplete;
    expect(live(el)!.textContent).toBe('2 characters left');
  });
  it('is a polite status region, and the visible count is hidden from assistive technology', async () => {
    const { el } = await mountCounter({}, 200, 'abc');
    expect(live(el)!.getAttribute('aria-live')).toBe('polite');
    expect(counterEl(el)!.getAttribute('aria-hidden')).toBe('true');
  });
  it('the live region takes no layout box, leaves the screen and cannot widen the page', () => {
    const announce = rule('.announce');
    expect(announce).toContain('position: absolute');
    expect(announce).toContain('clip-path: inset(50%)');
    expect(announce).toContain('max-inline-size: 100%');
    expect(announce).toContain('overflow: hidden');
    expect(rule('.root')).toContain('position: relative');
  });
  it('says "Within the limit" once when the text comes back under the limit, and nothing for an ordinary change', async () => {
    const { el, area } = await mountCounter({}, 200);
    vi.useFakeTimers();
    await type(el, area, 205);
    await vi.advanceTimersByTimeAsync(1500);
    await el.updateComplete;
    expect(live(el)!.textContent).toBe('5 characters over the limit');
    await type(el, area, 100);
    await vi.advanceTimersByTimeAsync(1500);
    await el.updateComplete;
    expect(live(el)!.textContent).toBe('Within the limit');
    await type(el, area, 101);
    await vi.advanceTimersByTimeAsync(1500);
    await el.updateComplete;
    expect(live(el)!.textContent).toBe('Within the limit'); // unchanged: no new announcement
  });
});

describe('field-a11y-15', () => {
  it("the control's description is the message and then the count", async () => {
    const { el, area } = await mountCounter({ message: 'Anything the courier should know.' }, 200, 'x'.repeat(14));
    expect(area.ariaDescription).toBe('Anything the courier should know. 14 of 200 characters');
    area.value = 'x'.repeat(214);
    await area.updateComplete;
    area.dispatchEvent(new CustomEvent('ds-input', { bubbles: true, composed: true }));
    await el.updateComplete;
    expect(area.ariaDescription).toBe('Shorten by 14 characters. 214 of 200 characters');
  });
});

// field-int-18 — the counter follows the control when its value or limit is set from code (field-qa-18)
describe('field-int-18', () => {
  it('a value set from code (a reset, a controlled value) is counted, and clears the error', async () => {
    const { el, area } = await mountCounter({ message: 'Helper text' }, 10, 'x'.repeat(14));
    expect(counterEl(el)!.textContent).toBe('14 / 10');
    expect(area.hasAttribute('invalid')).toBe(true);
    area.value = '';
    await area.updateComplete;
    await el.updateComplete;
    await tick();
    expect(counterEl(el)!.textContent).toBe('0 / 10');
    expect(messageEl(el)!.textContent).toContain('Helper text');
    expect(area.hasAttribute('invalid')).toBe(false);
    expect(area.ariaDescription).toBe('Helper text. 0 of 10 characters');
  });
  it('a limit set from code is counted', async () => {
    const { el, area } = await mountCounter({}, 200, 'x'.repeat(14));
    area.maxlength = 10;
    await area.updateComplete;
    await el.updateComplete;
    await tick();
    expect(counterEl(el)!.textContent).toBe('14 / 10');
    expect(messageEl(el)!.textContent).toContain('Shorten by 4 characters');
  });
  it('stops following a control that leaves, and follows its replacement', async () => {
    const { el, area } = await mountCounter({}, 10, 'abc');
    const next = document.createElement('ds-textarea') as DsTextarea;
    next.maxlength = 20;
    next.value = 'abcdefg';
    area.replaceWith(next);
    await next.updateComplete;
    await el.updateComplete;
    await tick();
    expect(counterEl(el)!.textContent).toBe('7 / 20');
    area.value = 'zz';
    await area.updateComplete;
    await tick();
    expect(counterEl(el)!.textContent).toBe('7 / 20');
  });
  it('a control that is not a Lit element is counted on its input events only, with no error', async () => {
    const el = await mount({ counter: '' }, '<textarea maxlength="5"></textarea>');
    const area = ctl(el) as unknown as HTMLTextAreaElement;
    area.value = 'abc';
    area.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    await el.updateComplete;
    expect(counterEl(el)!.textContent).toBe('3');
  });
});

describe('field-int-19', () => {
  it('over the limit with show-message off: the error line is shown anyway, and the control keeps its description', async () => {
    const { el, area } = await mountCounter({ 'show-message': 'false' }, 5, 'x'.repeat(9));
    expect(messageEl(el)!.textContent).toContain('Shorten by 4 characters');
    expect(messageEl(el)!.querySelector('ds-icon')).not.toBeNull();
    expect(counterEl(el)!.textContent).toBe('9 / 5');
    expect(area.hasAttribute('invalid')).toBe(true);
    expect(area.ariaDescription).toBe('Shorten by 4 characters. 9 of 5 characters');
  });
  it('back under the limit the row goes away again and the description is the count alone', async () => {
    const { el, area } = await mountCounter({ 'show-message': 'false' }, 5, 'x'.repeat(9));
    area.value = 'abc';
    await area.updateComplete;
    area.dispatchEvent(new CustomEvent('ds-input', { bubbles: true, composed: true }));
    await el.updateComplete;
    expect(messageEl(el)).toBeNull();
    expect(area.hasAttribute('invalid')).toBe(false);
    expect(area.ariaDescription).toBe('3 of 5 characters');
  });
  it('the form\'s own message wins over the limit text while show-message is off', async () => {
    const { el, area } = await mountCounter({ 'show-message': 'false', invalid: '', message: 'Too long for the form' }, 5, 'x'.repeat(9));
    expect(messageEl(el)!.textContent).toContain('Too long for the form');
    expect(messageEl(el)!.textContent).not.toContain('Shorten by');
    expect(area.ariaDescription).toBe('Too long for the form. 9 of 5 characters');
  });
  it('without a counter, show-message off still shows no row, even when invalid', async () => {
    const el = await mount({ 'show-message': 'false', invalid: '', message: 'Bad' }, TEXTAREA(5));
    expect(messageEl(el)).toBeNull();
  });
});

const BOXES = '<ds-checkbox label="Orders"></ds-checkbox><ds-checkbox label="Offers"></ds-checkbox><ds-checkbox label="News"></ds-checkbox>';
const boxes = (el: DsField) => Array.from(el.querySelectorAll<DsCheckbox>('ds-checkbox'));
const fieldset = (el: DsField) => root(el).querySelector('fieldset');
const settle = async (el: DsField) => {
  await el.updateComplete;
  await Promise.resolve();
  await el.updateComplete;
  await tick();
};

describe('field-int-20', () => {
  it('group renders a fieldset named by its legend, with the options stacked in one slot', async () => {
    const el = await mount({ group: '', label: 'Notify me about', message: 'Pick at least one.' }, BOXES);
    await settle(el);
    expect(fieldset(el)).not.toBeNull();
    expect(fieldset(el)!.getAttribute('part')).toBe('root');
    const legend = fieldset(el)!.querySelector('legend')!;
    expect(legend.getAttribute('part')).toBe('label');
    expect(legend.textContent).toContain('Notify me about');
    expect(root(el).querySelectorAll('label')).toHaveLength(0);
    expect(rule('.options')).toContain('display: grid');
    expect(rule('.options')).toContain('gap: var(--_gap-rows)');
  });
  it('one message for the group, described on the fieldset', async () => {
    const el = await mount({ group: '', label: 'Notify me about', message: 'Pick at least one.' }, BOXES);
    await settle(el);
    const describedBy = fieldset(el)!.getAttribute('aria-describedby')!;
    expect(root(el).getElementById(describedBy)!.textContent).toContain('Pick at least one.');
    expect(root(el).querySelectorAll('.message')).toHaveLength(1);
  });
  it('no option is named or described from the field: the legend and the fieldset do that', async () => {
    const el = await mount({ group: '', label: 'Notify me about', message: 'Pick at least one.', required: '' }, BOXES);
    await settle(el);
    for (const box of boxes(el)) {
      expect(box.ariaLabel).toBeNull();
      expect(box.ariaDescription).toBeNull();
      expect(box.ariaRequired).toBeNull();
      expect(box.hasAttribute('in-field')).toBe(true);
      expect(box.getAttribute('size')).toBe('md');
    }
  });
  it('the size of the field reaches every option', async () => {
    const el = await mount({ group: '', size: 'sm' }, BOXES);
    await settle(el);
    expect(boxes(el).map((b) => b.getAttribute('size'))).toEqual(['sm', 'sm', 'sm']);
  });
  it('required puts the asterisk in the legend, aria-hidden', async () => {
    const el = await mount({ group: '', label: 'Notify me about', required: '' }, BOXES);
    await settle(el);
    const star = fieldset(el)!.querySelector('legend .required')!;
    expect(star.getAttribute('aria-hidden')).toBe('true');
  });
  it('there is no counter in a group', async () => {
    const el = await mount({ group: '', counter: '' }, BOXES);
    await settle(el);
    expect(root(el).querySelector('.counter')).toBeNull();
    expect(root(el).querySelector('.announce')).toBeNull();
  });
  it('the fieldset has no box of its own: the browser\'s border and padding are reset', () => {
    expect(rule('.group')).toMatch(/margin: 0;\s*padding: 0;\s*border: 0;/);
  });
});

describe('field-int-21', () => {
  it('more than one control makes a group by itself, and one control does not', async () => {
    const many = await mount({ label: 'Notify me about' }, BOXES);
    await settle(many);
    expect(fieldset(many)).not.toBeNull();
    const one = await mount({ label: 'Notify me about' }, '<ds-checkbox label="Orders"></ds-checkbox>');
    await settle(one);
    expect(fieldset(one)).toBeNull();
  });
  it('a radio set is a group even with one radio in it, and its radios get one name when they have none', async () => {
    const el = await mount({ label: 'Delivery' }, '<ds-radio label="Pickup"></ds-radio>');
    await settle(el);
    expect(fieldset(el)).not.toBeNull();
    const radio = el.querySelector('ds-radio')!;
    expect(radio.getAttribute('name')).toMatch(/^ds-group-\d+$/);
    const named = await mount({ label: 'Delivery' }, '<ds-radio label="A" name="mine"></ds-radio><ds-radio label="B" name="mine"></ds-radio>');
    await settle(named);
    expect(named.querySelectorAll('ds-radio')[0]!.getAttribute('name')).toBe('mine');
  });
  it('removing a control puts the field back to single mode, and what it set on the others is put back', async () => {
    const el = await mount({ label: 'Notify me about' }, BOXES);
    await settle(el);
    expect(fieldset(el)).not.toBeNull();
    boxes(el)[1]!.remove();
    boxes(el)[1]!.remove();
    await settle(el);
    expect(fieldset(el)).toBeNull();
  });
  it('leaving group mode puts back the size, in-field and invalid the field set', async () => {
    const el = await mount({ group: '', invalid: '' }, '<ds-checkbox label="Orders"></ds-checkbox><ds-checkbox label="Offers" size="sm"></ds-checkbox>');
    await settle(el);
    const [a, b] = boxes(el);
    expect(a!.hasAttribute('invalid')).toBe(true);
    el.removeAttribute('group');
    el.remove();
    await tick();
    expect(a!.hasAttribute('invalid')).toBe(false);
    expect(a!.hasAttribute('in-field')).toBe(false);
    expect(b!.getAttribute('size')).toBe('sm');
  });
});

describe('field-int-22', () => {
  it('invalid marks every option and shows the message with the icon', async () => {
    const el = await mount({ group: '', invalid: '', message: 'Choose at least one.' }, BOXES);
    await settle(el);
    for (const box of boxes(el)) expect(box.hasAttribute('invalid')).toBe(true);
    expect(root(el).querySelector('.message ds-icon')).not.toBeNull();
    el.invalid = false;
    await settle(el);
    for (const box of boxes(el)) expect(box.hasAttribute('invalid')).toBe(false);
  });
  it('required is at least one: while none is checked the first checkbox carries a custom error, and checking any clears it', async () => {
    const el = await mount({ group: '', required: '' }, BOXES);
    await settle(el);
    const [a, b] = boxes(el);
    expect(a!.validity.customError).toBe(true);
    expect(a!.validationMessage).toBe('Choose at least one');
    expect(b!.validity.customError).toBeFalsy();
    b!.shadowRoot!.querySelector('input')!.click();
    await settle(el);
    expect(a!.checkValidity()).toBe(true);
    b!.shadowRoot!.querySelector('input')!.click();
    await settle(el);
    expect(a!.checkValidity()).toBe(false);
  });
  it('a group that is not required never blocks', async () => {
    const el = await mount({ group: '' }, BOXES);
    await settle(el);
    expect(boxes(el).every((b) => b.checkValidity())).toBe(true);
  });
  it('a failed submit puts the group into Error with "Choose at least one", and checking one clears it', async () => {
    const el = await mount({ group: '', required: '', message: 'Pick at least one.' }, BOXES);
    await settle(el);
    const [a] = boxes(el);
    a!.dispatchEvent(new Event('invalid', { bubbles: false, cancelable: true, composed: true }));
    await new Promise((r) => setTimeout(r, 150));
    await settle(el);
    expect(el.invalid).toBe(true);
    expect(root(el).querySelector('.message-text')!.textContent).toBe('Choose at least one');
    for (const box of boxes(el)) expect(box.hasAttribute('invalid')).toBe(true);
    a!.shadowRoot!.querySelector('input')!.click();
    await settle(el);
    expect(el.invalid).toBe(false);
    expect(root(el).querySelector('.message-text')!.textContent).toBe('Pick at least one.');
  });
  it('the invalid event on an option is cancelled, so no browser popup shows', async () => {
    const el = await mount({ group: '', required: '' }, BOXES);
    await settle(el);
    const event = new Event('invalid', { bubbles: false, cancelable: true, composed: true });
    boxes(el)[0]!.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
  });
});

describe('field-int-22 (QA fixes)', () => {
  it('field-qa-29: the "at least one" error sits on the first box that can be validated, so a disabled first box does not let the form through', async () => {
    const el = await mount({ group: '', required: '' }, '<ds-checkbox label="Orders" disabled></ds-checkbox><ds-checkbox label="Offers"></ds-checkbox><ds-checkbox label="News"></ds-checkbox>');
    await settle(el);
    const [a, b, c] = boxes(el);
    expect(a!.validity.customError).toBeFalsy();
    expect(b!.validity.customError).toBe(true);
    expect(c!.validity.customError).toBeFalsy();
  });
  it('field-qa-30: an Input or Select in a group has no name from the field, and the field warns once', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = await mount({ group: '', label: 'Address' }, '<input type="text"><input type="text">');
    await settle(el);
    el.requestUpdate();
    await settle(el);
    expect(warn).toHaveBeenCalledTimes(1);
    expect(String(warn.mock.calls[0]![0])).toContain('no accessible name');
    const named = await mount({ group: '', label: 'Address' }, '<input type="text" aria-label="Street"><input type="text" aria-label="City">');
    await settle(named);
    expect(warn).toHaveBeenCalledTimes(1);
  });
  it('field-qa-31: a form reset clears an error the field raised itself', async () => {
    const form = document.createElement('form');
    form.innerHTML = '<ds-field group required label="Notify me about" message="Pick at least one."><ds-checkbox label="Orders"></ds-checkbox><ds-checkbox label="Offers"></ds-checkbox></ds-field>';
    document.body.appendChild(form);
    const el = form.querySelector('ds-field') as DsField;
    await settle(el);
    boxes(el)[0]!.dispatchEvent(new Event('invalid', { bubbles: false, cancelable: true, composed: true }));
    await new Promise((r) => setTimeout(r, 150));
    await settle(el);
    expect(el.invalid).toBe(true);
    form.dispatchEvent(new Event('reset', { bubbles: true }));
    await new Promise((r) => setTimeout(r, 150));
    await settle(el);
    expect(el.invalid).toBe(false);
    expect(root(el).querySelector('.message-text')!.textContent).toBe('Pick at least one.');
  });
  it('SC 2.5.3: a field around one checkbox does not replace its visible label in its name', async () => {
    const el = await mount({ label: 'Terms', message: 'Required to continue.' }, '<ds-checkbox label="I agree"></ds-checkbox>');
    await settle(el);
    const box = boxes(el)[0]!;
    expect(box.ariaLabel).toBeNull();
    expect(box.ariaDescription).toBe('Required to continue.');
  });
});

describe('field-rsp-2', () => {
  it('the live region is bounded to the field, so it cannot widen the page', () => {
    const announce = rule('.announce');
    expect(announce).toContain('max-inline-size: 100%');
    expect(announce).toContain('overflow: hidden');
    expect(announce).toContain('inset-inline-start: 0');
    expect(rule('.root')).toContain('position: relative');
  });
});

describe('field-a11y group required (ruled 2026-11-09)', () => {
  it('a required checkbox group says required in words in its legend, after the visible asterisk, and a radio group does not', async () => {
    const make = async (control: string) => {
      const field = document.createElement('ds-field') as DsField;
      field.label = 'Notifications';
      field.required = true;
      field.setAttribute('group', '');
      field.innerHTML = `${control}${control}`;
      document.body.appendChild(field);
      await field.updateComplete;
      return field;
    };
    const boxes = await make('<ds-checkbox label="Email"></ds-checkbox>');
    const legend = boxes.shadowRoot!.querySelector('legend')!;
    expect(legend.textContent!.replace(/\s+/g, ' ').trim()).toBe('Notifications* required');
    expect(legend.querySelector('.required')!.getAttribute('aria-hidden')).toBe('true');
    expect(legend.querySelector('.visually-hidden')!.textContent).toBe(' required');
    boxes.required = false;
    await boxes.updateComplete;
    expect(boxes.shadowRoot!.querySelector('legend .visually-hidden')).toBeNull();
    const radios = await make('<ds-radio name="a" label="Email"></ds-radio>');
    expect(radios.shadowRoot!.querySelector('legend .visually-hidden')).toBeNull();
    expect(radios.shadowRoot!.querySelector('fieldset')!.getAttribute('aria-required')).toBe('true');
  });
});

describe('field-qa-42 (required-label)', () => {
  it('required-label names the hidden word for the page\'s language; blank falls back to "required"', async () => {
    const field = document.createElement('ds-field') as DsField;
    field.label = 'Notifications';
    field.required = true;
    field.setAttribute('group', '');
    field.setAttribute('required-label', 'obligatoire');
    field.innerHTML = '<ds-checkbox label="Email"></ds-checkbox><ds-checkbox label="SMS"></ds-checkbox>';
    document.body.appendChild(field);
    await field.updateComplete;
    const hidden = () => field.shadowRoot!.querySelector('legend .visually-hidden')!.textContent;
    expect(hidden()).toBe(' obligatoire');
    field.requiredLabel = '  ';
    await field.updateComplete;
    expect(hidden()).toBe(' required');
  });
});

describe('field-a11y-16 (the hidden text takes no room)', () => {
  it('the visually hidden rule is 0 by 0, clipped, absolute, and has no width, padding, border or background of its own', () => {
    const rule = css.slice(css.indexOf('.visually-hidden {'), css.indexOf('}', css.indexOf('.visually-hidden {')));
    expect(rule).toContain('position: absolute');
    expect(rule).toContain('max-inline-size: 0');
    expect(rule).toContain('max-block-size: 0');
    expect(rule).toContain('overflow: hidden');
    expect(rule).toContain('clip-path: inset(50%)');
    expect(rule).toContain('white-space: nowrap');
    expect(rule).not.toMatch(/(?<![-\w])(inline-size|width):|padding|border|background|display: none|visibility: hidden/);
  });
});
