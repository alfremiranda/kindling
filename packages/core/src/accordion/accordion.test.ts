/**
 * accordion.test.ts — accordion.ac.md turned into tests, one `describe` per criterion id (AC2).
 *
 * happy-dom renders shadow DOM and computes attributes, events and slots, but has no layout, transition or paint engine and no
 * accessibility tree. So the styling and motion criteria are asserted against the real wiring (the token references baked into
 * `static styles`, cross-checked against packages/tokens/dist/tokens.css and accordion.spec.json); the toggling, the keyboard and the ARIA
 * wiring run here for real; the computed colours, the running animation and the accessibility tree are the browser's job (component-qa).
 */
import { describe, it, expect, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { CSSResult } from 'lit';
import axe from 'axe-core';
import { DsAccordion } from './ds-accordion.js';
import { DsAccordionItem } from './ds-accordion-item.js';

const tokensCss = readFileSync(resolve(process.cwd(), '../tokens/dist/tokens.css'), 'utf8');
const spec = JSON.parse(readFileSync(resolve(process.cwd(), 'src/accordion/accordion.spec.json'), 'utf8'));
const itemCss = (DsAccordionItem.styles as CSSResult).cssText;
const stackCss = (DsAccordion.styles as CSSResult).cssText;

const mount = async (markup: string): Promise<HTMLElement> => {
  const host = document.createElement('div');
  host.innerHTML = markup;
  document.body.appendChild(host);
  await Promise.all(Array.from(host.querySelectorAll('ds-accordion, ds-accordion-item')).map((el) => (el as unknown as { updateComplete: Promise<unknown> }).updateComplete));
  return host;
};
const THREE = (attrs = '', itemAttrs: string[] = ['', '', '']) => `<ds-accordion ${attrs}>${itemAttrs.map((a, i) => `<ds-accordion-item ${a}><span slot="heading">Title ${i + 1}</span>Panel ${i + 1} <a href="#x">link</a></ds-accordion-item>`).join('')}</ds-accordion>`;
const items = (h: HTMLElement) => Array.from(h.querySelectorAll('ds-accordion-item')) as DsAccordionItem[];
const btn = (i: DsAccordionItem) => i.shadowRoot!.querySelector('button')!;
const panel = (i: DsAccordionItem) => i.shadowRoot!.querySelector('.panel') as HTMLElement;
const settle = (h: HTMLElement) => Promise.all(items(h).map((i) => i.updateComplete));
const key = (el: Element, k: string) => el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, composed: true, cancelable: true }));

afterEach(() => {
  document.body.innerHTML = '';
});

