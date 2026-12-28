/**
 * toast.test.ts — toast.ac.md turned into tests, one `describe` per testable criterion id (AC2).
 *
 * happy-dom renders shadow DOM and computes attributes, events, slots and timers (here faked), but has no layout or paint engine,
 * no real focus model for :focus-within and no accessibility tree. So the styling criteria are asserted against the real wiring
 * (the token references baked into `static styles`, cross-checked against packages/tokens/dist/tokens.css and toast.spec.json); the
 * computed colours, the placement, the stacking in a real layout, the pointer pass-through and the accessibility tree are the
 * browser's job: apps/storybook/scripts/verify-toast-browser.mjs checks them in Chromium.
 */
import { describe, it, expect, afterEach, beforeEach, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { CSSResult } from 'lit';
import axe from 'axe-core';
import { DsToast, TOAST_GLYPH, TOAST_DURATION, TOAST_DURATION_WITH_ACTION } from './ds-toast.js';
import { DsToaster, toast, TOAST_MAX_VISIBLE } from './ds-toaster.js';

const TONES = ['neutral', 'info', 'success', 'warning', 'danger'] as const;

// process.cwd() is this package's root (packages/core) under vitest.
const tokensCss = readFileSync(resolve(process.cwd(), '../tokens/dist/tokens.css'), 'utf8');
const spec = JSON.parse(readFileSync(resolve(process.cwd(), 'src/toast/toast.spec.json'), 'utf8'));

const flat = (styles: unknown): CSSResult[] => [styles].flat(Infinity) as CSSResult[];
const css = flat(DsToast.styles).map((s) => s.cssText).join('\n');
const toasterCss = flat(DsToaster.styles).map((s) => s.cssText).join('\n');

const ruleIn = (source: string, selector: string): string => {
  const start = source.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`no rule for ${selector}`);
  return source.slice(source.indexOf('{', start) + 1, source.indexOf('}', start));
};
const rule = (selector: string) => ruleIn(css, selector);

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

async function mount(attrs: Record<string, string> = {}, content = 'We will reply within one business day.', parent: HTMLElement = document.body): Promise<DsToast> {
  const el = document.createElement('ds-toast') as DsToast;
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.innerHTML = content;
  parent.appendChild(el);
  await el.updateComplete;
  return el;
}
const q = <T extends Element = HTMLElement>(el: Element, selector: string): T | null => el.shadowRoot!.querySelector<T>(selector);
const root = (el: DsToast): HTMLElement => q(el, '.root')!;
const close = (el: DsToast): HTMLButtonElement | null => q<HTMLButtonElement>(el, '.close');
const FULL = '<span slot="title">Item deleted</span>You can bring it back for 30 days.<ds-button slot="action" size="sm" variant="ghost">Undo</ds-button>';

const dismissals = (el: Element): Array<{ reason: string; bubbles: boolean; composed: boolean; cancelable: boolean; detail: unknown }> => {
  const seen: Array<{ reason: string; bubbles: boolean; composed: boolean; cancelable: boolean; detail: unknown }> = [];
  el.addEventListener('ds-dismiss', (e) => {
    const ev = e as CustomEvent;
    seen.push({ reason: ev.detail.reason, bubbles: ev.bubbles, composed: ev.composed, cancelable: ev.cancelable, detail: ev.detail });
  });
  return seen;
};

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  document.body.innerHTML = '';
});

