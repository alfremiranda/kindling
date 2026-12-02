import { LitElement, css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';

export type DsTooltipPlacement = 'top' | 'bottom' | 'start' | 'end';
export type DsTooltipPurpose = 'description' | 'label';

/** Hover opens after this long (behavior). */
const HOVER_DELAY = 500;
/** …and not at all if another tooltip closed this recently: moving along a toolbar reads as one gesture. */
const SKIP_WINDOW = 300;
/** The pointer has this long to cross the gap between the trigger and the tooltip (1.4.13 hoverable). */
const GRACE = 100;
/** A focus this soon after a pointer press on the trigger came from the press. */
const PRESS_WINDOW = 150;
/** The space left between the bubble and the viewport edge when it shifts. */
const MARGIN = 8;
/** The arrow keeps this far from the bubble's corners (radius 4 + half the arrow's base). */
const ARROW_INSET = 12;
/** The arrow's height: the bubble sits tooltip/offset + this from the trigger. */
const ARROW_HEIGHT = 5;

type Side = 'top' | 'bottom' | 'left' | 'right';
const OPPOSITE: Record<Side, Side> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };

/**
 * One MutationObserver per tree (the document or a shadow root), however many tooltips look in it: each DOM change calls every
 * subscriber once, and a subscriber that is happy with its trigger returns at once.
 */
const watched = new WeakMap<Node, { observer: MutationObserver; subscribers: Set<() => void> }>();
const watchTree = (root: Node, subscriber: () => void): (() => void) => {
  let entry = watched.get(root);
  if (!entry) {
    const subscribers = new Set<() => void>();
    const observer = new MutationObserver(() => subscribers.forEach((fn) => fn()));
    observer.observe(root, { childList: true, subtree: true });
    watched.set(root, (entry = { observer, subscribers }));
  }
  entry.subscribers.add(subscriber);
  const mine = entry;
  return () => {
    mine.subscribers.delete(subscriber);
    if (mine.subscribers.size === 0) {
      mine.observer.disconnect();
      watched.delete(root);
    }
  };
};

/** The tooltip that is showing: one at a time. */
let current: DsTooltip | null = null;
/** When any tooltip last closed, for the 300 ms rule. */
let lastClosedAt = Number.NEGATIVE_INFINITY;
let counter = 0;

const supportsAnchor = (): boolean =>
  typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('anchor-name', '--a') && CSS.supports('position-area', 'top');

/** The element that has focus, looking through shadow roots (a `ds-*` trigger keeps its native element in one). */
const deepActive = (): Element | null => {
  let el: Element | null = document.activeElement;
  while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
  return el;
};

/**
 * `<ds-tooltip>` — a short, plain-text hint for a trigger. It opens when the pointer rests on the trigger (after 500 ms, at once if
 * another tooltip has just closed) or when the trigger gets keyboard focus, and closes on mouse-out (a 100 ms grace lets the pointer
 * reach it), on blur and on Escape (WCAG 1.4.13: dismissible, hoverable, persistent). It is `role="tooltip"`, never focusable, and
 * drawn in the top layer (`popover="manual"`), so no `overflow: hidden` ancestor clips it. It sits on the preferred side of the
 * trigger, flips to the opposite side when there is no room, goes above or below it when there is none on either side of its own axis, and shifts along the edge to stay in view; the arrow keeps pointing at the
 * trigger. One tooltip is open at a time.
 *
 * The relationship to the trigger comes in three tiers: a native trigger in the same tree gets `aria-describedby` (or
 * `aria-labelledby` for `purpose="label"`) with this tooltip's id; a `ds-*` trigger gets `ariaDescribedByElements` (or
 * `ariaLabelledByElements`) on its host, and every `ds-*` control forwards that to its native element; where the browser has no
 * element reflection the text is mirrored as `aria-description` on the trigger (fallback only).
 * Generated from tooltip.spec.json (0.3.0) · Figma 378:7284.
 *
 * @element ds-tooltip
 *
 * @attr {string} for - The id of the trigger, in the same tree as the tooltip. Required.
 * @attr {'top'|'bottom'|'start'|'end'} placement - The preferred side; it flips and shifts to stay in the viewport. `start` and `end` follow the writing direction. Default `top`.
 * @attr {boolean} arrow - Shows the arrow. Default true; `arrow="false"` removes it.
 * @attr {boolean} open - Shows the tooltip from code, whatever the pointer and the focus do (Escape still dismisses it). Reflects.
 * @attr {'description'|'label'} purpose - `description` (default) describes the trigger; `label` names an icon-only trigger: the tooltip text becomes its accessible name.
 *
 * @slot - The text. Plain text only: no links, buttons or other interactive content.
 *
 * @csspart bubble - The box that holds the text.
 * @csspart arrow - The arrow (aria-hidden).
 *
 * @cssprop --ds-tooltip-background - Bubble fill (`tooltip/background`).
 * @cssprop --ds-tooltip-foreground - Text colour (`tooltip/foreground`).
 * @cssprop --ds-tooltip-max-width - Widest the bubble gets (`tooltip/max-width`).
 * @cssprop --ds-tooltip-offset - Gap between the trigger and the arrow's tip (`tooltip/offset`); the bubble is the arrow's height (5 px) further, or at this gap with no arrow.
 */
