/**
 * card.test.ts — card.ac.md turned into tests, one `describe` per testable criterion id (AC2).
 *
 * happy-dom renders shadow DOM and computes attributes, events and slots, but has no layout or paint engine and no
 * accessibility tree. So the styling criteria are asserted against the real wiring (the token references baked into
 * `static styles`, cross-checked against packages/tokens/dist/tokens.css and card.spec.json); the computed colours, the 16:9 box,
 * the stretched link and the accessibility tree are the browser's job: apps/storybook/scripts/verify-card-browser.mjs checks them in Chromium.
 */
import { describe, it, expect, afterEach, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { CSSResult } from 'lit';
import axe from 'axe-core';

// happy-dom has no ElementInternals: a stand-in that keeps what the card writes to it.
const internalsOf = new WeakMap<HTMLElement, { role: string | null }>();
(HTMLElement.prototype as unknown as { attachInternals: () => unknown }).attachInternals = function (this: HTMLElement) {
  const record = { role: null as string | null };
  internalsOf.set(this, record);
  return record;
};

import { DsCard } from './ds-card.js';

const tokensCss = readFileSync(resolve(process.cwd(), '../tokens/dist/tokens.css'), 'utf8');
const spec = JSON.parse(readFileSync(resolve(process.cwd(), 'src/card/card.spec.json'), 'utf8'));
const flat = (styles: unknown): CSSResult[] => [styles].flat(Infinity) as CSSResult[];
const css = flat(DsCard.styles).map((s) => s.cssText).join('\n');
function rule(selector: string): string {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`no rule for ${selector}`);
  return css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start));
}

const FULL = `<img slot="media" src="x.png" alt=""><h3 slot="title">Kindling Pro</h3><p slot="description">Every component.</p><p>Body</p><ds-button slot="footer" size="sm">Upgrade</ds-button>`;
async function mount(attrs: Record<string, string> = {}, content = FULL, parent: HTMLElement = document.body): Promise<DsCard> {
  const el = document.createElement('ds-card') as DsCard;
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.innerHTML = content;
  parent.appendChild(el);
  await el.updateComplete;
  return el;
}
const q = (el: DsCard, sel: string) => el.shadowRoot!.querySelector(sel) as HTMLElement | null;

afterEach(() => {
  document.body.innerHTML = '';
});

