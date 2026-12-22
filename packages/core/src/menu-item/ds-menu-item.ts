import { LitElement, css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';

export type DsMenuItemType = 'action' | 'danger' | 'checkbox' | 'radio';
export type DsMenuItemSize = 'md' | 'sm';

export interface DsActivateDetail {
  value: string;
  /** Checkbox and radio rows only: the state after the activation. */
  checked?: boolean;
}

const ROLES: Record<DsMenuItemType, string> = { action: 'menuitem', danger: 'menuitem', checkbox: 'menuitemcheckbox', radio: 'menuitemradio' };

/**
 * `<ds-menu-item>` — one row of a `<ds-menu>`. The label is the default slot. The role (`menuitem`, `menuitemcheckbox` or `menuitemradio`),
 * `aria-checked` and `aria-disabled` live on the host through ElementInternals; the roving tabindex is kept by the menu. Enter and Space (and a
 * click) activate it: a checkbox toggles, a radio selects and clears the other radios of its group, and every activation fires `ds-activate`.
 * A disabled row keeps its focus and blocks activation (R8). Focus is the hover fill plus an inset stroke, so nothing shifts and the menu's
 * clip never cuts it.
 * Generated from menu-item.spec.json (0.1.0) · Figma 597:792.
 *
 * @element ds-menu-item
 *
 * @attr {'action'|'danger'|'checkbox'|'radio'} type - Default `action`. Sets the role.
 * @attr {'md'|'sm'} size - Row height. Default `md`; the menu sets it on its rows.
 * @attr {string} value - What `ds-activate` reports. Defaults to the label text.
 * @attr {string} shortcut - A visual hint such as `⌘D`. It does not register a key binding.
 * @attr {boolean} show-shortcut - Shows the shortcut hint. Default false.
 * @attr {boolean} checked - Checkbox and radio only. Reflects.
 * @attr {boolean} disabled - `aria-disabled`; stays focusable, blocks activation.
 * @attr {boolean} reserve-indicator-space - Action and danger rows keep the indicator gutter so labels line up with checkable rows. The menu sets it.
 *
 * @slot - The label. One short line.
 *
 * @csspart indicator - The check or dot slot (aria-hidden).
 * @csspart label - The label.
 * @csspart shortcut - The shortcut hint.
 *
 * @fires ds-activate - `{ value, checked? }` when the row is activated.
 */
export class DsMenuItem extends LitElement {
  static readonly tagName = 'ds-menu-item';

  static override styles = css`
    :host {
      /* Internal alias block (AGENTS.md R5 · internal-alias-block.md). Tokens are unitless; calc() wraps them. */
      --_h: calc(var(--ds-menu-item-height-md, 32) * 1px);
      --_px: calc(var(--ds-menu-item-padding-x, 12) * 1px);
      --_gap: calc(var(--ds-menu-item-gap, 8) * 1px);
      --_rad: calc(var(--ds-menu-item-radius, 6) * 1px);
      --_ico: calc(var(--ds-size-icon-sm, 16) * 1px);
      --_dot: calc(var(--ds-spacing-inline-sm, 8) * 1px);
      --_fg: var(--ds-menu-item-foreground-default);
      --_bg: transparent;
      --_stroke: 0px;
      --_sc: var(--ds-menu-item-shortcut-foreground);
      /* typography/label/md — mirrors .ds-type-label-md in typography.css */
      --_fw: var(--ds-typography-weight-label-md);
      --_fs: calc(var(--ds-typography-size-label-md) / 16 * 1rem);
      --_lh: calc(var(--ds-typography-line-height-label-md) / 16 * 1rem);

      display: flex;
      align-items: center;
      box-sizing: border-box;
      min-block-size: var(--_h);
      padding-inline: var(--_px);
      gap: var(--_gap);
      border-radius: var(--_rad);
      background: var(--_bg);
      color: var(--_fg);
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--_fw);
      font-size: var(--_fs);
      line-height: var(--_lh);
      cursor: default;
      user-select: none;
      outline: none;
      /* the focus stroke is drawn inside the box, so a focused row never changes the layout */
      box-shadow: inset 0 0 0 var(--_stroke) var(--ds-color-action-primary-focus);
    }
    :host([hidden]) {
      display: none;
    }
    :host([size='sm']) {
      --_h: calc(var(--ds-menu-item-height-sm, 24) * 1px);
      /* typography/label/sm — mirrors .ds-type-label-sm in typography.css */
      --_fw: var(--ds-typography-weight-label-sm);
      --_fs: calc(var(--ds-typography-size-label-sm) / 16 * 1rem);
      --_lh: calc(var(--ds-typography-line-height-label-sm) / 16 * 1rem);
    }
    :host([type='danger']) {
      --_fg: var(--ds-menu-item-foreground-danger);
    }

    :host(:hover:not([disabled])) {
      --_bg: var(--ds-menu-item-background-hover);
    }
    :host(:active:not([disabled])) {
      --_bg: var(--ds-menu-item-background-active);
    }
    /* Hover and focus share one fill; the inset stroke tells them apart (ruled 2026-12-21). */
    :host(:focus-visible) {
      --_bg: var(--ds-menu-item-background-hover);
      --_stroke: calc(var(--ds-size-border-focus, 3) * 1px);
    }
    :host(:focus-visible:active:not([disabled])) {
      --_bg: var(--ds-menu-item-background-active);
    }
    :host([disabled]) {
      --_fg: var(--ds-menu-item-foreground-disabled);
      --_sc: var(--ds-menu-item-foreground-disabled);
      cursor: not-allowed;
    }

    .indicator {
      display: none;
      flex: none;
      align-items: center;
      justify-content: center;
      inline-size: var(--_ico);
      block-size: var(--_ico);
      color: var(--ds-menu-item-indicator-foreground);
    }
    :host([disabled]) .indicator {
      color: var(--ds-menu-item-foreground-disabled);
    }
    :host([type='checkbox']) .indicator,
    :host([type='radio']) .indicator,
    :host([reserve-indicator-space]:not([type='checkbox']):not([type='radio'])) .indicator {
      display: inline-flex;
    }
    .indicator svg {
      display: none;
      inline-size: 100%;
      block-size: 100%;
    }
    :host([checked][type='checkbox']) .check {
      display: block;
    }
    .dot {
      display: none;
      inline-size: var(--_dot);
      block-size: var(--_dot);
      border-radius: 50%;
      background: currentColor;
    }
    :host([checked][type='radio']) .dot {
      display: block;
    }

    .label {
      flex: 1 1 auto;
      min-inline-size: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .shortcut {
      flex: none;
      color: var(--_sc);
      margin-inline-start: auto;
      white-space: nowrap;
    }

    @media (forced-colors: active) {
      :host(:focus-visible) {
        outline: 2px solid Highlight;
        outline-offset: -2px;
      }
      :host([disabled]) {
        color: GrayText;
      }
      :host([disabled]) .indicator {
        color: GrayText;
      }
    }
  `;

  @property({ reflect: true })
  type: DsMenuItemType = 'action';

  @property({ reflect: true })
  size: DsMenuItemSize = 'md';

  @property()
  value = '';

  @property()
  shortcut = '';

  @property({ type: Boolean, attribute: 'show-shortcut', reflect: true })
  showShortcut = false;

  @property({ type: Boolean, reflect: true })
  checked = false;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, attribute: 'reserve-indicator-space', reflect: true })
  reserveIndicatorSpace = false;

  private readonly internals = this.attachInternals();

  constructor() {
    super();
    this.internals.role = 'menuitem';
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('tabindex')) this.setAttribute('tabindex', '-1');
    this.addEventListener('click', this.onClick);
    this.addEventListener('keydown', this.onKeydown);
    this.syncAria();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('click', this.onClick);
    this.removeEventListener('keydown', this.onKeydown);
  }

  /** The text the row reads as: used for typeahead and as the default value. */
  get label(): string {
    return (this.textContent ?? '').replace(/\s+/g, ' ').trim();
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('type') || changed.has('checked') || changed.has('disabled')) this.syncAria();
  }

  private syncAria(): void {
    this.internals.role = ROLES[this.type] ?? 'menuitem';
    const checkable = this.type === 'checkbox' || this.type === 'radio';
    this.internals.ariaChecked = checkable ? String(this.checked) : null;
    this.internals.ariaDisabled = this.disabled ? 'true' : null;
  }

  /** Activates the row as a click or Enter or Space would. A disabled row does nothing. */
  activate(): void {
    if (this.disabled) return;
    const checkable = this.type === 'checkbox' || this.type === 'radio';
    if (this.type === 'checkbox') this.checked = !this.checked;
    else if (this.type === 'radio') {
      if (!this.checked) this.clearRadioSiblings();
      this.checked = true;
    }
    const detail: DsActivateDetail = { value: this.value || this.label };
    if (checkable) detail.checked = this.checked;
    this.dispatchEvent(new CustomEvent<DsActivateDetail>('ds-activate', { detail, bubbles: true, composed: true }));
  }

  /** A radio selects alone in its group (or in the menu, when it has no group). */
  private clearRadioSiblings(): void {
    const scope = this.closest('ds-menu-group') ?? this.closest('ds-menu');
    if (!scope) return;
    for (const other of scope.querySelectorAll<DsMenuItem>('ds-menu-item[type="radio"]')) {
      if (other !== this && (other.closest('ds-menu-group') ?? other.closest('ds-menu')) === scope) other.checked = false;
    }
  }

  private readonly onClick = (): void => this.activate();

  private readonly onKeydown = (e: KeyboardEvent): void => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this.activate();
    }
  };

  protected override render(): TemplateResult {
    return html`
      <span class="indicator" part="indicator" aria-hidden="true">
        <svg class="check" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.67" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
        </svg>
        <span class="dot"></span>
      </span>
      <span class="label" part="label"><slot></slot></span>
      ${this.showShortcut && this.shortcut ? html`<span class="shortcut" part="shortcut" aria-hidden="true">${this.shortcut}</span>` : nothing}
    `;
  }
}

if (!customElements.get(DsMenuItem.tagName)) {
  customElements.define(DsMenuItem.tagName, DsMenuItem);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-menu-item': DsMenuItem;
  }
}