export class DsTooltip extends LitElement {
  static tagName = 'ds-tooltip';

  /**
   * Whether to place the bubble with CSS anchor positioning where the browser has it. Set it to `false` to always use the script
   * fallback (the browser battery does, to check both).
   */
  static anchorPositioning = true;

  static override styles = css`
    :host {
      /* tooltip/offset is measured from the trigger edge to the arrow's tip, so the bubble is the offset plus the arrow's height away
         and the arrow never notches the focus ring (ruled 2026-12-02). Without an arrow it is the offset. */
      --_arrow-h: 5px;
      --_gap: calc(var(--ds-tooltip-offset, 8) * 1px + var(--_arrow-h));
      --_pad-b: calc(var(--ds-spacing-inline-xs, 4) * 1px);
      --_pad-i: calc(var(--ds-spacing-inline-sm, 8) * 1px);
      --_rad: calc(var(--ds-radius-indicator, 4) * 1px);
      display: none;
      box-sizing: border-box;
      position: fixed;
      inset: auto;
      left: 0;
      top: 0;
      margin: 0;
      padding: 0;
      border: 0;
      background: transparent;
      overflow: visible;
      inline-size: max-content;
      /* the token is 240 px: in rem (15rem at 16 px) so the bubble grows with the text size */
      max-inline-size: min(calc(var(--ds-tooltip-max-width, 240) / 16 * 1rem), calc(100vw - 2 * ${MARGIN}px));
      color: var(--ds-tooltip-foreground, #f9fafb);
    }
    :host([data-no-arrow]) {
      --_arrow-h: 0px;
    }
    :host([data-shown]) {
      display: block;
      animation: ds-tooltip-in var(--ds-duration-fast, 120ms) var(--ds-easing-standard, ease) both;
    }
    @keyframes ds-tooltip-in {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    /* CSS anchor positioning (Chromium, Safari 26): the trigger carries anchor-name while the tooltip is open. The preferred side comes
       first and position-try-fallbacks flips it when there is no room; keepInView() then shifts it along the edge, because a bubble that
       is centred on a trigger at the edge of the viewport would otherwise stick out. Without anchor positioning the script sets left and
       top (see place()). */
    :host([data-anchored]) {
      inset: auto;
      left: auto;
      top: auto;
    }
    :host([data-anchored][placement='top']),
    :host([data-anchored]:not([placement])) {
      position-area: block-start;
      justify-self: anchor-center;
      margin-block-end: var(--_gap);
      position-try-fallbacks: flip-block;
    }
    :host([data-anchored][placement='bottom']) {
      position-area: block-end;
      justify-self: anchor-center;
      margin-block-start: var(--_gap);
      position-try-fallbacks: flip-block;
    }
    :host([data-anchored][placement='start']) {
      position-area: inline-start;
      align-self: anchor-center;
      margin-inline-end: var(--_gap);
      position-try-fallbacks: flip-inline;
    }
    :host([data-anchored][placement='end']) {
      position-area: inline-end;
      align-self: anchor-center;
      margin-inline-start: var(--_gap);
      position-try-fallbacks: flip-inline;
    }

    /* Where the rule in chooseSide() says another side than the one anchor positioning took (no room with the viewport margin on the
       preferred side; none on either side of its own axis: above or below instead of onto the trigger): that exact side, no fallback. */
    :host([data-anchored][data-override='top']) {
      position-area: top;
      justify-self: anchor-center;
      align-self: normal;
      margin: 0 0 var(--_gap) 0;
      position-try-fallbacks: none;
    }
    :host([data-anchored][data-override='bottom']) {
      position-area: bottom;
      justify-self: anchor-center;
      align-self: normal;
      margin: var(--_gap) 0 0 0;
      position-try-fallbacks: none;
    }
    :host([data-anchored][data-override='left']) {
      position-area: left;
      align-self: anchor-center;
      justify-self: normal;
      margin: 0 var(--_gap) 0 0;
      position-try-fallbacks: none;
    }
    :host([data-anchored][data-override='right']) {
      position-area: right;
      align-self: anchor-center;
      justify-self: normal;
      margin: 0 0 0 var(--_gap);
      position-try-fallbacks: none;
    }

    .bubble {
      box-sizing: border-box;
      padding: var(--_pad-b) var(--_pad-i);
      border-radius: var(--_rad);
      background: var(--ds-tooltip-background, #1e1f22);
      box-shadow: var(--ds-elevation-2);
      /* typography/body/sm — mirrors .ds-type-body-sm in typography.css */
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-body-sm);
      font-size: calc(var(--ds-typography-size-body-sm) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-body-sm) / 16 * 1rem);
      overflow-wrap: anywhere;
    }

    /* The arrow is 10 by 5 px, a raw drawing like the rest of the tip's shape (spec flag raw-arrow). data-side is the side of the
       trigger the bubble is on; --_ap is how far along the bubble's edge the arrow sits. */
    .arrow {
      position: absolute;
      background: var(--ds-tooltip-background, #1e1f22);
      pointer-events: none;
    }
    .arrow:not([data-side]) {
      visibility: hidden;
    }
    .arrow[data-side='top'],
    .arrow[data-side='bottom'] {
      inline-size: 10px;
      block-size: 5px;
      left: var(--_ap, 50%);
      translate: -50% 0;
    }
    .arrow[data-side='top'] {
      top: 100%;
      clip-path: polygon(0 0, 100% 0, 50% 100%);
    }
    .arrow[data-side='bottom'] {
      bottom: 100%;
      clip-path: polygon(50% 0, 0 100%, 100% 100%);
    }
    .arrow[data-side='left'],
    .arrow[data-side='right'] {
      inline-size: 5px;
      block-size: 10px;
      top: var(--_ap, 50%);
      translate: 0 -50%;
    }
    .arrow[data-side='left'] {
      left: 100%;
      clip-path: polygon(0 0, 100% 50%, 0 100%);
    }
    .arrow[data-side='right'] {
      right: 100%;
      clip-path: polygon(100% 0, 0 50%, 100% 100%);
    }

    @media (forced-colors: active) {
      .bubble {
        border: 1px solid CanvasText;
        background: Canvas;
        color: CanvasText;
        box-shadow: none;
      }
      .arrow {
        background: CanvasText;
      }
    }
  `;

