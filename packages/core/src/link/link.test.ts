/**
 * link.test.ts — link.ac.md turned into tests, one `describe` per testable criterion id (AC2).
 *
 * happy-dom renders shadow DOM and computes attributes, events and slots, but has no layout or paint engine and no accessibility tree.
 * So the styling criteria are asserted against the real wiring (the token references baked into `static styles`, cross-checked against
 * packages/tokens/dist/tokens.css and link.spec.json); the computed colours, the underlines, the focus ring and the accessibility tree are
 * the browser's job: apps/storybook/scripts/verify-link-browser.mjs checks them in Chromium.
 */
import { describe, it, expect, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { CSSResult } from 'lit';
import axe from 'axe-core';
import { DsLink } from './ds-link.js';

const tokensCss = readFileSync(resolve(process.cwd(), '../tokens/dist/tokens.css'), 'utf8');
const spec = JSON.parse(readFileSync(resolve(process.cwd(), 'src/link/link.spec.json'), 'utf8'));
const flat = (styles: unknown): CSSResult[] => [styles].flat(Infinity) as CSSResult[];
const css = flat(DsLink.styles).map((s) => s.cssText).join('\n');
const rule = (selector: string): string => {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`no rule for ${selector}`);
  return css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start));
};

async function mount(attrs: Record<string, string> = {}, content = 'View all invoices'): Promise<DsLink> {
  const el = document.createElement('ds-link') as DsLink;
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.innerHTML = content;
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}
const a = (el: DsLink) => el.shadowRoot!.querySelector('a') as HTMLAnchorElement | null;

afterEach(() => {
  document.body.innerHTML = '';
});

describe('link-bld-1', () => {
  it('the text is link/foreground/<state>, the ring is color/action/primary/focus', () => {
    expect(css).toContain('--_fg: var(--ds-link-foreground-default)');
    expect(css).toContain('@media (hover: hover)');
    expect(css).toContain('--_fg: var(--ds-link-foreground-hover)');
    expect(rule('a')).toContain('color: var(--_fg)');
    expect(css.slice(css.indexOf('plain text in the surrounding colour'))).toContain('color: inherit'); // no href: plain text, not link-coloured (link-qa-5)
    expect(rule('\n    a:focus-visible')).toContain('var(--ds-color-action-primary-focus)');
    expect(css).not.toContain(':visited');
    expect(css).not.toContain(':active');
  });
  it('every component token in the spec exists in tokens.css, as the CSS variable the styles use', () => {
    const own = (spec.tokens as Array<{ path: string; tier: string }>).filter((t) => t.tier === 'component' && t.path.startsWith('link/'));
    expect(own.length).toBe(2);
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
    expect(css.replace(/\*\s*1px/g, '')).not.toMatch(/\d+(\.\d+)?px/);
  });
});

describe('link-bld-2', () => {
  it('inline inherits the font; standalone is label/md and, at sm, label/sm', () => {
    expect(rule('a,\n    .text')).toContain('font: inherit');
    expect(rule('a,\n    .text')).toContain('overflow-wrap: break-word');
    const standalone = rule(":host([variant='standalone']) a");
    expect(standalone).toContain('--ds-typography-size-label-md');
    expect(standalone).toContain('--ds-typography-line-height-label-md');
    const sm = rule(":host([variant='standalone'][size='sm']) a");
    expect(sm).toContain('--ds-typography-size-label-sm');
  });
});

