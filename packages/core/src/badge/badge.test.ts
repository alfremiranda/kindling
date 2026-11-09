/**
 * badge.test.ts — badge.ac.md turned into tests, one `describe` per testable criterion id (AC2).
 *
 * happy-dom renders shadow DOM and computes attributes, events and slots, but has no layout or paint engine and no
 * accessibility tree. So the styling criteria are asserted against the real wiring (the token references baked into
 * `static styles`, cross-checked against packages/tokens/dist/tokens.css and badge.spec.json); the computed colours, the
 * 24 px height, the one-line label and the accessibility tree are the browser's job:
 * apps/storybook/scripts/verify-badge-browser.mjs checks them in Chromium.
 */
import { describe, it, expect, afterEach, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { CSSResult } from 'lit';
import axe from 'axe-core';
import { DsBadge, BADGE_GLYPH } from './ds-badge.js';

const TONES = ['neutral', 'info', 'success', 'warning', 'danger'] as const;
const EMPHASES = ['subtle', 'solid'] as const;

// process.cwd() is this package's root (packages/core) under vitest.
const tokensCss = readFileSync(resolve(process.cwd(), '../tokens/dist/tokens.css'), 'utf8');
const spec = JSON.parse(readFileSync(resolve(process.cwd(), 'src/badge/badge.spec.json'), 'utf8'));

const flat = (styles: unknown): CSSResult[] => [styles].flat(Infinity) as CSSResult[];
const css = flat(DsBadge.styles).map((s) => s.cssText).join('\n');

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

async function mount(attrs: Record<string, string> = {}, props: Partial<DsBadge> = {}, content = ''): Promise<DsBadge> {
  const el = document.createElement('ds-badge') as DsBadge;
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  Object.assign(el, props);
  el.innerHTML = content;
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}
const root = (el: DsBadge): HTMLElement => el.shadowRoot!.querySelector('.root')!;
const iconWrap = (el: DsBadge): Element | null => el.shadowRoot!.querySelector('.icon');
const defaultGlyph = (el: DsBadge): Element | null => el.shadowRoot!.querySelector('.icon ds-icon');

afterEach(() => {
  document.body.innerHTML = '';
});

describe('badge-bld-1', () => {
  const selector = (tone: string, emphasis: string) => {
    if (emphasis === 'subtle') return tone === 'neutral' ? ':host' : `:host([tone='${tone}'])`;
    return tone === 'neutral' ? `:host([emphasis='solid'])` : `:host([emphasis='solid'][tone='${tone}'])`;
  };
  it.each(TONES.flatMap((tone) => EMPHASES.map((emphasis) => [tone, emphasis] as const)))('%s %s: the background and the text come from badge/<property>/%s/%s', (tone, emphasis) => {
    const block = rule(selector(tone, emphasis));
    expect(block).toContain(`--_bg: var(--ds-badge-background-${tone}-${emphasis})`);
    expect(block).toContain(`--_fg: var(--ds-badge-foreground-${tone}-${emphasis})`);
    if (emphasis === 'subtle') expect(block).toContain(`--_bd: var(--ds-badge-border-${tone}-subtle)`);
  });
  it('every colour token in the spec exists in tokens.css, as the CSS variable the styles use', () => {
    const own = (spec.tokens as Array<{ path: string; tier: string }>).filter((t) => t.tier === 'component' && t.path.startsWith('badge/'));
    expect(own.length).toBeGreaterThan(0);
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
    const withoutAllowed = css.replace(/\*\s*1px/g, '');
    expect(withoutAllowed).not.toMatch(/\d+(\.\d+)?px/);
  });
});

describe('badge-bld-2', () => {
  it('the height, padding, gap, corners, border and icon come from tokens', () => {
    expect(css).toContain('--_h: calc(var(--ds-size-component-xs, 24) * 1px)');
    expect(css).toContain('--_pad: calc(var(--ds-spacing-inline-sm, 8) * 1px)');
    expect(css).toContain('--_gap: calc(var(--ds-spacing-inline-xs, 4) * 1px)');
    expect(css).toContain('--_rad: calc(var(--ds-radius-control, 6) * 1px)');
    expect(css).toContain('--_bw: calc(var(--ds-size-border-default, 1) * 1px)');
    expect(css).toContain('--_ico: calc(var(--ds-size-icon-sm, 16) * 1px)');
    const root = rule('.root');
    expect(root).toContain('min-block-size: var(--_h)');
    expect(root).toContain('padding-inline: var(--_pad)');
    expect(root).toContain('gap: var(--_gap)');
    expect(root).toContain('border-radius: var(--_rad)');
    expect(root).toContain('border: var(--_bw) solid var(--_bd)');
  });
  it('solid has no border: its border width is 0', () => {
    expect(rule(`:host([emphasis='solid'])`)).toContain('--_bw: 0');
  });
  it('the tokens hold the Figma numbers: 24, 8, 4, 6, 1 and 16', () => {
    for (const [name, value] of [['size-component-xs', 24], ['spacing-inline-sm', 8], ['spacing-inline-xs', 4], ['radius-control', 6], ['size-border-default', 1], ['size-icon-sm', 16]] as const) {
      expect(tokensCss, name).toMatch(new RegExp(`--ds-${name}:\\s*${value}\\s*;`));
    }
  });
});

describe('badge-bld-3', () => {
  it('the label is typography/label/sm and never wraps', () => {
    const root = rule('.root');
    expect(root).toContain('font-weight: var(--ds-typography-weight-label-sm)');
    expect(root).toContain('font-size: calc(var(--ds-typography-size-label-sm) / 16 * 1rem)');
    expect(root).toContain('line-height: calc(var(--ds-typography-line-height-label-sm) / 16 * 1rem)');
    expect(root).toContain('white-space: nowrap');
  });
});

describe('badge-bld-4', () => {
  it('defaults: neutral, subtle, no icon', async () => {
    const el = await mount({}, { label: 'In stock' });
    expect([el.tone, el.emphasis, el.icon, el.label]).toEqual(['neutral', 'subtle', false, 'In stock']);
  });
  it('the root is a plain inline element: no role, no tabindex, no aria attribute, on the host or the root', async () => {
    const el = await mount({}, { label: 'In stock' });
    for (const node of [el, root(el)]) {
      expect(node.hasAttribute('role')).toBe(false);
      expect(node.hasAttribute('tabindex')).toBe(false);
      expect([...node.attributes].filter((a) => a.name.startsWith('aria-'))).toEqual([]);
    }
    expect(root(el).tagName).toBe('SPAN');
  });
  it('the tone and the emphasis reflect to attributes, which the styles select on', async () => {
    const el = await mount({}, { label: 'x', tone: 'danger', emphasis: 'solid' });
    await el.updateComplete;
    expect([el.getAttribute('tone'), el.getAttribute('emphasis')]).toEqual(['danger', 'solid']);
  });
});

describe('badge-bld-5', () => {
  it('without icon nothing shows; with icon the tone\'s default glyph shows, decorative', async () => {
    const off = await mount({}, { label: 'x' });
    expect(iconWrap(off)).toBeNull();
    for (const tone of TONES) {
      const el = await mount({}, { label: 'x', icon: true, tone });
      expect(defaultGlyph(el)!.getAttribute('name'), tone).toBe(BADGE_GLYPH[tone]);
      expect(iconWrap(el)!.getAttribute('aria-hidden')).toBe('true');
    }
  });
  it('the glyphs are info, info, check-circle, alert-triangle and alert-circle', () => {
    expect(BADGE_GLYPH).toEqual({ neutral: 'info', info: 'info', success: 'check-circle', warning: 'alert-triangle', danger: 'alert-circle' });
  });
  it('a slotted icon replaces the default glyph slot content', async () => {
    const el = await mount({}, { label: 'x', icon: true }, '<ds-icon slot="icon" name="x"></ds-icon>');
    const slot = el.shadowRoot!.querySelector<HTMLSlotElement>('slot[name="icon"]')!;
    expect(slot).not.toBeNull();
    expect(slot.assignedElements({ flatten: false })).toHaveLength(1);
  });
});

describe('badge-int-1', () => {
  it('a badge is not a tab stop, handles no click or key, and fires no event', async () => {
    const el = await mount({}, { label: 'In stock' });
    const seen: string[] = [];
    for (const type of ['ds-change', 'ds-input', 'click-handled']) el.addEventListener(type, () => seen.push(type));
    const down = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true, composed: true });
    root(el).dispatchEvent(down);
    root(el).click();
    expect(down.defaultPrevented).toBe(false);
    expect(seen).toEqual([]);
    expect(el.tabIndex).toBe(-1);
    expect(css).not.toContain('cursor: pointer');
  });
});

