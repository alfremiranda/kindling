/**
 * alert.test.ts — alert.ac.md turned into tests, one `describe` per testable criterion id (AC2).
 *
 * happy-dom renders shadow DOM and computes attributes, events and slots, but has no layout or paint engine and no
 * accessibility tree. So the styling criteria are asserted against the real wiring (the token references baked into
 * `static styles`, cross-checked against packages/tokens/dist/tokens.css and alert.spec.json); the computed colours, the
 * wrapping, the 24/44 px boxes, focus movement in a real focus model and the accessibility tree are the browser's job:
 * apps/storybook/scripts/verify-alert-browser.mjs checks them in Chromium.
 */
import { describe, it, expect, afterEach, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { CSSResult } from 'lit';
import axe from 'axe-core';
import { DsAlert, ALERT_GLYPH } from './ds-alert.js';
import '../button/ds-button.js';

const TONES = ['neutral', 'info', 'success', 'warning', 'danger'] as const;

// process.cwd() is this package's root (packages/core) under vitest.
const tokensCss = readFileSync(resolve(process.cwd(), '../tokens/dist/tokens.css'), 'utf8');
const spec = JSON.parse(readFileSync(resolve(process.cwd(), 'src/alert/alert.spec.json'), 'utf8'));

const flat = (styles: unknown): CSSResult[] => [styles].flat(Infinity) as CSSResult[];
const css = flat(DsAlert.styles).map((s) => s.cssText).join('\n');

function rule(selector: string): string {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`no rule for ${selector}`);
  return css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start));
}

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

async function mount(attrs: Record<string, string> = {}, content = 'Your bank declined the card.', parent: HTMLElement = document.body): Promise<DsAlert> {
  const el = document.createElement('ds-alert') as DsAlert;
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.innerHTML = content;
  parent.appendChild(el);
  await el.updateComplete;
  return el;
}
const q = <T extends Element = HTMLElement>(el: DsAlert, selector: string): T | null => el.shadowRoot!.querySelector<T>(selector);
const root = (el: DsAlert): HTMLElement => q(el, '.root')!;
const close = (el: DsAlert): HTMLButtonElement | null => q<HTMLButtonElement>(el, '.close');

const FULL =
  '<span slot="title">Payment failed</span>Your bank declined the card. Try another payment method.' +
  '<ds-button slot="actions" size="sm" variant="outline">Try again</ds-button><ds-button slot="actions" size="sm" variant="ghost">View details</ds-button>';

afterEach(() => {
  document.body.innerHTML = '';
  vi.restoreAllMocks();
});

