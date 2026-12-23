/**
 * tabs.test.ts — tabs.ac.md turned into tests, one `describe` per testable criterion id (AC2).
 *
 * happy-dom renders shadow DOM and computes attributes, events and slots, but has no layout or paint engine and no accessibility tree.
 * So the styling criteria are asserted against the real wiring (the token references baked into `static styles`, cross-checked against
 * packages/tokens/dist/tokens.css and tabs.spec.json); the selection, the keyboard and the ARIA wiring run here for real; the computed
 * colours, the sliding indicator, the overflow and the accessibility tree are the browser's job:
 * apps/storybook/scripts/verify-tabs-browser.mjs checks them in Chromium.
 */
import { describe, it, expect, afterEach, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { CSSResult } from 'lit';
import axe from 'axe-core';

// happy-dom has no ElementInternals: a stand-in that keeps what the elements write to it.
type Internals = { role: string | null; ariaSelected: string | null; ariaDisabled: string | null };
const internalsOf = new WeakMap<HTMLElement, Internals>();
(HTMLElement.prototype as unknown as { attachInternals: () => unknown }).attachInternals = function (this: HTMLElement) {
  const record: Internals = { role: null, ariaSelected: null, ariaDisabled: null };
  internalsOf.set(this, record);
  return record;
};

import { DsTabs } from './ds-tabs.js';
import { DsTab } from './ds-tab.js';
import { DsTabPanel } from './ds-tab-panel.js';

const tokensCss = readFileSync(resolve(process.cwd(), '../tokens/dist/tokens.css'), 'utf8');
const spec = JSON.parse(readFileSync(resolve(process.cwd(), 'src/tabs/tabs.spec.json'), 'utf8'));
const flat = (styles: unknown): CSSResult[] => [styles].flat(Infinity) as CSSResult[];
const tabCss = flat(DsTab.styles).map((s) => s.cssText).join('\n');
const tabsCss = flat(DsTabs.styles).map((s) => s.cssText).join('\n');
const panelCss = flat(DsTabPanel.styles).map((s) => s.cssText).join('\n');
const ruleIn = (css: string, selector: string): string => {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`no rule for ${selector}`);
  return css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start));
};
const tabRule = (s: string) => ruleIn(tabCss, s);
const tabsRule = (s: string) => ruleIn(tabsCss, s);

const ITEMS = ['overview', 'activity', 'settings', 'members'];
async function mount(attrs: Record<string, string> = {}, opts: { disabled?: string[]; content?: string } = {}): Promise<DsTabs> {
  const el = document.createElement('ds-tabs') as DsTabs;
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.innerHTML =
    opts.content ??
    ITEMS.map((v) => `<ds-tab value="${v}"${opts.disabled?.includes(v) ? ' disabled' : ''}>${v}</ds-tab>`).join('') +
      ITEMS.map((v) => `<ds-tab-panel value="${v}"><p>${v} panel</p></ds-tab-panel>`).join('');
  document.body.appendChild(el);
  await settle(el);
  return el;
}
const settle = async (el: DsTabs) => {
  await el.updateComplete;
  await Promise.all(el.tabs.map((t) => t.updateComplete));
  await new Promise((r) => setTimeout(r, 0));
};
const tab = (el: DsTabs, value: string) => el.tabs.find((t) => t.value === value)!;
const panel = (el: DsTabs, value: string) => el.panels.find((p) => p.value === value)!;
const selected = (el: DsTabs) => el.tabs.filter((t) => t.selected).map((t) => t.value);
const key = (target: Element, k: string, init: KeyboardEventInit = {}) => {
  const event = new KeyboardEvent('keydown', { key: k, bubbles: true, composed: true, cancelable: true, ...init });
  target.dispatchEvent(event);
  return event;
};
const changes = (el: DsTabs) => {
  const seen: string[] = [];
  el.addEventListener('ds-change', (e) => seen.push((e as CustomEvent).detail.value));
  return seen;
};

afterEach(() => {
  document.body.innerHTML = '';
});

