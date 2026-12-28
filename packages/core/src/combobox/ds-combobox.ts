import { LitElement, css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { AriaRefs } from '../internal/aria-refs.js';
import type { DsListboxOption } from '../listbox-option/ds-listbox-option.js';
import '../listbox-option/ds-listbox-option.js';
import '../listbox/ds-listbox.js';
import '../listbox/ds-listbox-group.js';
import { isWebKit } from '../internal/webkit.js';

export type DsComboboxSize = 'md' | 'sm';
export type DsComboboxCloseReason = 'escape' | 'outside' | 'select' | 'tab' | 'trigger';

/** Type-ahead keeps the typed text this long between keys. */
const TYPEAHEAD_RESET = 500;
/** The space left between the popup and the viewport edge. */
const MARGIN = 8;
/** Page Up and Page Down move the active option by this many. */
const PAGE = 10;

const supportsAnchor = (): boolean =>
  typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('anchor-name', '--a') && CSS.supports('position-area', 'bottom');

/**
 * `<ds-combobox>` — the select-only combobox (WAI-ARIA APG): a trigger that opens a `<ds-listbox>` of `<ds-listbox-option>` rows to choose one value.
 * You cannot type to filter; typing jumps to the next option that starts with the typed text (type-ahead). The options are the host's own
 * `ds-listbox-option` (and `ds-listbox-group`) children. Renders the control only: the visible label, helper text and error message belong to
 * `ds-field`, like `ds-select`.
 * DOM focus stays on the combobox and never enters the popup: the active option is exposed with `aria-activedescendant` (ARIA element
 * reflection, which crosses the shadow boundary), and drawn with the hover fill plus an inset stroke. This is the one deliberate difference
 * from `ds-menu`, which moves focus into its rows (roving tabindex). With nothing selected the list opens with no active option, because
 * VoiceOver never speaks one that is made active on open; the first arrow key enters the list.
 * The popup is script-managed (`popover="manual"`), in the top layer, `spacing/inline/sm` below the trigger, at least as wide as the trigger, placed
 * with CSS anchor positioning (script fallback). It closes with a reason: `escape`, `outside`, `select`, `tab` or `trigger`. An outside click or a
 * blur closes without changing the value (a deviation from the APG example, which commits on blur); Tab commits the active option.
 * Generated from combobox.spec.json (0.1.0) · Figma 647:11741.
 *
 * @element ds-combobox
 *
 * @slot - `ds-listbox-option` and `ds-listbox-group`.
 *
 * @attr {'md'|'sm'} size - Trigger and row height. Default `md`.
 * @attr {string} value - The selected option's value. `''` shows the placeholder.
 * @attr {string} placeholder - Text shown until an option is chosen. Default `Choose an option`.
 * @attr {string} label - Accessible name when no `ds-field` label is wired. Not the visible placeholder.
 * @attr {string} name - Form field name.
 * @attr {boolean} disabled - `aria-disabled`; the control stays focusable and does not open (R8).
 * @attr {boolean} invalid - Draws the error border and sets `aria-invalid`. Set by `ds-field`.
 * @attr {boolean} preview - Reserves a preview area before the value, in the trigger and in every option. The selected option's `slot="preview"` content is mirrored into the trigger.
 * @attr {boolean} open - Whether the popup is showing. Reflects. Set it from code to show or hide the popup.
 * @attr {string} aria-label - Accessible name. Set by `ds-field`.
 *
 * @fires ds-change - `{ value }` when the user selects a different option.
 * @fires ds-open - When the popup opens.
 * @fires ds-close - `{ reason: 'escape' | 'outside' | 'select' | 'tab' | 'trigger' }` when it closes.
 *
 * @csspart trigger - The combobox control.
 * @csspart preview - The preview area in the trigger (aria-hidden).
 * @csspart value - The selected or placeholder text.
 * @csspart listbox - The popup surface.
 */
export class DsCombobox extends AriaRefs(LitElement, '.trigger') {
  static readonly tagName = 'ds-combobox';

  /** Set to `false` to always place the popup with script (the browser battery does, to check both). */
  static anchorPositioning = true;

  static formAssociated = true;

  static override styles = css`
    :host {
      /* Internal alias block (AGENTS.md R5, R10 · internal-alias-block.md). Tokens are unitless; calc() wraps them. */
      --_sz-sm: calc(var(--ds-size-component-sm, 32) * 1px);
      --_sz-md: calc(var(--ds-size-component-md, 40) * 1px);
      --_ico-sm: calc(var(--ds-size-icon-sm, 16) * 1px);
      --_ico-md: calc(var(--ds-size-icon-md, 20) * 1px);
      --_bw: calc(var(--ds-size-border-default, 1) * 1px);
      --_bw-focus: calc(var(--ds-size-border-focus, 3) * 1px);
      --_rad: calc(var(--ds-radius-control, 6) * 1px);
      --_pad-sm: calc(var(--ds-spacing-inline-md, 12) * 1px);
      --_pad-md: calc(var(--ds-spacing-inline-lg, 16) * 1px);
      --_gap-sm: calc(var(--ds-spacing-inline-xs, 4) * 1px);
      --_gap-md: calc(var(--ds-spacing-inline-sm, 8) * 1px);
      --_offset: calc(var(--ds-spacing-inline-sm, 8) * 1px);

      --_h: var(--_sz-md);
      --_pad: var(--_pad-md);
      --_gap: var(--_gap-md);
      --_ico: var(--_ico-md);
      /* typography/body/md — mirrors .ds-type-body-md in typography.css */
      --_fw: var(--ds-typography-weight-body-md);
      --_fs: calc(var(--ds-typography-size-body-md) / 16 * 1rem);
      --_lh: calc(var(--ds-typography-line-height-body-md) / 16 * 1rem);

      /* Like ds-select: fills its container's inline axis; a change of value never changes the width. */
      display: block;
      min-width: 0;
    }
    :host([hidden]) {
      display: none;
    }
    :host([size='sm']) {
      --_h: var(--_sz-sm);
      --_pad: var(--_pad-sm);
      --_gap: var(--_gap-sm);
      --_ico: var(--_ico-sm);
      /* typography/body/sm */
      --_fw: var(--ds-typography-weight-body-sm);
      --_fs: calc(var(--ds-typography-size-body-sm) / 16 * 1rem);
      --_lh: calc(var(--ds-typography-line-height-body-sm) / 16 * 1rem);
    }

    .control {
      position: relative;
      /* The popup anchors to this box. The name is scoped to this shadow tree, so every combobox can use the same one. */
      anchor-name: --ds-combobox-anchor;
    }

    .trigger {
      --_bg: var(--ds-select-background-default);
      --_bd: var(--ds-select-border-default);
      --_fg: var(--ds-select-foreground-placeholder);
      --_ic: var(--ds-select-icon-default);

      display: flex;
      align-items: center;
      gap: var(--_gap);
      box-sizing: border-box;
      inline-size: 100%;
      min-block-size: var(--_h); /* R10: on the inner element, never on :host */
      padding-block: 0;
      padding-inline: var(--_pad);
      border: var(--_bw) solid var(--_bd);
      border-radius: var(--_rad);
      background: var(--_bg);
      color: var(--_fg);
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--_fw);
      font-size: var(--_fs);
      line-height: var(--_lh);
      cursor: pointer;
      user-select: none;
      transition-property: border-color;
      transition-duration: var(--ds-duration-fast, 120ms);
      transition-timing-function: var(--ds-easing-standard, ease);
    }
    .trigger.is-filled {
      --_fg: var(--ds-select-foreground-value);
      --_bd: var(--ds-select-border-filled);
    }
    .trigger:hover {
      --_bd: var(--ds-select-border-hover);
    }
    .trigger[aria-invalid='true'] {
      --_bd: var(--ds-select-border-error);
    }
    .trigger:focus-visible:not([aria-invalid='true']),
    .trigger[aria-expanded='true']:not([aria-invalid='true']) {
      --_bd: var(--ds-select-border-focus);
    }
    /* Double ring (F13a): size/border/focus in color/action/primary/focus, outside the control with a gap of the same width. Keyboard focus
       and the open state draw it. It stays visible while disabled (R8: focus survives). */
    .trigger:focus-visible,
    .trigger[aria-expanded='true'] {
      outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus);
      outline-offset: var(--_bw-focus);
    }
    .trigger[aria-disabled='true'] {
      --_bg: var(--ds-select-background-disabled);
      --_bd: var(--ds-select-border-disabled);
      --_fg: var(--ds-select-foreground-disabled);
      --_ic: var(--ds-select-icon-disabled);
      cursor: not-allowed;
    }
    .preview {
      flex: none;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      inline-size: calc(var(--ds-combobox-preview-width, 36) * 1px);
      block-size: calc(var(--ds-combobox-preview-height, 12) * 1px);
    }
    .value {
      flex: 1 1 auto;
      min-inline-size: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .chevron {
      flex: none;
      /* centred under the Input's clear button: its gap plus half its box, less half the icon (the box padding is already there) */
      margin-inline-end: calc(var(--_gap) + calc(var(--ds-size-component-xs, 24) * 1px) / 2 - var(--_ico) / 2 - var(--_pad));
      inline-size: var(--_ico);
      block-size: var(--_ico);
      color: var(--_ic);
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .chevron svg {
      inline-size: 50%;
      block-size: 25%;
      transition: transform var(--ds-duration-fast, 120ms) var(--ds-easing-standard, ease);
    }
    .trigger[aria-expanded='true'] .chevron svg {
      transform: rotate(180deg);
    }

    /* The popup: ds-listbox in the top layer. Undo the browser's popover box, then place it. */
    .popup {
      position: fixed;
      inset: auto;
      left: 0;
      top: 0;
      margin: 0;
      display: none;
      min-inline-size: max(calc(var(--ds-listbox-min-width, 240) * 1px), var(--_trigw, 0px));
      max-inline-size: calc(100vw - 2 * ${MARGIN}px);
      max-block-size: min(calc(var(--ds-listbox-max-height, 360) * 1px), calc(100vh - 2 * ${MARGIN}px));
    }
    .popup:popover-open {
      display: flex;
      animation: ds-combobox-in var(--ds-duration-fast, 120ms) var(--ds-easing-standard, ease) both;
    }
    @keyframes ds-combobox-in {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .popup:popover-open {
        animation: none;
      }
      .chevron svg {
        transition: none;
      }
    }
    /* What the combobox says itself in Safari (see announce()): read, never seen. */
    .announce {
      position: absolute;
      inset-block-start: 0;
      inset-inline-start: 0;
      max-inline-size: 100%;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
      pointer-events: none;
    }
    .popup[data-anchored] {
      inset: auto;
      left: auto;
      top: auto;
      position-anchor: --ds-combobox-anchor;
      position-area: block-end span-inline-end;
      margin-block-start: var(--_offset);
      position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline;
    }

    @media (forced-colors: active) {
      .trigger {
        border-color: ButtonText;
        background: Field;
        color: FieldText;
      }
      .trigger[aria-disabled='true'] {
        color: GrayText;
        border-color: GrayText;
      }
      .trigger:focus-visible,
      .trigger[aria-expanded='true'] {
        outline-color: Highlight;
      }
    }
  `;

  @property({ reflect: true })
  size: DsComboboxSize = 'md';

  @property({ reflect: true })
  value = '';

  @property()
  placeholder = 'Choose an option';

  @property()
  label = '';

  @property()
  name = '';

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  invalid = false;

  @property({ type: Boolean, reflect: true })
  open = false;

  /** Reserves the preview area before the value (and in every option). Off by default: nothing changes. */
  @property({ type: Boolean, reflect: true })
  preview = false;

  /** Accessible name, mirrored onto the trigger (the host itself has no role). `ds-field` sets it; otherwise `label` names it. */
  @property({ attribute: 'aria-label' })
  override ariaLabel: string | null = null;

  /** Accessible description, mirrored onto the trigger. `ds-field` sets it to its message. */
  @property({ attribute: 'aria-description' })
  override ariaDescription: string | null = null;

  /** Bumped when the options change, so the trigger text follows. */
  @state()
  private optionsVersion = 0;

  private readonly formInternals = this.attachInternals();
  private active: DsListboxOption | null = null;
  private typed = '';
  private typedTimer?: ReturnType<typeof setTimeout>;
  private frame = 0;
  private shown = false;
  /** The option Safari was told last, so a key that lands where the pointer already was is still said. */
  private told: DsListboxOption | null = null;
  /** The popup has just opened: the active option is pointed at two frames later, when its accessibility node exists. */
  private settling = 0;
  private closeReason: DsComboboxCloseReason = 'select';
  private pendingActive: 'selected' | 'first' | 'last' | 'keep' = 'keep';

  private get trigger(): HTMLElement | null {
    return this.renderRoot?.querySelector<HTMLElement>('.trigger') ?? null;
  }
  private get popup(): HTMLElement | null {
    return this.renderRoot?.querySelector<HTMLElement>('.popup') ?? null;
  }

  /** Every option, in document order, including those inside groups. */
  get options(): DsListboxOption[] {
    return [...this.querySelectorAll<DsListboxOption>('ds-listbox-option')];
  }

  /** The selected option, if the value matches one. */
  get selectedOption(): DsListboxOption | null {
    return this.options.find((o) => o.selected) ?? null;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener('pointerdown', this.onOutside, true);
    window.addEventListener('resize', this.onViewport);
    window.addEventListener('scroll', this.onViewport, true);
    this.addEventListener('ds-activate', this.onActivate);
    this.addEventListener('focusout', this.onFocusout);
    // Moved while open: leaving the page closed the popup, so show it again.
    if (this.hasUpdated && this.open && this.shown) {
      this.shown = false;
      this.reconcile(true);
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('pointerdown', this.onOutside, true);
    window.removeEventListener('resize', this.onViewport);
    window.removeEventListener('scroll', this.onViewport, true);
    this.removeEventListener('ds-activate', this.onActivate);
    this.removeEventListener('focusout', this.onFocusout);
    clearTimeout(this.typedTimer);
    cancelAnimationFrame(this.frame);
    this.settle();
    this.clearAnnouncements();
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('value') || changed.has('size') || changed.has('preview')) this.syncOptions();
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    if (changed.has('value')) this.formInternals.setFormValue(this.value);
    if (changed.has('open') && (changed.get('open') !== undefined || this.open)) this.reconcile();
    this.syncActiveDescendant();
    this.syncPreview();
  }

  /** Copies the selected option's preview into the trigger: decoration only, so without ids and hidden from assistive technology. */
  private syncPreview(): void {
    const box = this.shadowRoot?.querySelector('.preview');
    if (!box) return;
    const sel = this.selectedOption;
    const copies = sel
      ? Array.from(sel.children)
          .filter((c) => c.getAttribute('slot') === 'preview')
          .map((c) => {
            const copy = c.cloneNode(true) as Element;
            copy.removeAttribute('slot');
            copy.removeAttribute('id');
            copy.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id'));
            return copy;
          })
      : [];
    box.replaceChildren(...copies);
  }

  // --- the options ------------------------------------------------------------------------------------------------------------

  /** Marks the option that matches `value` as selected and passes the size on. */
  private syncOptions(): void {
    for (const o of this.options) {
      o.size = this.size;
      o.preview = this.preview;
      o.selected = this.value !== '' && o.optionValue === this.value;
    }
  }

  private readonly onSlotChange = (): void => {
    this.syncOptions();
    if (this.active && !this.options.includes(this.active)) this.setActive(null);
    this.optionsVersion++;
  };

  /** The text the trigger shows: the selected option's label, or the placeholder. */
  private get displayText(): { text: string; filled: boolean } {
    void this.optionsVersion;
    const sel = this.selectedOption;
    return sel ? { text: sel.label, filled: true } : { text: this.placeholder, filled: false };
  }

  /** `say`: the move came from the keyboard, so Safari needs to be told (a pointer that passes over options says nothing). */
  private setActive(option: DsListboxOption | null, scroll = true, say = false): void {
    if (this.active === option) {
      if (say && this.shown && option && option !== this.told) this.announce('assertive', option);
      return;
    }
    this.active?.removeAttribute('active');
    this.active = option;
    if (say) this.settle();
    option?.setAttribute('active', '');
    if (option && scroll) option.scrollIntoView({ block: 'nearest' });
    this.syncActiveDescendant();
    if (!option) this.clearAnnouncements();
    else if (say && this.shown) this.announce('assertive', option);
  }

  /**
   * Safari with VoiceOver exposes the active option but does not speak it (heard on macOS 27, 2026-12-24), so on WebKit the combobox says its
   * label through a live region of its own: politely for the option active on open, so "expanded" is still heard, and at once for a move. Only
   * the label: the kit ships no translated words. A new node each time, so two options with the same label are both spoken.
   */
  private announce(how: 'polite' | 'assertive', option: DsListboxOption): void {
    if (!isWebKit()) return;
    this.clearAnnouncements();
    this.told = option;
    const said = document.createElement('span');
    said.textContent = option.label;
    this.renderRoot.querySelector(`.announce[aria-live='${how}']`)?.append(said);
  }

  private clearAnnouncements(): void {
    this.told = null;
    this.renderRoot?.querySelectorAll('.announce').forEach((region) => region.replaceChildren());
  }

  /** aria-activedescendant through element reflection: the option lives in the light DOM, the trigger in this shadow root. */
  private syncActiveDescendant(): void {
    const t = this.trigger as (HTMLElement & { ariaActiveDescendantElement?: Element | null }) | null;
    if (!t || !('ariaActiveDescendantElement' in Element.prototype)) return;
    t.ariaActiveDescendantElement = this.open && this.active && !this.settling ? this.active : null;
  }

  private settle(): void {
    cancelAnimationFrame(this.settling);
    this.settling = 0;
  }

  // --- opening and closing ----------------------------------------------------------------------------------------------------

  /** Opens the popup. `at` picks the option that starts active; with nothing selected, `selected` starts with none, and the first arrow key enters the list. */
  show(at: 'selected' | 'first' | 'last' | 'keep' = 'selected'): void {
    if (this.disabled) return;
    this.pendingActive = at;
    this.open = true;
  }

  /** Closes the popup. Focus never left the trigger, so there is nothing to return. */
  hide(reason: DsComboboxCloseReason = 'select'): void {
    this.closeReason = reason;
    this.open = false;
  }

  /** `again`: the popup is only put back after a move in the page, so it has not opened anew. */
  private reconcile(again = false): void {
    const popup = this.popup;
    const trigger = this.trigger;
    if (!popup || !trigger) return;
    if (this.open && !this.shown) {
      this.shown = true;
      this.syncOptions();
      popup.style.setProperty('--_trigw', `${this.renderRoot.querySelector('.control')!.getBoundingClientRect().width}px`);
      const anchored = DsCombobox.anchorPositioning && supportsAnchor();
      popup.toggleAttribute('data-anchored', anchored);
      if (!anchored) {
        popup.style.left = '0px';
        popup.style.top = '0px';
      } else {
        popup.style.removeProperty('left');
        popup.style.removeProperty('top');
      }
      if (typeof popup.showPopover === 'function') popup.showPopover();
      else popup.setAttribute('data-open', '');
      if (!anchored) this.place();
      if (!again) this.dispatchEvent(new CustomEvent('ds-open', { bubbles: true, composed: true }));
      const opts = this.options;
      const first = opts.find((o) => !o.disabled) ?? opts[0];
      const target =
        this.pendingActive === 'last'
          ? opts[opts.length - 1]
          : this.pendingActive === 'first'
            ? first
            : this.pendingActive === 'keep'
              ? (this.active ?? this.selectedOption)
              : this.selectedOption;
      this.settling = requestAnimationFrame(() => {
        this.settling = requestAnimationFrame(() => {
          this.settling = 0;
          this.syncActiveDescendant();
        });
      });
      this.setActive(target ?? null);
      // Opened from code without focus is a display state: nothing is said.
      if (target && this.shadowRoot?.activeElement === trigger) this.announce('polite', target);
      this.pendingActive = 'keep';
    } else if (!this.open && this.shown) {
      this.shown = false;
      this.settle();
      this.setActive(null);
      this.clearAnnouncements();
      try {
        if (typeof popup.hidePopover === 'function') popup.hidePopover();
        else popup.removeAttribute('data-open');
      } catch {
        /* already hidden */
      }
      this.dispatchEvent(new CustomEvent('ds-close', { detail: { reason: this.closeReason }, bubbles: true, composed: true }));
    }
  }

  // --- choosing ---------------------------------------------------------------------------------------------------------------

  /** Selects an option. A disabled option cannot be selected. Fires `ds-change` when the value changes. */
  private commit(option: DsListboxOption | null): boolean {
    if (!option || option.disabled) return false;
    const next = option.optionValue;
    if (next === this.value) return true;
    this.value = next;
    this.syncOptions();
    this.dispatchEvent(new CustomEvent('ds-change', { detail: { value: next }, bubbles: true, composed: true }));
    return true;
  }

  private readonly onActivate = (e: Event): void => {
    const opt = e.target as DsListboxOption;
    if (!this.open || !opt?.matches?.('ds-listbox-option')) return;
    if (this.commit(opt)) this.hide('select');
  };

  // --- the trigger ------------------------------------------------------------------------------------------------------------

  private readonly onTriggerClick = (): void => {
    if (this.disabled) return;
    if (this.open) this.hide('trigger');
    else this.show('selected');
  };

  private move(delta: number | 'first' | 'last'): void {
    const opts = this.options;
    if (!opts.length) return;
    const i = this.active ? opts.indexOf(this.active) : -1;
    let next: number;
    if (delta === 'first') next = 0;
    else if (delta === 'last') next = opts.length - 1;
    else next = Math.min(opts.length - 1, Math.max(0, i < 0 ? (delta > 0 ? 0 : opts.length - 1) : i + delta));
    this.setActive(opts[next]!, true, true);
  }

  private readonly onKeydown = (e: KeyboardEvent): void => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const key = e.key;
    const printable = key.length === 1 && key !== ' ';
    if (!this.open) {
      if (this.disabled) return;
      if (key === 'Enter' || key === ' ' || key === 'ArrowDown') {
        e.preventDefault();
        this.show('selected');
      } else if (key === 'ArrowUp') {
        e.preventDefault();
        this.show('selected');
      } else if (key === 'Home') {
        e.preventDefault();
        this.show('first');
      } else if (key === 'End') {
        e.preventDefault();
        this.show('last');
      } else if (printable) {
        e.preventDefault();
        this.show('keep');
        this.typeahead(key);
      }
      return;
    }
    switch (key) {
      case 'Escape':
        e.preventDefault();
        e.stopPropagation();
        this.hide('escape');
        return;
      case 'Tab':
        // Commit the active option, close and let the browser's Tab move on.
        this.commit(this.active);
        this.hide('tab');
        return;
      case 'ArrowDown':
        e.preventDefault();
        this.move(1);
        return;
      case 'ArrowUp':
        e.preventDefault();
        this.move(-1);
        return;
      case 'Home':
        e.preventDefault();
        this.move('first');
        return;
      case 'End':
        e.preventDefault();
        this.move('last');
        return;
      case 'PageDown':
        e.preventDefault();
        this.move(PAGE);
        return;
      case 'PageUp':
        e.preventDefault();
        this.move(-PAGE);
        return;
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (this.commit(this.active)) this.hide('select');
        return;
      default:
        if (printable) {
          e.preventDefault();
          this.typeahead(key);
        }
    }
  };

  /** Type-ahead: the next enabled option (after the active one) whose text starts with what has been typed. Disabled options are skipped. */
  private typeahead(char: string): void {
    clearTimeout(this.typedTimer);
    this.typed += char.toLowerCase();
    this.typedTimer = setTimeout(() => (this.typed = ''), TYPEAHEAD_RESET);
    const opts = this.options;
    const at = this.active ? opts.indexOf(this.active) : -1;
    // A repeated single letter cycles through the options that start with it.
    const repeated = this.typed.length > 1 && [...this.typed].every((c) => c === this.typed[0]);
    const needle = repeated ? this.typed[0]! : this.typed;
    const skip = repeated || this.typed.length === 1 ? 1 : 0;
    const order = [...opts.slice(at + skip), ...opts.slice(0, at + skip)];
    let hit = order.find((o) => !o.disabled && o.label.toLowerCase().startsWith(needle));
    if (!hit && needle.length > 1) {
      // Nothing starts with the whole string: start over with the last key.
      this.typed = char.toLowerCase();
      hit = [...opts.slice(at + 1), ...opts.slice(0, at + 1)].find((o) => !o.disabled && o.label.toLowerCase().startsWith(this.typed));
    }
    if (hit) this.setActive(hit, true, true);
  }

  // --- the popup: pointer, dismissal and placement ----------------------------------------------------------------------------

  /** A press inside the popup must not move focus off the combobox. */
  private readonly onPopupPointerdown = (e: Event): void => e.preventDefault();

  private readonly onPopupPointermove = (e: Event): void => {
    const opt = (e.target as Element | null)?.closest?.('ds-listbox-option') as DsListboxOption | null;
    if (opt && this.options.includes(opt) && opt !== this.active) this.setActive(opt, false);
  };

  private readonly onOutside = (e: Event): void => {
    if (!this.open) return;
    if (e.composedPath().includes(this)) return;
    this.hide('outside');
  };

  /** Focus left the combobox (a programmatic blur, say): close without changing the value. */
  private readonly onFocusout = (e: FocusEvent): void => {
    if (!this.open) return;
    const to = e.relatedTarget as Node | null;
    if (to && (this.contains(to) || this.renderRoot.contains(to))) return;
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
    const control = this.renderRoot.querySelector('.control');
    if (!popup || !control) return;
    const t = control.getBoundingClientRect();
    const m = popup.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const vh = document.documentElement.clientHeight;
    const gap = Number.parseFloat(getComputedStyle(this).getPropertyValue('--_offset')) || 8;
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
    const { text, filled } = this.displayText;
    const name = this.ariaLabel || this.label || undefined;
    return html`
      <div class="control">
        <div
          class="trigger ${filled ? 'is-filled' : ''}"
          part="trigger"
          id="trigger"
          role="combobox"
          tabindex="0"
          aria-haspopup="listbox"
          aria-expanded=${String(this.open)}
          aria-controls="popup"
          aria-disabled=${ifDefined(this.disabled ? 'true' : undefined)}
          aria-invalid=${ifDefined(this.invalid ? 'true' : undefined)}
          aria-label=${ifDefined(name)}
          aria-description=${ifDefined(this.ariaDescription || undefined)}
          @click=${this.onTriggerClick}
          @keydown=${this.onKeydown}
        >
          ${this.preview ? html`<span class="preview" part="preview" aria-hidden="true"></span>` : nothing}
          <span class="value" part="value">${text}</span>
          <span class="chevron" aria-hidden="true">
            <svg viewBox="0 0 10 5" fill="none" stroke="currentColor" stroke-width="1.67" stroke-linecap="round" stroke-linejoin="round"><path d="M1 1l4 3 4-3" /></svg>
          </span>
        </div>
        <ds-listbox
          class="popup"
          part="listbox"
          id="popup"
          popover="manual"
          size=${this.size}
          aria-labelledby=${name ? nothing : 'trigger'}
          aria-label=${ifDefined(name)}
          @pointerdown=${this.onPopupPointerdown}
          @pointermove=${this.onPopupPointermove}
        >
          <slot @slotchange=${this.onSlotChange}></slot>
        </ds-listbox>
        <span class="announce" aria-live="polite"></span>
        <span class="announce" aria-live="assertive"></span>
      </div>
    `;
  }
}

if (!customElements.get(DsCombobox.tagName)) {
  customElements.define(DsCombobox.tagName, DsCombobox);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-combobox': DsCombobox;
  }
}