  /** The id of the trigger, in the same tree (props[for]). */
  @property()
  for = '';

  /** The preferred side (props[placement]); `start` and `end` follow the writing direction. */
  @property({ reflect: true })
  placement: DsTooltipPlacement = 'top';

  /** Shows the arrow (props[arrow]). Default true; `arrow="false"` removes it. */
  @property({ converter: { fromAttribute: (value: string | null) => value !== 'false' } })
  arrow = true;

  /** Shows the tooltip from code (props[open]). Hover and focus do not close it while it is set. */
  @property({ type: Boolean, reflect: true })
  open = false;

  /** `label` names an icon-only trigger; `description` (default) describes it (props[purpose]). */
  @property({ reflect: true })
  purpose: DsTooltipPurpose = 'description';

  /** Whether the tooltip is on screen right now, whatever opened it. */
  get shown(): boolean {
    return this.hasAttribute('data-shown');
  }

  private readonly internals = this.attachInternals();
  private trigger: HTMLElement | null = null;
  private overTrigger = false;
  private overTip = false;
  private hoverShown = false;
  private focusShown = false;
  private dismissed = false;
  private openTimer?: ReturnType<typeof setTimeout>;
  private closeTimer?: ReturnType<typeof setTimeout>;
  private unwatch?: () => void;
  private visibility?: IntersectionObserver;
  /** The trigger is out of the viewport: the tooltip is closed, and comes back with the trigger if it still has keyboard focus. */
  private viewExited = false;
  private frame = 0;
  private anchorName = '';
  private savedAnchor = { value: '', priority: '' };
  /** What this tooltip wrote on the trigger, so it takes back exactly that. */
  private wired: { tier: 1 | 2 | 3; attr: string; prop: string; text?: string } | null = null;