describe('tabs-bld-1', () => {
  it('the label colours come from tabs/tab/foreground/<state>', () => {
    expect(tabCss).toContain('--_fg: var(--ds-tabs-tab-foreground-default)');
    expect(tabRule(':host(:hover:not([disabled]):not([selected]))')).toContain('--ds-tabs-tab-foreground-hover');
    expect(tabRule(':host([selected])')).toContain('--ds-tabs-tab-foreground-selected');
    expect(tabRule(':host([disabled])')).toContain('--ds-tabs-tab-foreground-disabled');
  });
  it('Line: the baseline is tabs/list/border and the indicator tabs/indicator/<state>', () => {
    expect(tabsCss).toContain('box-shadow: inset 0 calc(-1 * var(--_bw)) 0 var(--ds-tabs-list-border)');
    expect(tabsCss).toContain('--_ind-bg: var(--ds-tabs-indicator-selected)');
    expect(tabsRule('.indicator.disabled')).toContain('--ds-tabs-indicator-disabled');
    expect(tabCss).toContain('background: var(--ds-tabs-indicator-hover)');
  });
  it('Pill and Segmented: the fills, the foreground, the border and the shadow come from tabs tokens', () => {
    expect(tabRule(":host([variant='pill'][selected])")).toContain('--ds-tabs-pill-background-selected');
    expect(tabRule(":host([variant='pill'][selected])")).toContain('--ds-tabs-pill-foreground-selected');
    expect(tabRule(":host([variant='pill'][selected][disabled])")).toContain('--ds-tabs-pill-background-disabled');
    expect(tabRule(":host([variant='pill']:hover:not([selected]):not([disabled]))")).toContain('--ds-tabs-pill-background-hover');
    expect(tabsRule(":host([variant='segmented']) .list")).toContain('background: var(--ds-tabs-segmented-track)');
    expect(tabRule(":host([variant='segmented'][selected])")).toContain('--ds-tabs-segmented-background-selected');
    expect(tabRule(":host([variant='segmented'][selected])")).toContain('--ds-tabs-segmented-border-selected');
    expect(tabRule(":host([variant='segmented'][selected])")).toContain('box-shadow: var(--ds-elevation-1)');
    expect(tabRule(":host([variant='segmented'][selected][disabled])")).toContain('--ds-color-border-muted');
    expect(tabRule(":host([variant='segmented']:hover:not([selected]):not([disabled]))")).toContain('--ds-tabs-segmented-background-hover');
  });
  it('every component token in the spec exists in tokens.css, as the CSS variable the styles use', () => {
    const own = (spec.tokens as Array<{ path: string; tier: string }>).filter((t) => t.tier === 'component' && t.path.startsWith('tabs/'));
    expect(own.length).toBe(17);
    for (const t of own) {
      const name = `--ds-${t.path.replaceAll('/', '-')}`;
      expect(tokensCss, t.path).toContain(`${name}:`);
      expect(tabCss + tabsCss, t.path).toContain(name);
    }
  });
  it('R2/R1: no colour literal, no raw px, no primitive token anywhere in the styles', () => {
    for (const css of [tabCss, tabsCss, panelCss]) {
      expect(css).not.toMatch(/#[0-9a-f]{3,8}\b/i);
      expect(css).not.toMatch(/\brgba?\(|\bhsla?\(/i);
      expect(css).not.toContain('--ds-color-primitive');
      expect(css).not.toContain('--ds-primitive');
      expect(css.replace(/\*\s*1px/g, '').replace(/\b0px\b/g, '0').replace(/\(min-width:\s*1280px\)/g, '')).not.toMatch(/\d+(\.\d+)?px/);
    }
  });
});

describe('tabs-bld-2', () => {
  it('md and sm: padding, gap, height and icon from tokens; Segmented one step down', () => {
    expect(tabCss).toContain('--_pad: calc(var(--ds-spacing-inline-md, 12) * 1px)');
    expect(tabCss).toContain('--_gap: calc(var(--ds-spacing-inline-sm, 8) * 1px)');
    expect(tabCss).toContain('--_h: calc(var(--ds-size-component-md, 40) * 1px)');
    expect(tabCss).toContain('--_ico: calc(var(--ds-size-icon-md, 20) * 1px)');
    const sm = tabRule(":host([size='sm'])");
    expect(sm).toContain('--ds-spacing-inline-sm');
    expect(sm).toContain('--ds-spacing-inline-xs');
    expect(sm).toContain('--ds-size-component-sm');
    expect(sm).toContain('--ds-size-icon-sm');
    expect(tabRule(":host([variant='segmented'])")).toContain('--ds-size-component-sm');
    expect(tabRule(":host([size='sm'][variant='segmented'])")).toContain('--ds-size-component-xs');
  });
  it('the corners: none for Line, radius/full for Pill, radius/control for Segmented; the list gap and the track padding are spacing/inline/xs', () => {
    expect(tabRule(":host([variant='pill'])")).toContain('--ds-radius-full');
    expect(tabRule(":host([variant='segmented'])")).toContain('--ds-radius-control');
    expect(tabsCss).toContain('--_gap: calc(var(--ds-spacing-inline-xs, 4) * 1px)');
    expect(tabsRule(":host([variant='segmented']) .list")).toContain('padding: var(--_gap)');
    expect(tabsCss).toContain('--_ind: calc(var(--ds-tabs-indicator-thickness, 2) * 1px)');
  });
});

describe('tabs-bld-3', () => {
  it('the label is typography/label/md, and label/sm at size sm', () => {
    expect(tabRule(':host')).toContain('--ds-typography-size-label-md');
    expect(tabRule(':host')).toContain('--ds-typography-line-height-label-md');
    expect(tabRule(":host([size='sm'])")).toContain('--ds-typography-size-label-sm');
    expect(tabRule(":host([size='sm'])")).toContain('--ds-typography-line-height-label-sm');
  });
});

describe('tabs-bld-4', () => {
  it('defaults: line, md, automatic; the first enabled tab is selected and value reflects it', async () => {
    const el = await mount();
    expect(el.variant).toBe('line');
    expect(el.size).toBe('md');
    expect(el.activation).toBe('automatic');
    expect(selected(el)).toEqual(['overview']);
    expect(el.value).toBe('overview');
    expect(el.getAttribute('value')).toBe('overview');
    expect(tab(el, 'overview').variant).toBe('line');
  });
  it('a value that names a disabled tab or no tab becomes the first enabled tab', async () => {
    const disabled = await mount({ value: 'overview' }, { disabled: ['overview'] });
    expect(selected(disabled)).toEqual(['activity']);
    expect(disabled.value).toBe('activity');
    const missing = await mount({ value: 'nope' });
    expect(selected(missing)).toEqual(['overview']);
    expect(missing.value).toBe('overview');
    const named = await mount({ value: 'settings' });
    expect(selected(named)).toEqual(['settings']);
  });
  it('variant and size reach the tabs', async () => {
    const el = await mount({ variant: 'segmented', size: 'sm' });
    expect(el.tabs.every((t) => t.variant === 'segmented' && t.size === 'sm')).toBe(true);
    el.variant = 'pill';
    await settle(el);
    expect(el.tabs.every((t) => t.variant === 'pill')).toBe(true);
  });
});

describe('tabs-bld-5', () => {
  it('an icon slot shows only when something is slotted', async () => {
    const el = await mount({}, { content: '<ds-tab value="a"><ds-icon slot="icon" name="user"></ds-icon>One</ds-tab><ds-tab value="b">Two</ds-tab>' });
    const a = tab(el, 'a');
    a.shadowRoot!.querySelector('slot[name="icon"]')!.dispatchEvent(new Event('slotchange'));
    expect(a.shadowRoot!.querySelector('.icon')!.classList.contains('has-icon')).toBe(true);
    const b = tab(el, 'b');
    b.shadowRoot!.querySelector('slot[name="icon"]')!.dispatchEvent(new Event('slotchange'));
    expect(b.shadowRoot!.querySelector('.icon')!.classList.contains('has-icon')).toBe(false);
    expect(tabCss).toContain('.icon.has-icon');
    expect(tabRule('.icon')).toContain('display: none');
    expect(a.shadowRoot!.querySelector('.icon')!.getAttribute('aria-hidden')).toBe('true');
  });
});

describe('tabs-bld-6', () => {
  it('full-width segments share the container equally', async () => {
    expect(tabsCss).toContain("flex: 1 1 0");
    const el = await mount({ variant: 'segmented', 'full-width': '' });
    expect(el.fullWidth).toBe(true);
  });
});

describe('tabs-int-1', () => {
  it('a click selects, shows its panel and fires ds-change once; the selected tab fires nothing', async () => {
    const el = await mount();
    const seen = changes(el);
    tab(el, 'activity').click();
    await settle(el);
    expect(selected(el)).toEqual(['activity']);
    expect(el.value).toBe('activity');
    expect(panel(el, 'activity').hidden).toBe(false);
    expect(panel(el, 'overview').hidden).toBe(true);
    expect(seen).toEqual(['activity']);
    tab(el, 'activity').click();
    expect(seen).toEqual(['activity']);
  });
});

describe('tabs-int-2', () => {
  it('arrows move to the next and previous tab, wrap, and land on a disabled one without selecting it (R8); automatic activation selects an enabled one', async () => {
    const el = await mount({}, { disabled: ['activity'] });
    const seen = changes(el);
    key(tab(el, 'overview'), 'ArrowRight');
    await settle(el);
    expect(tab(el, 'activity').getAttribute('tabindex')).toBe('0'); // focus is on the disabled tab
    expect(selected(el)).toEqual(['overview']); // never selected
    key(tab(el, 'activity'), 'ArrowRight');
    await settle(el);
    expect(selected(el)).toEqual(['settings']);
    key(tab(el, 'settings'), 'ArrowRight');
    key(tab(el, 'members'), 'ArrowRight');
    await settle(el);
    expect(selected(el)).toEqual(['overview']);
    key(tab(el, 'overview'), 'ArrowLeft');
    await settle(el);
    expect(selected(el)).toEqual(['members']);
    expect(seen).toEqual(['settings', 'members', 'overview', 'members']);
  });
  it('the key is consumed, and a modified key or another key is left alone', async () => {
    const el = await mount();
    expect(key(tab(el, 'overview'), 'ArrowRight').defaultPrevented).toBe(true);
    expect(key(tab(el, 'overview'), 'ArrowRight', { ctrlKey: true }).defaultPrevented).toBe(false);
    expect(key(tab(el, 'overview'), 'a').defaultPrevented).toBe(false);
  });
});

describe('tabs-int-3', () => {
  it('in a right-to-left page Right Arrow goes to the previous tab', async () => {
    const el = await mount();
    el.style.direction = 'rtl';
    document.documentElement.dir = 'rtl';
    key(tab(el, 'activity'), 'ArrowRight');
    await settle(el);
    document.documentElement.dir = '';
    expect(selected(el)).toEqual(['overview']);
  });
});

describe('tabs-int-4', () => {
  it('Home and End go to the first and last enabled tab', async () => {
    const el = await mount({}, { disabled: ['members'] });
    key(tab(el, 'overview'), 'End');
    await settle(el);
    expect(selected(el)).toEqual(['settings']);
    key(tab(el, 'settings'), 'Home');
    await settle(el);
    expect(selected(el)).toEqual(['overview']);
  });
});

describe('tabs-int-5', () => {
  it('manual activation: arrows move focus only, Enter and Space select', async () => {
    const el = await mount({ activation: 'manual' });
    const seen = changes(el);
    key(tab(el, 'overview'), 'ArrowRight');
    await settle(el);
    expect(selected(el)).toEqual(['overview']);
    expect(tab(el, 'activity').getAttribute('tabindex')).toBe('0'); // focus is there, so Tab returns to it
    expect(seen).toEqual([]);
    key(tab(el, 'activity'), 'Enter');
    await settle(el);
    expect(selected(el)).toEqual(['activity']);
    key(tab(el, 'settings'), ' ');
    await settle(el);
    expect(selected(el)).toEqual(['settings']);
    expect(seen).toEqual(['activity', 'settings']);
  });
});

describe('tabs-int-6', () => {
  it('only the selected tab is a tab stop', async () => {
    const el = await mount({ value: 'settings' });
    expect(el.tabs.map((t) => t.getAttribute('tabindex'))).toEqual(['-1', '-1', '0', '-1']);
    tab(el, 'members').click();
    await settle(el);
    expect(el.tabs.map((t) => t.getAttribute('tabindex'))).toEqual(['-1', '-1', '-1', '0']);
  });
});

describe('tabs-int-7', () => {
  it('a disabled tab cannot be clicked or reached, and exposes aria-disabled', async () => {
    const el = await mount({}, { disabled: ['activity'] });
    const seen = changes(el);
    tab(el, 'activity').click();
    await settle(el);
    expect(selected(el)).toEqual(['overview']);
    expect(seen).toEqual([]);
    expect(internalsOf.get(tab(el, 'activity'))!.ariaDisabled).toBe('true');
    expect(internalsOf.get(tab(el, 'overview'))!.ariaDisabled).toBeNull();
  });
});

describe('tabs-int-8', () => {
  it('setting value from code selects without ds-change', async () => {
    const el = await mount();
    const seen = changes(el);
    el.value = 'members';
    await settle(el);
    expect(selected(el)).toEqual(['members']);
    expect(panel(el, 'members').hidden).toBe(false);
    expect(seen).toEqual([]);
  });
});

describe('tabs-int-9', () => {
  it('only the selected panel is shown; aria-controls and aria-labelledby link them', async () => {
    const el = await mount();
    expect(el.panels.map((p) => p.hidden)).toEqual([false, true, true, true]);
    const t = tab(el, 'overview');
    const p = panel(el, 'overview');
    expect(t.getAttribute('aria-controls')).toBe(p.id);
    expect(p.getAttribute('aria-labelledby')).toBe(t.id);
    expect(t.id).not.toBe('');
    expect(new Set(el.tabs.map((x) => x.id)).size).toBe(4);
  });
  it('a shown panel with nothing focusable is a tab stop; one with a control is not', async () => {
    const el = await mount({}, { content: '<ds-tab value="a">A</ds-tab><ds-tab value="b">B</ds-tab><ds-tab-panel value="a"><p>text</p></ds-tab-panel><ds-tab-panel value="b"><button>go</button></ds-tab-panel>' });
    expect(panel(el, 'a').getAttribute('tabindex')).toBe('0');
    tab(el, 'b').click();
    await settle(el);
    expect(panel(el, 'b').hasAttribute('tabindex')).toBe(false);
    expect(panel(el, 'a').hasAttribute('tabindex')).toBe(false);
  });
  it('a tab with no panel has no aria-controls', async () => {
    const el = await mount({}, { content: '<ds-tab value="a">A</ds-tab><ds-tab value="b">B</ds-tab><ds-tab-panel value="a">x</ds-tab-panel>' });
    expect(tab(el, 'b').hasAttribute('aria-controls')).toBe(false);
  });
});

describe('tabs-int-10', () => {
  it('tabs added, removed, disabled or re-valued put the selection right again', async () => {
    const el = await mount({ value: 'activity' });
    tab(el, 'activity').remove();
    await settle(el);
    expect(selected(el)).toEqual(['overview']);
    const extra = document.createElement('ds-tab') as DsTab;
    extra.value = 'new';
    extra.textContent = 'New';
    el.insertBefore(extra, el.firstChild);
    await settle(el);
    expect(el.tabs.some((t) => t.value === 'new' && t.getAttribute('tabindex') === '-1')).toBe(true);
    tab(el, 'overview').disabled = true;
    await new Promise((r) => setTimeout(r, 0));
    await settle(el);
    expect(selected(el)).toEqual(['new']);
  });
});

describe('tabs-trn-1', () => {
  it('the indicator slides over duration/fast and the first placement does not slide', async () => {
    expect(tabsRule('.indicator')).toContain('transition-property: transform, inline-size');
    expect(tabsRule('.indicator')).toContain('transition-duration: var(--ds-duration-fast, 120ms)');
    expect(tabsRule('.indicator')).toContain('transition-timing-function: var(--ds-easing-standard, ease)');
    expect(tabsRule('.indicator.still')).toContain('transition: none');
    const el = await mount();
    expect(el.shadowRoot!.querySelector('.indicator')!.getAttribute('aria-hidden')).toBe('true');
  });
});

describe('tabs-rsp-1', () => {
  it('all three looks scroll sideways inside their own row without a scrollbar; there is no scroll-snap (tabs-qa-5, ruled 2026-11-10)', () => {
    const list = tabsRule('.scroller');
    expect(list).toContain('overflow-x: auto');
    expect(list).toContain('overflow-y: hidden');
    expect(list).toContain('scrollbar-width: none');
    // the extender of a tab lies in the scroller's padding so the row does not clip it, and the margin takes the height back (tabs-qa-29, -30)
    expect(list).toContain('padding-block: var(--_over)');
    expect(list).toContain('margin-block: calc(-1 * var(--_over))');
    expect(tabsRule('.list')).toContain('display: flow-root'); // so the margin shrinks the list instead of collapsing through it (tabs-qa-37)
    expect(tabsCss).not.toContain('scroll-snap');
    expect(tabCss).not.toContain('scroll-snap');
    const segmented = tabsRule(":host([variant='segmented']) .list");
    expect(segmented).not.toContain('overflow: visible'); // it scrolls inside its track like the others (tabs-qa-6)
    expect(segmented).toContain('max-inline-size: 100%');
    expect(segmented).toContain('box-sizing: border-box'); // padding is inside max-inline-size: no 8 px sideways overflow (tabs-qa-31)
  });
});

describe('tabs-rsp-2 (a 44 px touch target below 1280)', () => {
  it('the tab has a transparent extender up to size/touch/target on tablet and mobile, removed on desktop', () => {
    expect(tabCss).toContain('--_touch: calc(var(--ds-size-touch-target, 44) * 1px)');
    expect(tabRule(':host::before')).toContain('inset-block: calc((var(--_h) - var(--_touch)) / 2)');
    expect(tabCss).toContain('@media (min-width: 1280px)');
  });
  it('ds-change is cancellable: a cancelled change selects nothing, and value from code needs no permission', async () => {
    const el = await mount();
    const seen = changes(el);
    el.addEventListener('ds-change', (e) => e.preventDefault());
    tab(el, 'activity').click();
    await settle(el);
    expect(selected(el)).toEqual(['overview']);
    expect(seen).toEqual(['activity']);
    el.value = 'members';
    await settle(el);
    expect(selected(el)).toEqual(['members']);
  });
});

describe('tabs-a11y-1', () => {
  it('tablist, tab and tabpanel roles; the tablist takes label', async () => {
    const el = await mount({ label: 'Project' });
    const list = el.shadowRoot!.querySelector('.list')!;
    expect(list.getAttribute('role')).toBe('tablist');
    expect(list.getAttribute('aria-label')).toBe('Project');
    expect(internalsOf.get(tab(el, 'overview'))!.role).toBe('tab');
    expect(internalsOf.get(panel(el, 'overview'))!.role).toBe('tabpanel');
    expect(internalsOf.get(tab(el, 'overview'))!.ariaSelected).toBe('true');
    expect(internalsOf.get(tab(el, 'activity'))!.ariaSelected).toBe('false');
    const unlabelled = await mount();
    expect(unlabelled.shadowRoot!.querySelector('.list')!.hasAttribute('aria-label')).toBe(false);
  });
  it('a ds-tab put in the default slot goes into the tablist slot', async () => {
    const el = await mount();
    expect(el.tabs.every((t) => t.getAttribute('slot') === 'tab')).toBe(true);
  });
});

describe('tabs-a11y-2', () => {
  it('axe finds no violations in a tablist with panels', async () => {
    const el = await mount({ label: 'Project' });
    // the roles come from ElementInternals, which axe-core cannot read in happy-dom: the required-children rules are the browser battery's job
    const result = await axe.run(el, { rules: { 'color-contrast': { enabled: false }, 'aria-required-children': { enabled: false }, 'aria-required-parent': { enabled: false } } });
    expect(result.violations.map((v) => v.id)).toEqual([]);
  });
});

describe('tabs-a11y-3', () => {
  it('the focus ring is 3 px, inside the tab, and keyboard-only', () => {
    const ring = tabRule(':host(:focus-visible)');
    expect(ring).toContain('outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus)');
    expect(ring).toContain('outline-offset: calc(-1 * var(--_bw-focus))');
    expect(tabRule(':host(:focus)')).toContain('outline: none');
    expect(panelCss).toContain('outline-offset: var(--_bw-focus)');
  });
});

describe('tabs-a11y-5', () => {
  it('forced colours give the selected tab, the indicator and the track system colours', () => {
    const tabForced = tabCss.slice(tabCss.indexOf('@media (forced-colors: active)'));
    expect(tabForced).toContain('Highlight');
    expect(tabForced).toContain('GrayText');
    const listForced = tabsCss.slice(tabsCss.indexOf('@media (forced-colors: active)'));
    expect(listForced).toContain('Highlight');
    expect(listForced).toContain('CanvasText');
  });
});

describe('tabs-qa fixes (run 1)', () => {
  it('tabs-qa-1, -2: the ring on a selected Pill tab is the text colour, and in forced colours HighlightText', () => {
    const pillRing = tabRule(":host([variant='pill'][selected]:focus-visible)");
    expect(pillRing).toContain('inset 0 0 0 var(--_bw-focus) var(--ds-color-action-primary-focus)'); // the edge: the focus colour against the page (tabs-qa-22)
    expect(pillRing).toContain('var(--ds-tabs-pill-foreground-selected)'); // the gap inside it, against the fill
    const forced = tabCss.slice(tabCss.indexOf('@media (forced-colors: active)'));
    expect(forced).toContain('outline: var(--_bw-focus) solid CanvasText');
    expect(forced).toContain(":host([variant='pill'][selected]:focus-visible)");
  });
  it('tabs-qa-3: the indicator is anchored on the physical left, so right-to-left measures the same', () => {
    expect(tabsRule('.indicator')).toContain('left: 0');
    expect(tabsRule('.indicator')).not.toContain('inset-inline-start');
  });
  it('tabs-qa-12: a hidden panel stays hidden whatever the page sets', () => {
    expect(ruleIn(panelCss, ':host([hidden])')).toContain('display: none !important');
  });
  it('tabs-qa-8: when focus leaves the tablist the tab stop goes back to the selected tab (manual activation)', async () => {
    const el = await mount({ activation: 'manual' });
    key(tab(el, 'overview'), 'ArrowRight');
    expect(tab(el, 'activity').getAttribute('tabindex')).toBe('0');
    el.dispatchEvent(new FocusEvent('focusout', { relatedTarget: document.body, bubbles: true }));
    expect(el.tabs.map((t) => t.getAttribute('tabindex'))).toEqual(['0', '-1', '-1', '-1']);
  });
  it('tabs-qa-9: arrows from a disabled tab that a mouse focused go to its document neighbours', async () => {
    const el = await mount({}, { disabled: ['settings'] });
    key(tab(el, 'settings'), 'ArrowRight');
    await settle(el);
    expect(selected(el)).toEqual(['members']);
    key(tab(el, 'settings'), 'ArrowLeft');
    await settle(el);
    expect(selected(el)).toEqual(['activity']);
  });
  it('tabs-qa-13: a panel whose tab is gone loses its aria-labelledby', async () => {
    const el = await mount();
    const orphan = panel(el, 'activity');
    expect(orphan.getAttribute('aria-labelledby')).not.toBeNull();
    tab(el, 'activity').remove();
    await settle(el);
    expect(orphan.hasAttribute('aria-labelledby')).toBe(false);
  });
});

describe('tabs-qa fixes (run 7 findings)', () => {
  const TWO = (panelA: string, extra = '') => `<ds-tab value="a">A</ds-tab><ds-tab value="b">B</ds-tab>${extra}<ds-tab-panel value="a">${panelA}</ds-tab-panel><ds-tab-panel value="b"><p>b</p></ds-tab-panel>`;
  const tick = () => new Promise((r) => setTimeout(r, 20));

  it('tabs-qa-10: a disabled, hidden, inert or tabindex -1 control does not stop the panel being a tab stop; a summary or contenteditable does', async () => {
    for (const inner of ['<button disabled>x</button>', '<button hidden>x</button>', '<div inert><button>x</button></div>', '<div tabindex="-1">x</div>']) {
      const el = await mount({}, { content: TWO(inner) });
      expect(panel(el, 'a').getAttribute('tabindex'), inner).toBe('0');
      document.body.innerHTML = '';
    }
    for (const inner of ['<div contenteditable="true">x</div>', '<details><summary>s</summary>x</details>']) {
      const el = await mount({}, { content: TWO(inner) });
      expect(panel(el, 'a').hasAttribute('tabindex'), inner).toBe(false);
      document.body.innerHTML = '';
    }
  });
  it('tabs-qa-10: content that arrives, leaves or changes later is noticed', async () => {
    const el = await mount({}, { content: TWO('<p>text</p>') });
    const a = panel(el, 'a');
    expect(a.getAttribute('tabindex')).toBe('0');
    const button = document.createElement('button');
    a.appendChild(button);
    await tick();
    expect(a.hasAttribute('tabindex')).toBe(false);
    button.disabled = true;
    await tick();
    expect(a.getAttribute('tabindex')).toBe('0');
    button.disabled = false;
    await tick();
    expect(a.hasAttribute('tabindex')).toBe(false);
    button.remove();
    await tick();
    expect(a.getAttribute('tabindex')).toBe('0');
  });
  it('tabs-qa-13: a panel no tab claims has no aria-labelledby and no tabindex; a re-valued selected tab keeps the selection', async () => {
    const el = await mount({ value: 'a' }, { content: TWO('<p>a</p>', '') + '<ds-tab-panel value="orphan">o</ds-tab-panel>' });
    const orphan = panel(el, 'orphan');
    expect(orphan.hasAttribute('aria-labelledby')).toBe(false);
    expect(orphan.hasAttribute('tabindex')).toBe(false);
    tab(el, 'a').setAttribute('value', 'renamed');
    panel(el, 'a').setAttribute('value', 'renamed');
    await tick();
    expect(el.value).toBe('renamed');
    expect(selected(el)).toEqual(['renamed']);
    expect(panel(el, 'renamed').hidden).toBe(false);
  });
  it('tabs-qa-16: warns once for a nameless tab and for an unnamed tablist; aria-label and label silence it', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = await mount({}, { content: '<ds-tab value="a"><span slot="icon">*</span></ds-tab><ds-tab value="b" aria-label="Bee"><span slot="icon">*</span></ds-tab><ds-tab value="c">C</ds-tab>' });
    await tick();
    await el.updateComplete;
    const texts = warn.mock.calls.map((c) => String(c[0]));
    expect(texts.filter((t) => t.includes('<ds-tab value="a">')).length).toBe(1);
    expect(texts.some((t) => t.includes('value="b"') || t.includes('value="c"'))).toBe(false);
    expect(texts.some((t) => t.includes('tablist has no name'))).toBe(true);
    warn.mockClear();
    await mount({ label: 'Sections' });
    await tick();
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });
  it('tabs-qa-41: two tabs with one value warn once, naming the value', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = await mount({ label: 'Sections' }, { content: '<ds-tab value="a">A</ds-tab><ds-tab value="a">Again</ds-tab><ds-tab value="b">B</ds-tab>' });
    await tick();
    await el.updateComplete;
    const texts = warn.mock.calls.map((c) => String(c[0])).filter((t) => t.includes('share value'));
    expect(texts.length).toBe(1);
    expect(texts[0]).toContain('value="a"');
    warn.mockRestore();
  });
  it('tabs-qa-24: the indicator is re-placed when dir changes on an ancestor', async () => {
    const el = await mount();
    const place = vi.spyOn(el as unknown as { placeIndicator: () => void }, 'placeIndicator');
    document.documentElement.dir = 'rtl';
    await tick();
    document.documentElement.dir = '';
    expect(place).toHaveBeenCalled();
  });
  it('tabs-qa-35: with every tab disabled the first tab is the tab stop and the arrows move over the disabled ones', async () => {
    const el = await mount({}, { disabled: ITEMS });
    expect(el.tabs.map((t) => t.getAttribute('tabindex'))).toEqual(['0', '-1', '-1', '-1']);
    key(tab(el, 'overview'), 'ArrowRight');
    expect(el.tabs.map((t) => t.getAttribute('tabindex'))).toEqual(['-1', '0', '-1', '-1']);
    expect(selected(el)).toEqual([]);
    el.dispatchEvent(new FocusEvent('focusout', { relatedTarget: document.body, bubbles: true }));
    expect(el.tabs.map((t) => t.getAttribute('tabindex'))).toEqual(['0', '-1', '-1', '-1']);
  });
  it('tabs-qa-39: the reveal rounds outwards, so a tab at 513.16 against a clip at 514 is fully in view in RTL', async () => {
    const el = await mount({ activation: 'manual' });
    const scroller = el.shadowRoot!.querySelector('.scroller') as HTMLElement;
    let sl = -300;
    Object.defineProperties(scroller, {
      scrollWidth: { value: 1000, configurable: true },
      clientWidth: { value: 500, configurable: true },
      clientLeft: { value: 0, configurable: true },
      scrollLeft: { get: () => sl, set: (v: number) => (sl = v), configurable: true },
    });
    scroller.getBoundingClientRect = () => ({ left: 514, right: 1014, top: 0, bottom: 40, width: 500, height: 40, x: 514, y: 0, toJSON: () => ({}) }) as DOMRect;
    tab(el, 'members').getBoundingClientRect = () => ({ left: 513.16, right: 613.16, top: 0, bottom: 40, width: 100, height: 40, x: 513.16, y: 0, toJSON: () => ({}) }) as DOMRect;
    key(tab(el, 'overview'), 'End');
    // member sits 0.84 px outside the clip: scrolls to -301 (floor of -300.84), not -300.84 truncated to -300
    expect(sl).toBe(-301);
  });
});