describe('link-bld-3', () => {
  it('inline is underlined at rest (size/border/default) and thicker on hover (size/border/strong), 3 px off the text', () => {
    const base = rule('a');
    expect(base).toContain('text-decoration-line: underline');
    expect(base).toContain('text-decoration-thickness: var(--_ul)');
    expect(base).toContain('text-underline-offset: var(--_offset)');
    expect(css).toContain('--_ul: calc(var(--ds-size-border-default, 1) * 1px)');
    expect(css).toContain('--_ul-hover: calc(var(--ds-size-border-strong, 2) * 1px)');
    expect(css).toContain('--_offset: calc(3 * 1px)');
    expect(css).toContain('text-decoration-thickness: var(--_ul-hover)');
  });
  it('standalone has no underline at rest and one on hover and keyboard focus', () => {
    expect(rule(":host([variant='standalone']) a")).toContain('text-decoration-line: none');
    expect(rule(":host([variant='standalone']) a:focus-visible")).toContain('text-decoration-line: underline');
    expect(rule(":host([variant='standalone']) a:hover")).toContain('text-decoration-line: underline');
  });
});

describe('link-bld-4', () => {
  it('defaults: inline, md; a real anchor with an href', async () => {
    const el = await mount({ href: '/invoices' });
    expect(el.variant).toBe('inline');
    expect(el.size).toBe('md');
    expect(a(el)!.getAttribute('href')).toBe('/invoices');
    expect(a(el)!.hasAttribute('target')).toBe(false);
    expect(a(el)!.hasAttribute('rel')).toBe(false);
    expect(a(el)!.hasAttribute('download')).toBe(false);
  });
  it('with no href it renders its text and is not a link', async () => {
    const el = await mount();
    expect(a(el)).toBeNull();
    expect(el.shadowRoot!.querySelector('.text slot')).not.toBeNull();
    el.href = '/x';
    await el.updateComplete;
    expect(a(el)).not.toBeNull();
  });
  it('the host delegates focus to the anchor', () => {
    expect((DsLink.shadowRootOptions as { delegatesFocus?: boolean }).delegatesFocus).toBe(true);
  });
});

describe('link-bld-5', () => {
  it('external: a new tab with noopener, the external-link icon, and the hidden words', async () => {
    const el = await mount({ href: 'https://example.com', external: '' });
    expect(a(el)!.getAttribute('target')).toBe('_blank');
    expect(a(el)!.getAttribute('rel')).toBe('noopener');
    expect(el.shadowRoot!.querySelector('.icon ds-icon')!.getAttribute('name')).toBe('external-link');
    expect(el.shadowRoot!.querySelector('.icon')!.getAttribute('aria-hidden')).toBe('true');
    expect(el.shadowRoot!.querySelector('.visually-hidden')!.textContent).toBe(' (opens in a new tab)');
    expect(el.shadowRoot!.querySelector('a > .joiner[aria-hidden="true"]')!.textContent).toBe('\u2060');
    expect(rule('.joiner')).toContain('white-space: nowrap'); // Chromium breaks between a joiner and an atomic inline unless it cannot wrap (link-qa-4) // a word joiner, hidden from the name, keeps the icon with the last word (link-qa-4)
  });
  it('the words are translatable and a blank value falls back', async () => {
    const el = await mount({ href: 'https://example.com', external: '', 'external-label': '(abre em novo separador)' });
    expect(el.shadowRoot!.querySelector('.visually-hidden')!.textContent).toBe(' (abre em novo separador)');
    el.externalLabel = '  ';
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.visually-hidden')!.textContent).toBe(' (opens in a new tab)');
  });
  it('the icon is not underlined and the hidden text takes no room', () => {
    expect(rule('.icon')).toContain('text-decoration-line: none');
    expect(rule('.visually-hidden')).toContain('position: absolute');
    expect(rule('.visually-hidden')).toContain('clip-path: inset(50%)');
  });
});

describe('link-qa fixes (run 1)', () => {
  it('link-qa-3: the slot sits in one span, so mixed content keeps its spaces in an inline-flex anchor', async () => {
    const el = await mount({ href: '/x', variant: 'standalone' }, 'View <strong>all</strong> invoices');
    expect(a(el)!.querySelector('.label > slot')).not.toBeNull();
  });
});