  constructor() {
    super();
    this.internals.role = 'tooltip';
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.id) this.id = `ds-tooltip-${++counter}`;
    // A manual popover: the top layer, with no light dismiss. The browser's own box styles are undone in the stylesheet.
    if (!this.hasAttribute('popover')) this.setAttribute('popover', 'manual');
    this.addEventListener('pointerenter', this.onTipEnter);
    this.addEventListener('pointerleave', this.onTipLeave);
    document.addEventListener('keydown', this.onKeydown, true);
    this.resolve();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('pointerenter', this.onTipEnter);
    this.removeEventListener('pointerleave', this.onTipLeave);
    document.removeEventListener('keydown', this.onKeydown, true);
    this.unwatch?.();
    this.unwatch = undefined;
    this.resolvedRoot = null;
    this.hideNow();
    this.detach();
    clearTimeout(this.openTimer);
    clearTimeout(this.closeTimer);
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('for')) this.resolve();
    else if (changed.has('purpose') && this.trigger) {
      this.unwire();
      this.wire();
    }
    if (changed.has('open')) {
      if (this.open) this.dismissed = false;
      this.reconcile();
    }
    if (changed.has('arrow')) this.toggleAttribute('data-no-arrow', !this.arrow);
    if ((changed.has('placement') || changed.has('arrow')) && this.shown) this.place();
  }

  // --- the trigger -----------------------------------------------------------------------------------------------------------

  /** Finds the trigger by id in the tooltip's own tree; watches the tree until it appears (frameworks render in any order). */
  private resolvedFor = '';
  private resolvedRoot: Node | null = null;

  private resolve(): void {
    // Connecting and the first update both ask: the second finds the first's work done.
    if (this.unwatch && this.resolvedFor === this.for && this.resolvedRoot === this.getRootNode()) return;
    this.resolvedFor = this.for;
    this.resolvedRoot = this.getRootNode();
    this.detach();
    this.unwatch?.();
    this.unwatch = undefined;
    if (!this.for || !this.isConnected) return;
    const root = this.getRootNode() as Document | ShadowRoot;
    const find = (): HTMLElement | null => {
      const found = root.getElementById?.(this.for) ?? null;
      return found?.isConnected ? found : null;
    };
    const el = find();
    if (el) this.attach(el);
    else this.warnLater();
    // Frameworks render in any order and replace elements (a React key change makes a new button with the same id): keep looking for
    // as long as the tooltip has a `for`, let go of a trigger that left the tree and take up the one that took its id.
    this.unwatch = watchTree(root, () => {
      if (this.trigger?.isConnected && this.trigger.id === this.for) return;
      if (this.trigger) this.detach();
      const found = find();
      if (found) this.attach(found);
    });
  }

  private warned = false;
  private warnTimer?: ReturnType<typeof setTimeout>;
  /** Dev help: a `for` that finds nothing is silent otherwise. Once, a second after it was set, if it still finds nothing. */
  private warnLater(): void {
    clearTimeout(this.warnTimer);
    if (this.warned || typeof console === 'undefined') return;
    this.warnTimer = setTimeout(() => {
      if (this.trigger || this.warned || !this.isConnected) return;
      this.warned = true;
      console.warn(`<ds-tooltip for="${this.for}">: no element with that id in the same tree as the tooltip, so it describes nothing (tooltip.spec.json props[for]).`);
    }, 1000);
  }

  private attach(el: HTMLElement): void {
    this.trigger = el;
    el.addEventListener('pointerenter', this.onTriggerEnter);
    el.addEventListener('pointerleave', this.onTriggerLeave);
    el.addEventListener('pointerdown', this.onPress, true);
    el.addEventListener('focusin', this.onFocusIn);
    el.addEventListener('focusout', this.onFocusOut);
    this.wire();
    if (typeof IntersectionObserver !== 'undefined') {
      this.visibility = new IntersectionObserver((entries) => this.onVisibility(entries[entries.length - 1]?.isIntersecting ?? true));
      this.visibility.observe(el);
    }
    if (this.open) this.reconcile();
  }

  /**
   * The trigger left the viewport (or was scrolled out of the scroller that holds it): close, so the tooltip is never left pointing at
   * nothing. One opened from code stays. If the trigger comes back and still has keyboard focus the tooltip comes back with it; a
   * tooltip that hover opened does not (ruled 2026-12-02).
   */
  private onVisibility(visible: boolean): void {
    // An element with no box of its own (display: contents) is never intersecting, and is not out of view either (tooltip-qa-26).
    if (!visible && this.trigger && getComputedStyle(this.trigger).display === 'contents') return;
    if (visible === !this.viewExited) return;
    this.viewExited = !visible;
    if (!visible) this.hoverShown = false;
    this.reconcile();
  }

  private detach(): void {
    const el = this.trigger;
    if (!el) return;
    this.hideNow();
    el.removeEventListener('pointerenter', this.onTriggerEnter);
    el.removeEventListener('pointerleave', this.onTriggerLeave);
    this.visibility?.disconnect();
    this.visibility = undefined;
    this.viewExited = false;
    el.removeEventListener('pointerdown', this.onPress, true);
    el.removeEventListener('focusin', this.onFocusIn);
    el.removeEventListener('focusout', this.onFocusOut);
    this.unwire();
    this.trigger = null;
    this.overTrigger = this.overTip = this.hoverShown = this.focusShown = false;
  }

  /** The text of the tooltip, for the fallback tier. */
  private get text(): string {
    return (this.textContent ?? '').replace(/\s+/g, ' ').trim();
  }

  /** The three tiers of the relationship (spec behavior). */
  private wire(): void {
    const t = this.trigger;
    if (!t || !this.id) return;
    const label = this.purpose === 'label';
    const attr = label ? 'aria-labelledby' : 'aria-describedby';
    const prop = label ? 'ariaLabelledByElements' : 'ariaDescribedByElements';
    if (t.localName.includes('-') && !customElements.get(t.localName)) {
      // `@kindling-ds/core/tooltip` can load before `@kindling-ds/core/button`: a control that is not defined yet has no forwarding, and its upgrade would
      // start with an empty list. Wait for the definition, then wire (the upgrade has run by then).
      void customElements.whenDefined(t.localName).then(() => {
        if (this.trigger === t && !this.wired) this.wire();
      });
      return;
    }
    if (!t.localName.includes('-')) {
      // 1. A native trigger: the id, next to any the trigger already has.
      const ids = (t.getAttribute(attr) ?? '').split(/\s+/).filter(Boolean);
      if (!ids.includes(this.id)) t.setAttribute(attr, [...ids, this.id].join(' '));
      this.wired = { tier: 1, attr, prop };
    } else if (prop in t) {
      // 2. A `ds-*` trigger (or any element with reflection): the element itself; a `ds-*` control forwards it to its native element.
      const el = t as unknown as Record<string, ReadonlyArray<Element> | null>;
      const list = el[prop] ?? [];
      if (!list.includes(this)) el[prop] = [...list, this];
      this.wired = { tier: 2, attr, prop };
    } else {
      // 3. Fallback only: the text, as a description (or a name) of the trigger.
      const text = label ? 'aria-label' : 'aria-description';
      if (!t.hasAttribute(text)) t.setAttribute(text, this.text);
      this.wired = { tier: 3, attr: text, prop, text: this.text };
    }
  }

  private unwire(): void {
    const t = this.trigger;
    const w = this.wired;
    this.wired = null;
    if (!t || !w) return;
    if (w.tier === 1) {
      const ids = (t.getAttribute(w.attr) ?? '').split(/\s+/).filter((id) => id && id !== this.id);
      if (ids.length) t.setAttribute(w.attr, ids.join(' '));
      else t.removeAttribute(w.attr);
    } else if (w.tier === 2) {
      const el = t as unknown as Record<string, ReadonlyArray<Element> | null>;
      const rest = (el[w.prop] ?? []).filter((x) => x !== this);
      el[w.prop] = rest.length ? rest : null;
    } else if (t.getAttribute(w.attr) === w.text) {
      t.removeAttribute(w.attr);
    }
  }

  // --- opening and closing ---------------------------------------------------------------------------------------------------

  private readonly onTriggerEnter = (e: Event): void => {
    if ((e as PointerEvent).pointerType === 'touch') return; // touch has no hover
    this.overTrigger = true;
    this.dismissed = false;
    clearTimeout(this.closeTimer);
    if (this.hoverShown) return;
    clearTimeout(this.openTimer);
    const skip = current !== null || performance.now() - lastClosedAt < SKIP_WINDOW;
    if (skip) {
      this.hoverShown = true;
      this.reconcile();
    } else {
      this.openTimer = setTimeout(() => {
        if (!this.overTrigger) return;
        this.hoverShown = true;
        this.reconcile();
      }, HOVER_DELAY);
    }
  };

  private readonly onTriggerLeave = (): void => {
    this.overTrigger = false;
    clearTimeout(this.openTimer);
    this.release();
  };

  private readonly onTipEnter = (): void => {
    this.overTip = true;
    clearTimeout(this.closeTimer);
  };

  private readonly onTipLeave = (): void => {
    this.overTip = false;
    this.release();
  };

  /** The pointer has left; after the grace, close unless it came back. */
  private release(): void {
    clearTimeout(this.closeTimer);
    this.closeTimer = setTimeout(() => {
      if (this.overTrigger || this.overTip) return;
      this.hoverShown = false;
      this.reconcile();
    }, GRACE);
  }

  /** When the trigger was last pressed (pointer down). A press focuses it, and a text field matches :focus-visible for that. */
  private pressedAt = Number.NEGATIVE_INFINITY;
  private readonly onPress = (): void => {
    this.pressedAt = performance.now();
  };

  private readonly onFocusIn = (): void => {
    // Only keyboard focus opens it: a press with the pointer focuses the trigger too, and must not open a tooltip by itself (a text
    // field would, because the browser calls the focus of a text field visible whatever put it there).
    if (performance.now() - this.pressedAt < PRESS_WINDOW) return;
    const active = deepActive();
    const visible = (el: Element | null): boolean => {
      try {
        return !!el && el.matches(':focus-visible');
      } catch {
        return true;
      }
    };
    if (!visible(active) && !visible(this.trigger)) return;
    this.focusShown = true;
    this.dismissed = false;
    this.reconcile();
  };

  private readonly onFocusOut = (): void => {
    this.focusShown = false;
    if (!this.overTrigger && !this.overTip) this.hoverShown = false;
    this.reconcile();
  };

  /** Escape dismisses it (1.4.13): focus stays on the trigger, and the key does nothing else (it would close a dialog under it). */
  private readonly onKeydown = (e: KeyboardEvent): void => {
    if (e.key !== 'Escape' || !this.shown) return;
    this.dismissed = true;
    if (this.open) this.open = false;
    this.hideNow();
    e.preventDefault();
    e.stopPropagation();
  };

  /** Shows or hides it according to what is holding it open. */
  private reconcile(): void {
    const want = !this.dismissed && (this.open || (!this.viewExited && (this.focusShown || this.hoverShown)));
    if (want) this.showNow();
    else this.hideNow();
  }

  private showNow(): void {
    if (!this.isConnected) return;
    if (this.shown) {
      this.place();
      return;
    }
    if (current && current !== this) current.yield();
    this.setAttribute('data-shown', '');
    (this as unknown as { showPopover?: () => void }).showPopover?.();
    current = this;
    this.anchor();
    this.place();
    this.lastKey = '';
    this.settle = 0;
    this.track();
  }

  private hideNow(): void {
    if (!this.shown) return;
    this.removeAttribute('data-shown');
    try {
      (this as unknown as { hidePopover?: () => void }).hidePopover?.();
    } catch {
      /* not open as a popover (it never was, or the browser has none) */
    }
    if (current === this) current = null;
    lastClosedAt = performance.now();
    this.unanchor();
    cancelAnimationFrame(this.frame);
  }

  /** Another tooltip is about to open: this one gives way, whatever was holding it. */
  private yield(): void {
    this.hoverShown = this.focusShown = false;
    clearTimeout(this.openTimer);
    if (this.open) this.open = false;
    this.hideNow();
  }

  private lastKey = '';
  /** Frames left to place again after the trigger moved: anchor positioning applies a jump in scroll a frame later than the rect shows it. */
  private settle = 0;

  /**
   * While it is open, once a frame: if the trigger or the viewport moved, place the bubble again (a script-placed bubble does not follow
   * on its own, and the arrow of an anchored one has to be aimed again). Leaving the viewport is the IntersectionObserver's.
   */
  private track = (): void => {
    this.frame = requestAnimationFrame(() => {
      if (!this.shown) return;
      const t = this.trigger;
      if (t) {
        const r = t.getBoundingClientRect();
        const key = `${r.left}|${r.top}|${r.width}|${r.height}|${document.documentElement.clientWidth}|${document.documentElement.clientHeight}`;
        if (key !== this.lastKey) {
          this.lastKey = key;
          this.settle = 2;
          this.place();
        } else if (this.settle > 0) {
          this.settle--;
          this.place();
        }
      }
      this.track();
    });
  };

  // --- positioning -----------------------------------------------------------------------------------------------------------

  private anchor(): void {
    const t = this.trigger;
    if (!t || !DsTooltip.anchorPositioning || !supportsAnchor()) {
      this.removeAttribute('data-anchored');
      return;
    }
    this.anchorName = `--ds-tooltip-${++counter}`;
    this.savedAnchor = { value: t.style.getPropertyValue('anchor-name'), priority: t.style.getPropertyPriority('anchor-name') };
    t.style.setProperty('anchor-name', this.anchorName);
    this.style.setProperty('position-anchor', this.anchorName);
    this.setAttribute('data-anchored', '');
  }

  private unanchor(): void {
    const t = this.trigger;
    if (this.anchorName && t) {
      if (this.savedAnchor.value) t.style.setProperty('anchor-name', this.savedAnchor.value, this.savedAnchor.priority);
      else t.style.removeProperty('anchor-name');
    }
    this.anchorName = '';
    this.style.removeProperty('position-anchor');
    this.style.removeProperty('left');
    this.style.removeProperty('top');
    this.style.removeProperty('translate');
    this.removeAttribute('data-override');
    this.removeAttribute('data-anchored');
  }

  /** The side of the viewport the preferred placement means for this trigger's writing direction. */
  private preferredSide(): Side {
    switch (this.placement) {
      case 'bottom':
        return 'bottom';
      case 'start':
      case 'end': {
        const rtl = this.trigger ? getComputedStyle(this.trigger).direction === 'rtl' : false;
        return (this.placement === 'start') !== rtl ? 'left' : 'right';
      }
      default:
        return 'top';
    }
  }

  /** Puts the bubble where it goes (the script path, when the browser has no anchor positioning) and aims the arrow at the trigger. */
  private place(): void {
    const t = this.trigger;
    if (!t || !this.hasUpdated) return;
    if (this.hasAttribute('data-anchored')) this.placeAnchored(t);
    else this.placeByScript(t);
    this.aimArrow(t);
  }

  /** The gap from the trigger to the bubble: tooltip/offset to the arrow tip, plus the arrow (8 + 5; 8 with no arrow). */
  private get gap(): number {
    return (parseFloat(getComputedStyle(this).getPropertyValue('--ds-tooltip-offset')) || 8) + (this.arrow ? ARROW_HEIGHT : 0);
  }

  /**
   * The side the bubble goes on, by the same rule for both ways of placing it: the preferred side if it has room (the gap, the bubble and
   * the viewport margin), else the opposite, else the other axis (above, then below, for a bubble that fits on neither side of its own
   * axis), else the roomiest. The browser's own flip test ignores the margin, so anchor positioning is told the answer (tooltip-qa-24).
   */
  private chooseSide(r: DOMRect, width: number, height: number): Side {
    const gap = this.gap;
    const vw = document.documentElement.clientWidth;
    const vh = document.documentElement.clientHeight;
    const room: Record<Side, number> = {
      top: r.top - gap - height - MARGIN,
      bottom: vh - r.bottom - gap - height - MARGIN,
      left: r.left - gap - width - MARGIN,
      right: vw - r.right - gap - width - MARGIN,
    };
    const preferred = this.preferredSide();
    const across: Side[] = preferred === 'left' || preferred === 'right' ? ['top', 'bottom'] : ['left', 'right'];
    const order: Side[] = [preferred, OPPOSITE[preferred], ...across];
    return order.find((s) => room[s] >= 0) ?? order.reduce((a, b) => (room[b] > room[a] ? b : a));
  }

  /** Which side of the trigger the bubble is on now, or none when it lies over the trigger (a trigger as tall as the viewport, say). */
  private sideOf(r: DOMRect, b: DOMRect): Side | null {
    if (b.bottom <= r.top + 1) return 'top';
    if (b.top >= r.bottom - 1) return 'bottom';
    if (b.right <= r.left + 1) return 'left';
    if (b.left >= r.right - 1) return 'right';
    return null;
  }

  /**
   * Anchor positioning puts the bubble on the preferred side and flips it only when it would leave the viewport. Where the rule above
   * says another side, say so (data-override, a rule that places it on exactly that side); then slide it along the edge.
   */
  private placeAnchored(t: HTMLElement): void {
    this.style.removeProperty('translate');
    this.removeAttribute('data-override');
    const r = t.getBoundingClientRect();
    const b = this.getBoundingClientRect();
    const side = this.chooseSide(r, b.width, b.height);
    if (side !== this.sideOf(r, b)) this.setAttribute('data-override', side);
    this.keepInView(r);
  }

  /** Slide the bubble along the edge (never towards or away from the trigger) so none of it leaves the viewport. */
  private keepInView(r: DOMRect): void {
    const b = this.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const vh = document.documentElement.clientHeight;
    const side = this.sideOf(r, b);
    if (!side) return;
    const alongX = side === 'top' || side === 'bottom';
    const dx = !alongX ? 0 : b.left < MARGIN ? MARGIN - b.left : b.right > vw - MARGIN ? vw - MARGIN - b.right : 0;
    const dy = alongX ? 0 : b.top < MARGIN ? MARGIN - b.top : b.bottom > vh - MARGIN ? vh - MARGIN - b.bottom : 0;
    if (dx || dy) this.style.translate = `${Math.round(dx)}px ${Math.round(dy)}px`;
  }

  private placeByScript(t: HTMLElement): void {
    const gap = this.gap;
    // Measure at the corner, where the bubble has the whole viewport to size itself in.
    this.style.left = '0px';
    this.style.top = '0px';
    const r = t.getBoundingClientRect();
    const b = this.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const vh = document.documentElement.clientHeight;
    const side = this.chooseSide(r, b.width, b.height);
    let x: number;
    let y: number;
    if (side === 'top' || side === 'bottom') {
      x = r.left + r.width / 2 - b.width / 2;
      y = side === 'top' ? r.top - gap - b.height : r.bottom + gap;
    } else {
      y = r.top + r.height / 2 - b.height / 2;
      x = side === 'left' ? r.left - gap - b.width : r.right + gap;
    }
    x = Math.max(MARGIN, Math.min(x, vw - b.width - MARGIN));
    y = Math.max(MARGIN, Math.min(y, vh - b.height - MARGIN));
    this.style.left = `${Math.round(x)}px`;
    this.style.top = `${Math.round(y)}px`;
  }

  /** Reads where the bubble ended up (the browser may have flipped or shifted it) and points the arrow at the trigger's centre. */
  private aimArrow(t: HTMLElement): void {
    const arrow = this.renderRoot.querySelector<HTMLElement>('.arrow');
    if (!arrow) return;
    const r = t.getBoundingClientRect();
    const b = this.getBoundingClientRect();
    const side = this.sideOf(r, b);
    if (!side) {
      delete arrow.dataset.side; // over the trigger there is nowhere for it to point from
      return;
    }
    const vertical = side === 'top' || side === 'bottom';
    const centre = vertical ? r.left + r.width / 2 - b.left : r.top + r.height / 2 - b.top;
    const extent = vertical ? b.width : b.height;
    const along = Math.max(ARROW_INSET, Math.min(centre, extent - ARROW_INSET));
    arrow.dataset.side = side;
    arrow.style.setProperty('--_ap', `${Math.round(along * 10) / 10}px`);
  }

  protected override render(): TemplateResult {
    return html`<div class="bubble" part="bubble"><slot @slotchange=${this.onSlot}></slot></div>${this.arrow
        ? html`<span class="arrow" part="arrow" aria-hidden="true"></span>`
        : nothing}`;
  }

  /** The text changed: the fallback tier keeps its copy of it in step, and the bubble may have a new size. */
  private onSlot = (): void => {
    const w = this.wired;
    if (w?.tier === 3 && this.trigger && this.trigger.getAttribute(w.attr) === w.text) {
      w.text = this.text;
      this.trigger.setAttribute(w.attr, w.text);
    }
    if (this.shown) this.place();
  };
}

if (!customElements.get(DsTooltip.tagName)) {
  customElements.define(DsTooltip.tagName, DsTooltip);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-tooltip': DsTooltip;
  }
}
