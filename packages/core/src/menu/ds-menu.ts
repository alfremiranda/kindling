import { LitElement, css, html, type PropertyValues, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { isWebKit } from '../internal/webkit.js';
import type { DsMenuItem } from '../menu-item/ds-menu-item.js';
import '../menu-item/ds-menu-item.js';
import './ds-menu-group.js';

export type DsMenuSize = 'md' | 'sm';
export type DsMenuCloseReason = 'escape' | 'outside' | 'select' | 'tab' | 'trigger';

/** Typeahead keeps the typed text this long between keys. */
const TYPEAHEAD_RESET = 500;
/** The space left between the menu and the viewport edge. */
const MARGIN = 8;

const supportsAnchor = (): boolean =>
  typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('anchor-name', '--a') && CSS.supports('position-area', 'bottom');

/**
 * `<ds-menu>` — a popover list of actions opened from a trigger (the WAI-ARIA Menu Button pattern). The trigger is a button in the `trigger`
 * slot; the rows are `<ds-menu-item>` (inside optional `<ds-menu-group>`s and `<ds-divider>`s) in the default slot. The popup is `role="menu"`
 * in the top layer, sits below the trigger aligned to its start edge, flips above or to the other edge when there is no room, and closes on
 * Escape (focus returns to the trigger), on a click outside, on Tab, and after an action row (checkbox and radio rows keep it open).
 * Focus moves into the rows with a roving tabindex: Arrow Down and Up wrap, Home and End jump, typing a letter goes to the next row that starts
 * with it.
 * The host is `display: inline-block` and refuses to stretch (`block-size` and `inline-size: fit-content`), because the popup anchors to the host's box.
 * Generated from menu.spec.json (0.1.0) · Figma 597:11980.
 *
 * @element ds-menu
 *
 * @attr {'md'|'sm'} size - Row height for every row. Default `md`.
 * @attr {boolean} open - Whether the menu is showing. Reflects. Set it from code to open or close the menu.
 *
 * @slot trigger - A native button (or a `ds-button`). The menu sets `aria-haspopup="menu"` and `aria-expanded` on it.
 * @slot - `ds-menu-item`, `ds-menu-group` and `ds-divider`.
 *
 * @csspart menu - The popup surface.
 *
 * @fires ds-open - When the menu opens.
 * @fires ds-close - `{ reason: 'escape' | 'outside' | 'select' | 'tab' | 'trigger' }` when it closes.
 */
export class DsMenu extends LitElement {
  static readonly tagName = 'ds-menu';

  /** Set to `false` to always place the popup with script (the browser battery does, to check both). */
  static anchorPositioning = true;

  static override styles = css`
    :host {
      display: inline-block;
      /* Never stretch: a flex or grid parent would otherwise make the host as tall or wide as its row, and the popup anchors to the host.
         An explicit size switches off align-items: stretch while the parent's own alignment (start, end, center) still places the host. */
      block-size: fit-content;
      inline-size: fit-content;
      /* The host hugs the trigger, so its box is the trigger's box. The name is scoped to this shadow tree, so every menu can use the same one;
         it sits on the host because an anchor name in the page's tree is not visible to the popup inside the shadow tree. */
      anchor-name: --ds-menu-anchor;
    }
    :host([hidden]) {
      display: none;
    }

    .menu {
      /* Internal alias block (AGENTS.md R5). Tokens are unitless; calc() wraps them. */
      --_pad: calc(var(--ds-menu-padding, 4) * 1px);
      --_gap: calc(var(--ds-menu-gap, 2) * 1px);
      --_rad: calc(var(--ds-menu-radius, 12) * 1px);
      --_bw: calc(var(--ds-size-border-default, 1) * 1px);
      --_minw: calc(var(--ds-menu-min-width, 240) * 1px);

      /* undo the browser's popover box */
      position: fixed;
      inset: auto;
      left: 0;
      top: 0;
      margin: 0;
      display: none;
      flex-direction: column;
      gap: var(--_gap);
      box-sizing: border-box;
      min-inline-size: var(--_minw);
      max-inline-size: calc(100vw - 2 * ${MARGIN}px);
      max-block-size: calc(100vh - 2 * ${MARGIN}px);
      overflow: clip auto;
      padding: var(--_pad);
      border: var(--_bw) solid var(--ds-menu-border);
      border-radius: var(--_rad);
      background: var(--ds-menu-background);
      color: var(--ds-menu-item-foreground-default);
      box-shadow: var(--ds-elevation-3);
      outline: none;
    }
    .menu:popover-open {
      display: flex;
      animation: ds-menu-in var(--ds-duration-fast, 120ms) var(--ds-easing-standard, ease) both;
    }
    @keyframes ds-menu-in {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .menu:popover-open {
        animation: none;
      }
    }

    /* CSS anchor positioning: below the trigger, aligned to its start edge; flips when there is no room. Without it the script sets left and
       top (see place()). */
    .menu[data-anchored] {
      inset: auto;
      left: auto;
      top: auto;
      position-anchor: --ds-menu-anchor;
      position-area: block-end span-inline-end;
      margin-block-start: var(--_gap);
      position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline;
    }

    @media (forced-colors: active) {
      .menu {
        border-color: CanvasText;
        background: Canvas;
        box-shadow: none;
      }
    }
  `;

  @property({ reflect: true })
  size: DsMenuSize = 'md';

  @property({ type: Boolean, reflect: true })
  open = false;

  private trigger: HTMLElement | null = null;
  private typed = '';
  private typedTimer?: ReturnType<typeof setTimeout>;
  private frame = 0;

  private get popup(): HTMLElement | null {
    return this.renderRoot?.querySelector<HTMLElement>('.menu') ?? null;
  }

  /** Every row, in document order, including those inside groups. */
  get items(): DsMenuItem[] {
    return [...this.querySelectorAll<DsMenuItem>('ds-menu-item')];
  }

  override connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener('pointerdown', this.onOutside, true);
    window.addEventListener('resize', this.onViewport);
    window.addEventListener('scroll', this.onViewport, true);
    this.addEventListener('ds-activate', this.onActivate);
    this.addEventListener('focusin', this.onRowFocus);
    if (!this.hasUpdated) return;
    // Moved in the page: leaving let go of the trigger, and slotchange does not fire on the way back. The browser also hid the popup.
    this.onTriggerSlot();
    if (this.open) this.reconcile(true);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('pointerdown', this.onOutside, true);
    window.removeEventListener('resize', this.onViewport);
    window.removeEventListener('scroll', this.onViewport, true);
    this.removeEventListener('ds-activate', this.onActivate);
    this.removeEventListener('focusin', this.onRowFocus);
    this.unwireTrigger();
    clearTimeout(this.typedTimer);
    this.typed = '';
    cancelAnimationFrame(this.frame);
  }

  protected override firstUpdated(): void {
    this.onTriggerSlot();
    this.syncItems();
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('size')) this.syncItems();
    if (changed.has('open') && changed.get('open') !== undefined) this.reconcile();
    else if (changed.has('open') && this.open) this.reconcile();
  }

  // --- opening and closing ----------------------------------------------------------------------------------------------------

  /** Opens the menu and moves focus to a row. Already open (from code, say), it only moves the focus. */
  show(focus: 'first' | 'last' | 'none' = 'first'): void {
    this.open = true;
    this.pendingFocus = focus;
    if (!this.shown || !this.isConnected) return;
    this.closeReason = 'select';
    if (focus !== 'none') this.focusRow(focus);
    this.pendingFocus = 'none';
  }

  /** Closes the menu. Focus goes back to the trigger unless it was a click outside. */
  hide(reason: DsMenuCloseReason = 'select'): void {
    this.closeReason = reason;
    this.open = false;
  }

  /** Opened from code (the `open` attribute or property) means a display state: focus stays where it is. `show()` asks for a row. */
  private pendingFocus: 'first' | 'last' | 'none' = 'none';
  private closeReason: DsMenuCloseReason = 'select';
  private shown = false;
  /** Focus has been in the menu since it opened. Moving the menu in the page drops it, so it is given back when nothing else has taken it. */
  private tookFocus = false;

  /** Brings the popup in line with `open`. `moved`: the menu was put elsewhere in the page while open, so it is shown again with no new `ds-open`. */
  private reconcile(moved = false): void {
    const popup = this.popup;
    if (!popup) return;
    // Out of the page there is nothing to show; connectedCallback asks again.
    if (this.open && !this.isConnected) return;
    if (this.open && (!this.shown || moved)) {
      const again = this.shown;
      if (!again) {
        this.tookFocus = false;
        this.closeReason = 'select'; // each close stands on its own: `open = false` never repeats the reason of the one before
      }
      this.shown = true;
      this.syncItems();
      const anchored = DsMenu.anchorPositioning && supportsAnchor() && !!this.trigger;
      popup.toggleAttribute('data-anchored', anchored);
      if (!anchored) {
        popup.style.left = '0px';
        popup.style.top = '0px';
      } else {
        popup.style.removeProperty('left');
        popup.style.removeProperty('top');
      }
      if (again) this.hidePopup(popup);
      if (isWebKit()) this.reinsert(popup);
      if (typeof popup.showPopover === 'function') popup.showPopover();
      else popup.setAttribute('data-open', '');
      this.setExpanded(true);
      if (!anchored) this.place();
      if (!again) this.dispatchEvent(new CustomEvent('ds-open', { bubbles: true, composed: true }));
      // Put back in the page, the menu never takes focus from what the person is using now. Still pending while shown: a `ds-open` handler moved it.
      const pending = this.pendingFocus;
      const free = !moved || this.focusIsFree() || (pending !== 'none' && !!this.trigger?.matches(':focus-within'));
      const current = again && this.tookFocus ? this.items.find((r) => r.getAttribute('tabindex') === '0') : undefined;
      if (free && current) this.focusItem(current);
      else if (free && (pending !== 'none' || (again && this.tookFocus))) this.focusRow(pending);
      this.pendingFocus = 'none';
    } else if (!this.open && this.shown) {
      this.shown = false;
      this.pendingFocus = 'none';
      const popup = this.popup!;
      // Moved in the same moment it closes (a "Move up" row that sorts the list), the menu has already lost the focus it had.
      const hadFocus = this.contains(this.deepActive()) || popup.contains(this.deepActive()) || (this.tookFocus && this.focusIsFree());
      this.hidePopup(popup);
      this.setExpanded(false);
      // Back to the trigger after Escape, an action and Tab (so the browser's Tab moves on from there). Not after a click elsewhere.
      if (this.closeReason !== 'outside' && (hadFocus || this.closeReason === 'tab')) this.trigger?.focus({ preventScroll: true });
      this.dispatchEvent(new CustomEvent('ds-close', { detail: { reason: this.closeReason }, bubbles: true, composed: true }));
    }
  }

  /** Focus on the first or last enabled row. With every row disabled it goes to the menu itself (tabindex -1), so it is not lost. */
  private focusRow(which: 'first' | 'last' | 'none'): void {
    const enabled = this.items.filter((r) => !r.disabled);
    const target = which === 'last' ? enabled[enabled.length - 1] : enabled[0];
    if (target) this.focusItem(target);
    else {
      this.tookFocus = true;
      this.popup?.focus({ preventScroll: true });
    }
  }

  private hidePopup(popup: HTMLElement): void {
    if (typeof popup.hidePopover === 'function') {
      try {
        popup.hidePopover();
      } catch {
        /* already hidden */
      }
    } else popup.removeAttribute('data-open');
  }

  /**
   * VoiceOver in Safari stays silent on the rows of a menu that was already in the page when it is shown: focus moves, nothing is said. Put in
   * again just before it is shown, every row is read with its position (heard 2026-12-24, Safari 27). The rows are light DOM and do not move.
   */
  private reinsert(popup: HTMLElement): void {
    const root = popup.parentNode;
    const next = popup.nextSibling;
    popup.remove();
    root?.insertBefore(popup, next);
  }

  /** Nothing in the page has focus. */
  private focusIsFree(): boolean {
    return !document.activeElement || document.activeElement === document.body;
  }

  private deepActive(): Element | null {
    let el: Element | null = document.activeElement;
    while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
    return el;
  }

  // --- the trigger ------------------------------------------------------------------------------------------------------------

  private readonly onTriggerSlot = (): void => {
    const slot = this.renderRoot.querySelector<HTMLSlotElement>('slot[name="trigger"]');
    const next = (slot?.assignedElements({ flatten: true })[0] as HTMLElement | undefined) ?? null;
    if (next === this.trigger) return;
    this.unwireTrigger();
    this.trigger = next;
    if (!next) return;
    this.warnTrigger(next);
    next.setAttribute('aria-haspopup', 'menu');
    next.setAttribute('aria-expanded', String(this.open));
    next.addEventListener('click', this.onTriggerClick);
    next.addEventListener('keydown', this.onTriggerKeydown);
    this.nameMenu();
  };

  private warnedTrigger = false;

  /** Dev-mode hint: the trigger must be a native button or a ds-button (a div would not be keyboard operable). */
  private warnTrigger(el: HTMLElement): void {
    if (this.warnedTrigger || typeof console === 'undefined') return;
    const tag = el.localName;
    if (tag === 'button' || tag === 'ds-button') return;
    this.warnedTrigger = true;
    console.warn(`<ds-menu>: the trigger slot takes a native <button> or a <ds-button>, not <${tag}>. Other elements are not keyboard operable by default.`);
  }

  private unwireTrigger(): void {
    const t = this.trigger;
    if (!t) return;
    t.removeEventListener('click', this.onTriggerClick);
    t.removeEventListener('keydown', this.onTriggerKeydown);
    t.removeAttribute('aria-haspopup');
    t.removeAttribute('aria-expanded');
    // A ds-* trigger keeps its native button in a shadow root: the menu set the state there too, so it clears it there.
    const inner = t.shadowRoot?.querySelector('button');
    inner?.removeAttribute('aria-haspopup');
    inner?.removeAttribute('aria-expanded');
    this.trigger = null;
  }

  private setExpanded(value: boolean): void {
    this.trigger?.setAttribute('aria-expanded', String(value));
    // A ds-* trigger keeps its native button in a shadow root: the state goes there too.
    const inner = this.trigger?.shadowRoot?.querySelector('button');
    inner?.setAttribute('aria-expanded', String(value));
    inner?.setAttribute('aria-haspopup', 'menu');
  }

  /** The menu is named by its trigger (aria-labelledby, through element reflection across the shadow boundary). */
  private nameMenu(): void {
    const popup = this.popup;
    if (!popup || !this.trigger) return;
    const reflected = popup as HTMLElement & { ariaLabelledByElements?: ReadonlyArray<Element> | null };
    if ('ariaLabelledByElements' in Element.prototype) reflected.ariaLabelledByElements = [this.trigger];
    else {
      const text = (this.trigger.textContent ?? '').replace(/\s+/g, ' ').trim();
      if (text && !popup.hasAttribute('aria-label')) popup.setAttribute('aria-label', text);
    }
  }

  private readonly onTriggerClick = (): void => {
    if (this.open) this.hide('trigger');
    else this.show('first');
  };

  private readonly onTriggerKeydown = (e: Event): void => {
    const key = (e as KeyboardEvent).key;
    if (key === 'ArrowDown') {
      e.preventDefault();
      this.show('first');
    } else if (key === 'ArrowUp') {
      e.preventDefault();
      this.show('last');
    }
  };

  // --- the rows ---------------------------------------------------------------------------------------------------------------

  /** Passes the size on, and sets the indicator gutter on action rows when any row is checkable (so labels line up). */
  private syncItems(): void {
    const rows = this.items;
    const checkable = rows.some((r) => r.type === 'checkbox' || r.type === 'radio');
    for (const row of rows) {
      row.size = this.size;
      row.reserveIndicatorSpace = checkable && row.type !== 'checkbox' && row.type !== 'radio';
    }
  }

  protected readonly onSlotChange = (): void => {
    this.syncItems();
  };

  private focusItem(item: DsMenuItem): void {
    this.rove(item);
    item.focus({ preventScroll: false });
  }

  /** `item` is the row focus is on: the only one with `tabindex="0"`, and where focus goes back to after a move. */
  private rove(item: DsMenuItem): void {
    this.tookFocus = true;
    for (const row of this.items) row.setAttribute('tabindex', row === item ? '0' : '-1');
  }

  /** A mouse click focuses a row without asking the menu. */
  private readonly onRowFocus = (e: Event): void => {
    const row = this.items.find((r) => r === e.target && r.closest('ds-menu') === this); // a menu inside this one keeps its own row
    if (this.open && row) this.rove(row);
  };

  private readonly onActivate = (e: Event): void => {
    const row = e.target as DsMenuItem;
    if (!this.open || !row?.matches?.('ds-menu-item')) return;
    // Action rows close the menu; checkbox and radio rows keep it open (APG allows either; ruled 2026-12-21).
    if (row.type === 'action' || row.type === 'danger') this.hide('select');
  };

  private readonly onMenuKeydown = (e: KeyboardEvent): void => {
    const rows = this.items;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      this.hide('escape');
      return;
    }
    if (e.key === 'Tab') {
      // Close with focus back on the trigger; the browser's own Tab then moves on from there.
      this.hide('tab');
      return;
    }
    if (rows.length === 0) return;
    const active = rows.findIndex((r) => r === this.deepActive() || r.contains(this.deepActive()));
    const go = (i: number): void => {
      e.preventDefault();
      this.focusItem(rows[(i + rows.length) % rows.length]!);
    };
    if (e.key === 'ArrowDown') go(active + 1);
    else if (e.key === 'ArrowUp') go(active < 0 ? rows.length - 1 : active - 1);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(rows.length - 1);
    else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && e.key !== ' ') {
      e.preventDefault();
      this.typeahead(e.key, rows, active);
    }
  };

  /** Typeahead: the next enabled row (after the current one) whose text starts with what has been typed. Disabled rows are skipped. */
  private typeahead(char: string, rows: DsMenuItem[], active: number): void {
    clearTimeout(this.typedTimer);
    this.typed += char.toLowerCase();
    this.typedTimer = setTimeout(() => (this.typed = ''), TYPEAHEAD_RESET);
    // A repeated single letter cycles through the rows that start with it.
    const repeated = this.typed.length > 1 && [...this.typed].every((c) => c === this.typed[0]);
    const needle = repeated ? this.typed[0]! : this.typed;
    const order = [...rows.slice(active + (repeated || this.typed.length === 1 ? 1 : 0)), ...rows.slice(0, active + (repeated || this.typed.length === 1 ? 1 : 0))];
    const hit = order.find((r) => !r.disabled && r.label.toLowerCase().startsWith(needle));
    if (hit) this.focusItem(hit);
  }

  // --- dismissing and placing -------------------------------------------------------------------------------------------------

  private readonly onOutside = (e: Event): void => {
    if (!this.open) return;
    if (e.composedPath().includes(this)) return;
    this.hide('outside');
  };

  private readonly onViewport = (): void => {
    if (!this.open) return;
    if (this.popup?.hasAttribute('data-anchored')) return;
    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(() => this.place());
  };

  /** The script fallback: below the trigger aligned to its start edge; above when there is no room below; the other edge when it would overflow. */
  private place(): void {
    const popup = this.popup;
    const trigger = this.trigger;
    if (!popup || !trigger) return;
    const t = trigger.getBoundingClientRect();
    const m = popup.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const vh = document.documentElement.clientHeight;
    const gap = Number.parseFloat(getComputedStyle(popup).getPropertyValue('--_gap')) || 2;
    const rtl = getComputedStyle(this).direction === 'rtl';
    let top = t.bottom + gap;
    if (top + m.height > vh - MARGIN && t.top - gap - m.height >= MARGIN) top = t.top - gap - m.height;
    let left = rtl ? t.right - m.width : t.left;
    if (left + m.width > vw - MARGIN) left = t.right - m.width;
    if (left < MARGIN) left = Math.min(t.left, vw - MARGIN - m.width);
    popup.style.left = `${Math.max(MARGIN, left)}px`;
    popup.style.top = `${Math.max(MARGIN, top)}px`;
  }

  protected override render(): TemplateResult {
    return html`
      <slot name="trigger" @slotchange=${this.onTriggerSlot}></slot>
      <div class="menu" part="menu" role="menu" popover="manual" tabindex="-1" @keydown=${this.onMenuKeydown}>
        <slot @slotchange=${this.onSlotChange}></slot>
      </div>
    `;
  }
}

if (!customElements.get(DsMenu.tagName)) {
  customElements.define(DsMenu.tagName, DsMenu);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-menu': DsMenu;
  }
}
