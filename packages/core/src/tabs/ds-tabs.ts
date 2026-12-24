import { LitElement, css, html, type PropertyValues, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { DsTab, type DsTabSize, type DsTabVariant } from './ds-tab.js';
import { DsTabPanel } from './ds-tab-panel.js';
import './ds-tab.js';
import './ds-tab-panel.js';

export type DsTabsVariant = DsTabVariant;
export type DsTabsSize = DsTabSize;
export type DsTabsActivation = 'automatic' | 'manual';

let tabIds = 0;

/** What can take focus inside a panel: if none of it can, the panel is the tab stop itself. */
const FOCUSABLE =
  'a[href], button, input:not([type="hidden"]), select, textarea, summary, [contenteditable]:not([contenteditable="false"]), audio[controls], video[controls], [tabindex]:not([tabindex="-1"]), ds-button, ds-input, ds-select, ds-textarea, ds-checkbox, ds-radio, ds-switch';

/** Whether a person can really put focus on `el` inside `panel`: it matches the list and is not disabled, hidden, inert or taken out of the tab order (tabs-qa-10). */
function canFocus(el: Element, panel: Element): boolean {
  if (!el.matches(FOCUSABLE)) return false;
  if (el.matches(':disabled') || el.hasAttribute('disabled') || el.getAttribute('tabindex') === '-1') return false;
  for (let node: Element | null = el; node && node !== panel; node = node.parentElement) {
    if (node.hasAttribute('hidden') || node.hasAttribute('inert')) return false;
    if (typeof getComputedStyle === 'function') {
      const style = getComputedStyle(node);
      if (style.display === 'none' || (node === el && style.visibility === 'hidden')) return false;
    }
  }
  return true;
}
const hasFocusable = (panel: Element): boolean => Array.from(panel.querySelectorAll('*')).some((el) => canFocus(el, panel));

/**
 * `<ds-tabs>` — a set of tabs that show one panel at a time, in three looks: Line (an underline that slides), Pill and Segmented. Put
 * `<ds-tab value>` and `<ds-tab-panel value>` elements inside it, tabs first. A disabled tab (`aria-disabled`) stays focusable (R8): the arrow keys land on it
 * but never select it. It follows the WAI-ARIA tabs pattern: a tablist with a
 * roving tabindex (the selected tab is the one tab stop; Tab goes on to the selected panel), Left and Right Arrow (mirrored in
 * right-to-left) move through the tabs (a disabled one included) and wrap, Home and End go to the first and last enabled, and with `activation="automatic"` (the
 * default) a tab is selected as soon as it has focus; with `manual` Enter or Space selects it.
 * All three looks scroll sideways inside their own row when the tabs do not fit, with the selected tab kept fully in view; the page never scrolls
 * sideways. Segmented is best for two to four short options.
 * Generated from tabs.spec.json (0.2.0) · Figma 387:7586.
 *
 * @element ds-tabs
 *
 * @attr {'line'|'pill'|'segmented'} variant - The look. Not `style`, which collides with the HTML attribute. Default `line`.
 * @attr {'md'|'sm'} size - Default `md`.
 * @attr {string} value - The selected tab's `value`. Reflects; defaults to the first enabled tab.
 * @attr {'automatic'|'manual'} activation - `manual` when showing a panel is slow: arrows only move focus, Enter or Space selects. Default `automatic`.
 * @attr {string} label - `aria-label` for the tablist when no visible heading names it.
 * @attr {boolean} full-width - Segmented only: the segments share the container's width equally.
 *
 * @slot - `<ds-tab>` elements (they put themselves in the tablist) and `<ds-tab-panel>` elements.
 *
 * @fires {CustomEvent<{value: string}>} ds-change - The person is selecting a tab (cancellable: cancel it and nothing changes); not when `value` is set from code.
 *
 * @csspart list - The tablist.
 * @csspart indicator - The sliding underline (Line only).
 */
export class DsTabs extends LitElement {
  static readonly tagName = 'ds-tabs';

  static override styles = css`
    :host {
      /* Internal alias block (AGENTS.md R5, R10 · internal-alias-block.md). Tokens are unitless; the calc() wrapper is
         the only place px appears. */
      --_gap: calc(var(--ds-spacing-inline-xs, 4) * 1px);
      --_bw: calc(var(--ds-size-border-default, 1) * 1px);
      --_ind: calc(var(--ds-tabs-indicator-thickness, 2) * 1px);
      --_rad: calc(var(--ds-radius-control, 6) * 1px);
      --_ind-bg: var(--ds-tabs-indicator-selected);
      /* The 44 px touch extender of a tab (ds-tab) lies outside the tab, so the scrolling row, which clips on both axes, carries it as padding
         and takes the same amount back as a negative margin: the tabs keep their height and the extender is not clipped (tabs-qa-29, -30). */
      --_tabh: calc(var(--ds-size-component-md, 40) * 1px);
      --_touch: calc(var(--ds-size-touch-target, 44) * 1px);
      --_over: max(0px, calc((var(--_touch) - var(--_tabh)) / 2));

      display: block;
      /* a grid or flex cell may shrink below the width of its tabs: the list scrolls instead of widening the cell */
      min-inline-size: 0;
    }

    :host([size='sm']) {
      --_tabh: calc(var(--ds-size-component-sm, 32) * 1px);
    }
    :host([variant='segmented']) {
      --_tabh: calc(var(--ds-size-component-sm, 32) * 1px);
    }
    :host([variant='segmented'][size='sm']) {
      --_tabh: calc(var(--ds-size-component-xs, 24) * 1px);
    }
    /* desktop has no extender (--ds-layout-breakpoint-desktop, 1280: CSS cannot read a custom property inside @media) */
    @media (min-width: 1280px) {
      :host {
        --_over: 0px;
      }
    }

    :host([hidden]) {
      display: none;
    }

    /* The tablist draws the look (the Line baseline, the Segmented track); the scroller inside it scrolls the tabs. */
    .list {
      position: relative;
      /* a formatting context: the scroller's negative margin-block must shrink the list (and the host) back to the tabs' height, not collapse through it (tabs-qa-37) */
      display: flow-root;
    }
    .scroller {
      position: relative;
      display: flex;
      align-items: stretch;
      gap: var(--_gap);
      min-inline-size: 0;
      /* every look scrolls sideways when the tabs do not fit; the selected one is scrolled into view (a script). Vertically it never scrolls. */
      overflow-x: auto;
      overflow-y: hidden;
      overscroll-behavior-x: contain;
      scrollbar-width: none;
      padding-block: var(--_over);
      margin-block: calc(-1 * var(--_over));
    }
    .scroller::-webkit-scrollbar {
      display: none;
    }

    /* Line: a 1 px baseline under the tabs; the selected indicator slides over it */
    :host([variant='line']) .list,
    :host(:not([variant])) .list {
      box-shadow: inset 0 calc(-1 * var(--_bw)) 0 var(--ds-tabs-list-border);
    }

    /* Segmented: a track with the segments inset in it; the segments scroll inside it */
    :host([variant='segmented']) .list {
      display: inline-flex;
      /* it scrolls inside its own track like the other two (ruled 2026-11-10); best for 2 to 4 short options */
      box-sizing: border-box;
      padding: var(--_gap);
      border-radius: var(--_rad);
      background: var(--ds-tabs-segmented-track);
      max-inline-size: 100%;
    }
    :host([variant='segmented'][full-width]) {
      display: block;
    }
    :host([variant='segmented'][full-width]) .list {
      display: flex;
    }
    :host([variant='segmented'][full-width]) .scroller {
      flex: 1 1 auto;
    }
    :host([variant='segmented'][full-width]) ::slotted(ds-tab) {
      flex: 1 1 0;
    }

    .indicator {
      position: absolute;
      inset-block-end: var(--_over);
      /* physical on purpose: the script places it with a translateX measured from the list's left edge, in either direction (tabs-qa-3) */
      left: 0;
      block-size: var(--_ind);
      inline-size: 0;
      background: var(--_ind-bg);
      pointer-events: none;
      /* slides between tabs over duration/fast; under reduced motion the duration is 0 and it jumps */
      transition-property: transform, inline-size;
      transition-duration: var(--ds-duration-fast, 120ms);
      transition-timing-function: var(--ds-easing-standard, ease);
    }
    .indicator.disabled {
      --_ind-bg: var(--ds-tabs-indicator-disabled);
    }
    :host(:not([variant='line'])) .indicator {
      display: none;
    }
    .indicator.still {
      transition: none;
    }

    @media (forced-colors: active) {
      .indicator {
        background: Highlight;
        forced-color-adjust: none;
      }
      :host([variant='line']) .list {
        box-shadow: inset 0 calc(-1 * var(--_bw)) 0 CanvasText;
      }
      :host([variant='segmented']) .list {
        outline: var(--_bw) solid CanvasText;
      }
    }
  `;

  /** The look (props[variant]). */
  @property({ reflect: true })
  variant: DsTabsVariant = 'line';

  /** The size (props[size]). */
  @property({ reflect: true })
  size: DsTabsSize = 'md';

  /** The selected tab's value (props[value]). Defaults to the first enabled tab. */
  @property({ reflect: true })
  value = '';

  /** Whether arrows select (`automatic`) or only move focus and Enter or Space selects (`manual`) (props[activation]). */
  @property({ reflect: true })
  activation: DsTabsActivation = 'automatic';

  /** `aria-label` for the tablist (props[label]). */
  @property()
  label = '';

  /** Segmented only: the segments share the container's width equally (code-only). */
  @property({ type: Boolean, reflect: true, attribute: 'full-width' })
  fullWidth = false;

  private watcher: MutationObserver | undefined;
  private resizer: ResizeObserver | undefined;
  private indicatorEl: HTMLElement | null = null;
  private placed = false;

  get tabs(): DsTab[] {
    return Array.from(this.children).filter((c): c is DsTab => c instanceof DsTab);
  }
  get panels(): DsTabPanel[] {
    return Array.from(this.children).filter((c): c is DsTabPanel => c instanceof DsTabPanel);
  }
  private get enabledTabs(): DsTab[] {
    return this.tabs.filter((t) => !t.disabled);
  }

  /** The selected tab: the one `value` names if it can be selected, otherwise the first enabled tab. */
  private pick(): DsTab | undefined {
    return this.enabledTabs.find((t) => t.value === this.value) ?? this.enabledTabs[0];
  }

  /** Brings the tabs and the panels in line with `value`: selection, roving tabindex, aria-controls and aria-labelledby, which panel is shown. */
  private sync = (): void => {
    const selected = this.pick();
    // with every tab disabled nothing is selected, and the first tab is still the one tab stop (tabs-qa-35)
    const stop = selected ?? this.tabs[0];
    this.current = selected;
    // `value` is the selected tab's value (it reflects), so a missing or unusable one becomes the first enabled tab's
    if (selected && this.value !== selected.value) this.value = selected.value;
    for (const tab of this.tabs) {
      tab.variant = this.variant;
      tab.size = this.size;
      tab.selected = tab === selected;
      tab.setAttribute('tabindex', tab === stop ? '0' : '-1');
      if (!tab.id) tab.id = `ds-tab-${++tabIds}`;
    }
    const panelOf = (value: string) => this.panels.find((p) => p.value === value);
    const tabValues = new Set(this.tabs.map((t) => t.value));
    for (const tab of this.tabs) {
      const panel = panelOf(tab.value);
      if (!panel) {
        if (tab.getAttribute('aria-controls')?.startsWith('ds-tab-panel-')) tab.removeAttribute('aria-controls');
        continue;
      }
      if (!panel.id) panel.id = `ds-tab-panel-${++tabIds}`;
      tab.setAttribute('aria-controls', panel.id);
      panel.setAttribute('aria-labelledby', tab.id);
    }
    for (const panel of this.panels) {
      const claimed = tabValues.has(panel.value);
      // a panel no tab claims points at nothing and is not a stop (tabs-qa-13)
      if (!claimed) {
        panel.removeAttribute('aria-labelledby');
        panel.removeAttribute('tabindex');
      }
      const shown = claimed && !!selected && panel.value === selected.value;
      panel.hidden = !shown;
      // a panel with nothing focusable inside is the tab stop after the tablist (APG); one with a control inside is not
      if (shown && !hasFocusable(panel)) panel.setAttribute('tabindex', '0');
      else panel.removeAttribute('tabindex');
    }
    this.observeTabs();
    this.placeIndicator();
    if (this.checkedNames) this.warnNames();
  };

  /** The tab `value` points at (or the first enabled one), as of the last sync: a re-valued selected tab is followed, not its old string (tabs-qa-13). */
  private current: DsTab | undefined;
  private checkedNames = false;
  private warned = new WeakSet<Element>();
  private warnedList = false;
  private warnedValues = new Set<string>();

  /** Development only, once per element: a tab with no name, a tablist with no `label` (tabs-qa-16), two tabs with one `value` (tabs-qa-41). */
  private warnNames(): void {
    if (typeof console === 'undefined') return;
    for (const tab of this.tabs) {
      if (this.warned.has(tab)) continue;
      const named =
        tab.hasAttribute('aria-label') ||
        tab.hasAttribute('aria-labelledby') ||
        Array.from(tab.childNodes).some((n) => (n.nodeType === 3 || (n instanceof Element && n.getAttribute('slot') !== 'icon')) && (n.textContent ?? '').trim() !== '');
      if (named) continue;
      this.warned.add(tab);
      console.warn(`<ds-tab value="${tab.value}">: a tab needs a name; an icon-only tab needs aria-label on the ds-tab (SC 4.1.2).`);
    }
    const seen = new Set<string>();
    for (const tab of this.tabs) {
      if (seen.has(tab.value) && !this.warnedValues.has(tab.value)) {
        this.warnedValues.add(tab.value);
        console.warn(`<ds-tabs>: two tabs share value="${tab.value}"; the second can never be selected. Give every tab its own value (tabs-qa-41).`);
      }
      seen.add(tab.value);
    }
    if (!this.warnedList && !this.label && this.tabs.length > 0) {
      this.warnedList = true;
      console.warn('<ds-tabs>: the tablist has no name; set `label` (aria-label / aria-labelledby on the host cannot name the inner tablist, so repeat a visible heading in `label`).');
    }
  }

  private dirWatcher: MutationObserver | undefined;
  /** Every ancestor's `dir`, across shadow roots: when the direction flips the tabs reverse without resizing, so the indicator is re-placed (tabs-qa-24). */
  private watchDirection(): void {
    if (typeof MutationObserver === 'undefined') return;
    this.dirWatcher = new MutationObserver(() => {
      this.placeIndicator();
      this.revealSelected(false);
    });
    let node: Node | null = this;
    while (node) {
      if (node instanceof Element) this.dirWatcher.observe(node, { attributes: true, attributeFilter: ['dir'] });
      const parent: Node | null = node.parentNode;
      node = parent instanceof ShadowRoot ? parent.host : parent;
    }
  }

  /** The indicator follows a tab whose own width changes: a longer label, an icon, a web font arriving (tabs-qa-4). */
  private observed = new WeakSet<Element>();
  private observeTabs(): void {
    if (!this.resizer) return;
    for (const tab of this.tabs) {
      if (this.observed.has(tab)) continue;
      this.observed.add(tab);
      this.resizer.observe(tab);
    }
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener('click', this.onClick);
    this.addEventListener('keydown', this.onKeydown);
    this.addEventListener('focusout', this.onFocusOut);
    this.sync();
    this.watchDirection();
    if (typeof MutationObserver !== 'undefined') {
      // the tabs and panels themselves, tabs coming and going, and what decides whether a panel holds a focusable control (tabs-qa-10):
      // not every attribute of every element (the tabindex and hidden this component writes on tabs and panels never count)
      this.watcher = new MutationObserver((records) => {
        let again = false;
        for (const r of records) {
          const target = r.target as Element;
          const own = target instanceof DsTab || target instanceof DsTabPanel;
          if (r.type === 'childList') {
            if (target === this || target.closest?.('ds-tab-panel')) again = true;
          } else if (own) {
            if (r.attributeName === 'value' && target === this.current && target instanceof DsTab && this.value === r.oldValue) this.value = target.value;
            if (r.attributeName === 'value' || r.attributeName === 'disabled') again = true;
          } else if (target.closest?.('ds-tab-panel')) again = true;
        }
        if (again) this.sync();
      });
      this.watcher.observe(this, {
        childList: true,
        attributes: true,
        attributeOldValue: true,
        attributeFilter: ['value', 'disabled', 'hidden', 'inert', 'tabindex', 'contenteditable', 'controls', 'href', 'style', 'class'],
        subtree: true,
      });
    }
    if (typeof ResizeObserver !== 'undefined') {
      this.resizer = new ResizeObserver(() => this.placeIndicator());
      this.resizer.observe(this);
      this.observeTabs();
      void document.fonts?.ready.then(() => this.placeIndicator());
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('click', this.onClick);
    this.removeEventListener('keydown', this.onKeydown);
    this.removeEventListener('focusout', this.onFocusOut);
    this.watcher?.disconnect();
    this.dirWatcher?.disconnect();
    this.resizer?.disconnect();
    this.dirWatcher = undefined;
    this.watcher = undefined;
    this.resizer = undefined;
    this.observed = new WeakSet();
  }

  protected override willUpdate(changed: PropertyValues): void {
    if (changed.has('variant') || changed.has('size') || changed.has('value') || changed.has('activation')) this.sync();
  }

  protected override firstUpdated(): void {
    this.indicatorEl = this.renderRoot.querySelector('.indicator');
    this.placeIndicator();
    // the tabs have their boxes by the next frame (fonts, the slot assignment): the selected one is brought into view then
    requestAnimationFrame(() => {
      this.placeIndicator();
      this.revealSelected(false);
      // by now the parser has given the tabs their text
      this.checkedNames = true;
      this.warnNames();
    });
  }

  protected override updated(changed: PropertyValues): void {
    if (changed.has('value') || changed.has('variant') || changed.has('size')) {
      this.placeIndicator();
      this.revealSelected(true);
    }
  }

  /** Where a tab sits inside the scrolling list, from the boxes themselves (a slotted element's offsetParent is not the list). */
  private tabBox(tab: DsTab): { left: number; width: number } {
    const list = this.renderRoot.querySelector<HTMLElement>('.scroller');
    if (!list) return { left: 0, width: 0 };
    const t = tab.getBoundingClientRect();
    const l = list.getBoundingClientRect();
    return { left: t.left - l.left + list.scrollLeft - list.clientLeft, width: t.width };
  }

  /** Puts the sliding underline under the selected tab (Line). The first placement does not slide. */
  private placeIndicator(): void {
    const indicator = this.indicatorEl ?? this.renderRoot?.querySelector<HTMLElement>('.indicator') ?? null;
    if (!indicator) return;
    this.indicatorEl = indicator;
    const selected = this.tabs.find((t) => t.selected);
    if (!selected) {
      indicator.style.inlineSize = '0px';
      return;
    }
    if (!this.placed) indicator.classList.add('still');
    const { left, width } = this.tabBox(selected);
    indicator.style.inlineSize = `${width}px`;
    indicator.style.transform = `translateX(${left}px)`;
    indicator.classList.toggle('disabled', selected.disabled);
    if (!this.placed && width > 0) {
      this.placed = true;
      requestAnimationFrame(() => indicator.classList.remove('still'));
    }
  }

  /** Scrolls the list so the selected tab is in view (Line and Pill scroll sideways). */
  private revealSelected(smooth: boolean): void {
    const list = this.renderRoot?.querySelector<HTMLElement>('.scroller');
    const selected = this.tabs.find((t) => t.selected);
    if (!list || !selected || list.scrollWidth <= list.clientWidth) return;
    const { left, width } = this.tabBox(selected);
    const right = left + width;
    const to = this.revealTo(list, left, right);
    if (to !== null) list.scrollTo({ left: to, behavior: smooth ? 'smooth' : 'auto' });
  }

  /** Where to scroll so the box is fully in view, rounded outwards: the browser keeps scrollLeft whole, and a box at 513.16 against a clip at 514 (RTL) must not stay 0.84 px out (tabs-qa-39). */
  private revealTo(list: HTMLElement, left: number, right: number): number | null {
    if (left < list.scrollLeft) return Math.floor(left);
    if (right > list.scrollLeft + list.clientWidth) return Math.ceil(right - list.clientWidth);
    return null;
  }

  /**
   * Selects a tab. For a change the user made `ds-change` fires first and is cancellable: if a listener cancels it nothing changes (a framework that
   * owns `value`, as the React wrapper does, cancels it and sets `value` itself). It does not fire when `value` is set from code.
   */
  private select(tab: DsTab, byUser: boolean): void {
    if (tab.disabled) return;
    const changed = this.value !== tab.value;
    if (byUser && changed) {
      const proceed = this.dispatchEvent(new CustomEvent('ds-change', { detail: { value: tab.value }, bubbles: true, composed: true, cancelable: true }));
      if (!proceed) return;
    }
    this.value = tab.value;
    this.sync();
    this.revealSelected(true);
  }

  /** When focus leaves the tablist the one tab stop goes back to the selected tab, so Tab always returns to it (tabs-qa-8, manual activation). */
  private onFocusOut = (event: FocusEvent): void => {
    const to = event.relatedTarget;
    if (to instanceof Node && this.tabs.some((t) => t === to || t.contains(to))) return;
    const stop = this.tabs.find((t) => t.selected) ?? this.tabs[0];
    for (const t of this.tabs) t.setAttribute('tabindex', t === stop ? '0' : '-1');
  };

  private tabOf(event: Event): DsTab | null {
    const el = (event.target as Element | null)?.closest('ds-tab');
    return el instanceof DsTab && el.parentElement === this ? el : null;
  }

  private onClick = (event: MouseEvent): void => {
    const tab = this.tabOf(event);
    if (tab && !tab.disabled) this.select(tab, true);
  };

  private onKeydown = (event: KeyboardEvent): void => {
    const tab = this.tabOf(event);
    if (!tab || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    // with every tab disabled the arrows, Home and End still move over the disabled ones (tabs-qa-35)
    const enabled = this.enabledTabs.length ? this.enabledTabs : this.tabs;
    if (enabled.length === 0) return;
    const rtl = getComputedStyle(this).direction === 'rtl';
    let target: DsTab | undefined;
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowLeft': {
        // the neighbour in document order, a disabled tab included (R8: it stays focusable; it is never selected)
        const forward = (event.key === 'ArrowRight') !== rtl;
        const all = this.tabs;
        const from = all.indexOf(tab);
        target = all[(from + (forward ? 1 : -1) + all.length) % all.length];
        break;
      }
      case 'Home':
        target = enabled[0];
        break;
      case 'End':
        target = enabled[enabled.length - 1];
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (this.activation === 'manual') this.select(tab, true);
        return;
      default:
        return;
    }
    if (!target) return;
    event.preventDefault();
    // the roving tabindex follows focus, so the tab that has it is the one Tab returns to
    for (const t of this.tabs) t.setAttribute('tabindex', t === target ? '0' : '-1');
    target.focus();
    if (this.activation === 'automatic' && !target.disabled) this.select(target, true);
    else this.revealTab(target);
  };

  private revealTab(tab: DsTab): void {
    const list = this.renderRoot?.querySelector<HTMLElement>('.scroller');
    if (!list || list.scrollWidth <= list.clientWidth) return;
    const { left, width } = this.tabBox(tab);
    const right = left + width;
    const to = this.revealTo(list, left, right);
    if (to !== null) list.scrollLeft = to;
  }

  protected override render(): TemplateResult {
    return html`<div class="list" part="list" role="tablist" aria-label=${ifDefined(this.label || undefined)}>
        <div class="scroller">
          <span class="indicator" part="indicator" aria-hidden="true"></span>
          <slot name="tab" @slotchange=${this.sync}></slot>
        </div>
      </div>
      <slot @slotchange=${this.sync}></slot>`;
  }
}

if (!customElements.get(DsTabs.tagName)) {
  customElements.define(DsTabs.tagName, DsTabs);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-tabs': DsTabs;
  }
}