describe('accordion-bld-1 · colours come from component tokens', () => {
  it('every colour in the styles is an accordion component token, and each token exists in tokens.css', () => {
    for (const t of ['header-foreground-default', 'header-foreground-disabled', 'header-background-hover', 'chevron-foreground-default', 'chevron-foreground-disabled', 'panel-foreground', 'divider', 'contained-background', 'contained-border']) {
      expect(itemCss).toContain(`var(--ds-accordion-${t})`);
      expect(tokensCss).toContain(`--ds-accordion-${t}:`);
    }
    expect(itemCss).not.toMatch(/#[0-9a-f]{3,8}\b/i);
    expect(itemCss).not.toMatch(/--ds-color-(?!action-primary-focus)/);
  });
  it('the spec lists the same nine tokens', () => {
    expect(spec.tokens.map((t: { path: string }) => t.path).sort()).toEqual(
      ['accordion/chevron/foreground/default', 'accordion/chevron/foreground/disabled', 'accordion/contained/background', 'accordion/contained/border', 'accordion/divider', 'accordion/header/background/hover', 'accordion/header/foreground/default', 'accordion/header/foreground/disabled', 'accordion/panel/foreground'].sort(),
    );
  });
});

describe('accordion-bld-2 · dimensions come from tokens', () => {
  it('uses the size, icon, spacing, border and radius tokens, wrapped as px', () => {
    expect(itemCss).toContain('calc(var(--ds-size-component-md, 40) * 1px)');
    expect(itemCss).toContain('calc(var(--ds-size-component-sm, 32) * 1px)');
    expect(itemCss).toContain('calc(var(--ds-size-icon-md, 20) * 1px)');
    expect(itemCss).toContain('calc(var(--ds-size-icon-sm, 16) * 1px)');
    expect(itemCss).toContain('calc(var(--ds-spacing-inline-md, 12) * 1px)');
    expect(itemCss).toContain('calc(var(--ds-spacing-inline-sm, 8) * 1px)');
    expect(itemCss).toContain('calc(var(--ds-radius-container, 8) * 1px)');
    // the focus ring sits on a header that can wrap, so a theme's pill radius must not reach it
    expect(itemCss).toContain('--_ring-rad: calc(var(--ds-radius-control-multiline, 6) * 1px)');
    expect(itemCss).toMatch(/min-block-size:\s*var\(--_h\)/);
    expect(itemCss).not.toMatch(/\bheight:\s*\d/); // R10: min-height on the inner element, never a fixed height
  });
});

describe('accordion-bld-3 · text styles', () => {
  it('header label and panel body use the label and body text styles at both sizes', () => {
    for (const s of ['label-md', 'label-sm', 'body-md', 'body-sm']) expect(itemCss).toContain(`--ds-typography-size-${s}`);
  });
});

describe('accordion-bld-4 · defaults and propagation', () => {
  it('defaults, and the accordion hands variant and size to every item, including ones added later', async () => {
    const h = await mount(THREE());
    const acc = h.querySelector('ds-accordion') as DsAccordion;
    expect([acc.variant, acc.size, acc.multiple]).toEqual(['divided', 'md', false]);
    acc.variant = 'contained';
    acc.size = 'sm';
    await acc.updateComplete;
    for (const i of items(h)) expect([i.variant, i.size]).toEqual(['contained', 'sm']);
    const added = document.createElement('ds-accordion-item') as DsAccordionItem;
    acc.appendChild(added);
    await acc.updateComplete;
    (acc.shadowRoot!.querySelector('slot') as HTMLSlotElement).dispatchEvent(new Event('slotchange'));
    expect([added.variant, added.size]).toEqual(['contained', 'sm']);
  });
});

describe('accordion-int-1 · a click toggles and tells the page', () => {
  it('opens and closes, follows aria-expanded and fires ds-toggle once with { open }', async () => {
    const h = await mount(THREE('multiple'));
    const [a] = items(h);
    const seen: boolean[] = [];
    h.addEventListener('ds-toggle', (e) => seen.push((e as CustomEvent).detail.open));
    btn(a).click();
    await a.updateComplete;
    expect([a.open, btn(a).getAttribute('aria-expanded')]).toEqual([true, 'true']);
    btn(a).click();
    await a.updateComplete;
    expect([a.open, btn(a).getAttribute('aria-expanded')]).toEqual([false, 'false']);
    expect(seen).toEqual([true, false]);
  });
});

describe('accordion-int-2 · Enter and Space toggle', () => {
  it('the header is a native button, so Enter and Space click it', async () => {
    const h = await mount(THREE());
    expect(btn(items(h)[0]).tagName).toBe('BUTTON');
    expect(btn(items(h)[0]).getAttribute('type')).toBe('button');
  });
});

describe('accordion-int-3 · Down, Up, Home and End', () => {
  it('moves focus between headers, wrapping, and leaves arrows inside a panel alone', async () => {
    const h = await mount(THREE('', ['open', '', '']));
    const [a, b, c] = items(h);
    const focused: DsAccordionItem[] = [];
    for (const i of [a, b, c]) i.focus = () => void focused.push(i);
    key(btn(a), 'ArrowDown');
    key(btn(b), 'ArrowDown');
    key(btn(c), 'ArrowDown'); // wraps
    key(btn(a), 'ArrowUp'); // wraps
    key(btn(b), 'Home');
    key(btn(b), 'End');
    expect(focused).toEqual([b, c, a, c, a, c]);
    const before = focused.length;
    key(a.querySelector('a')!, 'ArrowDown'); // from inside the panel
    expect(focused.length).toBe(before);
  });
});

describe('accordion-int-4 · one open at a time', () => {
  it('opening an item closes the others and fires ds-toggle once, for the item the person used', async () => {
    const h = await mount(THREE('', ['open', '', '']));
    const [a, b] = items(h);
    const seen: boolean[] = [];
    h.addEventListener('ds-toggle', (e) => seen.push((e as CustomEvent).detail.open));
    btn(b).click();
    await settle(h);
    expect([a.open, b.open]).toEqual([false, true]);
    expect(seen).toEqual([true]);
  });
});

describe('accordion-int-5 · several open', () => {
  it('with multiple, every opened item stays open', async () => {
    const h = await mount(THREE('multiple'));
    const [a, b, c] = items(h);
    for (const i of [a, b, c]) btn(i).click();
    await settle(h);
    expect(items(h).map((i) => i.open)).toEqual([true, true, true]);
  });
});

describe('accordion-int-6 · a disabled item', () => {
  it('never toggles or fires, keeps aria-disabled and stays focusable (R8)', async () => {
    const h = await mount(THREE('', ['disabled', '', '']));
    const [a] = items(h);
    let fired = 0;
    h.addEventListener('ds-toggle', () => fired++);
    btn(a).click();
    await a.updateComplete;
    expect([a.open, fired]).toEqual([false, 0]);
    expect(btn(a).getAttribute('aria-disabled')).toBe('true');
    expect(btn(a).hasAttribute('disabled')).toBe(false);
    expect(btn(a).tabIndex).not.toBe(-1);
    expect(itemCss).toContain("button[aria-disabled='true']:hover");
  });
});

describe('accordion-int-7 · open set from code', () => {
  it('opens the panel and fires no event', async () => {
    const h = await mount(THREE());
    const [a] = items(h);
    let fired = 0;
    h.addEventListener('ds-toggle', () => fired++);
    a.open = true;
    await a.updateComplete;
    expect([btn(a).getAttribute('aria-expanded'), a.hasAttribute('open'), fired]).toEqual(['true', true, 0]);
  });
});

describe('accordion-trn-1 · the panel animates', () => {
  it('height 0fr to 1fr and opacity over duration/base and easing/standard; the chevron turns; the first render never animates', async () => {
    expect(itemCss).toContain('grid-template-rows: 0fr');
    expect(itemCss).toContain('grid-template-rows: 1fr');
    expect(itemCss).toMatch(/transition-property:\s*grid-template-rows,\s*opacity,\s*visibility/);
    expect(itemCss).toContain('var(--ds-duration-base, 200ms)');
    expect(itemCss).toContain('var(--ds-easing-standard, ease)');
    expect(itemCss).toContain('rotate(180deg)');
    expect(spec.motion.map((m: { preset: string }) => m.preset)).toEqual(['expand', 'collapse']);
    // an item that is open when it is created is simply open: nothing in the code starts an animation
    const h = await mount(THREE('', ['open', '', '']));
    expect(items(h)[0].open).toBe(true);
  });
});

describe('accordion-trn-2 · reduced motion', () => {
  it('only duration tokens are used, and they are 0 under reduced motion; no transform or height is animated by script', () => {
    const motion = readFileSync(resolve(process.cwd(), '../tokens/dist/motion.css'), 'utf8');
    const reduced = motion.slice(motion.indexOf('prefers-reduced-motion'));
    expect(reduced).toContain('--ds-duration-base: 0ms');
    expect(reduced).toContain('--ds-duration-fast: 0ms');
    expect(itemCss).not.toMatch(/\d+ms(?!\))/); // every duration is a token (the 200 and 120 above are fallbacks inside var())
    const src = readFileSync(resolve(process.cwd(), 'src/accordion/ds-accordion-item.ts'), 'utf8');
    expect(src).not.toMatch(/\.animate\(|requestAnimationFrame|setTimeout/);
  });
});

describe('accordion-trn-3 · a closed panel leaves the tab order', () => {
  it('visibility hidden after the collapse, visible before the expand starts', () => {
    expect(itemCss).toMatch(/\.panel\s*\{[^}]*visibility:\s*hidden/);
    expect(itemCss).toMatch(/:host\(\[open\]\)\s*\.panel\s*\{[^}]*visibility:\s*visible[^}]*transition-delay:\s*0s/);
    expect(itemCss).toMatch(/transition-delay:\s*0s,\s*0s,\s*var\(--ds-duration-base, 200ms\)/);
  });
});