describe('link-bld-6', () => {
  it('an icon slot shows only when something is slotted', async () => {
    const el = await mount({ href: '/x' }, 'Next<ds-icon slot="icon" name="arrow-right"></ds-icon>');
    const slot = el.shadowRoot!.querySelector('slot[name="icon"]')!;
    slot.dispatchEvent(new Event('slotchange'));
    expect(el.shadowRoot!.querySelector('.icon')!.classList.contains('has-icon')).toBe(true);
    const bare = await mount({ href: '/x' });
    bare.shadowRoot!.querySelector('slot[name="icon"]')!.dispatchEvent(new Event('slotchange'));
    expect(bare.shadowRoot!.querySelector('.icon')!.classList.contains('has-icon')).toBe(false);
    expect(rule('.icon:not(.has-icon)')).toContain('display: none');
  });
});

describe('link-int-2', () => {
  it('download passes through, with a name or empty, and is absent when unset', async () => {
    const named = await mount({ href: '/f.pdf', download: 'invoice.pdf' });
    expect(a(named)!.getAttribute('download')).toBe('invoice.pdf');
    const empty = await mount({ href: '/f.pdf', download: '' });
    expect(a(empty)!.hasAttribute('download')).toBe(true);
    expect(a(empty)!.getAttribute('download')).toBe('');
    const none = await mount({ href: '/f.pdf' });
    expect(a(none)!.hasAttribute('download')).toBe(false);
  });
});

describe('link-int-3', () => {
  it('the ring is a double ring for keyboard focus only', () => {
    expect(rule('a:focus')).toContain('outline: none');
    expect(rule('\n    a:focus-visible')).toContain('outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus)');
    expect(rule('\n    a:focus-visible')).toContain('outline-offset: var(--_bw-focus)');
    expect(css).toContain('--_rad: calc(var(--ds-radius-indicator, 4) * 1px)');
  });
});

describe('link-a11y-1', () => {
  it('the name is the text; an external link adds the words', async () => {
    const el = await mount({ href: '/invoices' });
    expect(a(el)!.textContent).toBe('');
    expect(el.textContent).toBe('View all invoices');
    const ext = await mount({ href: 'https://example.com', external: '' }, 'the changelog');
    expect(ext.shadowRoot!.querySelector('a')!.textContent).toContain('(opens in a new tab)');
  });
});

describe('link-a11y-2', () => {
  it('axe finds no violations in each form of the link', async () => {
    const forms: Array<Record<string, string>> = [{ href: '/x' }, { href: '/x', variant: 'standalone', size: 'sm' }, { href: 'https://example.com', external: '' }, {}];
    for (const attrs of forms) {
      const el = await mount(attrs);
      const result = await axe.run(el, { rules: { 'color-contrast': { enabled: false } } });
      expect(result.violations.map((v) => v.id), JSON.stringify(attrs)).toEqual([]);
    }
  });
});

describe('link-a11y-3', () => {
  it('forced colours use LinkText and the Highlight ring', () => {
    const forced = css.slice(css.indexOf('@media (forced-colors: active)'));
    expect(forced).toContain('LinkText');
    expect(forced).not.toContain('.text'); // no-href text stays in the surrounding colour (link-qa-5)
    expect(forced).toContain('Highlight');
  });
});

describe('link-a11y-5', () => {
  it('a standalone link is at least size/component/xs (24 px) tall; an inline one is exempt', () => {
    const standalone = rule(":host([variant='standalone']) a");
    expect(standalone).toContain('min-block-size: calc(var(--ds-size-component-xs, 24) * 1px)');
    expect(rule('a')).not.toContain('min-block-size');
  });
});

describe('link-a11y-4', () => {
  it('a link that wraps keeps its decoration and ring on every line', () => {
    expect(rule('a')).toContain('box-decoration-break: clone');
  });
});

describe('link-rsp-1', () => {
  it('it is inline so it wraps with the text', () => {
    expect(rule(':host')).toContain('display: inline');
  });
});