describe('badge-int-2', () => {
  it('the label attribute is the status text, and slotted text is used instead when both are given', async () => {
    const el = await mount({}, { label: 'Low stock' });
    const slot = el.shadowRoot!.querySelector<HTMLSlotElement>('.label slot')!;
    expect(slot.textContent).toBe('Low stock');
    const both = await mount({}, { label: 'Low stock' }, 'Out of stock');
    expect(both.textContent).toBe('Out of stock');
    expect(both.shadowRoot!.querySelector<HTMLSlotElement>('.label slot')!.assignedNodes()).toHaveLength(1);
  });
});

describe('badge-rsp-1', () => {
  it('the label stays on one line, and the badge hugs its content and never exceeds its container by its own rule', () => {
    expect(rule('.root')).toContain('white-space: nowrap');
    expect(rule(':host')).toContain('display: inline-flex');
    expect(rule(':host')).not.toContain('max-inline-size');
    expect(css).toContain('::slotted(*)');
  });
});

describe('badge-a11y-1', () => {
  it('the text is plain text: the label slot is in the shadow root, the icon is aria-hidden, nothing else is exposed', async () => {
    const el = await mount({}, { label: 'In stock', icon: true });
    expect(el.shadowRoot!.querySelectorAll('[role], [tabindex], button, a, input')).toHaveLength(0);
    expect(iconWrap(el)!.getAttribute('aria-hidden')).toBe('true');
  });
});

