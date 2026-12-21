/**
 * divider.test.ts — divider.ac.md turned into tests, one `describe` per testable criterion id (AC2).
 *
 * happy-dom renders shadow DOM and computes attributes and slots, but has no layout or paint engine and no accessibility tree.
 * So the styling criteria are asserted against the real wiring (the token references baked into `static styles`, cross-checked
 * against packages/tokens/dist/tokens.css and divider.spec.json); the computed colour, the 1 px size, the stretch and the
 * accessibility tree are the browser's job (checked in Chromium by the component-qa run).
 */
import { describe, it, expect, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { CSSResult } from 'lit';
import axe from 'axe-core';
import { DsDivider } from './ds-divider.js';

// process.cwd() is this package's root (packages/core) under vitest.
const tokensCss = readFileSync(resolve(process.cwd(), '../tokens/dist/tokens.css'), 'utf8');
const spec = JSON.parse(readFileSync(resolve(process.cwd(), 'src/divider/divider.spec.json'), 'utf8'));

const flat = (styles: unknown): CSSResult[] => [styles].flat(Infinity) as CSSResult[];
const css = flat(DsDivider.styles).map((s) => s.cssText).join('\n');

function rule(selector: string): string {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`no rule for ${selector}`);
  return css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start));
}

async function mount(attrs: Record<string, string> = {}, props: Partial<DsDivider> = {}): Promise<DsDivider> {
  const el = document.createElement('ds-divider') as DsDivider;
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  Object.assign(el, props);
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}
const hr = (el: DsDivider): HTMLElement => el.shadowRoot!.querySelector('hr')!;

afterEach(() => {
  document.body.innerHTML = '';
});

describe('divider-bld-1', () => {
  it('the rule is painted with divider/color, which exists in tokens.css and is an alias of color/overlay/divider', () => {
    expect(css).toContain('--_bg: var(--ds-divider-color)');
    expect(rule('hr')).toContain('background: var(--_bg)');
    expect(tokensCss).toContain('--ds-divider-color:');
    const t = (spec.tokens as Array<{ path: string; aliasOf: string }>).find((x) => x.path === 'divider/color')!;
    expect(t.aliasOf).toBe('color/overlay/divider');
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

describe('divider-bld-2', () => {
  it('the thickness is divider/thickness, wrapped once in calc(), and used for height (horizontal) and width (vertical)', () => {
    expect(css).toContain('--_t: calc(var(--ds-divider-thickness, 1) * 1px)');
    expect(tokensCss).toContain('--ds-divider-thickness:');
    expect(rule('hr')).toContain('block-size: var(--_t)');
    expect(rule(":host([orientation='vertical']) hr")).toContain('inline-size: var(--_t)');
    expect(rule(":host([orientation='vertical'])")).toContain('inline-size: var(--_t)');
  });
  it('the spec lists both thickness bindings against size/border/default', () => {
    const rows = (spec.tokens as Array<{ path: string; aliasOf: string }>).filter((x) => x.path === 'divider/thickness');
    expect(rows).toHaveLength(2);
    for (const r of rows) expect(r.aliasOf).toBe('size/border/default');
  });
});

describe('divider-bld-3', () => {
  it('defaults: horizontal, one native hr, no aria-orientation, no tabindex, no name', async () => {
    const el = await mount();
    expect(el.orientation).toBe('horizontal');
    const rules = el.shadowRoot!.querySelectorAll('hr');
    expect(rules).toHaveLength(1);
    expect(rules[0]!.getAttribute('part')).toBe('root');
    expect(rules[0]!.hasAttribute('aria-orientation')).toBe(false);
    expect(rules[0]!.hasAttribute('tabindex')).toBe(false);
    expect(rules[0]!.hasAttribute('aria-label')).toBe(false);
    expect(el.hasAttribute('role')).toBe(false);
    expect(el.hasAttribute('tabindex')).toBe(false);
  });
  it('an unknown orientation draws as horizontal (no aria-orientation)', async () => {
    const el = await mount({}, { orientation: 'diagonal' as never });
    expect(hr(el).hasAttribute('aria-orientation')).toBe(false);
  });
  it('orientation reflects to the attribute', async () => {
    const el = await mount({}, { orientation: 'vertical' });
    expect(el.getAttribute('orientation')).toBe('vertical');
  });
});

describe('divider-bld-4', () => {
  it('a vertical divider sets aria-orientation="vertical" and stretches to the height of its row', async () => {
    const el = await mount({ orientation: 'vertical' });
    expect(hr(el).getAttribute('aria-orientation')).toBe('vertical');
    expect(rule(":host([orientation='vertical'])")).toContain('align-self: stretch');
    expect(rule(":host([orientation='vertical']) hr")).toContain('block-size: 100%');
  });
  it('switching back to horizontal removes aria-orientation', async () => {
    const el = await mount({ orientation: 'vertical' });
    el.orientation = 'horizontal';
    await el.updateComplete;
    expect(hr(el).hasAttribute('aria-orientation')).toBe(false);
  });
});

describe('divider-int-1', () => {
  it('is not interactive: no tabindex, no key or click handler, no event fired', async () => {
    const el = await mount();
    const seen: string[] = [];
    for (const type of ['click', 'keydown', 'focus', 'ds-change', 'ds-toggle']) el.addEventListener(type, () => seen.push(type));
    el.click();
    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(seen.filter((t) => t.startsWith('ds-'))).toEqual([]);
    expect(el.tabIndex).toBe(-1);
    expect(hr(el).tabIndex).toBe(-1);
    expect(spec.events).toEqual([]);
  });
});

describe('divider-trn-1', () => {
  it('nothing is animated or transitioned', () => {
    expect(css).not.toMatch(/transition|animation|@keyframes/);
  });
});

describe('divider-rsp-1', () => {
  it('the rule fills the container width (horizontal) and the host is a block', () => {
    expect(rule(':host')).toContain('display: block');
    expect(rule('hr')).toContain('inline-size: 100%');
  });
});

describe('divider-a11y-1', () => {
  it('is one native hr (implicit role separator), with no children and no slot', async () => {
    const el = await mount();
    expect(hr(el).tagName).toBe('HR');
    expect(hr(el).children).toHaveLength(0);
    expect(el.shadowRoot!.querySelector('slot')).toBeNull();
    expect(spec.a11y.role).toContain('separator');
  });
});

describe('divider-a11y-3', () => {
  it('forced colours draw the rule in a system colour', () => {
    expect(css).toMatch(/@media \(forced-colors: active\)[\s\S]*background: CanvasText/);
  });
});

describe('divider-a11y-4', () => {
  it.each(['horizontal', 'vertical'])('axe finds nothing on a %s divider', async (orientation) => {
    const wrap = document.createElement('div');
    wrap.setAttribute('style', 'display:flex;height:40px');
    const el = document.createElement('ds-divider') as DsDivider;
    el.setAttribute('orientation', orientation);
    wrap.appendChild(el);
    document.body.appendChild(wrap);
    await el.updateComplete;
    const result = await axe.run(wrap, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations.map((v) => v.id)).toEqual([]);
  });
});

describe('divider spec', () => {
  it('lists the one prop the element has, with the default it ships', async () => {
    const el = await mount();
    const orientation = (spec.props as Array<{ name: string; default: unknown; values: string[] }>).find((p) => p.name === 'orientation')!;
    expect(orientation.default).toBe(el.orientation);
    expect(orientation.values).toEqual(['horizontal', 'vertical']);
  });
});
