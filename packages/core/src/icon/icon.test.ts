/**
 * icon.test.ts — icon.ac.md turned into tests, one `it` per testable criterion id (AC2).
 *
 * happy-dom renders the shadow DOM and computes attributes fine, but has no real layout/paint
 * engine, so pixel-level `min-height`/`width` assertions aren't meaningful here — icon-bld-1 is
 * instead verified against the CSS custom-property references baked into `static styles`
 * (the actual `var(--ds-size-icon-<size>)` wiring), the same limitation `@kindling-ds/motion`'s tests note
 * for the Web Animations API. The loader's rotation (icon-trn-1) is verified the same way: the
 * `@keyframes` + `var(--ds-duration-loop)`/`var(--ds-easing-linear)` wiring is asserted directly,
 * since happy-dom does not run CSS animations.
 */
import { describe, it, expect, vi, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import axe from 'axe-core';
import { DsIcon } from './ds-icon.js';
import { GLYPHS, ICON_NAMES } from './glyphs.js';

async function mount(attrs: Record<string, string> = {}): Promise<DsIcon> {
  const el = document.createElement('ds-icon') as DsIcon;
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}

afterEach(() => {
  document.body.innerHTML = '';
});

// icon-bld-1 — renders every glyph from tokens
describe('icon-bld-1', () => {
  it('has a glyph entry for every shipped name and renders an svg for each', async () => {
    for (const name of ICON_NAMES) {
      const el = await mount({ name });
      const svg = el.shadowRoot!.querySelector('svg');
      expect(svg, `expected an <svg> for name="${name}"`).not.toBeNull();
      expect(svg!.getAttribute('stroke')).toBe('currentColor');
      el.remove();
    }
  });

  it('sizes come from size/icon/<size> via the internal alias block, never a literal', () => {
    const cssText = DsIcon.styles.toString();
    expect(cssText).toContain('var(--ds-size-icon-sm, 16)');
    expect(cssText).toContain('var(--ds-size-icon-md, 20)');
    expect(cssText).toContain('var(--ds-size-icon-lg, 24)');
    expect(cssText).toContain('var(--ds-icon-foreground-default, currentColor)');
  });
});

// icon-bld-2 — defaults with no props
describe('icon-bld-2', () => {
  it('defaults to name=plus, size=md, label=""', async () => {
    const el = await mount();
    expect(el.name).toBe('plus');
    expect(el.size).toBe('md');
    expect(el.label).toBe('');
  });
});

// icon-int-1 — not applicable (documented in icon.ac.md; no test)

// icon-trn-1 — loader rotates and respects reduced motion
describe('icon-trn-1', () => {
  it('wires the loader animation to duration/loop and easing/linear', () => {
    const cssText = DsIcon.styles.toString();
    expect(cssText).toContain("[name='loader']");
    expect(cssText).toContain('ds-icon-spin');
    expect(cssText).toContain('var(--ds-duration-loop, 1000ms)');
    expect(cssText).toContain('var(--ds-easing-linear, linear)');
    expect(cssText).toContain('infinite');
  });

  it('duration/loop resolves to 0ms under reduced motion (packages/tokens/dist/motion.css), stopping the loop', () => {
    // process.cwd() is this package's root (packages/core) under vitest.
    const motionCssPath = resolve(process.cwd(), '../tokens/dist/motion.css');
    const css = readFileSync(motionCssPath, 'utf8');
    expect(css).toMatch(/prefers-reduced-motion:\s*reduce\)\s*{\s*:root(?:,\s*\[data-motion-scheme\])?\s*{[^}]*--ds-duration-loop:\s*0ms/);
  });
});

// icon-rsp-1 — not applicable (documented in icon.ac.md; no test)

// icon-a11y-1 / icon-a11y-2 — role, accessible name, decorative default
describe('icon-a11y-1 / icon-a11y-2', () => {
  it('is decorative (aria-hidden, no role) when label is empty', async () => {
    const el = await mount({ name: 'plus' });
    const svg = el.shadowRoot!.querySelector('svg')!;
    expect(svg.getAttribute('aria-hidden')).toBe('true');
    expect(svg.hasAttribute('role')).toBe(false);
    expect(svg.hasAttribute('aria-label')).toBe(false);
  });

  it('exposes role="img" and aria-label when label is set', async () => {
    const el = await mount({ name: 'alert-circle', label: 'Warning' });
    const svg = el.shadowRoot!.querySelector('svg')!;
    expect(svg.getAttribute('role')).toBe('img');
    expect(svg.getAttribute('aria-label')).toBe('Warning');
    expect(svg.hasAttribute('aria-hidden')).toBe(false);
  });
});

// icon-a11y-3 — standalone contrast (icon/foreground/default vs background/default, both modes)
describe('icon-a11y-3', () => {
  function hexToRgb(hex: string): [number, number, number] {
    const n = parseInt(hex.replace('#', ''), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function relLuminance([r, g, b]: [number, number, number]): number {
    const f = (c: number) => {
      c /= 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    };
    const [R, G, B] = [r, g, b].map(f);
    return 0.2126 * R + 0.7152 * G + 0.0722 * B;
  }
  function contrast(hex1: string, hex2: string): number {
    const L1 = relLuminance(hexToRgb(hex1));
    const L2 = relLuminance(hexToRgb(hex2));
    const [a, b] = L1 > L2 ? [L1, L2] : [L2, L1];
    return (a + 0.05) / (b + 0.05);
  }

  // Read the real generated CSS rather than pinning literals, so a regression of
  // flags[].token-pipeline-fix (a component-tier alias frozen at its light value in dark mode)
  // fails this test instead of silently passing against a stale hardcoded expectation.
  const tokensCssPath = resolve(process.cwd(), '../tokens/dist/tokens.css');
  const tokensCss = readFileSync(tokensCssPath, 'utf8');
  function readVar(name: string, block: 'root' | 'dark'): string {
    const scope = block === 'root' ? tokensCss.slice(0, tokensCss.indexOf('[data-theme="dark"]')) : tokensCss.slice(tokensCss.indexOf('[data-theme="dark"]'));
    const m = scope.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`, 'i'));
    if (!m) throw new Error(`token --${name} not found in ${block} block of tokens.css`);
    return m[1];
  }

  const MODES = {
    light: { foreground: readVar('ds-icon-foreground-default', 'root'), background: readVar('ds-color-background-default', 'root') },
    dark: { foreground: readVar('ds-icon-foreground-default', 'dark'), background: readVar('ds-color-background-default', 'dark') },
  } as const;

  it('icon/foreground/default actually changes value between light and dark (guards flags[].token-pipeline-fix)', () => {
    expect(MODES.dark.foreground).not.toBe(MODES.light.foreground);
  });

  it.each(Object.entries(MODES))('meets ≥ 3:1 non-text contrast in %s mode', (_mode, { foreground, background }) => {
    expect(contrast(foreground, background)).toBeGreaterThanOrEqual(3);
  });
});

// icon-a11y-4 — zero axe violations
describe('icon-a11y-4', () => {
  it('reports zero axe violations, decorative and labelled, in both modes', async () => {
    for (const theme of ['light', 'dark'] as const) {
      document.documentElement.setAttribute('data-theme', theme);
      const decorative = await mount({ name: 'plus' });
      const labelled = await mount({ name: 'loader', label: 'Loading' });
      const results = await axe.run(document.body);
      expect(results.violations, `axe violations in ${theme} mode`).toEqual([]);
      decorative.remove();
      labelled.remove();
    }
    document.documentElement.removeAttribute('data-theme');
  });

});

// icon-cnt-1 — unknown name never breaks
describe('icon-cnt-1', () => {
  it('renders nothing and logs a dev warning for an unknown name', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = await mount({ name: 'not-a-real-icon' });
    expect(el.shadowRoot!.querySelector('svg')).toBeNull();
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0][0]).toContain('unknown icon name "not-a-real-icon"');
    warn.mockRestore();
  });

  it('a name that every object has (constructor, toString, __proto__) is not a glyph: nothing renders and it warns, it does not throw (icon-qa-5)', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    for (const name of ['constructor', 'toString', 'valueOf', 'hasOwnProperty', '__proto__']) {
      const el = await mount({ name });
      expect(el.shadowRoot!.querySelector('svg')).toBeNull();
    }
    expect(warn).toHaveBeenCalledTimes(5);
    warn.mockRestore();
  });

  it('every shipped name resolves to a real glyph body (no accidental gaps)', () => {
    for (const name of ICON_NAMES) {
      expect(GLYPHS[name].length).toBeGreaterThan(0);
    }
  });
});

// icon-cmp-1 — manual (icon.ac.md); no test until Button/Input/Badge exist