describe('badge-a11y-3', () => {
  it.each(['light', 'dark'] as const)('the label is at least 4.5:1 against its background in every tone and emphasis, %s', (mode) => {
    for (const tone of TONES) {
      for (const emphasis of EMPHASES) {
        expect(ratio(`ds-badge-foreground-${tone}-${emphasis}`, `ds-badge-background-${tone}-${emphasis}`, mode), `${tone} ${emphasis} ${mode}`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });
});

describe('badge-a11y-4', () => {
  it('in forced colours the badge keeps a ButtonText border and text, solid included', () => {
    const forced = css.slice(css.indexOf('@media (forced-colors: active)'));
    expect(forced).toContain('border: calc(var(--ds-size-border-default, 1) * 1px) solid ButtonText');
    expect(forced).toContain('color: ButtonText');
  });
});

describe('badge-a11y-5', () => {
  it('axe finds nothing on every tone and emphasis, with and without an icon', async () => {
    const wrapper = document.createElement('div');
    document.body.appendChild(wrapper);
    for (const tone of TONES) {
      for (const emphasis of EMPHASES) {
        for (const icon of [false, true]) {
          const el = document.createElement('ds-badge') as DsBadge;
          Object.assign(el, { tone, emphasis, icon, label: `${tone} ${emphasis}` });
          wrapper.appendChild(el);
        }
      }
    }
    await Promise.all([...wrapper.children].map((c) => (c as DsBadge).updateComplete));
    const result = await axe.run(wrapper, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(' | ')}`)).toEqual([]);
  });
});

describe('badge-a11y-6', () => {
  it('nothing animates or transitions', () => {
    expect(css).not.toContain('transition');
    expect(css).not.toContain('animation');
    expect(css).not.toContain('transform');
  });
});

describe('badge-cnt-1 (empty label)', () => {
  it('a badge with no text warns once in development; one with a label or slotted text does not', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await mount({}, {}, '');
    expect(warn).toHaveBeenCalledTimes(1);
    expect(String(warn.mock.calls[0]![0])).toContain('no text');
    warn.mockClear();
    await mount({}, { label: 'In stock' });
    await mount({}, {}, 'Low stock');
    await mount({}, { icon: true }, '<ds-icon slot="icon" name="check"></ds-icon>').then((el) => el.updateComplete);
    expect(warn).toHaveBeenCalledTimes(1); // only the icon-only one, which has no text
    warn.mockRestore();
  });
});