describe('accordion-rsp-1 · a 44 px touch target', () => {
  it('an extender up to size/touch/target that desktop removes', () => {
    expect(itemCss).toContain('var(--ds-size-touch-target, 44)');
    expect(itemCss).toMatch(/@media \(min-width: 1280px\)\s*\{\s*button::before\s*\{\s*content: none/);
  });
});

describe('accordion-a11y-1 · the roles', () => {
  it('heading > button (aria-expanded, aria-controls) and a region named by its header', async () => {
    const h = await mount(THREE('', ['open', '', '']));
    const [a] = items(h);
    const root = a.shadowRoot!;
    const heading = root.querySelector('[role="heading"]')!;
    expect(heading.getAttribute('aria-level')).toBe('3');
    expect(heading.contains(btn(a))).toBe(true);
    const region = panel(a);
    expect(region.getAttribute('role')).toBe('region');
    expect(btn(a).getAttribute('aria-controls')).toBe(region.id);
    expect(region.getAttribute('aria-labelledby')).toBe(btn(a).id);
    a.headingLevel = 2;
    await a.updateComplete;
    expect(root.querySelector('[role="heading"]')!.getAttribute('aria-level')).toBe('2');
  });
});

describe('accordion-a11y-2 · no automated violations', () => {
  it('axe finds none in an open, a closed and a disabled item', async () => {
    const h = await mount(THREE('variant="contained"', ['open', '', 'disabled']));
    const result = await axe.run(h, { rules: { 'color-contrast': { enabled: false } } }); // happy-dom has no paint: contrast is the browser's (component-qa)
    expect(result.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  });
});

describe('accordion-a11y-3 · the focus ring is inside the header', () => {
  it('a 3 px ring in color/action/primary/focus drawn inside, shown for keyboard focus only', () => {
    expect(itemCss).toMatch(/button:focus-visible::after\s*\{[^}]*inset:\s*0[^}]*border:\s*var\(--_bw-focus\) solid var\(--ds-color-action-primary-focus\)/);
    expect(itemCss).toContain('calc(var(--ds-size-border-focus, 3) * 1px)');
    expect(itemCss).toMatch(/button:focus\s*\{\s*outline:\s*none/);
  });
});

describe('accordion-a11y-4 · many items', () => {
  it('seven items have no region role; six keep it', async () => {
    const six = await mount(`<ds-accordion>${'<ds-accordion-item><span slot="heading">t</span>p</ds-accordion-item>'.repeat(6)}</ds-accordion>`);
    const seven = await mount(`<ds-accordion>${'<ds-accordion-item><span slot="heading">t</span>p</ds-accordion-item>'.repeat(7)}</ds-accordion>`);
    for (const h of [six, seven]) {
      const acc = h.querySelector('ds-accordion') as DsAccordion;
      (acc.shadowRoot!.querySelector('slot') as HTMLSlotElement).dispatchEvent(new Event('slotchange'));
      await settle(h);
    }
    expect(items(six).map((i) => panel(i).getAttribute('role'))).toEqual(Array(6).fill('region'));
    expect(items(seven).map((i) => panel(i).getAttribute('role'))).toEqual(Array(7).fill('presentation'));
  });
});

describe('accordion-cnt-1 · content', () => {
  it('is an editor review (manual); the spec carries the rule', () => {
    expect(spec.content.note).toContain('short noun phrase');
  });
});

describe('accordion-cmp-1 · the React wrappers', () => {
  it('are tested in packages/react (Accordion.test.tsx); the stack here has no style of its own beyond layout', () => {
    expect(stackCss).not.toMatch(/--ds-color/);
  });
});
