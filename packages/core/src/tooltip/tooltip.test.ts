/**
 * tooltip.test.ts — tooltip.ac.md turned into tests, one `describe` per testable criterion id (AC2).
 *
 * happy-dom renders shadow DOM and computes attributes, events, slots and timers, but has no layout engine, no top layer, no popover
 * and no ARIA element reflection. So the wiring is tested here (timing, which holds the tooltip open, the three tiers, the forwarding
 * mixin against a stand-in for element reflection, the token references baked into `static styles`) and the geometry (placement, flip,
 * shift, the arrow, the top layer, the accessibility tree, contrast) is the browser's job:
 * apps/storybook/scripts/verify-tooltip-browser.mjs checks it in Chromium, with CSS anchor positioning and with the script fallback.
 */
import { describe, it, expect, afterEach, afterAll, beforeAll, beforeEach, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { CSSResult } from 'lit';
import axe from 'axe-core';

// happy-dom has no ElementInternals. A stand-in that keeps whatever an element writes to it (the tooltip's role is what is asserted) and
// answers every call the form controls make (setFormValue, setValidity, checkValidity, …) with the neutral value.
const internalsOf = new WeakMap<HTMLElement, Record<string, unknown>>();
(HTMLElement.prototype as unknown as { attachInternals: () => unknown }).attachInternals = function (this: HTMLElement) {
  const record: Record<string, unknown> = { role: null };
  internalsOf.set(this, record);
  return new Proxy(record, {
    get(target, key: string) {
      if (key in target) return target[key];
      if (key === 'validity') return { valid: true };
      if (key === 'labels') return [];
      if (key === 'willValidate') return true;
      if (key === 'checkValidity' || key === 'reportValidity') return () => true;
      if (key === 'validationMessage') return '';
      if (key === 'form') return null;
      return () => undefined;
    },
    set(target, key: string, value) {
      target[key] = value;
      return true;
    },
  });
};

// happy-dom has no ARIA element reflection either: a stand-in that behaves like the browser's. The property holds the elements it was
// given until the content attribute is written by someone else, and then answers with what the attribute resolves to in the element's
// own tree.
const ATTR: Record<string, string> = { ariaDescribedByElements: 'aria-describedby', ariaLabelledByElements: 'aria-labelledby' };
const explicit = new WeakMap<Element, Record<string, { els: Element[]; attr: string | null }>>();
const defineReflection = (): void => {
  for (const [prop, attr] of Object.entries(ATTR)) {
    Object.defineProperty(Element.prototype, prop, {
      configurable: true,
      get(this: Element) {
        const rec = explicit.get(this)?.[prop];
        if (rec && this.getAttribute(attr) === rec.attr) return rec.els;
        const ids = (this.getAttribute(attr) ?? '').split(/\s+/).filter(Boolean);
        const root = this.getRootNode() as Document | ShadowRoot;
        const found = ids.map((id) => root.querySelector?.(`[id="${id}"]`)).filter(Boolean) as Element[];
        return found.length ? found : null;
      },
      set(this: Element, value: Element[] | null) {
        const all = explicit.get(this) ?? {};
        explicit.set(this, all);
        if (!value || !value.length) {
          delete all[prop];
          this.removeAttribute(attr);
          return;
        }
        this.setAttribute(attr, '');
        all[prop] = { els: [...value], attr: '' };
      },
    });
  }
};
const removeReflection = (): void => {
  for (const prop of Object.keys(ATTR)) delete (Element.prototype as unknown as Record<string, unknown>)[prop];
};

import { DsTooltip } from './ds-tooltip.js';
import { DsButton } from '../button/ds-button.js';
import '../checkbox/ds-checkbox.js';
import '../link/ds-link.js';
import '../input/ds-input.js';
import '../radio/ds-radio.js';
import '../switch/ds-switch.js';
import '../textarea/ds-textarea.js';
import '../select/ds-select.js';

const tokensCss = readFileSync(resolve(process.cwd(), '../tokens/dist/tokens.css'), 'utf8');
const spec = JSON.parse(readFileSync(resolve(process.cwd(), 'src/tooltip/tooltip.spec.json'), 'utf8'));
const flat = (styles: unknown): CSSResult[] => [styles].flat(Infinity) as CSSResult[];
const css = flat(DsTooltip.styles).map((s) => s.cssText).join('\n');

const HOVER = 500;
const GRACE = 100;
const SKIP = 300;

/** A trigger and a tooltip for it, in the document. */
async function mount(
  attrs: Record<string, string> = {},
  opts: { trigger?: string; text?: string } = {},
): Promise<{ tip: DsTooltip; trigger: HTMLElement }> {
  const host = document.createElement('div');
  host.innerHTML = opts.trigger ?? '<button id="t">Copy</button>';
  document.body.appendChild(host);
  const trigger = host.firstElementChild as HTMLElement;
  const tip = document.createElement('ds-tooltip') as DsTooltip;
  tip.setAttribute('for', trigger.id);
  for (const [k, v] of Object.entries(attrs)) tip.setAttribute(k, v);
  tip.textContent = opts.text ?? 'Copy link';
  host.appendChild(tip);
  await tip.updateComplete;
  return { tip, trigger };
}
const pointer = (el: Element, type: 'pointerenter' | 'pointerleave', pointerType = 'mouse'): void => {
  const e = new Event(type) as Event & { pointerType: string };
  e.pointerType = pointerType;
  el.dispatchEvent(e);
};
const focusIn = (el: Element): void => void el.dispatchEvent(new Event('focusin', { bubbles: true }));
const focusOut = (el: Element): void => void el.dispatchEvent(new Event('focusout', { bubbles: true }));
const escape = (): KeyboardEvent => {
  const e = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
  document.dispatchEvent(e);
  return e;
};

// happy-dom has no IntersectionObserver, and a MutationObserver that cannot be counted: stand-ins that record what was observed.
type FakeEntry = { isIntersecting: boolean; target: Element };
const fakeObservers: { callback: (e: FakeEntry[]) => void; targets: Element[]; disconnected: boolean }[] = [];
class FakeIntersectionObserver {
  record = { callback: (_: FakeEntry[]) => {}, targets: [] as Element[], disconnected: false };
  constructor(callback: (e: FakeEntry[]) => void) {
    this.record.callback = callback;
    fakeObservers.push(this.record);
  }
  observe(el: Element) { this.record.targets.push(el); }
  disconnect() { this.record.disconnected = true; }
}
(globalThis as unknown as { IntersectionObserver: unknown }).IntersectionObserver = FakeIntersectionObserver;
const mutationObservers: { target: Node; disconnected: boolean }[] = [];
const RealMutationObserver = globalThis.MutationObserver;
(globalThis as unknown as { MutationObserver: unknown }).MutationObserver = class extends RealMutationObserver {
  private rec = { target: null as unknown as Node, disconnected: false };
  override observe(target: Node, options?: MutationObserverInit) {
    this.rec.target = target;
    mutationObservers.push(this.rec);
    super.observe(target, options);
  }
  override disconnect() {
    this.rec.disconnected = true;
    super.disconnect();
  }
};

// One fake clock for the whole file, so the 300 ms rule (which reads the clock) never sees time go backwards between tests.
beforeAll(() => {
  defineReflection();
  vi.useFakeTimers();
});
afterAll(() => vi.useRealTimers());
beforeEach(() => {
  // happy-dom has no layout: a viewport for the script path to place the bubble in
  Object.defineProperty(document.documentElement, 'clientWidth', { configurable: true, value: 1024 });
  Object.defineProperty(document.documentElement, 'clientHeight', { configurable: true, value: 768 });
  DsTooltip.anchorPositioning = false; // happy-dom claims to support everything: the script path is the one under test here
  vi.advanceTimersByTime(10_000); // the 300 ms rule starts from nothing in every test
});
afterEach(() => {
  document.body.innerHTML = '';
  vi.runOnlyPendingTimers();
});

describe('tooltip-bld-1 (component tokens)', () => {
  it('the bubble and the arrow read the tooltip tokens, the radius, the padding and the shadow', () => {
    expect(css).toContain('var(--ds-tooltip-background');
    expect(css).toContain('var(--ds-tooltip-foreground');
    expect(css).toContain('var(--ds-tooltip-offset');
    expect(css).toContain('var(--ds-radius-indicator');
    expect(css).toContain('var(--ds-spacing-inline-xs');
    expect(css).toContain('var(--ds-spacing-inline-sm');
    expect(css).toContain('var(--ds-elevation-2)');
  });
  it('every token the stylesheet names exists in tokens.css, and the spec lists the four component tokens', () => {
    for (const name of ['tooltip-background', 'tooltip-foreground', 'tooltip-max-width', 'tooltip-offset', 'radius-indicator', 'spacing-inline-xs', 'spacing-inline-sm']) {
      expect(tokensCss).toContain(`--ds-${name}:`);
    }
    const paths = spec.tokens.map((t: { path: string }) => t.path);
    for (const p of ['tooltip/background', 'tooltip/foreground', 'tooltip/max-width', 'tooltip/offset']) expect(paths).toContain(p);
  });
  it('no colour is a literal outside the token fallbacks', () => {
    const outside = css.replace(/var\(--ds-[a-z-]+,\s*#[0-9a-f]{3,8}\)/gi, '');
    expect(outside).not.toMatch(/#[0-9a-f]{3,8}\b/i);
  });
});

describe('tooltip-bld-2 (text style and width)', () => {
  it('uses the body-sm text style and caps the width at tooltip/max-width', () => {
    expect(css).toContain('--ds-typography-size-body-sm');
    expect(css).toContain('--ds-typography-line-height-body-sm');
    expect(css).toContain('var(--ds-tooltip-max-width, 240)');
  });
});

describe('tooltip-bld-3 (placement)', () => {
  it('defaults to top and reflects the four values', async () => {
    const { tip } = await mount();
    expect(tip.placement).toBe('top');
    expect(tip.getAttribute('placement')).toBe('top');
    for (const p of ['bottom', 'start', 'end', 'top'] as const) {
      tip.placement = p;
      await tip.updateComplete;
      expect(tip.getAttribute('placement')).toBe(p);
    }
  });
  it('has an anchor rule for every placement, each with its flip', () => {
    for (const p of ['top', 'bottom', 'start', 'end']) expect(css).toContain(`[placement='${p}']`);
    expect(css).toContain('position-try-fallbacks: flip-block');
    expect(css).toContain('position-try-fallbacks: flip-inline');
    expect(css).toContain('position-area: block-start');
    expect(css).toContain('position-area: inline-end');
  });
});

describe('tooltip-bld-4 (the arrow)', () => {
  it('shows an aria-hidden arrow by default and none with arrow="false"', async () => {
    const { tip } = await mount();
    const arrow = tip.shadowRoot!.querySelector('.arrow');
    expect(arrow).not.toBeNull();
    expect(arrow!.getAttribute('aria-hidden')).toBe('true');
    expect(arrow!.getAttribute('part')).toBe('arrow');
    const off = await mount({ arrow: 'false' });
    expect(off.tip.arrow).toBe(false);
    expect(off.tip.shadowRoot!.querySelector('.arrow')).toBeNull();
  });
  it('the bubble is a part and holds the slot', async () => {
    const { tip } = await mount();
    const bubble = tip.shadowRoot!.querySelector('[part="bubble"]');
    expect(bubble?.querySelector('slot')).not.toBeNull();
  });
});

describe('tooltip-bld-5 (it stays in view)', () => {
  it('without anchor positioning the script sets left and top inside the viewport', async () => {
    const { tip, trigger } = await mount();
    trigger.getBoundingClientRect = () => ({ left: 100, top: 100, right: 160, bottom: 130, width: 60, height: 30, x: 100, y: 100, toJSON() {} }) as DOMRect;
    tip.open = true;
    await tip.updateComplete;
    expect(tip.shown).toBe(true);
    expect(tip.hasAttribute('data-anchored')).toBe(false);
    expect(tip.style.left).toMatch(/^\d+px$/);
    expect(tip.style.top).toMatch(/^\d+px$/);
  });
  it('the script keeps the bubble at least 8 px from the viewport edge', async () => {
    const { tip, trigger } = await mount();
    trigger.getBoundingClientRect = () => ({ left: 0, top: 0, right: 10, bottom: 10, width: 10, height: 10, x: 0, y: 0, toJSON() {} }) as DOMRect;
    tip.open = true;
    await tip.updateComplete;
    expect(parseInt(tip.style.left, 10)).toBeGreaterThanOrEqual(8);
    expect(parseInt(tip.style.top, 10)).toBeGreaterThanOrEqual(8);
  });
});

describe('tooltip-bld-6 (top layer)', () => {
  it('is a manual popover, shown and hidden with the tooltip where the browser has popovers', async () => {
    const { tip } = await mount();
    expect(tip.getAttribute('popover')).toBe('manual');
    const el = tip as unknown as { showPopover: () => void; hidePopover: () => void };
    el.showPopover = vi.fn();
    el.hidePopover = vi.fn();
    tip.open = true;
    await tip.updateComplete;
    expect(el.showPopover).toHaveBeenCalledTimes(1);
    tip.open = false;
    await tip.updateComplete;
    expect(el.hidePopover).toHaveBeenCalledTimes(1);
  });
  it('is role=tooltip and has an id even when none was written', async () => {
    const { tip } = await mount();
    expect(internalsOf.get(tip)!.role).toBe('tooltip');
    expect(tip.id).toMatch(/^ds-tooltip-\d+$/);
    const named = await mount({ id: 'mine' });
    expect(named.tip.id).toBe('mine');
  });
});

describe('tooltip-int-1 (hover opens after a delay)', () => {
  it('opens after 500 ms, not before, and closes after the grace once the pointer leaves', async () => {
    const { tip, trigger } = await mount();
    pointer(trigger, 'pointerenter');
    vi.advanceTimersByTime(HOVER - 1);
    expect(tip.shown).toBe(false);
    vi.advanceTimersByTime(1);
    expect(tip.shown).toBe(true);
    pointer(trigger, 'pointerleave');
    vi.advanceTimersByTime(GRACE - 1);
    expect(tip.shown).toBe(true);
    vi.advanceTimersByTime(1);
    expect(tip.shown).toBe(false);
  });
  it('leaving before the delay is over cancels it', async () => {
    const { tip, trigger } = await mount();
    pointer(trigger, 'pointerenter');
    vi.advanceTimersByTime(300);
    pointer(trigger, 'pointerleave');
    vi.advanceTimersByTime(2000);
    expect(tip.shown).toBe(false);
  });
});

describe('tooltip-int-2 (no delay after another tooltip)', () => {
  it('opens at once when another tooltip closed less than 300 ms ago, and with the delay after that', async () => {
    const a = await mount({}, { trigger: '<button id="a">A</button>' });
    const b = await mount({}, { trigger: '<button id="b">B</button>' });
    pointer(a.trigger, 'pointerenter');
    vi.advanceTimersByTime(HOVER);
    expect(a.tip.shown).toBe(true);
    pointer(a.trigger, 'pointerleave');
    vi.advanceTimersByTime(GRACE);
    expect(a.tip.shown).toBe(false);
    vi.advanceTimersByTime(SKIP - GRACE - 50);
    pointer(b.trigger, 'pointerenter');
    expect(b.tip.shown).toBe(true);
    pointer(b.trigger, 'pointerleave');
    vi.advanceTimersByTime(GRACE + SKIP + 1);
    pointer(b.trigger, 'pointerenter');
    expect(b.tip.shown).toBe(false);
    vi.advanceTimersByTime(HOVER);
    expect(b.tip.shown).toBe(true);
  });
});

describe('tooltip-int-3 (focus opens at once)', () => {
  it('keyboard focus shows it with no delay and blur hides it', async () => {
    const { tip, trigger } = await mount();
    focusIn(trigger);
    expect(tip.shown).toBe(true);
    focusOut(trigger);
    expect(tip.shown).toBe(false);
  });
  it('focus that is not focus-visible (a mouse press) does not open it', async () => {
    const { tip, trigger } = await mount();
    const original = Element.prototype.matches;
    Element.prototype.matches = function (this: Element, sel: string) {
      return sel === ':focus-visible' ? false : original.call(this, sel);
    };
    try {
      focusIn(trigger);
    } finally {
      Element.prototype.matches = original;
    }
    expect(tip.shown).toBe(false);
  });
  it('a ds-* trigger is opened by focus that lands on its native element', async () => {
    const { tip, trigger } = await mount({}, { trigger: '<ds-button id="t">Copy</ds-button>' });
    await (trigger as DsButton).updateComplete;
    focusIn(trigger);
    expect(tip.shown).toBe(true);
  });
});

describe('tooltip-int-4 (hoverable)', () => {
  it('stays open while the pointer crosses onto the tooltip, and closes 100 ms after it leaves both', async () => {
    const { tip, trigger } = await mount();
    pointer(trigger, 'pointerenter');
    vi.advanceTimersByTime(HOVER);
    pointer(trigger, 'pointerleave');
    vi.advanceTimersByTime(GRACE - 20);
    pointer(tip, 'pointerenter');
    vi.advanceTimersByTime(5000);
    expect(tip.shown).toBe(true);
    pointer(tip, 'pointerleave');
    vi.advanceTimersByTime(GRACE - 1);
    expect(tip.shown).toBe(true);
    vi.advanceTimersByTime(1);
    expect(tip.shown).toBe(false);
  });
  it('coming back to the trigger inside the grace keeps it open', async () => {
    const { tip, trigger } = await mount();
    pointer(trigger, 'pointerenter');
    vi.advanceTimersByTime(HOVER);
    pointer(trigger, 'pointerleave');
    vi.advanceTimersByTime(50);
    pointer(trigger, 'pointerenter');
    vi.advanceTimersByTime(1000);
    expect(tip.shown).toBe(true);
  });
});

describe('tooltip-int-5 (dismissible)', () => {
  it('Escape closes it, is consumed, leaves focus where it is, and the next hover or focus opens it again', async () => {
    const { tip, trigger } = await mount();
    focusIn(trigger);
    expect(tip.shown).toBe(true);
    const e = escape();
    expect(tip.shown).toBe(false);
    expect(e.defaultPrevented).toBe(true);
    vi.advanceTimersByTime(5000);
    expect(tip.shown).toBe(false);
    focusOut(trigger);
    focusIn(trigger);
    expect(tip.shown).toBe(true);
  });
  it('Escape does nothing when no tooltip is open, so it still reaches a dialog', async () => {
    await mount();
    const e = escape();
    expect(e.defaultPrevented).toBe(false);
  });
  it('after Escape a new hover opens it', async () => {
    const { tip, trigger } = await mount();
    pointer(trigger, 'pointerenter');
    vi.advanceTimersByTime(HOVER);
    escape();
    expect(tip.shown).toBe(false);
    pointer(trigger, 'pointerleave');
    vi.advanceTimersByTime(GRACE);
    pointer(trigger, 'pointerenter');
    vi.advanceTimersByTime(HOVER);
    expect(tip.shown).toBe(true);
  });
});

describe('tooltip-int-6 (persistent)', () => {
  it('stays open for as long as the pointer rests on the trigger', async () => {
    const { tip, trigger } = await mount();
    pointer(trigger, 'pointerenter');
    vi.advanceTimersByTime(HOVER);
    vi.advanceTimersByTime(60_000);
    expect(tip.shown).toBe(true);
  });
  it('stays open for as long as the trigger has focus, even after the pointer has come and gone', async () => {
    const { tip, trigger } = await mount();
    focusIn(trigger);
    pointer(trigger, 'pointerenter');
    pointer(trigger, 'pointerleave');
    vi.advanceTimersByTime(60_000);
    expect(tip.shown).toBe(true);
  });
});

describe('tooltip-int-7 (one at a time)', () => {
  it('opening a second tooltip closes the first', async () => {
    const a = await mount({}, { trigger: '<button id="a">A</button>' });
    const b = await mount({}, { trigger: '<button id="b">B</button>' });
    focusIn(a.trigger);
    expect(a.tip.shown).toBe(true);
    focusIn(b.trigger);
    expect(b.tip.shown).toBe(true);
    expect(a.tip.shown).toBe(false);
  });
  it('it also gives way when the first was opened from code, and clears that open', async () => {
    const a = await mount({ open: '' }, { trigger: '<button id="a">A</button>' });
    const b = await mount({}, { trigger: '<button id="b">B</button>' });
    expect(a.tip.shown).toBe(true);
    focusIn(b.trigger);
    expect(a.tip.shown).toBe(false);
    expect(a.tip.open).toBe(false);
  });
});

describe('tooltip-int-8 (open from code)', () => {
  it('open shows and hides it, and reflects', async () => {
    const { tip } = await mount();
    tip.open = true;
    await tip.updateComplete;
    expect(tip.shown).toBe(true);
    expect(tip.hasAttribute('open')).toBe(true);
    tip.removeAttribute('open');
    await tip.updateComplete;
    expect(tip.shown).toBe(false);
  });
  it('hover and focus leaving do not close it while open is set', async () => {
    const { tip, trigger } = await mount({ open: '' });
    await tip.updateComplete;
    focusIn(trigger);
    focusOut(trigger);
    pointer(trigger, 'pointerenter');
    pointer(trigger, 'pointerleave');
    vi.advanceTimersByTime(5000);
    expect(tip.shown).toBe(true);
  });
  it('Escape still dismisses it, and setting open again shows it again', async () => {
    const { tip } = await mount({ open: '' });
    await tip.updateComplete;
    escape();
    expect(tip.shown).toBe(false);
    tip.open = false;
    await tip.updateComplete;
    tip.open = true;
    await tip.updateComplete;
    expect(tip.shown).toBe(true);
  });
});

describe('tooltip-int-9 (touch)', () => {
  it('a touch pointer does not open it', async () => {
    const { tip, trigger } = await mount();
    pointer(trigger, 'pointerenter', 'touch');
    vi.advanceTimersByTime(HOVER * 4);
    expect(tip.shown).toBe(false);
  });
});

describe('tooltip-a11y-1 (role and relationship, tiers 1 and 2)', () => {
  it('tier 1: a native trigger gets aria-describedby with the id, next to the ids it already has', async () => {
    const { tip, trigger } = await mount({ id: 'tip' }, { trigger: '<button id="t" aria-describedby="hint">Copy</button>' });
    expect(trigger.getAttribute('aria-describedby')).toBe('hint tip');
    tip.remove();
    expect(trigger.getAttribute('aria-describedby')).toBe('hint');
  });
  it('tier 1 takes exactly its own id back: a trigger with none left has no attribute', async () => {
    const { tip, trigger } = await mount({ id: 'tip' });
    expect(trigger.getAttribute('aria-describedby')).toBe('tip');
    tip.setAttribute('for', 'elsewhere');
    await tip.updateComplete;
    expect(trigger.hasAttribute('aria-describedby')).toBe(false);
  });
  it('tier 2: a ds-* trigger gets ariaDescribedByElements on its host, not an attribute', async () => {
    const { tip, trigger } = await mount({ id: 'tip' }, { trigger: '<ds-button id="t">Copy</ds-button>' });
    const host = trigger as DsButton;
    await host.updateComplete;
    expect(host.ariaDescribedByElements).toEqual([tip]);
    expect(trigger.hasAttribute('aria-describedby')).toBe(false);
    tip.remove();
    expect(host.ariaDescribedByElements).toBeNull();
  });
  it('tier 2 keeps what other tooltips or code put there', async () => {
    const other = document.createElement('p');
    document.body.appendChild(other);
    const { tip, trigger } = await mount({ id: 'tip' }, { trigger: '<ds-button id="t">Copy</ds-button>' });
    const host = trigger as DsButton;
    host.ariaDescribedByElements = [other, ...(host.ariaDescribedByElements ?? [])];
    tip.setAttribute('for', 'elsewhere');
    await tip.updateComplete;
    expect(host.ariaDescribedByElements).toEqual([other]);
  });
  it('the trigger is found when it renders after the tooltip', async () => {
    const tip = document.createElement('ds-tooltip') as DsTooltip;
    tip.setAttribute('for', 'late');
    tip.id = 'tip';
    tip.textContent = 'Later';
    document.body.appendChild(tip);
    await tip.updateComplete;
    const button = document.createElement('button');
    button.id = 'late';
    document.body.appendChild(button);
    await vi.advanceTimersByTimeAsync(0);
    await Promise.resolve();
    expect(button.getAttribute('aria-describedby')).toBe('tip');
  });
  it('the trigger is looked up in the tooltip’s own tree: one inside a shadow root is found', async () => {
    const host = document.createElement('div');
    document.body.appendChild(host);
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = '<button id="in">Copy</button>';
    const tip = document.createElement('ds-tooltip') as DsTooltip;
    tip.setAttribute('for', 'in');
    tip.id = 'tip';
    root.appendChild(tip);
    await tip.updateComplete;
    expect(root.getElementById('in')!.getAttribute('aria-describedby')).toBe('tip');
  });
});

describe('tooltip-a11y-2 (a name for an icon-only trigger)', () => {
  it('purpose=label puts aria-labelledby on a native trigger and no aria-describedby', async () => {
    const { trigger } = await mount({ id: 'tip', purpose: 'label' }, { trigger: '<button id="t"></button>', text: 'Copy link' });
    expect(trigger.getAttribute('aria-labelledby')).toBe('tip');
    expect(trigger.hasAttribute('aria-describedby')).toBe(false);
  });
  it('purpose=label puts ariaLabelledByElements on a ds-* trigger', async () => {
    const { tip, trigger } = await mount({ id: 'tip', purpose: 'label' }, { trigger: '<ds-button id="t" aria-label="x"></ds-button>' });
    expect((trigger as DsButton).ariaLabelledByElements).toEqual([tip]);
    expect((trigger as DsButton).ariaDescribedByElements).toBeNull();
  });
  it('changing purpose moves the relationship', async () => {
    const { tip, trigger } = await mount({ id: 'tip' });
    expect(trigger.getAttribute('aria-describedby')).toBe('tip');
    tip.purpose = 'label';
    await tip.updateComplete;
    expect(trigger.hasAttribute('aria-describedby')).toBe(false);
    expect(trigger.getAttribute('aria-labelledby')).toBe('tip');
  });
});

describe('tooltip-a11y-3 (every control forwards the relationship)', () => {
  const controls: Array<[string, string, string]> = [
    ['ds-button', '<ds-button id="t">Copy</ds-button>', 'button'],
    ['ds-link', '<ds-link id="t" href="#x">Docs</ds-link>', 'a'],
    ['ds-input', '<ds-input id="t" aria-label="Name"></ds-input>', 'input'],
    ['ds-checkbox', '<ds-checkbox id="t">Agree</ds-checkbox>', 'input'],
    ['ds-radio', '<ds-radio id="t" value="a">A</ds-radio>', 'input'],
    ['ds-switch', '<ds-switch id="t">Wi-Fi</ds-switch>', 'input'],
    ['ds-textarea', '<ds-textarea id="t" aria-label="Notes"></ds-textarea>', 'textarea'],
    ['ds-select', '<ds-select id="t" aria-label="Plan"><option>One</option></ds-select>', 'select'],
  ];
  for (const [tag, markup, native] of controls) {
    it(`${tag}: the native ${native} is described by the tooltip`, async () => {
      const { tip, trigger } = await mount({ id: 'tip' }, { trigger: markup });
      await (trigger as unknown as { updateComplete: Promise<unknown> }).updateComplete;
      const inner = trigger.shadowRoot!.querySelector(native) as Element & { ariaDescribedByElements: Element[] | null };
      expect(inner.ariaDescribedByElements).toEqual([tip]);
    });
    it(`${tag}: purpose=label names the native ${native}`, async () => {
      const { tip, trigger } = await mount({ id: 'tip', purpose: 'label' }, { trigger: markup });
      await (trigger as unknown as { updateComplete: Promise<unknown> }).updateComplete;
      const inner = trigger.shadowRoot!.querySelector(native) as Element & { ariaLabelledByElements: Element[] | null };
      expect(inner.ariaLabelledByElements).toEqual([tip]);
    });
  }
  it('a checkbox keeps its own description next to the tooltip, own first', async () => {
    const { tip, trigger } = await mount({ id: 'tip' }, { trigger: '<ds-checkbox id="t" description="Needed to continue">Agree</ds-checkbox>' });
    await (trigger as unknown as { updateComplete: Promise<unknown> }).updateComplete;
    const inner = trigger.shadowRoot!.querySelector('input') as HTMLInputElement & { ariaDescribedByElements: Element[] | null };
    const own = trigger.shadowRoot!.getElementById('description');
    expect(own).not.toBeNull();
    expect(inner.ariaDescribedByElements).toEqual([own, tip]);
  });
  it('the own description is back when the tooltip goes, and the tooltip survives a re-render', async () => {
    const { tip, trigger } = await mount({ id: 'tip' }, { trigger: '<ds-checkbox id="t" description="Needed">Agree</ds-checkbox>' });
    const box = trigger as unknown as { updateComplete: Promise<unknown>; checked: boolean };
    await box.updateComplete;
    const inner = trigger.shadowRoot!.querySelector('input') as HTMLInputElement & { ariaDescribedByElements: Element[] | null };
    const own = trigger.shadowRoot!.getElementById('description');
    box.checked = true;
    await box.updateComplete;
    expect(inner.ariaDescribedByElements).toEqual([own, tip]);
    tip.remove();
    await box.updateComplete;
    (trigger as unknown as { requestUpdate: () => void }).requestUpdate();
    await box.updateComplete;
    expect(inner.ariaDescribedByElements).toEqual([own]);
  });
  it('the forwarding is in step with the host: a second element is added, one removed', async () => {
    const extra = document.createElement('p');
    extra.id = 'extra';
    document.body.appendChild(extra);
    const { tip, trigger } = await mount({ id: 'tip' }, { trigger: '<ds-button id="t">Copy</ds-button>' });
    const host = trigger as DsButton;
    await host.updateComplete;
    host.ariaDescribedByElements = [...(host.ariaDescribedByElements ?? []), extra];
    await host.updateComplete;
    const inner = host.shadowRoot!.querySelector('button') as HTMLButtonElement & { ariaDescribedByElements: Element[] | null };
    expect(inner.ariaDescribedByElements).toEqual([tip, extra]);
    host.ariaDescribedByElements = [extra];
    await host.updateComplete;
    expect(inner.ariaDescribedByElements).toEqual([extra]);
    host.ariaDescribedByElements = null;
    await host.updateComplete;
    expect(inner.ariaDescribedByElements).toBeNull();
  });
});

describe('tooltip-a11y-4 (no element reflection)', () => {
  it('a ds-* control mirrors the text as aria-description (and aria-label for a name) on its native element', async () => {
    removeReflection();
    try {
      const { trigger } = await mount({ id: 'tip' }, { trigger: '<ds-button id="t">Copy</ds-button>', text: 'Copy the link' });
      const host = trigger as DsButton;
      await host.updateComplete;
      const inner = host.shadowRoot!.querySelector('button')!;
      expect(inner.getAttribute('aria-description')).toBe('Copy the link');
      const label = await mount({ id: 'tip2', purpose: 'label' }, { trigger: '<ds-button id="u"></ds-button>', text: 'Close panel' });
      const lh = label.trigger as DsButton;
      await lh.updateComplete;
      expect(lh.shadowRoot!.querySelector('button')!.getAttribute('aria-label')).toBe('Close panel');
    } finally {
      defineReflection();
    }
  });
  it('it never overwrites a description the control already has, and it is removed with the tooltip', async () => {
    removeReflection();
    try {
      const { tip, trigger } = await mount({ id: 'tip' }, { trigger: '<ds-input id="t" aria-label="Name" aria-description="Own"></ds-input>', text: 'Tip' });
      const host = trigger as unknown as { updateComplete: Promise<unknown>; ariaDescribedByElements: Element[] | null; shadowRoot: ShadowRoot };
      await host.updateComplete;
      const inner = host.shadowRoot.querySelector('input')!;
      expect(inner.getAttribute('aria-description')).toBe('Own');
      tip.remove();
      await host.updateComplete;
      expect(inner.getAttribute('aria-description')).toBe('Own');
    } finally {
      defineReflection();
    }
  });
  it('a custom element with no reflection at all gets aria-description on its host, kept in step with the text, and loses it again', async () => {
    removeReflection();
    try {
      if (!customElements.get('my-thing')) customElements.define('my-thing', class extends HTMLElement {});
      const { tip, trigger } = await mount({ id: 'tip' }, { trigger: '<my-thing id="t"></my-thing>', text: 'Hello' });
      expect(trigger.getAttribute('aria-description')).toBe('Hello');
      tip.textContent = 'Hello again';
      await tip.updateComplete;
      tip.shadowRoot!.querySelector('slot')!.dispatchEvent(new Event('slotchange'));
      expect(trigger.getAttribute('aria-description')).toBe('Hello again');
      tip.remove();
      expect(trigger.hasAttribute('aria-description')).toBe(false);
    } finally {
      defineReflection();
    }
  });
});

describe('tooltip-a11y-5 (the focus ring is never covered)', () => {
  it('the offset is measured to the arrow tip: the bubble is tooltip/offset plus the arrow height from the trigger, and the offset alone is more than the 6 px the ring reaches', () => {
    expect(css).toContain('--_arrow-h: 5px;');
    expect(css).toContain('--_gap: calc(var(--ds-tooltip-offset, 8) * 1px + var(--_arrow-h));');
    expect(css).toMatch(/:host\(\[data-no-arrow\]\)\s*\{\s*--_arrow-h: 0px;/);
    const offset = Number(/--ds-tooltip-offset:\s*(\d+)/.exec(tokensCss)![1]);
    expect(offset).toBeGreaterThan(6);
  });
  it('the script positions with the same gap: 8 + 5 with an arrow, 8 without', async () => {
    for (const [attrs, gap] of [[{}, 13], [{ arrow: 'false' }, 8]] as const) {
      const { tip, trigger } = await mount({ ...attrs });
      trigger.getBoundingClientRect = () => ({ left: 300, top: 300, right: 360, bottom: 330, width: 60, height: 30, x: 300, y: 300, toJSON() {} }) as DOMRect;
      tip.getBoundingClientRect = () => ({ left: 0, top: 0, right: 80, bottom: 28, width: 80, height: 28, x: 0, y: 0, toJSON() {} }) as DOMRect;
      tip.open = true;
      await tip.updateComplete;
      expect(parseInt(tip.style.top, 10) + 28).toBe(300 - gap);
      expect(tip.hasAttribute('data-no-arrow')).toBe(gap === 8);
      document.body.innerHTML = '';
    }
  });
});

describe('tooltip-a11y-6 (no automated violations)', () => {
  it('a trigger with an open tooltip has no violations', async () => {
    const { tip } = await mount({ id: 'tip', open: '' });
    await tip.updateComplete;
    const run = axe.run(document.body, { rules: { region: { enabled: false }, 'color-contrast': { enabled: false } } });
    for (let i = 0; i < 40; i++) await vi.advanceTimersByTimeAsync(25); // axe waits on timers, and they are fake here
    const results = await run;
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });
});

describe('tooltip-a11y-7 (forced colours)', () => {
  it('the bubble takes a CanvasText border on Canvas and the arrow CanvasText', () => {
    const block = css.slice(css.indexOf('@media (forced-colors: active)'));
    expect(block).toContain('border: 1px solid CanvasText');
    expect(block).toContain('background: Canvas');
    expect(block).toContain('background: CanvasText');
  });
});

describe('tooltip-a11y-8 (reduced motion)', () => {
  it('fades in over duration/fast, which the motion tokens set to 0 under reduced motion', () => {
    expect(css).toContain('animation: ds-tooltip-in var(--ds-duration-fast, 120ms)');
    expect(readFileSync(resolve(process.cwd(), '../tokens/dist/motion.css'), 'utf8')).toMatch(/prefers-reduced-motion: reduce[\s\S]*--ds-duration-fast:\s*0ms/);
  });
});

describe('tooltip-rsp-1 (a narrow viewport)', () => {
  it('the width is the token in rem (15rem at 16 px, so it grows with the text size), and capped by the viewport', () => {
    expect(css).toMatch(/max-inline-size:\s*min\(calc\(var\(--ds-tooltip-max-width, 240\) \/ 16 \* 1rem\), calc\(100vw - 2 \* 8px\)\)/);
  });
});

describe('tooltip-rsp-2 (RTL)', () => {
  it('start and end follow the writing direction: start is the right side in a right-to-left page', async () => {
    const { tip, trigger } = await mount({ placement: 'start' });
    trigger.style.direction = 'rtl';
    trigger.getBoundingClientRect = () => ({ left: 400, top: 300, right: 460, bottom: 330, width: 60, height: 30, x: 400, y: 300, toJSON() {} }) as DOMRect;
    tip.getBoundingClientRect = () => ({ left: 0, top: 0, right: 80, bottom: 28, width: 80, height: 28, x: 0, y: 0, toJSON() {} }) as DOMRect;
    const rtl = vi.spyOn(window, 'getComputedStyle').mockImplementation(
      (el: Element) => ({ direction: el === trigger ? 'rtl' : 'ltr', getPropertyValue: () => '8' }) as unknown as CSSStyleDeclaration,
    );
    try {
      tip.open = true;
      await tip.updateComplete;
    } finally {
      rtl.mockRestore();
    }
    // the bubble sits to the right of the trigger (its left edge is 8 px past the trigger's right edge)
    expect(parseInt(tip.style.left, 10)).toBe(460 + 13);
  });
});


describe('tooltip-qa-1 (a control’s own string description is kept)', () => {
  it('aria-description on the control becomes a hidden element in its shadow root, listed before the tooltip, and the tooltip never replaces it', async () => {
    const { tip, trigger } = await mount({ id: 'tip' }, { trigger: '<ds-input id="t" aria-label="Email" aria-description="Helper text"></ds-input>', text: 'Tooltip text' });
    const host = trigger as unknown as { updateComplete: Promise<unknown>; shadowRoot: ShadowRoot };
    await host.updateComplete;
    const inner = host.shadowRoot.querySelector('input') as HTMLInputElement & { ariaDescribedByElements: Element[] };
    const own = host.shadowRoot.querySelector('[data-aria-own]') as HTMLElement;
    expect(own).not.toBeNull();
    expect(own.hidden).toBe(true);
    expect(own.textContent).toBe('Helper text');
    expect(inner.ariaDescribedByElements).toEqual([own, tip]);
  });
  it('the text follows the control: a new message (an error, say) replaces it, and it goes with the tooltip', async () => {
    const { tip, trigger } = await mount({ id: 'tip' }, { trigger: '<ds-input id="t" aria-label="Email" aria-description="Helper"></ds-input>' });
    const host = trigger as unknown as { updateComplete: Promise<unknown>; shadowRoot: ShadowRoot; ariaDescription: string };
    await host.updateComplete;
    host.ariaDescription = 'Enter a valid email';
    await host.updateComplete;
    expect(host.shadowRoot.querySelector('[data-aria-own]')!.textContent).toBe('Enter a valid email');
    tip.remove();
    await host.updateComplete;
    expect(host.shadowRoot.querySelector('[data-aria-own]')).toBeNull();
  });
  it('a control with no string description gets no extra element', async () => {
    const { trigger } = await mount({ id: 'tip' }, { trigger: '<ds-button id="t">Copy</ds-button>' });
    await (trigger as DsButton).updateComplete;
    expect(trigger.shadowRoot!.querySelector('[data-aria-own]')).toBeNull();
  });
  it('the host answers with what its aria-describedby attribute resolves to when nothing was set through it', async () => {
    const note = document.createElement('p');
    note.id = 'note';
    document.body.appendChild(note);
    const btn = document.createElement('ds-button') as DsButton;
    btn.setAttribute('aria-describedby', 'note');
    document.body.appendChild(btn);
    await btn.updateComplete;
    expect(btn.ariaDescribedByElements).toEqual([note]);
  });
});

describe('tooltip-qa-3 (no room on either side of its own axis)', () => {
  it('a wide bubble on a narrow viewport with placement start goes above the trigger, not onto it', async () => {
    Object.defineProperty(document.documentElement, 'clientWidth', { configurable: true, value: 320 });
    const { tip, trigger } = await mount({ placement: 'start' });
    trigger.getBoundingClientRect = () => ({ left: 130, top: 400, right: 190, bottom: 436, width: 60, height: 36, x: 130, y: 400, toJSON() {} }) as DOMRect;
    tip.getBoundingClientRect = () => ({ left: 0, top: 0, right: 240, bottom: 28, width: 240, height: 28, x: 0, y: 0, toJSON() {} }) as DOMRect;
    tip.open = true;
    await tip.updateComplete;
    // above: the bubble's bottom edge is 8 px over the trigger's top edge
    expect(parseInt(tip.style.top, 10) + 28).toBe(400 - 13);
  });
  it('with room on the opposite side it still flips there first', async () => {
    const { tip, trigger } = await mount({ placement: 'start' });
    trigger.getBoundingClientRect = () => ({ left: 4, top: 400, right: 64, bottom: 436, width: 60, height: 36, x: 4, y: 400, toJSON() {} }) as DOMRect;
    tip.getBoundingClientRect = () => ({ left: 0, top: 0, right: 80, bottom: 28, width: 80, height: 28, x: 0, y: 0, toJSON() {} }) as DOMRect;
    tip.open = true;
    await tip.updateComplete;
    expect(parseInt(tip.style.left, 10)).toBe(64 + 13);
  });
});

describe('tooltip-qa-4 (the trigger comes and goes)', () => {
  it('a trigger removed while the tooltip is open closes it and takes the relationship back', async () => {
    const { tip, trigger } = await mount({ id: 'tip' });
    focusIn(trigger);
    expect(tip.shown).toBe(true);
    trigger.remove();
    await vi.advanceTimersByTimeAsync(0);
    await Promise.resolve();
    expect(tip.shown).toBe(false);
    expect(trigger.hasAttribute('aria-describedby')).toBe(false);
  });
  it('a new element with the same id (a framework remount) is wired in its place', async () => {
    const { tip, trigger } = await mount({ id: 'tip' });
    const fresh = document.createElement('button');
    fresh.id = 't';
    trigger.replaceWith(fresh);
    await vi.advanceTimersByTimeAsync(0);
    await Promise.resolve();
    expect(fresh.getAttribute('aria-describedby')).toBe('tip');
    focusIn(fresh);
    expect(tip.shown).toBe(true);
  });
});

describe('tooltip-qa-6 (a press is not keyboard focus)', () => {
  it('focus right after a pointer press on the trigger does not open it, even where the browser calls that focus visible', async () => {
    const { tip, trigger } = await mount();
    trigger.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    focusIn(trigger);
    expect(tip.shown).toBe(false);
    focusOut(trigger);
    vi.advanceTimersByTime(300);
    focusIn(trigger);
    expect(tip.shown).toBe(true);
  });
});

describe('tooltip-qa-7 (it follows the trigger)', () => {
  it('a script-placed bubble moves when the trigger does', async () => {
    const { tip, trigger } = await mount();
    let rect = { left: 300, top: 300, right: 360, bottom: 330, width: 60, height: 30, x: 300, y: 300, toJSON() {} };
    trigger.getBoundingClientRect = () => rect as DOMRect;
    tip.getBoundingClientRect = () => ({ left: 0, top: 0, right: 80, bottom: 28, width: 80, height: 28, x: 0, y: 0, toJSON() {} }) as DOMRect;
    focusIn(trigger);
    const before = tip.style.left;
    rect = { ...rect, left: 600, right: 660, x: 600 };
    vi.advanceTimersByTime(50);
    expect(tip.style.left).not.toBe(before);
  });
});

// The trigger leaving the viewport, or the scroller that holds it, is the browser's IntersectionObserver; a stand-in that the tests drive.
describe('tooltip-qa-12 (the trigger leaves the viewport and comes back)', () => {
  const seen = (trigger: Element) => fakeObservers.filter((o) => o.targets.includes(trigger));
  const view = (trigger: Element, isIntersecting: boolean) => seen(trigger).forEach((o) => o.callback([{ isIntersecting, target: trigger }]));
  it('closes when the trigger leaves the viewport, and a tooltip that hover opened does not come back with it', async () => {
    const { tip, trigger } = await mount();
    pointer(trigger, 'pointerenter');
    vi.advanceTimersByTime(HOVER);
    expect(tip.shown).toBe(true);
    view(trigger, false);
    expect(tip.shown).toBe(false);
    view(trigger, true);
    expect(tip.shown).toBe(false);
  });
  it('reopens when the trigger comes back while it still has keyboard focus', async () => {
    const { tip, trigger } = await mount();
    focusIn(trigger);
    expect(tip.shown).toBe(true);
    view(trigger, false);
    expect(tip.shown).toBe(false);
    view(trigger, true);
    expect(tip.shown).toBe(true);
  });
  it('does not reopen if the focus left while the trigger was away', async () => {
    const { tip, trigger } = await mount();
    focusIn(trigger);
    view(trigger, false);
    focusOut(trigger);
    view(trigger, true);
    expect(tip.shown).toBe(false);
  });
  it('one opened with open stays, whatever the trigger does', async () => {
    const { tip, trigger } = await mount({ open: '' });
    await tip.updateComplete;
    view(trigger, false);
    expect(tip.shown).toBe(true);
  });
  it('stops watching the trigger when it lets go of it', async () => {
    const { tip, trigger } = await mount();
    expect(seen(trigger).some((o) => !o.disconnected)).toBe(true);
    tip.remove();
    expect(seen(trigger).every((o) => o.disconnected)).toBe(true);
  });
});

describe('tooltip-qa-17 (one observer per tree)', () => {
  it('any number of tooltips in one document share a single MutationObserver, and it goes with the last of them', async () => {
    const before = mutationObservers.length;
    const tips: DsTooltip[] = [];
    for (let i = 0; i < 25; i++) tips.push((await mount({}, { trigger: `<button id="t${i}">${i}</button>` })).tip);
    const doc = mutationObservers.slice(before).filter((o) => o.target === document);
    expect(doc.length).toBeLessThanOrEqual(1);
    document.body.innerHTML = '';
    expect(mutationObservers.slice(before).filter((o) => o.target === document).every((o) => o.disconnected)).toBe(true);
  });
});

describe('tooltip-qa-24 (the same side rule for both ways of placing it)', () => {
  const place = async (top: number) => {
    const { tip, trigger } = await mount();
    trigger.getBoundingClientRect = () => ({ left: 300, top, right: 360, bottom: top + 36, width: 60, height: 36, x: 300, y: top, toJSON() {} }) as DOMRect;
    tip.getBoundingClientRect = () => ({ left: 0, top: 0, right: 80, bottom: 28, width: 80, height: 28, x: 0, y: 0, toJSON() {} }) as DOMRect;
    tip.open = true;
    await tip.updateComplete;
    const placed = parseInt(tip.style.top, 10);
    document.body.innerHTML = '';
    return placed;
  };
  it('a trigger so near the top that the bubble would fit the viewport but not the 8 px margin goes below it, not above, tight against the edge', async () => {
    // room above = 44 - 13 - 28 - 8 = -5: no room with the margin
    expect(await place(44)).toBe(44 + 36 + 13);
    // room above = 49 - 13 - 28 - 8 = 0: just enough
    expect(await place(49)).toBe(49 - 13 - 28);
  });
});

describe('tooltip-qa-25 (an id that moves to another element)', () => {
  it('is followed: the old element is let go of, the new one is wired', async () => {
    const { tip, trigger } = await mount({ id: 'tip' });
    expect(trigger.getAttribute('aria-describedby')).toBe('tip');
    const other = document.createElement('button');
    other.textContent = 'Other';
    trigger.after(other);
    trigger.id = 'old';
    other.id = 't';
    await vi.advanceTimersByTimeAsync(0);
    await Promise.resolve();
    // the id moved with no DOM insertion of the new holder being a childList change on its own: make one
    const spacer = document.createElement('i');
    trigger.parentElement!.appendChild(spacer);
    await vi.advanceTimersByTimeAsync(0);
    await Promise.resolve();
    expect(trigger.hasAttribute('aria-describedby')).toBe(false);
    expect(other.getAttribute('aria-describedby')).toBe('tip');
    expect(tip.id).toBe('tip');
  });
});

describe('tooltip-qa-26 (a trigger with no box of its own)', () => {
  it('display: contents is not out of view: the observer saying it does not intersect does not close the tooltip or block it', async () => {
    const { tip, trigger } = await mount();
    trigger.style.display = 'contents';
    const seen = fakeObservers.filter((o) => o.targets.includes(trigger));
    seen.forEach((o) => o.callback([{ isIntersecting: false, target: trigger }]));
    focusIn(trigger);
    expect(tip.shown).toBe(true);
  });
});

describe('tooltip-qa-11 (Escape on a tooltip opened from code)', () => {
  it('clears open, so the attribute says what is on screen', async () => {
    const { tip } = await mount({ open: '' });
    await tip.updateComplete;
    escape();
    await tip.updateComplete;
    expect(tip.open).toBe(false);
    expect(tip.hasAttribute('open')).toBe(false);
    expect(tip.shown).toBe(false);
  });
});

describe('tooltip-qa-dev (a for that finds nothing says so)', () => {
  it('warns once, a second after the tooltip was set up, when no element has that id', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const tip = document.createElement('ds-tooltip') as DsTooltip;
    tip.setAttribute('for', 'nowhere');
    tip.textContent = 'x';
    document.body.appendChild(tip);
    await tip.updateComplete;
    vi.advanceTimersByTime(1100);
    expect(warn).toHaveBeenCalledTimes(1);
    expect(String(warn.mock.calls[0][0])).toContain('nowhere');
    warn.mockRestore();
  });
});

describe('tooltip-cmp (public surface)', () => {
  it('registers ds-tooltip and defaults every prop', async () => {
    const { tip } = await mount();
    expect(customElements.get('ds-tooltip')).toBe(DsTooltip);
    expect(tip.placement).toBe('top');
    expect(tip.arrow).toBe(true);
    expect(tip.open).toBe(false);
    expect(tip.purpose).toBe('description');
  });
  it('the spec lists the props the element has', () => {
    expect(spec.props.map((p: { name: string }) => p.name).sort()).toEqual(['arrow', 'for', 'open', 'placement', 'purpose']);
  });
  it('leaves no listener or attribute behind when it is removed while open', async () => {
    const { tip, trigger } = await mount({ id: 'tip' });
    focusIn(trigger);
    expect(tip.shown).toBe(true);
    tip.remove();
    expect(tip.shown).toBe(false);
    expect(trigger.hasAttribute('aria-describedby')).toBe(false);
    expect(trigger.style.getPropertyValue('anchor-name')).toBe('');
    focusOut(trigger);
    expect(() => vi.advanceTimersByTime(5000)).not.toThrow();
  });
});

// Last on purpose: defining an element after its instances exist upgrades them in happy-dom's shared document.
describe('tooltip-qa-2 (the control is defined after the tooltip)', () => {
  it('waits for the definition and then wires; nothing is written to the host before', async () => {
    const { tip, trigger } = await mount({ id: 'tip' }, { trigger: '<late-control id="t">Copy</late-control>' });
    const host = trigger as unknown as { ariaDescribedByElements?: Element[] | null };
    expect(host.ariaDescribedByElements ?? null).toBeNull();
    customElements.define('late-control', class extends HTMLElement {});
    await vi.advanceTimersByTimeAsync(0);
    await Promise.resolve();
    expect(host.ariaDescribedByElements).toEqual([tip]);
  });
});