describe('toast-bld-1', () => {
  it('the card, the border, the text and the close button come from toast/<property> tokens', () => {
    const r = rule('.root');
    expect(r).toContain('border: var(--_bw) solid var(--ds-toast-border)');
    expect(r).toContain('background: var(--ds-toast-background)');
    expect(rule('.title')).toContain('color: var(--ds-toast-title-foreground)');
    expect(rule('.message')).toContain('color: var(--ds-toast-message-foreground)');
    expect(rule('.close')).toContain('color: var(--ds-toast-close-foreground)');
    expect(rule('.icon')).toContain('--ds-icon-foreground-default: var(--_ic)');
  });
  const selector = (tone: string) => (tone === 'neutral' ? ':host' : `:host([tone='${tone}'])`);
  it.each(TONES)('%s: the icon colour comes from toast/icon/%s', (tone) => {
    expect(ruleIn(css, selector(tone))).toContain(`--_ic: var(--ds-toast-icon-${tone})`);
  });
  it('every colour token in the spec exists in tokens.css, as the CSS variable the styles use', () => {
    const own = (spec.tokens as Array<{ path: string; tier: string }>).filter((t) => t.tier === 'component' && t.path.startsWith('toast/'));
    expect(own).toHaveLength(11);
    for (const t of own) {
      const name = `--ds-${t.path.replaceAll('/', '-')}`;
      expect(tokensCss, t.path).toContain(`${name}:`);
      // toast/width belongs to the toaster; the other ten colour the toast
      expect(t.path === 'toast/width' ? toasterCss : css, t.path).toContain(name);
    }
  });
  it('R2/R1: no colour literal, no raw px, no primitive token anywhere in the styles', () => {
    for (const source of [css, toasterCss]) {
      expect(source).not.toMatch(/#[0-9a-f]{3,8}\b/i);
      expect(source).not.toMatch(/\brgba?\(|\bhsla?\(/i);
      expect(source).not.toContain('--ds-color-primitive');
      expect(source).not.toContain('--ds-primitive');
      // the 768 and 1280 breakpoints in @media, and the 360 of toast/width in @container, cannot read a token
      const withoutAllowed = source.replace(/\*\s*1px/g, '').replace(/\(min-width:\s*(768|1280)px\)/g, '').replace(/\(width < 320px\)/g, '');
      expect(withoutAllowed).not.toMatch(/\d+(\.\d+)?px/);
    }
  });
});

describe('toast-bld-2', () => {
  it('padding, gaps, corners, border, shadow, icon and close sizes come from tokens', () => {
    expect(css).toContain('--_pad-i: calc(var(--ds-spacing-inline-lg, 16) * 1px)');
    expect(css).toContain('--_pad-b: calc(var(--ds-spacing-inset-sm, 12) * 1px)');
    expect(css).toContain('--_gap: calc(var(--ds-spacing-inline-md, 12) * 1px)');
    expect(css).toContain('--_gap-c: calc(var(--ds-spacing-stack-2xs, 2) * 1px)');
    expect(css).toContain('--_rad: calc(var(--ds-radius-container, 12) * 1px)');
    expect(css).toContain('--_rad-c: calc(var(--ds-radius-control, 6) * 1px)');
    expect(css).toContain('--_bw: calc(var(--ds-size-border-default, 1) * 1px)');
    expect(css).toContain('--_ico: calc(var(--ds-size-icon-md, 20) * 1px)');
    expect(css).toContain('--_close: calc(var(--ds-size-component-xs, 24) * 1px)');
    const r = rule('.root');
    expect(r).toContain('padding-inline: var(--_pad-i)');
    expect(r).toContain('padding-block: var(--_pad-b)');
    expect(r).toContain('gap: var(--_gap)');
    expect(r).toContain('align-items: center');
    expect(r).toContain('border-radius: var(--_rad)');
    expect(r).toContain('box-shadow: var(--ds-elevation-3)');
    expect(rule('.content')).toContain('gap: var(--_gap-c)');
    expect(rule('.icon')).toContain('inline-size: var(--_ico)');
    const c = rule('.close');
    expect(c).toContain('inline-size: var(--_close)');
    expect(c).toContain('block-size: var(--_close)');
    expect(c).toContain('border-radius: var(--_rad-c)');
  });
  it('the icons are size/icon/md and size/icon/sm', async () => {
    const el = await mount();
    expect(q(el, '.icon ds-icon')!.getAttribute('size')).toBe('md');
    expect(q(el, '.close ds-icon')!.getAttribute('size')).toBe('sm');
  });
  it('the tokens hold the Figma numbers; elevation/3 exists', () => {
    for (const [name, value] of [['spacing-inline-lg', 16], ['spacing-inset-sm', 12], ['spacing-inline-md', 12], ['radius-container', 12], ['radius-control', 6], ['size-border-default', 1], ['size-icon-md', 20], ['size-icon-sm', 16], ['size-component-xs', 24]] as const) {
      expect(tokensCss, name).toMatch(new RegExp(`--ds-${name}:\\s*${value}\\s*;`));
    }
    const effects = readFileSync(resolve(process.cwd(), '../tokens/dist/effects.css'), 'utf8');
    expect(effects).toContain('--ds-elevation-3:');
  });
  it('the action sits between the text and the close button, as a sibling of the text column', async () => {
    const el = await mount({}, FULL);
    expect([...root(el).children].map((c) => c.className)).toEqual(['icon', 'content', 'action', 'close']);
  });
});

describe('toast-bld-3', () => {
  it('the title is typography/label/md and the message typography/body/sm', () => {
    const t = rule('.title');
    expect(t).toContain('font-weight: var(--ds-typography-weight-label-md)');
    expect(t).toContain('font-size: calc(var(--ds-typography-size-label-md) / 16 * 1rem)');
    expect(t).toContain('line-height: calc(var(--ds-typography-line-height-label-md) / 16 * 1rem)');
    const m = rule('.message');
    expect(m).toContain('font-weight: var(--ds-typography-weight-body-sm)');
    expect(m).toContain('font-size: calc(var(--ds-typography-size-body-sm) / 16 * 1rem)');
    expect(m).toContain('line-height: calc(var(--ds-typography-line-height-body-sm) / 16 * 1rem)');
  });
});

describe('toast-bld-4', () => {
  it('defaults: neutral, icon, closable, 5000', async () => {
    const el = await mount();
    expect([el.tone, el.icon, el.closable, el.duration]).toEqual(['neutral', true, true, 5000]);
  });
  it('no role; the icon and the close button show; the title and the action take no room', async () => {
    const el = await mount();
    expect(root(el).hasAttribute('role')).toBe(false);
    expect(el.hasAttribute('role')).toBe(false);
    expect(q(el, '.icon')).not.toBeNull();
    expect(close(el)).not.toBeNull();
    expect(q(el, '.title')!.hasAttribute('hidden')).toBe(true);
    expect(q(el, '.action')!.hasAttribute('hidden')).toBe(true);
    expect(q(el, '.message')!.hasAttribute('hidden')).toBe(false);
  });
  it('icon="false" and closable="false" are read from attributes; the bare words mean true', async () => {
    const el = await mount({ icon: 'false', closable: 'false', duration: '1500' });
    expect([el.icon, el.closable, el.duration]).toEqual([false, false, 1500]);
    const on = await mount({ icon: '', closable: '' });
    expect([on.icon, on.closable]).toEqual([true, true]);
  });
  it('the tone reflects; the host is a block and [hidden] hides it', async () => {
    const el = await mount();
    el.tone = 'danger';
    await el.updateComplete;
    expect(el.getAttribute('tone')).toBe('danger');
    expect(rule(':host')).toContain('display: block');
    expect(rule(':host([hidden])')).toContain('display: none');
  });
});

describe('toast-bld-5', () => {
  it('each tone shows its glyph, decorative', async () => {
    for (const tone of TONES) {
      const el = await mount({ tone });
      expect(q(el, '.icon ds-icon')!.getAttribute('name'), tone).toBe(TOAST_GLYPH[tone]);
      expect(q(el, '.icon')!.getAttribute('aria-hidden')).toBe('true');
    }
    expect(TOAST_GLYPH).toEqual({ neutral: 'info', info: 'info', success: 'check-circle', warning: 'alert-triangle', danger: 'alert-circle' });
  });
  it('icon=false removes the icon', async () => {
    const el = await mount({ icon: 'false' });
    expect(q(el, '.icon')).toBeNull();
  });
  it('the tone colours the icon only: the card does not change with the tone', () => {
    expect(css).not.toMatch(/ds-toast-(background|border)-(info|success|warning|danger)/);
    expect(css.match(/--_ic:/g)).toHaveLength(5);
  });
});

describe('toast-bld-6', () => {
  it('rows show only for content', async () => {
    const titleOnly = await mount({}, '<span slot="title">Link copied</span>');
    expect(q(titleOnly, '.title')!.hasAttribute('hidden')).toBe(false);
    expect(q(titleOnly, '.message')!.hasAttribute('hidden')).toBe(true);
    expect(q(titleOnly, '.action')!.hasAttribute('hidden')).toBe(true);
    const full = await mount({}, FULL);
    expect(q(full, '.title')!.hasAttribute('hidden')).toBe(false);
    expect(q(full, '.message')!.hasAttribute('hidden')).toBe(false);
    expect(q(full, '.action')!.hasAttribute('hidden')).toBe(false);
  });
  it('an empty title element does not count', async () => {
    const el = await mount({}, '<span slot="title">  </span>Message');
    expect(q(el, '.title')!.hasAttribute('hidden')).toBe(true);
  });
  it('a title or an action added or removed later updates the rows', async () => {
    const el = await mount();
    const title = document.createElement('span');
    title.slot = 'title';
    title.textContent = 'Late';
    const action = document.createElement('ds-button');
    action.slot = 'action';
    el.append(title, action);
    await vi.advanceTimersByTimeAsync(0);
    await el.updateComplete;
    expect(q(el, '.title')!.hasAttribute('hidden')).toBe(false);
    expect(q(el, '.action')!.hasAttribute('hidden')).toBe(false);
    title.remove();
    action.remove();
    await vi.advanceTimersByTimeAsync(0);
    await el.updateComplete;
    expect(q(el, '.title')!.hasAttribute('hidden')).toBe(true);
    expect(q(el, '.action')!.hasAttribute('hidden')).toBe(true);
  });
  it('an action makes the default duration 8000; an explicit duration is kept', async () => {
    expect((await mount()).effectiveDuration).toBe(TOAST_DURATION);
    expect((await mount({}, FULL)).effectiveDuration).toBe(TOAST_DURATION_WITH_ACTION);
    expect((await mount({ duration: '3000' }, FULL)).effectiveDuration).toBe(3000);
    expect((await mount({ duration: '0' }, FULL)).effectiveDuration).toBe(0);
  });
});

describe('toast-bld-7', () => {
  it('closable=false has no close button', async () => {
    const el = await mount({ closable: 'false' });
    expect(close(el)).toBeNull();
  });
});

describe('toast-int-1', () => {
  it('the close button fires ds-dismiss once with reason close (bubbles, composed, cancellable), then the toast is removed', async () => {
    const el = await mount({ duration: '0' });
    const seen = dismissals(document.body);
    close(el)!.click();
    expect(seen).toEqual([{ reason: 'close', bubbles: true, composed: true, cancelable: true, detail: { reason: 'close' } }]);
    expect(el.isConnected).toBe(false);
  });
  it('the close button is a native button, so Enter and Space activate it', async () => {
    const el = await mount();
    expect(close(el)!.tagName).toBe('BUTTON');
    expect(close(el)!.getAttribute('type')).toBe('button');
  });
});

describe('toast-int-1 (cancelled)', () => {
  it('a listener that cancels ds-dismiss keeps the toast, and it does not leave again by itself or by another click', async () => {
    const el = await mount({ duration: '1000' });
    let calls = 0;
    el.addEventListener('ds-dismiss', (e) => {
      calls++;
      e.preventDefault();
    });
    close(el)!.click();
    expect(el.isConnected).toBe(true);
    await vi.advanceTimersByTimeAsync(5000);
    close(el)!.click();
    expect(calls).toBe(1);
    expect(el.isConnected).toBe(true);
  });
  it('a cancelled dismissal still lets the toaster hand focus back and reflow', async () => {
    document.body.innerHTML = '<button id="from">from</button><ds-toaster id="t"></ds-toaster>';
    const toaster = document.getElementById('t') as DsToaster;
    await toaster.updateComplete;
    const { element } = toaster.show({ title: 'Saved', duration: 0 });
    toaster.dispatchEvent(new FocusEvent('focusin', { relatedTarget: document.getElementById('from') }));
    vi.spyOn(element, 'matches').mockImplementation((s: string) => s === ':focus-within' || HTMLElement.prototype.matches.call(element, s));
    const focus = vi.spyOn(document.getElementById('from')!, 'focus');
    element.addEventListener('ds-dismiss', (e) => e.preventDefault());
    element.leave('escape');
    expect(focus).toHaveBeenCalledTimes(1);
    expect(element.isConnected).toBe(true);
  });
});

describe('toast-int-2', () => {
  it('the action runs its own handler, then ds-dismiss fires with reason action and the toast is removed', async () => {
    const el = await mount({}, FULL);
    const order: string[] = [];
    el.querySelector('[slot="action"]')!.addEventListener('click', () => order.push('handler'));
    el.addEventListener('ds-dismiss', () => order.push('dismiss'));
    const seen = dismissals(document.body);
    (el.querySelector('[slot="action"]') as HTMLElement).click();
    expect(order).toEqual(['handler', 'dismiss']);
    expect(seen.map((s) => s.reason)).toEqual(['action']);
    expect(el.isConnected).toBe(false);
  });
});

describe('toast-int-3', () => {
  it('it leaves after 5000 ms, 8000 ms with an action, or its own duration, with reason timeout', async () => {
    const plain = await mount();
    const withAction = await mount({}, FULL);
    const own = await mount({ duration: '3000' });
    const seen = dismissals(document.body);
    await vi.advanceTimersByTimeAsync(2999);
    expect([plain, withAction, own].map((t) => t.isConnected)).toEqual([true, true, true]);
    await vi.advanceTimersByTimeAsync(1);
    expect(own.isConnected).toBe(false);
    await vi.advanceTimersByTimeAsync(1999);
    expect(plain.isConnected).toBe(true);
    await vi.advanceTimersByTimeAsync(1);
    expect(plain.isConnected).toBe(false);
    await vi.advanceTimersByTimeAsync(2999);
    expect(withAction.isConnected).toBe(true);
    await vi.advanceTimersByTimeAsync(1);
    expect(withAction.isConnected).toBe(false);
    expect(seen.map((s) => s.reason)).toEqual(['timeout', 'timeout', 'timeout']);
  });
  it('a duration of 0 or less never leaves by itself', async () => {
    const zero = await mount({ duration: '0' });
    const negative = await mount({ duration: '-1' });
    await vi.advanceTimersByTimeAsync(600000);
    expect(zero.isConnected && negative.isConnected).toBe(true);
  });
  it('a new duration restarts the clock', async () => {
    const el = await mount({ duration: '1000' });
    await vi.advanceTimersByTimeAsync(900);
    el.duration = 2000;
    await el.updateComplete;
    await vi.advanceTimersByTimeAsync(1999);
    expect(el.isConnected).toBe(true);
    await vi.advanceTimersByTimeAsync(1);
    expect(el.isConnected).toBe(false);
  });
  it('removing the toast clears its timer', async () => {
    const el = await mount({ duration: '1000' });
    const seen = dismissals(document.body);
    el.remove();
    await vi.advanceTimersByTimeAsync(5000);
    expect(seen).toEqual([]);
  });
});

describe('toast-int-4', () => {
  it('hover stops the clock, keeps the time left, and runs on when the pointer leaves', async () => {
    const el = await mount({ duration: '1000' });
    await vi.advanceTimersByTimeAsync(600);
    el.dispatchEvent(new Event('pointerenter'));
    await vi.advanceTimersByTimeAsync(10000);
    expect(el.isConnected).toBe(true);
    el.dispatchEvent(new Event('pointerleave'));
    await vi.advanceTimersByTimeAsync(399);
    expect(el.isConnected).toBe(true);
    await vi.advanceTimersByTimeAsync(1);
    expect(el.isConnected).toBe(false);
  });
  it('focus inside stops it, and focus moving between the toast\'s own parts does not restart it', async () => {
    const el = await mount({ duration: '1000' }, FULL.replace('Undo', 'Undo'));
    el.setAttribute('duration', '1000');
    await el.updateComplete;
    await vi.advanceTimersByTimeAsync(500);
    el.dispatchEvent(new FocusEvent('focusin'));
    await vi.advanceTimersByTimeAsync(10000);
    expect(el.isConnected).toBe(true);
    el.dispatchEvent(new FocusEvent('focusout', { relatedTarget: el.querySelector('[slot="action"]') }));
    await vi.advanceTimersByTimeAsync(10000);
    expect(el.isConnected).toBe(true);
    el.dispatchEvent(new FocusEvent('focusout', { relatedTarget: document.body }));
    await vi.advanceTimersByTimeAsync(499);
    expect(el.isConnected).toBe(true);
    await vi.advanceTimersByTimeAsync(1);
    expect(el.isConnected).toBe(false);
  });
  it('a hidden tab stops it, and showing the tab runs it on', async () => {
    const el = await mount({ duration: '1000' });
    await vi.advanceTimersByTimeAsync(400);
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
    document.dispatchEvent(new Event('visibilitychange'));
    await vi.advanceTimersByTimeAsync(10000);
    expect(el.isConnected).toBe(true);
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
    document.dispatchEvent(new Event('visibilitychange'));
    await vi.advanceTimersByTimeAsync(599);
    expect(el.isConnected).toBe(true);
    await vi.advanceTimersByTimeAsync(1);
    expect(el.isConnected).toBe(false);
  });
  it('the clock stays stopped until every reason has let go', async () => {
    const el = await mount({ duration: '1000' });
    el.dispatchEvent(new Event('pointerenter'));
    el.dispatchEvent(new FocusEvent('focusin'));
    el.dispatchEvent(new Event('pointerleave'));
    await vi.advanceTimersByTimeAsync(5000);
    expect(el.isConnected).toBe(true);
    el.dispatchEvent(new FocusEvent('focusout', { relatedTarget: null }));
    await vi.advanceTimersByTimeAsync(1000);
    expect(el.isConnected).toBe(false);
  });
});

describe('toast-int-5', () => {
  it('Escape inside the toast dismisses it with reason escape and consumes the key', async () => {
    const el = await mount({ duration: '0' });
    const seen = dismissals(document.body);
    const key = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true, composed: true });
    close(el)!.dispatchEvent(key);
    expect(key.defaultPrevented).toBe(true);
    expect(seen.map((s) => s.reason)).toEqual(['escape']);
    expect(el.isConnected).toBe(false);
  });
  it('other keys do nothing, and an Escape that was already handled is left alone', async () => {
    const el = await mount({ duration: '0' });
    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    const handled = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
    el.addEventListener('keydown', (e) => e.preventDefault(), { capture: true });
    el.dispatchEvent(handled);
    expect(el.isConnected).toBe(true);
  });
  it('the toaster gives focus back to where it was when a toast that held focus leaves', async () => {
    document.body.innerHTML = '<button id="from">from</button><ds-toaster id="t"></ds-toaster>';
    const toaster = document.getElementById('t') as DsToaster;
    await toaster.updateComplete;
    const { element } = toaster.show({ title: 'Saved', duration: 0 });
    await element.updateComplete;
    const from = document.getElementById('from')!;
    toaster.dispatchEvent(new FocusEvent('focusin', { relatedTarget: from }));
    vi.spyOn(element, 'matches').mockImplementation((s: string) => s === ':focus-within' || HTMLElement.prototype.matches.call(element, s));
    const focus = vi.spyOn(from, 'focus');
    element.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    expect(focus).toHaveBeenCalledTimes(1);
    expect(element.isConnected).toBe(false);
  });
  it('a toast that did not hold focus hands nothing back', async () => {
    document.body.innerHTML = '<button id="from">from</button><ds-toaster id="t"></ds-toaster>';
    const toaster = document.getElementById('t') as DsToaster;
    await toaster.updateComplete;
    const { element } = toaster.show({ title: 'Saved', duration: 0 });
    const from = document.getElementById('from')!;
    toaster.dispatchEvent(new FocusEvent('focusin', { relatedTarget: from }));
    const focus = vi.spyOn(from, 'focus');
    element.leave('close');
    expect(focus).not.toHaveBeenCalled();
  });
});

describe('toast-int-6', () => {
  it('showing a toast does not move focus; the toast is not focusable; the close button is the only native tab stop in its own tree', async () => {
    document.body.innerHTML = '<button id="b">b</button>';
    document.getElementById('b')!.focus();
    const handle = toast({ title: 'Saved', message: 'ok', action: { label: 'Undo' }, duration: 0 });
    await handle.element.updateComplete;
    expect(document.activeElement?.id).toBe('b');
    expect(handle.element.tabIndex).toBe(-1);
    expect(handle.element.hasAttribute('tabindex')).toBe(false);
    expect([...handle.element.shadowRoot!.querySelectorAll('[tabindex], button, a, input')]).toEqual([close(handle.element)]);
  });
  it('reading order inside a toast is the action, then the close button', async () => {
    const el = await mount({}, FULL);
    const order = [...root(el).querySelectorAll('slot[name="action"], .close')].map((n) => n.className || (n as HTMLSlotElement).name);
    expect(order).toEqual(['action', 'close']);
  });
  it('the source has no focus() call on a toast; only the toaster hands focus back', () => {
    const toastSrc = readFileSync(resolve(process.cwd(), 'src/toast/ds-toast.ts'), 'utf8');
    const toasterSrc = readFileSync(resolve(process.cwd(), 'src/toast/ds-toaster.ts'), 'utf8');
    expect(toastSrc).not.toMatch(/\.focus\(|autofocus/);
    expect(toasterSrc.match(/\.focus\(/g)).toHaveLength(1);
  });
});

describe('toast-trn-1', () => {
  it('it slides up and fades in over duration/fast with easing/standard', () => {
    const r = rule('.root');
    expect(r).toContain('animation: enter var(--ds-duration-fast, 120ms) var(--ds-easing-standard, ease) both');
    const keyframes = css.slice(css.indexOf('@keyframes enter'));
    expect(keyframes).toContain('opacity: 0');
    expect(keyframes).toContain('transform: translateY(var(--_slide))');
    expect(keyframes).toContain('opacity: 1');
    expect(keyframes).toContain('transform: none');
    expect(css).toContain('--_slide: calc(var(--ds-spacing-inline-sm, 8) * 1px)');
  });
  it('under reduced motion every duration token is 0, so it appears at once', () => {
    const motion = readFileSync(resolve(process.cwd(), '../tokens/dist/motion.css'), 'utf8');
    const reduced = motion.slice(motion.indexOf('prefers-reduced-motion'));
    expect(reduced).toContain('--ds-duration-fast: 0ms');
  });
  it('the close button\'s hover tint is the only other transition', () => {
    expect(css.match(/transition-property:\s*([^;]+);/g)).toEqual(['transition-property: background-color;']);
  });
});

describe('toast-rsp-1', () => {
  it('the text column can shrink and wraps; the icon, the action and the close button do not', () => {
    expect(rule('.content')).toContain('min-inline-size: 0');
    expect(rule('.title')).toContain('overflow-wrap: anywhere');
    expect(rule('.message')).toContain('overflow-wrap: anywhere');
    expect(rule('.icon')).toContain('flex: none');
    expect(rule('.action')).toContain('flex: none');
    expect(rule('.close')).toContain('flex: none');
    expect(rule('.root')).toContain('inline-size: 100%');
  });
});

describe('toast-rsp-2', () => {
  it('the toaster is bottom-centre by default and bottom-end from 768 px; it is fixed above everything at z/toast', () => {
    const host = ruleIn(toasterCss, ':host');
    expect(host).toContain('position: fixed');
    expect(host).toContain('z-index: var(--ds-z-toast, 1400)');
    expect(host).toContain('inset-block-end: var(--_offset)');
    expect(host).toContain('inset-inline: 0');
    expect(host).toContain('margin-inline: auto');
    expect(host).toContain('inline-size: min(var(--_w), calc(100% - 2 * var(--_offset)))');
    const wide = toasterCss.slice(toasterCss.indexOf('@media (min-width: 768px)'));
    expect(wide).toContain('inset-inline-start: auto');
    expect(wide).toContain('inset-inline-end: var(--_offset)');
    expect(toasterCss).toContain('--_w: calc(var(--ds-toast-width, 360) * 1px)');
    expect(toasterCss).toContain('--_offset: calc(var(--ds-spacing-inset-md, 16) * 1px)');
    expect(toasterCss).toContain('--_gap: calc(var(--ds-spacing-stack-xs, 8) * 1px)');
    expect(tokensCss).toMatch(/--ds-z-toast:\s*1400\s*;/);
    expect(tokensCss).toMatch(/--ds-layout-breakpoint-tablet:\s*768\s*;/);
  });
});

describe('toast-a11y-1', () => {
  it('the toaster is a region named Notifications that is not live, beside an empty polite announcer, before any toast', async () => {
    const toaster = document.createElement('ds-toaster') as DsToaster;
    document.body.appendChild(toaster);
    await toaster.updateComplete;
    const region = q(toaster, '.region')!;
    expect(region.getAttribute('role')).toBe('region');
    expect(region.getAttribute('aria-label')).toBe('Notifications');
    expect(region.hasAttribute('aria-live')).toBe(false);
    const announcer = q(toaster, '.announcer')!;
    expect(announcer.getAttribute('aria-live')).toBe('polite');
    expect(announcer.getAttribute('aria-atomic')).toBe('false');
    expect(announcer.hasAttribute('role')).toBe(false);
    expect(announcer.childElementCount).toBe(0);
    expect(region.contains(announcer)).toBe(false);
    expect(toaster.hasAttribute('role')).toBe(false);
    expect(toaster.toasts).toHaveLength(0);
  });
  it('a toast takes no role of its own (the toaster announces it)', async () => {
    const el = await mount({ tone: 'danger' });
    expect(root(el).hasAttribute('role')).toBe(false);
    expect(root(el).hasAttribute('aria-live')).toBe(false);
  });
});

describe('toast-a11y-2', () => {
  it('only a danger toast that never leaves is role=alert', async () => {
    const role = async (attrs: Record<string, string>) => root(await mount(attrs)).getAttribute('role');
    expect(await role({ tone: 'danger', duration: '0' })).toBe('alert');
    expect(await role({ tone: 'danger' })).toBeNull();
    expect(await role({ tone: 'warning', duration: '0' })).toBeNull();
    expect(await role({ tone: 'danger', duration: '8000' })).toBeNull();
  });
});

describe('toast-a11y-3', () => {
  it('there is one button, named Dismiss, with a decorative icon; it is 24 px with an extender to 44 that desktop removes', async () => {
    const el = await mount();
    const buttons = el.shadowRoot!.querySelectorAll('button');
    expect(buttons).toHaveLength(1);
    expect(buttons[0]!.getAttribute('aria-label')).toBe('Dismiss');
    expect(q(el, '.close ds-icon')!.getAttribute('aria-hidden')).toBe('true');
    expect(rule('.close')).toContain('inline-size: var(--_close)');
    const ext = rule('.close::after');
    expect(ext).toContain('inset-inline: calc((var(--_close) - var(--_touch)) / 2)');
    expect(ext).toContain('inset-block: calc((var(--_close) - var(--_touch)) / 2)');
    expect(css.slice(css.indexOf('@media (min-width: 1280px)'))).toContain('content: none');
    expect(tokensCss).toMatch(/--ds-size-touch-target:\s*44\s*;/);
  });
});

describe('toast-a11y-5', () => {
  it.each(['light', 'dark'] as const)('the title and the message are at least 4.5:1, and the icons and the close icon at least 3:1, on the toast background, %s', (mode) => {
    const bg = 'ds-toast-background';
    expect(ratio('ds-toast-title-foreground', bg, mode), `title ${mode}`).toBeGreaterThanOrEqual(4.5);
    expect(ratio('ds-toast-message-foreground', bg, mode), `message ${mode}`).toBeGreaterThanOrEqual(4.5);
    expect(ratio('ds-toast-close-foreground', bg, mode), `close ${mode}`).toBeGreaterThanOrEqual(3);
    for (const tone of TONES) expect(ratio(`ds-toast-icon-${tone}`, bg, mode), `icon ${tone} ${mode}`).toBeGreaterThanOrEqual(3);
  });
});

describe('toast-a11y-6', () => {
  it('the close button has the F13a double ring on keyboard focus', () => {
    const r = rule('.close:focus-visible');
    expect(r).toContain('outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus)');
    expect(r).toContain('outline-offset: var(--_bw-focus)');
    expect(css).toContain('--_bw-focus: calc(var(--ds-size-border-focus, 3) * 1px)');
  });
});

describe('toast-a11y-7', () => {
  it('in forced colours the toast keeps a CanvasText border and text, and the close button a ButtonText border', () => {
    const forced = css.slice(css.indexOf('@media (forced-colors: active)'));
    expect(forced).toContain('border: calc(var(--ds-size-border-default, 1) * 1px) solid CanvasText');
    expect(forced).toContain('color: CanvasText');
    expect(forced).toContain('border: calc(var(--ds-size-border-default, 1) * 1px) solid ButtonText');
    expect(forced).toContain('--ds-icon-foreground-default: CanvasText');
  });
});

describe('toast-a11y-8', () => {
  it('axe finds nothing on every tone, plain and full, inside a toaster', async () => {
    vi.useRealTimers(); // axe schedules with timers
    const toaster = document.createElement('ds-toaster') as DsToaster;
    document.body.appendChild(toaster);
    for (const tone of TONES) {
      for (const duration of ['0', '5000']) {
        const el = document.createElement('ds-toast') as DsToast;
        el.setAttribute('tone', tone);
        el.setAttribute('duration', duration);
        el.innerHTML = FULL;
        toaster.appendChild(el);
      }
    }
    await Promise.all([toaster.updateComplete, ...toaster.toasts.map((t) => t.updateComplete)]);
    const result = await axe.run(toaster, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(' | ')}`)).toEqual([]);
  });
});

describe('toast-cmp-1', () => {
  it('the newest three show, newest on top; the rest wait with their clocks stopped, and come back with the time they had left', async () => {
    const toaster = document.createElement('ds-toaster') as DsToaster;
    document.body.appendChild(toaster);
    await toaster.updateComplete;
    const handles = [1, 2, 3, 4, 5].map((n) => toaster.show({ title: `Toast ${n}`, duration: 1000 }));
    const order = () => toaster.toasts.map((t) => t.querySelector('[slot="title"]')!.textContent);
    expect(order()).toEqual(['Toast 5', 'Toast 4', 'Toast 3', 'Toast 2', 'Toast 1']);
    expect(toaster.toasts.map((t) => t.hidden)).toEqual([false, false, false, true, true]);
    expect(TOAST_MAX_VISIBLE).toBe(3);
    // the three visible leave at 1000; the two waiting have not been running
    await vi.advanceTimersByTimeAsync(1000);
    await vi.advanceTimersByTimeAsync(0);
    expect(handles.map((h) => h.element.isConnected)).toEqual([true, true, false, false, false]);
    expect(toaster.toasts.map((t) => t.hidden)).toEqual([false, false]);
    // they come back with a full second left: they never ran while they waited
    await vi.advanceTimersByTimeAsync(999);
    expect(handles[0]!.element.isConnected).toBe(true);
    await vi.advanceTimersByTimeAsync(1);
    expect(handles.every((h) => !h.element.isConnected)).toBe(true);
  });
  it('a toast held back keeps the time it had left', async () => {
    const toaster = document.createElement('ds-toaster') as DsToaster;
    document.body.appendChild(toaster);
    await toaster.updateComplete;
    const first = toaster.show({ title: 'first', duration: 1000 });
    await vi.advanceTimersByTimeAsync(400);
    toaster.show({ title: '2', duration: 0 });
    toaster.show({ title: '3', duration: 0 });
    toaster.show({ title: '4', duration: 0 });
    expect(first.element.hidden).toBe(true);
    await vi.advanceTimersByTimeAsync(10000);
    expect(first.element.isConnected).toBe(true);
    toaster.toasts[0]!.leave('close');
    await vi.advanceTimersByTimeAsync(0);
    expect(first.element.hidden).toBe(false);
    await vi.advanceTimersByTimeAsync(599);
    expect(first.element.isConnected).toBe(true);
    await vi.advanceTimersByTimeAsync(1);
    expect(first.element.isConnected).toBe(false);
  });
});

describe('toast-cmp-2', () => {
  it('toast() uses the page\'s toaster, or adds one to body, and returns a handle', async () => {
    expect(document.querySelector('ds-toaster')).toBeNull();
    const a = toast({ title: 'One', duration: 0 });
    const toasters = document.querySelectorAll('ds-toaster');
    expect(toasters).toHaveLength(1);
    expect(toasters[0]!.parentElement).toBe(document.body);
    const b = toast({ title: 'Two', duration: 0 });
    expect(document.querySelectorAll('ds-toaster')).toHaveLength(1);
    expect(a.element.parentElement).toBe(toasters[0]);
    expect(b.element.previousElementSibling).toBeNull();
    expect(b.element.nextElementSibling).toBe(a.element);
    const seen = dismissals(document.body);
    a.dismiss();
    expect(a.element.isConnected).toBe(false);
    expect(seen.map((s) => s.reason)).toEqual(['close']);
  });
  it('the options become the toast: tone, title, message, icon, closable, duration', async () => {
    const { element } = toast({ tone: 'success', title: 'Message sent', message: 'We will reply.', icon: false, closable: false, duration: 3000 });
    await element.updateComplete;
    expect([element.tone, element.icon, element.closable, element.duration]).toEqual(['success', false, false, 3000]);
    expect(element.querySelector('[slot="title"]')!.textContent).toBe('Message sent');
    expect(element.textContent).toContain('We will reply.');
  });
  it('an action becomes a small ghost button in the action slot, and onAction runs before the toast leaves', async () => {
    const calls: string[] = [];
    const { element } = toast({ title: 'Item deleted', action: { label: 'Undo', onAction: () => calls.push('undo') } });
    await element.updateComplete;
    const button = element.querySelector('ds-button')!;
    expect([button.getAttribute('slot'), button.getAttribute('size'), button.getAttribute('variant'), button.textContent]).toEqual(['action', 'sm', 'ghost', 'Undo']);
    expect(element.effectiveDuration).toBe(TOAST_DURATION_WITH_ACTION);
    element.addEventListener('ds-dismiss', () => calls.push('dismiss'));
    button.click();
    expect(calls).toEqual(['undo', 'dismiss']);
  });
});

describe('toast-cmp-3', () => {
  it('the toaster passes the pointer through; only the toasts take it', () => {
    expect(ruleIn(toasterCss, ':host')).toContain('pointer-events: none');
    expect(ruleIn(toasterCss, '::slotted(ds-toast)')).toContain('pointer-events: auto');
  });
});

describe('toast-int-3 (a duration set after connecting)', () => {
  it('a duration set after the element connected but before its first update is the one that counts', async () => {
    const el = document.createElement('ds-toast') as DsToast;
    document.body.appendChild(el);
    el.duration = 500; // what a framework does: property set after connectedCallback, before the first render
    await el.updateComplete;
    await vi.advanceTimersByTimeAsync(499);
    expect(el.isConnected).toBe(true);
    await vi.advanceTimersByTimeAsync(1);
    expect(el.isConnected).toBe(false);
  });
});

describe('toast-qa fixes (run 1)', () => {
  it('toast-qa-5: Infinity, NaN, and a duration beyond what setTimeout supports never fire at once', async () => {
    const run = async (duration: number) => {
      const el = await mount();
      el.duration = duration;
      await el.updateComplete;
      return el;
    };
    expect((await run(Number.POSITIVE_INFINITY)).effectiveDuration).toBe(0);
    expect((await run(2 ** 31)).effectiveDuration).toBe(0);
    expect((await run(2 ** 31 - 1)).effectiveDuration).toBe(2 ** 31 - 1);
    expect((await run(Number.NaN)).effectiveDuration).toBe(TOAST_DURATION);
    const stays = await run(2 ** 31);
    await vi.advanceTimersByTimeAsync(60000);
    expect(stays.isConnected).toBe(true);
  });
  it('toast-qa-9: dismiss-label and the toaster label name the close button and the region for the page\'s language', async () => {
    const el = await mount({ 'dismiss-label': 'Fermer' });
    expect(close(el)!.getAttribute('aria-label')).toBe('Fermer');
    el.dismissLabel = '  ';
    await el.updateComplete;
    expect(close(el)!.getAttribute('aria-label')).toBe('Dismiss');
    const toaster = document.createElement('ds-toaster') as DsToaster;
    toaster.setAttribute('label', 'Notifications du site');
    document.body.appendChild(toaster);
    await toaster.updateComplete;
    expect(q(toaster, '.region')!.getAttribute('aria-label')).toBe('Notifications du site');
  });
  it('toast-qa-20: duration undefined is the default, not zero', async () => {
    const el = await mount();
    (el as unknown as { duration: unknown }).duration = undefined;
    await el.updateComplete;
    expect(el.effectiveDuration).toBe(TOAST_DURATION);
    await vi.advanceTimersByTimeAsync(4000);
    expect(el.isConnected).toBe(true);
  });
  it('toast-qa-21: toast() can set the close button\'s name', async () => {
    const { element } = toast({ title: 'Saved', dismissLabel: 'Fermer', duration: 0 });
    await element.updateComplete;
    expect(element.shadowRoot!.querySelector('.close')!.getAttribute('aria-label')).toBe('Fermer');
  });
});

describe('toast-cmp-5 (a toaster inside a modal dialog)', () => {
  it('a ds-toaster placed inside a dialog takes its own toasts through show(), and toast() keeps using the page\'s toaster', async () => {
    const dialog = document.createElement('dialog');
    const own = document.createElement('ds-toaster') as DsToaster;
    dialog.appendChild(own);
    document.body.appendChild(dialog);
    await own.updateComplete;
    const inside = own.show({ title: 'In the dialog', duration: 0 });
    expect(inside.element.closest('dialog')).toBe(dialog);
    const onPage = toast({ title: 'On the page', duration: 0 });
    expect(onPage.element.closest('dialog')).not.toBe(dialog);
  });
});

describe('toast-qa-4 (age is when a toast arrived)', () => {
  it('a toaster whose toasts are appended (a React list) holds back the oldest, not the first in the DOM', async () => {
    const toaster = document.createElement('ds-toaster') as DsToaster;
    document.body.appendChild(toaster);
    await toaster.updateComplete;
    for (const n of [1, 2, 3, 4, 5]) {
      const el = document.createElement('ds-toast') as DsToast;
      el.setAttribute('duration', '0');
      el.textContent = `Toast ${n}`;
      toaster.appendChild(el);
      await Promise.resolve();
      await toaster.updateComplete;
    }
    const byText = Array.from(toaster.children).map((c) => [c.textContent, (c as DsToast).hidden]);
    expect(byText).toEqual([['Toast 1', true], ['Toast 2', true], ['Toast 3', false], ['Toast 4', false], ['Toast 5', false]]);
    expect(toaster.toasts.map((t) => t.textContent)).toEqual(['Toast 5', 'Toast 4', 'Toast 3', 'Toast 2', 'Toast 1']);
  });
  it('toasts that arrive together in markup keep their DOM order: the first is the newest', async () => {
    const toaster = document.createElement('ds-toaster') as DsToaster;
    toaster.innerHTML = [1, 2, 3, 4].map((n) => `<ds-toast duration="0">T${n}</ds-toast>`).join('');
    document.body.appendChild(toaster);
    await toaster.updateComplete;
    toaster.reflow(); // the browser's first slotchange does this; the test DOM has none for the first assignment
    expect(Array.from(toaster.children).map((c) => (c as DsToast).hidden)).toEqual([false, false, false, true]);
  });
});

describe('toast-rsp-2 (narrow: the action under the text)', () => {
  it('under 360 px the card wraps: the action takes its own row, indented past the icon, and the close button stays on the first row', () => {
    const narrow = css.slice(css.indexOf('@container (width < 320px)'));
    expect(narrow).toContain('flex-wrap: wrap');
    expect(narrow).toMatch(/\.close\s*\{[^}]*order: 2/);
    expect(narrow).toMatch(/\.action\s*\{[^}]*order: 3/);
    expect(narrow).toContain('calc(100% - var(--_ico) - var(--_gap))');
    expect(css).toContain('container-type: inline-size');
  });
  it('the root carries has-icon only while the icon shows', async () => {
    const el = await mount();
    expect(q(el, '.root')!.classList.contains('has-icon')).toBe(true);
    el.icon = false;
    await el.updateComplete;
    expect(q(el, '.root')!.classList.contains('has-icon')).toBe(false);
  });
});


describe('toast-qa-2, -3, -10, -18 (QA fixes)', () => {
  const focusWithin = (el: Element) =>
    vi.spyOn(el, 'matches').mockImplementation((s: string) => s === ':focus-within' || HTMLElement.prototype.matches.call(el, s));

  it('qa-2: a fourth toast never holds back the toast that has focus; the oldest toast without focus waits instead', async () => {
    const toaster = document.createElement('ds-toaster') as DsToaster;
    document.body.appendChild(toaster);
    await toaster.updateComplete;
    const a = toaster.show({ title: 'A', duration: 0 });
    toaster.show({ title: 'B', duration: 0 });
    const c = toaster.show({ title: 'C', duration: 0 });
    focusWithin(a.element);
    const d = toaster.show({ title: 'D', duration: 0 });
    expect(a.element.hidden).toBe(false);
    expect(d.element.hidden).toBe(false);
    expect(c.element.hidden).toBe(false);
    expect(toaster.toasts.filter((t) => t.hidden)).toHaveLength(1);
    expect(toaster.toasts.find((t) => t.hidden)!.querySelector('[slot="title"]')!.textContent).toBe('B');
  });

  it('qa-3: focus goes back to the deep element that had it, not the shadow host the browser retargets to', async () => {
    document.body.innerHTML = '<x-host id="h"></x-host><ds-toaster id="t"></ds-toaster>';
    const host = document.getElementById('h')!;
    const inner = host.attachShadow({ mode: 'open' });
    inner.innerHTML = '<button id="one">1</button><button id="two">2</button>';
    const two = inner.getElementById('two')!;
    const toaster = document.getElementById('t') as DsToaster;
    await toaster.updateComplete;
    const { element } = toaster.show({ title: 'Saved', duration: 0 });
    two.dispatchEvent(new FocusEvent('focusin', { bubbles: true, composed: true }));
    element.dispatchEvent(new FocusEvent('focusin', { bubbles: true, composed: true, relatedTarget: host }));
    focusWithin(element);
    const focusTwo = vi.spyOn(two, 'focus');
    const focusHost = vi.spyOn(host, 'focus');
    element.leave('escape');
    expect(focusTwo).toHaveBeenCalledTimes(1);
    expect(focusHost).not.toHaveBeenCalled();
  });

  it('qa-3: entering from nowhere clears the old target, so the stale element is not focused', async () => {
    document.body.innerHTML = '<button id="p3">p3</button><ds-toaster id="t"></ds-toaster>';
    const p3 = document.getElementById('p3')!;
    const toaster = document.getElementById('t') as DsToaster;
    await toaster.updateComplete;
    const { element } = toaster.show({ title: 'Saved', duration: 0 });
    p3.dispatchEvent(new FocusEvent('focusin', { bubbles: true, composed: true }));
    // focus leaves to nothing, then enters the toast from nowhere
    p3.dispatchEvent(new FocusEvent('focusout', { bubbles: true, composed: true, relatedTarget: null }));
    element.dispatchEvent(new FocusEvent('focusin', { bubbles: true, composed: true, relatedTarget: null }));
    focusWithin(element);
    const focus = vi.spyOn(p3, 'focus');
    element.leave('close');
    expect(focus).not.toHaveBeenCalled();
  });

  it('qa-10: an explicit duration of 5000 stays 5000 with an action; unset still gives 8000', async () => {
    const withAction = (attrs: Record<string, string>) => mount(attrs, FULL);
    expect((await withAction({ duration: '5000' })).effectiveDuration).toBe(5000);
    expect((await withAction({})).effectiveDuration).toBe(TOAST_DURATION_WITH_ACTION);
    const el = await withAction({});
    (el as unknown as { duration: number | undefined }).duration = undefined;
    expect(el.effectiveDuration).toBe(TOAST_DURATION_WITH_ACTION);
    expect(el.duration).toBe(5000);
    el.duration = 5000;
    expect(el.effectiveDuration).toBe(5000);
    const timed = await withAction({ duration: '5000' });
    const seen = dismissals(timed);
    await vi.advanceTimersByTimeAsync(5000);
    expect(seen.map((x) => x.reason)).toEqual(['timeout']);
  });

  it('qa-10: a toast that is moved in the DOM keeps the time it had left', async () => {
    const a = document.createElement('div');
    const b = document.createElement('div');
    document.body.append(a, b);
    const el = await mount({ duration: '3000' }, 'Moved', a);
    await vi.advanceTimersByTimeAsync(2000);
    b.appendChild(el);
    await vi.advanceTimersByTimeAsync(900);
    expect(el.isConnected).toBe(true);
    await vi.advanceTimersByTimeAsync(100);
    expect(el.isConnected).toBe(false);
  });

  it('qa-18: a toaster inside a native dialog becomes a manual popover and is raised when the dialog opens', async () => {
    const proto = HTMLElement.prototype as unknown as Record<string, unknown>;
    const open = new WeakSet<Element>();
    const show = vi.fn(function (this: Element) { open.add(this); });
    const hide = vi.fn(function (this: Element) { open.delete(this); });
    proto.showPopover = show;
    proto.hidePopover = hide;
    const realMatches = Element.prototype.matches;
    vi.spyOn(Element.prototype, 'matches').mockImplementation(function (this: Element, sel: string) {
      return sel === ':popover-open' ? open.has(this) : realMatches.call(this, sel);
    });
    try {
      document.body.innerHTML = '<dialog id="d"><ds-toaster id="t"></ds-toaster></dialog><ds-toaster id="page"></ds-toaster>';
      const toaster = document.getElementById('t') as DsToaster;
      expect(toaster.getAttribute('popover')).toBe('manual');
      expect(show).toHaveBeenCalledTimes(1);
      expect(document.getElementById('page')!.hasAttribute('popover')).toBe(false);
      // a toaster that already has popover (a ds-dialog's) is left alone
      const own = document.createElement('ds-toaster');
      own.setAttribute('popover', 'manual');
      document.getElementById('d')!.appendChild(own);
      expect(show).toHaveBeenCalledTimes(1);
      toaster.remove();
      expect(toaster.hasAttribute('popover')).toBe(false);
    } finally {
      delete proto.showPopover;
      delete proto.hidePopover;
    }
  });
});

describe('toast-a11y-9', () => {
  const said = (host: Element): string[] => Array.from(q(host, '.announcer')!.children, (e) => e.textContent ?? '');
  const host = async (parent: HTMLElement = document.body): Promise<DsToaster> => {
    const el = document.createElement('ds-toaster') as DsToaster;
    parent.appendChild(el);
    await el.updateComplete;
    return el;
  };
  const add = (parent: Element, content: string, attrs: Record<string, string> = {}): DsToast => {
    const el = document.createElement('ds-toast') as DsToast;
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    el.innerHTML = content;
    parent.prepend(el);
    return el;
  };
  const settle = async (ms = 0): Promise<void> => {
    await vi.advanceTimersByTimeAsync(ms);
  };

  it('toast() with no toaster: empty at first, one entry after 150 ms, gone after 7 s', async () => {
    toast({ title: 'Message sent', message: 'We will reply soon.', duration: 0 });
    const el = document.querySelector('ds-toaster')!;
    await settle(100);
    expect(said(el)).toEqual([]);
    await settle(100);
    expect(said(el)).toEqual(['Message sent. We will reply soon.']);
    await settle(7000);
    expect(said(el)).toEqual([]);
  });
  it('says title, message and the action label, never Dismiss', async () => {
    const el = await host();
    add(el, FULL);
    add(el, '<span slot="title">Link copied</span>');
    add(el, '<span slot="title">Gone!</span><button slot="action" aria-label="Undo delete">Undo</button>');
    await settle(200);
    expect(said(el).sort()).toEqual(['Gone! Undo delete', 'Item deleted. You can bring it back for 30 days. Undo', 'Link copied']);
  });
  it('four toasts are said once each, oldest first, and a returning one adds nothing', async () => {
    const el = await host();
    const all: DsToast[] = [];
    for (const n of ['One', 'Two', 'Three', 'Four']) {
      all.push(add(el, `<span slot="title">${n}</span>`, { duration: '0' }));
      await settle(1);
    }
    await settle(200);
    expect(all[0]!.hidden).toBe(true);
    expect(said(el)).toEqual(['One', 'Two', 'Three', 'Four']);
    all[3]!.leave('close');
    await settle(200);
    expect(all[0]!.hidden).toBe(false);
    expect(said(el)).toHaveLength(4);
  });
  it('a toast dismissed before it is said is never said', async () => {
    const el = await host();
    const t = add(el, 'Quick');
    await settle(50);
    t.leave('close');
    await settle(500);
    expect(said(el)).toEqual([]);
  });
  it('a toast handed to another toaster is said there only if it was not said yet', async () => {
    const a = await host();
    const b = await host();
    const spoken = add(a, 'Spoken', { duration: '0' });
    await settle(200);
    const waiting = add(a, 'Waiting', { duration: '0' });
    await settle(50);
    b.prepend(waiting);
    b.prepend(spoken);
    a.remove();
    await settle(500);
    expect(said(a)).toEqual([]);
    expect(said(b)).toEqual(['Waiting']);
  });
  it('an error that stays is an alert and not an entry, and is not an alert again when it comes back or moves', async () => {
    const a = await host();
    const b = await host();
    const t = add(a, 'Could not save', { tone: 'danger', duration: '0' });
    await settle(200);
    expect(root(t).getAttribute('role')).toBe('alert');
    expect(said(a)).toEqual([]);
    b.prepend(t);
    await settle(500);
    expect(root(t).hasAttribute('role')).toBe(false);
    expect(said(b)).toEqual([]);
  });
  it('an error with a timer goes through the announcer', async () => {
    const el = await host();
    add(el, 'Could not save', { tone: 'danger', duration: '8000' });
    await settle(200);
    expect(said(el)).toEqual(['Could not save']);
  });
  it('a toaster that leaves the page takes no timer with it', async () => {
    const el = await host();
    el.append(document.createElement('span'));
    add(el, 'Bye', { duration: '0' });
    await settle(50);
    el.remove();
    expect(vi.getTimerCount()).toBe(0);
  });
  it('a toaster under inert content waits, and says the toast when it can be heard', async () => {
    const box = document.body.appendChild(document.createElement('div'));
    const el = await host(box);
    box.setAttribute('inert', '');
    add(el, 'Opened', { duration: '0' });
    await settle(2000);
    expect(said(el)).toEqual([]);
    box.removeAttribute('inert');
    await settle(600);
    expect(said(el)).toEqual(['Opened']);
  });
  it('toast-qa-36: a toast waiting to be heard keeps its time, then leaves after its full duration once said', async () => {
    const box = document.body.appendChild(document.createElement('div'));
    const el = await host(box);
    box.setAttribute('inert', '');
    const t = add(el, 'Opened', { duration: '5000' });
    await settle(8000);
    expect(t.isConnected).toBe(true);
    expect(said(el)).toEqual([]);
    box.removeAttribute('inert');
    await settle(600);
    expect(said(el)).toEqual(['Opened']);
    await settle(3000);
    expect(t.isConnected).toBe(true);
    await settle(3000);
    expect(t.isConnected).toBe(false);
  });
  it('toast-qa-36: an error that stays, shown where nobody can hear it, is said once when it can be heard', async () => {
    const box = document.body.appendChild(document.createElement('div'));
    const el = await host(box);
    const t = add(el, 'Upload failed', { tone: 'danger', duration: '0' });
    box.setAttribute('inert', '');
    await settle(3000);
    expect(said(el)).toEqual([]);
    expect(root(t).hasAttribute('role')).toBe(false);
    box.removeAttribute('inert');
    await settle(600);
    expect(said(el)).toEqual(['Upload failed']);
    await settle(8000);
    el.reflow();
    await settle(600);
    expect(said(el)).toEqual([]);
    expect(t.isConnected).toBe(true);
    expect(root(t).hasAttribute('role')).toBe(false);
  });
  it('toast-qa-36: an error already heard is not said again after a dialog, even when another toast arrives under it', async () => {
    const box = document.body.appendChild(document.createElement('div'));
    const el = await host(box);
    const t = add(el, 'Upload failed', { tone: 'danger', duration: '0' });
    await settle(300);
    box.setAttribute('inert', '');
    add(el, 'Saved', { duration: '0' });
    await settle(1000);
    box.removeAttribute('inert');
    await settle(600);
    expect(said(el)).toEqual(['Saved']);
    expect(root(t).getAttribute('role')).toBe('alert');
  });
  it('toast-qa-37: an error held back, moved or changed at once under a dialog is still said when it can be heard', async () => {
    const box = document.body.appendChild(document.createElement('div'));
    const el = await host(box);
    box.setAttribute('inert', '');
    const changed = add(el, 'Changed', { tone: 'danger', duration: '0' });
    add(el, 'Held', { tone: 'danger', duration: '0' });
    await settle(50);
    changed.tone = 'warning';
    for (const n of ['One', 'Two', 'Three']) add(el, n, { duration: '0' });
    await settle(50);
    box.append(el);
    await settle(1000);
    box.removeAttribute('inert');
    await settle(700);
    expect(said(el).sort()).toEqual(['Changed', 'Held', 'One', 'Three', 'Two']);
  });
  it('toast-qa-37: an error handed on by a dialog that closes at once is said by the next toaster', async () => {
    const a = await host();
    const b = await host();
    const t = add(a, 'Upload failed', { tone: 'danger', duration: '0' });
    await settle(50);
    b.prepend(t);
    await settle(500);
    expect(said(b)).toEqual(['Upload failed']);
  });
  it('toast-qa-38: a waiting toast that becomes an error just before it can be heard is said, and its clock runs again', async () => {
    const box = document.body.appendChild(document.createElement('div'));
    const el = await host(box);
    box.setAttribute('inert', '');
    const t = add(el, 'Uploading', { duration: '5000' });
    await settle(750);
    t.tone = 'danger';
    t.duration = 0;
    await settle(20);
    box.removeAttribute('inert');
    await settle(700);
    expect(said(el)).toEqual(['Uploading']);
    t.duration = 500;
    await settle(700);
    expect(t.isConnected).toBe(false);
  });
  it('toast-qa-39: a waiting toast that becomes an error after the dialog closed never takes the role, and is said once', async () => {
    const box = document.body.appendChild(document.createElement('div'));
    const el = await host(box);
    box.setAttribute('inert', '');
    const t = add(el, 'Uploading', { duration: '5000' });
    await settle(750);
    box.removeAttribute('inert');
    await settle(50);
    t.tone = 'danger';
    t.duration = 0;
    await settle(50);
    expect(root(t).hasAttribute('role')).toBe(false);
    await settle(600);
    expect(said(el)).toEqual(['Uploading']);
    t.duration = 500;
    await settle(700);
    expect(t.isConnected).toBe(false);
  });
  it('toast-qa-40: an error that appears under a dialog is said even if the dialog closes within 150 ms', async () => {
    const box = document.body.appendChild(document.createElement('div'));
    const el = await host(box);
    box.setAttribute('inert', '');
    el.show({ title: 'Upload failed', tone: 'danger', duration: 0 });
    await settle(30);
    box.removeAttribute('inert');
    await settle(300);
    expect(said(el)).toEqual(['Upload failed']);
  });
  it('toast-qa-42: a waiting toast taken out of its toaster speaks for itself again, and its clock runs', async () => {
    const box = document.body.appendChild(document.createElement('div'));
    const el = await host(box);
    box.setAttribute('inert', '');
    const t = add(el, 'Uploading', { duration: '0' });
    const timed = add(el, 'Timed', { duration: '1000' });
    await settle(700);
    document.body.append(t, timed);
    t.tone = 'danger';
    await settle(100);
    expect(root(t).getAttribute('role')).toBe('alert');
    await settle(1500);
    expect(timed.isConnected).toBe(false);
    t.remove();
  });
  it('an error on screen for a moment is spoken by its role, so holding it back or giving it a timer adds nothing', async () => {
    const el = await host();
    const held = add(el, 'Held', { tone: 'danger', duration: '0' });
    const timed = add(el, 'Timed', { tone: 'danger', duration: '0' });
    await settle(20);
    timed.duration = 60000;
    for (const n of ['One', 'Two', 'Three']) add(el, n, { duration: '0' });
    await settle(1000);
    expect(held.hidden).toBe(true);
    expect(said(el).sort()).toEqual(['One', 'Three', 'Two']);
  });
  it('a toast already said does not become an alert', async () => {
    const el = await host();
    const t = add(el, 'Saving', { duration: '0' });
    await settle(200);
    t.tone = 'danger';
    await settle(200);
    expect(root(t).hasAttribute('role')).toBe(false);
  });
  it('words that arrive late are said; hidden words are not; a wrapped action is said by its label', async () => {
    const el = await host();
    const late = add(el, '', { duration: '0' });
    await settle(300);
    late.innerHTML = '<span slot="title">Failed <i aria-hidden="true">x</i><b hidden>secret</b></span><span slot="action"><button aria-label="Retry upload">Retry</button></span>';
    await settle(600);
    expect(said(el)).toEqual(['Failed. Retry upload']);
  });
});