describe('alert-bld-1', () => {
  const selector = (tone: string) => (tone === 'neutral' ? ':host' : `:host([tone='${tone}'])`);
  it.each(TONES)('%s: the background, border and icon colours come from alert/<property>/%s', (tone) => {
    const b = rule(selector(tone));
    expect(b).toContain(`--_bg: var(--ds-alert-background-${tone})`);
    expect(b).toContain(`--_bd: var(--ds-alert-border-${tone})`);
    expect(b).toContain(`--_ic: var(--ds-alert-icon-${tone})`);
  });
  it('the title, message and close colours come from their tokens', () => {
    expect(rule('.title')).toContain('color: var(--ds-alert-title-foreground)');
    expect(rule('.body')).toContain('color: var(--ds-alert-body-foreground)');
    expect(rule('.close')).toContain('color: var(--ds-alert-close-foreground)');
    expect(rule('.root')).toContain('background: var(--_bg)');
    expect(rule('.root')).toContain('border: var(--_bw) solid var(--_bd)');
    expect(rule('.icon')).toContain('--ds-icon-foreground-default: var(--_ic)');
  });
  it('every colour token in the spec exists in tokens.css, as the CSS variable the styles use', () => {
    const own = (spec.tokens as Array<{ path: string; tier: string }>).filter((t) => t.tier === 'component' && t.path.startsWith('alert/'));
    expect(own).toHaveLength(18);
    for (const t of own) {
      const name = `--ds-${t.path.replaceAll('/', '-')}`;
      expect(tokensCss, t.path).toContain(`${name}:`);
      expect(css, t.path).toContain(name);
    }
  });
  it('R2/R1: no colour literal, no raw px, no primitive token anywhere in the styles', () => {
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b/i);
    expect(css).not.toMatch(/\brgba?\(|\bhsla?\(/i);
    expect(css).not.toContain('--ds-color-primitive');
    expect(css).not.toContain('--ds-primitive');
    // the 1280 breakpoint in @media cannot read a token (the Layout-mode boundary, as in Button)
    const withoutAllowed = css.replace(/\*\s*1px/g, '').replace(/\(min-width:\s*1280px\)/g, '');
    expect(withoutAllowed).not.toMatch(/\d+(\.\d+)?px/);
  });
});

describe('alert-bld-2', () => {
  it('padding, gaps, corners, border, icon and close sizes come from tokens', () => {
    expect(css).toContain('--_pad-i: calc(var(--ds-spacing-inline-lg, 16) * 1px)');
    expect(css).toContain('--_pad-b: calc(var(--ds-spacing-inset-sm, 12) * 1px)');
    expect(css).toContain('--_gap: calc(var(--ds-spacing-inline-md, 12) * 1px)');
    expect(css).toContain('--_gap-c: calc(var(--ds-spacing-inline-xs, 4) * 1px)');
    expect(css).toContain('--_gap-a: calc(var(--ds-spacing-inline-sm, 8) * 1px)');
    expect(css).toContain('--_rad: calc(var(--ds-radius-container, 12) * 1px)');
    expect(css).toContain('--_rad-c: calc(var(--ds-radius-control, 6) * 1px)');
    expect(css).toContain('--_bw: calc(var(--ds-size-border-default, 1) * 1px)');
    expect(css).toContain('--_ico: calc(var(--ds-size-icon-md, 20) * 1px)');
    expect(css).toContain('--_close: calc(var(--ds-size-component-xs, 24) * 1px)');
    const r = rule('.root');
    expect(r).toContain('padding-inline: var(--_pad-i)');
    expect(r).toContain('padding-block: var(--_pad-b)');
    expect(r).toContain('gap: var(--_gap)');
    expect(r).toContain('border-radius: var(--_rad)');
    expect(rule('.content')).toContain('gap: var(--_gap-c)');
    const a = rule('.actions');
    expect(a).toContain('gap: var(--_gap-a)');
    expect(a).toContain('padding-block-start: var(--_gap-a)');
    expect(rule('.icon')).toContain('inline-size: var(--_ico)');
    const c = rule('.close');
    expect(c).toContain('inline-size: var(--_close)');
    expect(c).toContain('block-size: var(--_close)');
    expect(c).toContain('border-radius: var(--_rad-c)');
  });
  it('the close icon is size/icon/sm', async () => {
    const el = await mount({ dismissible: '' });
    expect(q(el, '.close ds-icon')!.getAttribute('size')).toBe('sm');
    expect(q(el, '.icon ds-icon')!.getAttribute('size')).toBe('md');
  });
  it('the tokens hold the Figma numbers: 16, 12, 12, 4, 8, 12, 6, 1, 20, 16 and 24', () => {
    for (const [name, value] of [['spacing-inline-lg', 16], ['spacing-inset-sm', 12], ['spacing-inline-md', 12], ['spacing-inline-xs', 4], ['spacing-inline-sm', 8], ['radius-container', 12], ['radius-control', 6], ['size-border-default', 1], ['size-icon-md', 20], ['size-icon-sm', 16], ['size-component-xs', 24]] as const) {
      expect(tokensCss, name).toMatch(new RegExp(`--ds-${name}:\\s*${value}\\s*;`));
    }
  });
});

describe('alert-bld-3', () => {
  it('the title is typography/label/md and the message typography/body/sm', () => {
    const t = rule('.title');
    expect(t).toContain('font-weight: var(--ds-typography-weight-label-md)');
    expect(t).toContain('font-size: calc(var(--ds-typography-size-label-md) / 16 * 1rem)');
    expect(t).toContain('line-height: calc(var(--ds-typography-line-height-label-md) / 16 * 1rem)');
    const b = rule('.body');
    expect(b).toContain('font-weight: var(--ds-typography-weight-body-sm)');
    expect(b).toContain('font-size: calc(var(--ds-typography-size-body-sm) / 16 * 1rem)');
    expect(b).toContain('line-height: calc(var(--ds-typography-line-height-body-sm) / 16 * 1rem)');
  });
});

describe('alert-bld-4', () => {
  it('defaults: neutral, not dismissible, live none', async () => {
    const el = await mount();
    expect([el.tone, el.dismissible, el.live]).toEqual(['neutral', false, 'none']);
  });
  it('no role, no close button, no title or actions row showing', async () => {
    const el = await mount();
    expect(root(el).hasAttribute('role')).toBe(false);
    expect(el.hasAttribute('role')).toBe(false);
    expect(close(el)).toBeNull();
    expect(q(el, '.title')!.hasAttribute('hidden')).toBe(true);
    expect(q(el, '.actions')!.hasAttribute('hidden')).toBe(true);
  });
  it('the tone, dismissible and live reflect to attributes', async () => {
    const el = await mount();
    Object.assign(el, { tone: 'danger', dismissible: true, live: 'polite' });
    await el.updateComplete;
    expect([el.getAttribute('tone'), el.hasAttribute('dismissible'), el.getAttribute('live')]).toEqual(['danger', true, 'polite']);
  });
  it('it is a block that fills its container, and [hidden] hides it', () => {
    expect(rule(':host')).toContain('display: block');
    expect(rule(':host([hidden])')).toContain('display: none');
    expect(rule('.root')).toContain('inline-size: 100%');
  });
});

describe('alert-bld-5', () => {
  it('each tone shows its glyph, decorative', async () => {
    for (const tone of TONES) {
      const el = await mount({ tone });
      expect(q(el, '.icon ds-icon')!.getAttribute('name'), tone).toBe(ALERT_GLYPH[tone]);
      expect(q(el, '.icon')!.getAttribute('aria-hidden')).toBe('true');
    }
  });
  it('the glyphs are info, info, check-circle, alert-triangle and alert-circle', () => {
    expect(ALERT_GLYPH).toEqual({ neutral: 'info', info: 'info', success: 'check-circle', warning: 'alert-triangle', danger: 'alert-circle' });
  });
  it('the icon box is one line tall of the first line: the message line (body/sm) without a title, the title line (label/md) with one', async () => {
    // rem, like the text it sits beside, so the icon stays on the first line under text-only zoom (alert-qa-18)
    expect(css).toContain('--_line: calc(var(--ds-typography-line-height-body-sm, 20) / 16 * 1rem)');
    expect(css).toContain('--_line-title: calc(var(--ds-typography-line-height-label-md, 17) / 16 * 1rem)');
    expect(rule('.icon')).toContain('block-size: var(--_line)');
    expect(rule('.root.has-title .icon')).toContain('block-size: var(--_line-title)');
    expect(rule('.root')).toContain('align-items: flex-start');
    expect(root(await mount()).classList.contains('has-title')).toBe(false);
    expect(root(await mount({}, '<span slot="title">Payment failed</span>Message')).classList.contains('has-title')).toBe(true);
  });
});

describe('alert-bld-6', () => {
  it('the title row shows only for a non-empty title element', async () => {
    const without = await mount();
    expect(q(without, '.title')!.hasAttribute('hidden')).toBe(true);
    const empty = await mount({}, '<span slot="title">  </span>message');
    expect(q(empty, '.title')!.hasAttribute('hidden')).toBe(true);
    const withTitle = await mount({}, '<span slot="title">Payment failed</span>message');
    expect(q(withTitle, '.title')!.hasAttribute('hidden')).toBe(false);
  });
  it('the actions row shows only when something is slotted as actions', async () => {
    const without = await mount();
    expect(q(without, '.actions')!.hasAttribute('hidden')).toBe(true);
    const one = await mount({}, 'message<ds-button slot="actions" size="sm">Try again</ds-button>');
    expect(q(one, '.actions')!.hasAttribute('hidden')).toBe(false);
  });
  it('a title or an action added or removed later updates the rows', async () => {
    const el = await mount();
    const title = document.createElement('span');
    title.slot = 'title';
    title.textContent = 'Late title';
    el.appendChild(title);
    const action = document.createElement('ds-button');
    action.slot = 'actions';
    action.setAttribute('size', 'sm');
    action.textContent = 'Go';
    el.appendChild(action);
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect(q(el, '.title')!.hasAttribute('hidden')).toBe(false);
    expect(q(el, '.actions')!.hasAttribute('hidden')).toBe(false);
    title.remove();
    action.remove();
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect(q(el, '.title')!.hasAttribute('hidden')).toBe(true);
    expect(q(el, '.actions')!.hasAttribute('hidden')).toBe(true);
  });
  it('the three slots exist: title, default and actions', async () => {
    const el = await mount();
    expect(q(el, 'slot[name="title"]')).not.toBeNull();
    expect(q(el, '.body slot:not([name])')).not.toBeNull();
    expect(q(el, 'slot[name="actions"]')).not.toBeNull();
  });
});

describe('alert-int-1', () => {
  it('activating the close button fires ds-dismiss once (empty detail, bubbles, composed, cancelable) and removes the alert', async () => {
    const el = await mount({ dismissible: '' });
    const events: CustomEvent[] = [];
    document.body.addEventListener('ds-dismiss', (e) => events.push(e as CustomEvent));
    close(el)!.click();
    expect(events).toHaveLength(1);
    expect(events[0]!.detail).toEqual({});
    expect(events[0]!.bubbles && events[0]!.composed && events[0]!.cancelable).toBe(true);
    expect(el.isConnected).toBe(false);
  });
  it('the close button is a native button, so Enter and Space activate it', async () => {
    const el = await mount({ dismissible: '' });
    expect(close(el)!.tagName).toBe('BUTTON');
    expect(close(el)!.getAttribute('type')).toBe('button');
  });
  it('no close button, no dismissal', async () => {
    const el = await mount();
    expect(close(el)).toBeNull();
  });
});

describe('alert-int-2', () => {
  it('a cancelled ds-dismiss keeps the alert, and leaves focus on the close button', async () => {
    const el = await mount({ dismissible: '' });
    el.addEventListener('ds-dismiss', (e) => e.preventDefault());
    close(el)!.focus();
    close(el)!.click();
    expect(el.isConnected).toBe(true);
    expect(el.shadowRoot!.activeElement).toBe(close(el));
  });
});

describe('alert-int-3', () => {
  it('the alert is not a tab stop; the actions and the close button are the only focusable things, in reading order', async () => {
    const el = await mount({ dismissible: '' }, FULL);
    expect(el.hasAttribute('tabindex')).toBe(false);
    expect(root(el).hasAttribute('tabindex')).toBe(false);
    const focusables = [...el.shadowRoot!.querySelectorAll('[tabindex], button, a, input')];
    expect(focusables).toEqual([close(el)]);
    const slotted = [...el.querySelectorAll('[slot="actions"]')].map((b) => b.textContent);
    expect(slotted).toEqual(['Try again', 'View details']);
    // reading order: the actions slot sits inside .content, before the close button in the shadow tree
    const tree = [...el.shadowRoot!.querySelectorAll('slot[name="actions"], .close')].map((n) => n.className || (n as HTMLSlotElement).name);
    expect(tree).toEqual(['actions', 'close']);
  });
});

describe('alert-int-4', () => {
  it('after dismissal focus goes to the next focusable element in document order', async () => {
    document.body.innerHTML = '<button id="before">before</button><div id="host"></div><button id="after">after</button>';
    const el = await mount({ dismissible: '' }, 'msg', document.getElementById('host')!);
    vi.spyOn(el, 'matches').mockImplementation((s: string) => s === ':focus-within' || HTMLElement.prototype.matches.call(el, s));
    close(el)!.click();
    expect(document.activeElement?.id).toBe('after');
    expect(el.isConnected).toBe(false);
  });
  it('with nothing after it, focus goes to the previous focusable element', async () => {
    document.body.innerHTML = '<button id="before">before</button><div id="host"></div>';
    const el = await mount({ dismissible: '' }, 'msg', document.getElementById('host')!);
    vi.spyOn(el, 'matches').mockImplementation((s: string) => s === ':focus-within' || HTMLElement.prototype.matches.call(el, s));
    close(el)!.click();
    expect(document.activeElement?.id).toBe('before');
  });
  it('with no focusable element at all, focus goes to the region the alert was in, and its temporary tabindex is cleaned up', async () => {
    document.body.innerHTML = '<section id="region"></section>';
    const el = await mount({ dismissible: '' }, 'msg', document.getElementById('region')!);
    vi.spyOn(el, 'matches').mockImplementation((s: string) => s === ':focus-within' || HTMLElement.prototype.matches.call(el, s));
    close(el)!.click();
    const region = document.getElementById('region')!;
    expect(document.activeElement).toBe(region);
    expect(region.getAttribute('tabindex')).toBe('-1');
    region.blur();
    expect(region.hasAttribute('tabindex')).toBe(false);
  });
  it('elements inside the alert itself, disabled or hidden elements, and tabindex=-1 are skipped', async () => {
    document.body.innerHTML = '<div id="host"></div><button id="dis" disabled>d</button><button id="neg" tabindex="-1">n</button><button id="hid" hidden>h</button><button id="ok">ok</button>';
    const el = await mount({ dismissible: '' }, '<ds-button slot="actions" size="sm">inside</ds-button>', document.getElementById('host')!);
    vi.spyOn(el, 'matches').mockImplementation((s: string) => s === ':focus-within' || HTMLElement.prototype.matches.call(el, s));
    close(el)!.click();
    expect(document.activeElement?.id).toBe('ok');
  });
});

describe('alert-int-5', () => {
  it('when focus was not inside the alert, dismissal leaves it where it is', async () => {
    document.body.innerHTML = '<button id="before">before</button><div id="host"></div><button id="after">after</button>';
    const el = await mount({ dismissible: '' }, 'msg', document.getElementById('host')!);
    document.getElementById('before')!.focus();
    close(el)!.click();
    expect(document.activeElement?.id).toBe('before');
    expect(el.isConnected).toBe(false);
  });
});

describe('alert-int-6', () => {
  it('inserting an alert does not move focus, it is not focusable, and it is still there later', async () => {
    document.body.innerHTML = '<button id="b">b</button>';
    document.getElementById('b')!.focus();
    const el = await mount({ live: 'polite', dismissible: '' }, FULL);
    expect(document.activeElement?.id).toBe('b');
    expect(el.tabIndex).toBe(-1);
    await new Promise((r) => setTimeout(r, 60));
    expect(el.isConnected).toBe(true);
  });
  it('the source has no timer, no autofocus and no focus() call on render', () => {
    const src = readFileSync(resolve(process.cwd(), 'src/alert/ds-alert.ts'), 'utf8');
    expect(src).not.toMatch(/setInterval|requestAnimationFrame|autofocus/);
    // the one timer only disarms a pending hand-off after a second; nothing dismisses the alert
    expect(src.match(/setTimeout\(/g)).toHaveLength(1);
    expect(src.match(/\.focus\(/g)).toHaveLength(3); // only the hand-off after a dismissal: the candidate, its call, and the region
  });
});

describe('alert-rsp-1', () => {
  it('the content column can shrink and the text wraps, even an unbroken string', () => {
    expect(rule('.content')).toContain('min-inline-size: 0');
    expect(rule('.title')).toContain('overflow-wrap: anywhere');
    expect(rule('.body')).toContain('overflow-wrap: anywhere');
    expect(rule('.icon')).toContain('flex: none');
    expect(rule('.close')).toContain('flex: none');
  });
});

describe('alert-rsp-2', () => {
  it('the actions row wraps', () => {
    expect(rule('.actions')).toContain('display: flex');
    expect(rule('.actions')).toContain('flex-wrap: wrap');
  });
});

describe('alert-a11y-1', () => {
  it('none has no role, polite is status, assertive is alert', async () => {
    const roleOf = async (live?: string) => root(await mount(live ? { live } : {})).getAttribute('role');
    expect(await roleOf()).toBeNull();
    expect(await roleOf('none')).toBeNull();
    expect(await roleOf('polite')).toBe('status');
    expect(await roleOf('assertive')).toBe('alert');
  });
  it('an unknown live value has no role', async () => {
    expect(root(await mount({ live: 'rude' })).getAttribute('role')).toBeNull();
  });
  it('the role lives on the root part, not on the host', async () => {
    const el = await mount({ live: 'assertive' });
    expect(el.hasAttribute('role')).toBe(false);
  });
});

describe('alert-a11y-2', () => {
  it('there is one button, named Dismiss, with a decorative icon', async () => {
    const el = await mount({ dismissible: '' });
    const buttons = el.shadowRoot!.querySelectorAll('button');
    expect(buttons).toHaveLength(1);
    expect(buttons[0]!.getAttribute('aria-label')).toBe('Dismiss');
    expect(q(el, '.close ds-icon')!.getAttribute('aria-hidden')).toBe('true');
  });
  it('dismiss-label names the button in the page\'s language, and an empty one falls back to Dismiss', async () => {
    const fr = await mount({ dismissible: '', 'dismiss-label': 'Fermer' });
    expect(fr.dismissLabel).toBe('Fermer');
    expect(close(fr)!.getAttribute('aria-label')).toBe('Fermer');
    fr.dismissLabel = '';
    await fr.updateComplete;
    expect(close(fr)!.getAttribute('aria-label')).toBe('Dismiss');
    fr.dismissLabel = '   ';
    await fr.updateComplete;
    expect(close(fr)!.getAttribute('aria-label')).toBe('Dismiss'); // whitespace only is empty too (alert-qa-20)
  });
});

describe('alert-a11y-3', () => {
  it('the close button is size/component/xs (24), with an extender to size/touch/target (44) that desktop removes', () => {
    expect(rule('.close')).toContain('inline-size: var(--_close)');
    expect(css).toContain('--_touch: calc(var(--ds-size-touch-target, 44) * 1px)');
    const ext = rule('.close::after');
    expect(ext).toContain("content: ''");
    expect(ext).toContain('inset-inline: calc((var(--_close) - var(--_touch)) / 2)');
    expect(ext).toContain('inset-block: calc((var(--_close) - var(--_touch)) / 2)');
    const desktop = css.slice(css.indexOf('@media (min-width: 1280px)'));
    expect(desktop).toContain('content: none');
  });
  it('the tokens hold 24 and 44', () => {
    expect(tokensCss).toMatch(/--ds-size-component-xs:\s*24\s*;/);
    expect(tokensCss).toMatch(/--ds-size-touch-target:\s*44\s*;/);
  });
});

describe('alert-a11y-5', () => {
  it.each(['light', 'dark'] as const)('the title and the message are at least 4.5:1, and the icon and close icon at least 3:1, against every tone, %s', (mode) => {
    for (const tone of TONES) {
      const bg = `ds-alert-background-${tone}`;
      expect(ratio('ds-alert-title-foreground', bg, mode), `title ${tone} ${mode}`).toBeGreaterThanOrEqual(4.5);
      expect(ratio('ds-alert-body-foreground', bg, mode), `body ${tone} ${mode}`).toBeGreaterThanOrEqual(4.5);
      expect(ratio(`ds-alert-icon-${tone}`, bg, mode), `icon ${tone} ${mode}`).toBeGreaterThanOrEqual(3);
      expect(ratio('ds-alert-close-foreground', bg, mode), `close ${tone} ${mode}`).toBeGreaterThanOrEqual(3);
    }
  });
});

describe('alert-a11y-6', () => {
  it('the close button has the F13a double ring on keyboard focus', () => {
    const r = rule('.close:focus-visible');
    expect(r).toContain('outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus)');
    expect(r).toContain('outline-offset: var(--_bw-focus)');
    expect(css).toContain('--_bw-focus: calc(var(--ds-size-border-focus, 3) * 1px)');
  });
  it('the ring fits in the alert\'s padding (ring plus gap is 6, the smaller padding is 12)', () => {
    expect(tokensCss).toMatch(/--ds-size-border-focus:\s*3\s*;/);
    expect(tokensCss).toMatch(/--ds-spacing-inset-sm:\s*12\s*;/);
  });
});

describe('alert-a11y-7', () => {
  it('in forced colours the alert keeps a CanvasText border and text, and the close button a ButtonText border', () => {
    const forced = css.slice(css.indexOf('@media (forced-colors: active)'));
    expect(forced).toContain('border: calc(var(--ds-size-border-default, 1) * 1px) solid CanvasText');
    expect(forced).toContain('color: CanvasText');
    expect(forced).toContain('border: calc(var(--ds-size-border-default, 1) * 1px) solid ButtonText');
    expect(forced).toContain('color: ButtonText');
    expect(forced).toContain('--ds-icon-foreground-default: CanvasText');
  });
});

describe('alert-a11y-8', () => {
  it('axe finds nothing on every tone, plain, full and dismissible, in each live mode', async () => {
    const wrapper = document.createElement('div');
    document.body.appendChild(wrapper);
    for (const tone of TONES) {
      for (const live of ['none', 'polite', 'assertive']) {
        const el = document.createElement('ds-alert') as DsAlert;
        el.setAttribute('tone', tone);
        el.setAttribute('live', live);
        el.setAttribute('dismissible', '');
        el.innerHTML = FULL;
        wrapper.appendChild(el);
      }
    }
    await Promise.all([...wrapper.children].map((c) => (c as DsAlert).updateComplete));
    const result = await axe.run(wrapper, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(' | ')}`)).toEqual([]);
  });
});

describe('alert-a11y-9', () => {
  it('nothing slides, fades or resizes: the only transition is the close button\'s background colour', () => {
    expect(css).not.toContain('animation');
    expect(css).not.toContain('transform');
    expect(css.match(/transition-property:\s*([^;]+);/g)).toEqual(['transition-property: background-color;']);
    expect(rule('.close')).toContain('transition-duration: var(--ds-duration-fast, 120ms)');
    expect(rule('.close')).toContain('transition-timing-function: var(--ds-easing-standard, ease)');
  });
});

describe('alert-cmp-1', () => {
  it('outline and ghost small buttons in the actions slot are assigned to the actions row, in order', async () => {
    const el = await mount({}, FULL);
    const slot = q<HTMLSlotElement>(el, 'slot[name="actions"]')!;
    const assigned = slot.assignedElements();
    expect(assigned.map((a) => [a.localName, a.getAttribute('size'), a.getAttribute('variant')])).toEqual([
      ['ds-button', 'sm', 'outline'],
      ['ds-button', 'sm', 'ghost'],
    ]);
  });
  it('more than two actions, or a button that is not small, warns once', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await mount({}, 'm<ds-button slot="actions" size="sm">a</ds-button><ds-button slot="actions" size="sm">b</ds-button><ds-button slot="actions" size="sm">c</ds-button>');
    expect(warn).toHaveBeenCalledTimes(1);
    expect(String(warn.mock.calls[0]![0])).toContain('one or two actions');
    warn.mockClear();
    await mount({}, 'm<ds-button slot="actions">default size</ds-button>');
    expect(warn).toHaveBeenCalledTimes(1);
    expect(String(warn.mock.calls[0]![0])).toContain('size="sm"');
  });
});

describe('alert-int-7', () => {
  const inFocus = (el: DsAlert) => vi.spyOn(el, 'matches').mockImplementation((s: string) => s === ':focus-within' || HTMLElement.prototype.matches.call(el, s));
  it('a consumer that cancels ds-dismiss and removes the alert itself still gets the hand-off, and never ends on body', async () => {
    document.body.innerHTML = '<button id="before">before</button><div id="host"></div><button id="after">after</button>';
    const el = await mount({ dismissible: '' }, 'msg', document.getElementById('host')!);
    inFocus(el);
    el.addEventListener('ds-dismiss', (e) => {
      e.preventDefault();
      el.remove(); // what a controlled framework does
    });
    close(el)!.click();
    await Promise.resolve();
    expect(document.activeElement?.id).toBe('after');
  });
  it('a cancelled dismissal where the alert stays does not move focus later', async () => {
    document.body.innerHTML = '<button id="after">after</button>';
    const el = await mount({ dismissible: '' }, 'msg');
    inFocus(el);
    el.addEventListener('ds-dismiss', (e) => e.preventDefault());
    close(el)!.click();
    await new Promise((r) => setTimeout(r, 1100));
    el.remove(); // removed long after the one-second window
    await Promise.resolve();
    expect(document.activeElement?.id).not.toBe('after');
  });
  it('a candidate that does not take focus (inert, hidden outside a modal) is skipped for the next one', async () => {
    document.body.innerHTML = '<button id="before">before</button><div id="host"></div><button id="blocked">blocked</button><button id="later">later</button>';
    const el = await mount({ dismissible: '' }, 'msg', document.getElementById('host')!);
    inFocus(el);
    vi.spyOn(document.getElementById('blocked')!, 'focus').mockImplementation(() => {}); // like an inert element: focus() silently does nothing
    close(el)!.click();
    expect(document.activeElement?.id).toBe('later');
  });
  it('the next stop can be another dismissible alert: its Dismiss button', async () => {
    document.body.innerHTML = '<div id="a"></div><div id="b"></div>';
    const first = await mount({ dismissible: '' }, 'one', document.getElementById('a')!);
    const second = await mount({ dismissible: '' }, 'two', document.getElementById('b')!);
    inFocus(first);
    const spy = vi.spyOn(close(second)!, 'focus');
    close(first)!.click();
    expect(spy).toHaveBeenCalledTimes(1);
  });
  it('an alert alone inside a shadow root hands focus to what follows its host', async () => {
    document.body.innerHTML = '<button id="before">before</button><div id="host"></div><button id="after">after</button>';
    const host = document.getElementById('host')!;
    const shadow = host.attachShadow({ mode: 'open' });
    const el = await mount({ dismissible: '' }, 'msg', shadow as unknown as HTMLElement);
    inFocus(el);
    close(el)!.click();
    expect(document.activeElement?.id).toBe('after');
  });
  it('a custom element that delegates focus, and a contenteditable, count as stops', async () => {
    document.body.innerHTML = '<div id="host"></div><div id="ce" contenteditable="true">x</div>';
    const el = await mount({ dismissible: '' }, 'msg', document.getElementById('host')!);
    inFocus(el);
    close(el)!.click();
    expect(document.activeElement?.id).toBe('ce');
  });
});

describe('alert-bld-3 (title reset)', () => {
  it('a slotted heading or paragraph in the title slot loses its browser margins and font', () => {
    const r = ruleIn(css, "slot[name='title']::slotted(*)");
    expect(r).toContain('margin: 0');
    expect(r).toContain('font: inherit');
  });
});

function ruleIn(source: string, selector: string): string {
  const start = source.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`no rule for ${selector}`);
  return source.slice(source.indexOf('{', start) + 1, source.indexOf('}', start));
}

describe('alert-int-7 (QA run 2)', () => {
  const inFocus = (el: DsAlert) => vi.spyOn(el, 'matches').mockImplementation((s: string) => s === ':focus-within' || HTMLElement.prototype.matches.call(el, s));
  it('alert-qa-14: if the consumer has already put focus somewhere, the deferred hand-off leaves it there', async () => {
    document.body.innerHTML = '<button id="mine">mine</button><div id="host"></div><button id="after">after</button>';
    const el = await mount({ dismissible: '' }, 'msg', document.getElementById('host')!);
    inFocus(el);
    el.addEventListener('ds-dismiss', (e) => {
      e.preventDefault();
      document.getElementById('mine')!.focus();
      el.remove();
    });
    close(el)!.click();
    await Promise.resolve();
    expect(document.activeElement?.id).toBe('mine');
  });
  it('alert-qa-15: another alert with an action is entered at its action, not at its Dismiss button', async () => {
    document.body.innerHTML = '<div id="a"></div><div id="b"></div>';
    const first = await mount({ dismissible: '' }, 'one', document.getElementById('a')!);
    const second = await mount({ dismissible: '' }, 'two<ds-button id="act" slot="actions" size="sm">Go</ds-button>', document.getElementById('b')!);
    inFocus(first);
    const closeSpy = vi.spyOn(close(second)!, 'focus');
    const actionSpy = vi.spyOn(document.getElementById('act')!, 'focus');
    close(first)!.click();
    expect(actionSpy).toHaveBeenCalled();
    expect(closeSpy).not.toHaveBeenCalled();
  });
  it('alert-qa-16: paragraphs, lists and headings in the message lose their margins', () => {
    const r = css.slice(css.indexOf("slot:not([name])::slotted(p)"));
    expect(r).toContain('margin-block: 0');
    for (const tag of ['p', 'ul', 'ol', 'h1', 'h4', 'h6']) expect(css).toContain(`slot:not([name])::slotted(${tag})`);
  });
});