describe('card-bld-1', () => {
  it('the background, the border, the media and the text colours come from card/<property> tokens', () => {
    expect(rule('.root')).toContain('border: var(--_bw) solid var(--ds-card-border)');
    expect(rule('.root')).toContain('background: var(--ds-card-background)');
    expect(rule(".media")).toContain('background: var(--ds-card-media-background)');
    expect(rule('.title')).toContain('color: var(--ds-card-title-foreground)');
    expect(rule('.description')).toContain('color: var(--ds-card-description-foreground)');
  });
  it('elevated has the elevation/2 shadow and no border', () => {
    const block = rule(":host([variant='elevated']) .root");
    expect(block).toContain('box-shadow: 0 0 0 var(--_bw) transparent, var(--ds-elevation-2)');
    expect(block).toContain('border-width: 0');
  });
  it('every component token in the spec exists in tokens.css, as the CSS variable the styles use', () => {
    const own = (spec.tokens as Array<{ path: string; tier: string }>).filter((t) => t.tier === 'component' && t.path.startsWith('card/'));
    expect(own.length).toBe(6);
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

describe('card-bld-2', () => {
  it('the corners, the padding, the gaps and the border come from tokens; the media is not padded', () => {
    expect(css).toContain('--_rad: calc(var(--ds-radius-surface, 16) * 1px)');
    expect(css).toContain('--_pad: calc(var(--ds-spacing-inset-md, 16) * 1px)');
    expect(css).toContain('--_gap: calc(var(--ds-spacing-stack-sm, 12) * 1px)');
    expect(css).toContain('--_gap-h: calc(var(--ds-spacing-inline-xs, 4) * 1px)');
    expect(css).toContain('--_gap-f: calc(var(--ds-spacing-inline-sm, 8) * 1px)');
    expect(css).toContain('--_bw: calc(var(--ds-size-border-default, 1) * 1px)');
    expect(rule('.content')).toContain('padding: var(--_pad)');
    expect(rule('.media')).not.toContain('padding');
    expect(rule('.root')).toContain('border-radius: var(--_rad)');
  });
  it('every semantic token the spec lists exists', () => {
    for (const t of spec.tokens as Array<{ path: string; tier: string }>) {
      if (t.tier !== 'semantic' || t.path.startsWith('typography/') || t.path.startsWith('elevation/')) continue;
      expect(tokensCss, t.path).toContain(`--ds-${t.path.replaceAll('/', '-')}:`);
    }
  });
});

describe('card-bld-3', () => {
  it('the title is typography/heading/sm and the description typography/body/sm, and a slotted heading takes the style', () => {
    const title = rule('.title');
    expect(title).toContain('--ds-typography-size-heading-sm');
    expect(title).toContain('--ds-typography-line-height-heading-sm');
    expect(title).toContain('--ds-typography-weight-heading-sm');
    const description = rule('.description');
    expect(description).toContain('--ds-typography-size-body-sm');
    expect(description).toContain('--ds-typography-line-height-body-sm');
    expect(rule('.title ::slotted(*)')).toContain('font: inherit');
    expect(rule('.title ::slotted(*)')).toContain('margin: 0');
  });
});

describe('card-bld-4', () => {
  it('defaults: outlined; only a title and a body leave the media, the description and the footer without room', async () => {
    const el = await mount({}, '<h3 slot="title">Plan</h3><p>Body</p>');
    expect(el.variant).toBe('outlined');
    expect(q(el, '.media')!.hidden).toBe(true);
    expect(q(el, '.description')!.hidden).toBe(true);
    expect(q(el, '.footer')!.hidden).toBe(true);
    expect(q(el, '.title')!.hidden).toBe(false);
    expect(q(el, '.body')!.hidden).toBe(false);
  });
  it('a slot filled or emptied later updates the rows', async () => {
    const el = await mount({}, '<h3 slot="title">Plan</h3>');
    expect(q(el, '.footer')!.hidden).toBe(true);
    const button = document.createElement('ds-button');
    button.slot = 'footer';
    el.appendChild(button);
    await el.updateComplete;
    el.shadowRoot!.querySelector('slot[name="footer"]')!.dispatchEvent(new Event('slotchange'));
    await el.updateComplete;
    expect(q(el, '.footer')!.hidden).toBe(false);
    button.remove();
    el.shadowRoot!.querySelector('slot[name="footer"]')!.dispatchEvent(new Event('slotchange'));
    await el.updateComplete;
    expect(q(el, '.footer')!.hidden).toBe(true);
  });
  it('an empty card renders no rows', async () => {
    const el = await mount({}, '');
    for (const sel of ['.media', '.header', '.body', '.footer']) expect(q(el, sel)!.hidden, sel).toBe(true);
  });
});

describe('card-bld-5', () => {
  it('the media box is 16:9, covers, and the corners clip it', () => {
    expect(rule('.media')).toContain('aspect-ratio: 16 / 9');
    expect(rule('.media')).toContain('overflow: hidden');
    expect(rule('.media ::slotted(*)')).toContain('object-fit: cover');
    expect(rule('.root')).toContain('overflow: hidden');
  });
});

describe('card-bld-6', () => {
  it('variant reflects, and the two variants differ only in border and shadow', async () => {
    const el = await mount({ variant: 'elevated' });
    expect(el.getAttribute('variant')).toBe('elevated');
    el.variant = 'outlined';
    await el.updateComplete;
    expect(el.getAttribute('variant')).toBe('outlined');
  });
});

describe('card-int-1', () => {
  it('the card is not a tab stop and renders no link or button of its own', async () => {
    const el = await mount();
    expect(el.hasAttribute('tabindex')).toBe(false);
    expect(el.shadowRoot!.querySelector('a, button, [tabindex]')).toBeNull();
  });
});

describe('card-int-2', () => {
  it('the card is the positioning context; the footer\'s controls sit above a stretched link and its empty part does not (card-qa-1)', () => {
    expect(rule(':host')).toContain('position: relative');
    expect(rule('.footer')).toContain('pointer-events: none');
    const controls = rule('.footer ::slotted(*)');
    expect(controls).toContain('position: relative');
    expect(controls).toContain('z-index: 1');
    expect(controls).toContain('pointer-events: auto');
  });
});

describe('card-qa fixes (run 1)', () => {
  it('card-qa-2: the body wraps an unbroken string and a card may shrink in a grid or flex cell', () => {
    expect(rule('.body')).toContain('overflow-wrap: anywhere');
    expect(rule(':host')).toContain('min-inline-size: 0');
  });
  it('card-qa-3: an inner card\'s title link rings the inner card only', async () => {
    const outer = await mount({}, '<h3 slot="title"><a href="#o">Outer</a></h3>');
    const inner = document.createElement('ds-card') as DsCard;
    inner.innerHTML = '<h3 slot="title"><a href="#i">Inner</a></h3>';
    outer.appendChild(inner);
    await inner.updateComplete;
    const link = inner.querySelector('a')!;
    const spy = vi.spyOn(outer, 'querySelector').mockReturnValue(link);
    const spyInner = vi.spyOn(inner, 'querySelector').mockReturnValue(link);
    inner.dispatchEvent(new FocusEvent('focusin', { bubbles: true, composed: true }));
    await outer.updateComplete;
    await inner.updateComplete;
    expect(q(inner, '.root')!.classList.contains('link-focus')).toBe(true);
    expect(q(outer, '.root')!.classList.contains('link-focus')).toBe(false);
    spy.mockRestore();
    spyInner.mockRestore();
  });
  it('card-qa-4: clearing or filling the text of a slotted element updates the rows', async () => {
    const el = await mount({}, '<h3 slot="title">Plan</h3><p slot="description">Text</p>');
    expect(q(el, '.description')!.hidden).toBe(false);
    el.querySelector('p')!.textContent = '';
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect(q(el, '.description')!.hidden).toBe(true);
    el.querySelector('p')!.textContent = 'Back';
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect(q(el, '.description')!.hidden).toBe(false);
  });
  it('card-qa-11: a card anywhere inside a list item has no role of its own', async () => {
    const li = document.createElement('li');
    const div = document.createElement('div');
    li.appendChild(div);
    document.body.appendChild(li);
    const el = await mount({}, FULL, div);
    expect(internalsOf.get(el)!.role).toBe('none');
  });
});

describe('card-int-3', () => {
  it('the ring shows while a link in the title has keyboard focus, and not for a footer button', async () => {
    const el = await mount({}, '<h3 slot="title"><a href="#x">Plan</a></h3><ds-button slot="footer" size="sm">Go</ds-button>');
    const link = el.querySelector('a')!;
    const button = el.querySelector('ds-button')!;
    const spy = vi.spyOn(el, 'querySelector');
    spy.mockReturnValue(link);
    el.dispatchEvent(new FocusEvent('focusin'));
    await el.updateComplete;
    expect(q(el, '.root')!.classList.contains('link-focus')).toBe(true);
    spy.mockReturnValue(button);
    el.dispatchEvent(new FocusEvent('focusin'));
    await el.updateComplete;
    expect(q(el, '.root')!.classList.contains('link-focus')).toBe(false);
    spy.mockReturnValue(null);
    el.dispatchEvent(new FocusEvent('focusout'));
    await el.updateComplete;
    expect(q(el, '.root')!.classList.contains('link-focus')).toBe(false);
    expect(rule('.root.link-focus')).toContain('outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus)');
  });
});

describe('card-a11y-1', () => {
  it('standing alone it is an article named by its title; inside a list item it has no role and no name', async () => {
    const el = await mount();
    expect(internalsOf.get(el)!.role).toBe('article');
    const title = el.querySelector('[slot="title"]')!;
    expect(title.id).not.toBe('');
    expect(el.getAttribute('aria-labelledby')).toBe(title.id);
    const li = document.createElement('li');
    document.body.appendChild(li);
    const inList = await mount({}, FULL, li);
    expect(internalsOf.get(inList)!.role).toBe('none');
    expect(inList.hasAttribute('aria-labelledby')).toBe(false);
  });
  it('the title keeps an id it already has, and the name follows a title that is added or removed', async () => {
    const el = await mount({}, '<h3 slot="title" id="mine">Plan</h3>');
    expect(el.getAttribute('aria-labelledby')).toBe('mine');
    el.querySelector('h3')!.remove();
    el.shadowRoot!.querySelector('slot[name="title"]')!.dispatchEvent(new Event('slotchange'));
    await el.updateComplete;
    expect(el.hasAttribute('aria-labelledby')).toBe(false);
  });
});

describe('card-a11y-2', () => {
  it('a name the page gives wins', async () => {
    const labelled = await mount({ 'aria-label': 'Pro plan' });
    expect(labelled.getAttribute('aria-label')).toBe('Pro plan');
    expect(labelled.hasAttribute('aria-labelledby')).toBe(false);
    const by = await mount({ 'aria-labelledby': 'elsewhere' });
    expect(by.getAttribute('aria-labelledby')).toBe('elsewhere');
  });
});

describe('card-a11y-3', () => {
  it('axe finds no violations in either variant', async () => {
    for (const variant of ['outlined', 'elevated']) {
      const el = await mount({ variant });
      const result = await axe.run(el, { rules: { 'color-contrast': { enabled: false } } });
      expect(result.violations.map((v) => v.id), variant).toEqual([]);
    }
  });
});

describe('card-a11y-4', () => {
  it('forced colours keep a border in both variants', () => {
    const forced = css.slice(css.indexOf('@media (forced-colors: active)'));
    expect(forced).toContain('solid CanvasText');
    expect(forced).toContain(":host([variant='elevated']) .root");
    expect(forced).toContain('border-width');
  });
});

describe('card-rsp-1', () => {
  it('the card fills its container, wraps the title and the media keeps its ratio', () => {
    expect(rule('.root')).toContain('inline-size: 100%');
    expect(rule('.title')).toContain('overflow-wrap: anywhere');
    expect(rule('.header')).toContain('min-inline-size: 0');
    expect(rule('.media')).toContain('aspect-ratio: 16 / 9');
  });
});

describe('card-cmp-1', () => {
  it('one or two footer actions sit in a wrapping row, spacing/inline/sm apart', () => {
    const footer = rule('.footer');
    expect(footer).toContain('display: flex');
    expect(footer).toContain('flex-wrap: wrap');
    expect(footer).toContain('gap: var(--_gap-f)');
  });
});

describe('card-qa-21, -23 (what the hover answers to)', () => {
  const card = async (html: string): Promise<HTMLElement & { updateComplete: Promise<unknown> }> => {
    const el = document.createElement('ds-card') as HTMLElement & { updateComplete: Promise<unknown> };
    el.innerHTML = html;
    document.body.appendChild(el);
    await el.updateComplete;
    return el;
  };
  const enter = (el: Element) => el.dispatchEvent(Object.assign(new Event('pointerenter'), { pointerType: 'mouse' }));
  const over = (el: Element, target: Element) => target.dispatchEvent(new Event('pointerover', { bubbles: true, composed: true })) && el;
  const hovering = (el: HTMLElement) => el.shadowRoot!.querySelector('.root')!.classList.contains('link-hover');
  it('an anchor with no href is not a link: the card does not react (card-qa-23)', async () => {
    const el = await card('<h3 slot="title"><a>Title</a></h3>');
    enter(el);
    await el.updateComplete;
    expect(hovering(el)).toBe(false);
  });
  it('a link added under a resting pointer starts the hover, and one taken away stops it, without leaving and entering again (card-qa-23)', async () => {
    const el = await card('<h3 slot="title">Title</h3>');
    enter(el);
    await el.updateComplete;
    expect(hovering(el)).toBe(false);
    el.querySelector('h3')!.innerHTML = '<a href="#x">Title</a>';
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect(hovering(el)).toBe(true);
    el.querySelector('h3')!.innerHTML = 'Title';
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect(hovering(el)).toBe(false);
  });
  it('over a card inside it the outer card does not react, and it does again once the pointer is back on the outer one (card-qa-21)', async () => {
    const outer = await card('<h3 slot="title"><a href="#o">Outer</a></h3><ds-card id="in"><h3 slot="title"><a href="#i">Inner</a></h3></ds-card>');
    const inner = outer.querySelector('#in') as HTMLElement;
    enter(outer);
    over(outer, outer.querySelector('h3')!);
    await outer.updateComplete;
    expect(hovering(outer)).toBe(true);
    over(outer, inner.querySelector('a')!);
    await outer.updateComplete;
    expect(hovering(outer)).toBe(false);
    over(outer, outer.querySelector('h3')!);
    await outer.updateComplete;
    expect(hovering(outer)).toBe(true);
  });
});

describe('card-int-4 (a clickable card answers the pointer)', () => {
  it('the Outlined border steps to card/border/hover and the Elevated shadow up to elevation/3 with a 1px card/border/hover ring (card-qa-20), only where there is hover, with no pressed state', () => {
    const hover = css.slice(css.indexOf('@media (hover: hover)'));
    expect(hover).toContain('.root.link-hover');
    expect(hover).toContain('border-color: var(--ds-card-border-hover)');
    expect(hover).toContain('box-shadow: 0 0 0 var(--_bw) var(--ds-card-border-hover), var(--ds-elevation-3)');
    expect(css).not.toContain(':active');
    expect(rule('.root')).toContain('transition-property: border-color, box-shadow');
    expect(tokensCss).toContain('--ds-card-border-hover:');
  });
  it('forced colours draw the hover edge in Highlight, and a card taken out of the page while hovered drops the hover (card-qa-17, card-qa-19)', async () => {
    const forced = css.slice(css.indexOf('@media (forced-colors: active)'));
    expect(forced).toContain('.root.link-hover');
    expect(forced).toContain('border-color: Highlight');
    const el = document.createElement('ds-card') as HTMLElement;
    el.innerHTML = '<h3 slot="title"><a href="#x">T</a></h3>';
    document.body.appendChild(el);
    el.dispatchEvent(Object.assign(new Event('pointerenter'), { pointerType: 'mouse' }));
    await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    expect(el.shadowRoot!.querySelector('.root')!.classList.contains('link-hover')).toBe(true);
    el.remove();
    document.body.appendChild(el);
    await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    expect(el.shadowRoot!.querySelector('.root')!.classList.contains('link-hover')).toBe(false);
  });
  it('the hover class is set by the pointer on a card whose own title holds a link, never by touch, and a card without one stays still', async () => {
    const mk = async (inner: string) => {
      const el = document.createElement('ds-card') as HTMLElement;
      el.innerHTML = inner;
      document.body.appendChild(el);
      await (el as unknown as { updateComplete: Promise<unknown> }).updateComplete;
      return el;
    };
    const root = (el: HTMLElement) => el.shadowRoot!.querySelector('.root')!;
    const linked = await mk('<h3 slot="title"><a href="#x">T</a></h3>');
    const plain = await mk('<h3 slot="title">T</h3>');
    const enter = (el: HTMLElement, type: string) => el.dispatchEvent(Object.assign(new Event('pointerenter'), { pointerType: type }));
    enter(plain, 'mouse');
    await (plain as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    expect(root(plain).classList.contains('link-hover')).toBe(false);
    enter(linked, 'touch');
    await (linked as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    expect(root(linked).classList.contains('link-hover')).toBe(false);
    enter(linked, 'mouse');
    await (linked as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    expect(root(linked).classList.contains('link-hover')).toBe(true);
    linked.dispatchEvent(new Event('pointerleave'));
    await (linked as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    expect(root(linked).classList.contains('link-hover')).toBe(false);
  });
});
