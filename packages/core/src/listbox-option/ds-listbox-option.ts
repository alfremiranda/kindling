import { LitElement, css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';

export type DsListboxOptionSize = 'md' | 'sm';

export interface DsListboxActivateDetail {
  value: string;
}

let counter = 0;

/**
 * `<ds-listbox-option>` — one option of a `<ds-listbox>` / `<ds-combobox>`. The label is the default slot. `role="option"`, `aria-selected` and
 * `aria-disabled` live on the host through ElementInternals. The option never takes DOM focus: the combobox keeps it and points at the active option
 * with `aria-activedescendant`. The active option draws the hover fill plus an inset stroke (no layout shift). A disabled option stays reachable by
 * arrow keys and blocks selection; when keyboard-active it keeps the fill and stroke with the disabled label.
 * Generated from listbox-option.spec.json (0.1.0) · Figma 647:1900.
 *
 * @element ds-listbox-option
 *
 * @attr {'md'|'sm'} size - Row height. Default `md`; the listbox and combobox set it.
 * @attr {string} value - What the combobox reports. Defaults to the label text.
 * @attr {boolean} selected - `aria-selected`; shows the trailing check. Reflects.
 * @attr {boolean} disabled - `aria-disabled`; reachable by arrows, cannot be selected.
 * @attr {boolean} active - The option the combobox points at (keyboard or pointer). Set by the combobox.
 * @attr {boolean} preview - Reserves the preview area before the label and shows the `preview` slot. Set by the combobox when its `preview` is on.
 *
 * @slot - The label. One short line.
 * @slot preview - Decorative content before the label (a colour strip, a dot, a font sample). Shown only when `preview` is on; hidden from assistive technology.
 *
 * @csspart preview - The preview area (aria-hidden).
 * @csspart label - The label.
 * @csspart indicator - The check slot (aria-hidden).
 *
 * @fires ds-activate - `{ value }` when the option is clicked.
 */
export class DsListboxOption extends LitElement {
  static readonly tagName = 'ds-listbox-option';

  static override styles = css`
    :host {
      /* Internal alias block (AGENTS.md R5 · internal-alias-block.md). Tokens are unitless; calc() wraps them. */
      --_h: calc(var(--ds-listbox-option-height-md, 32) * 1px);
      --_px: calc(var(--ds-listbox-option-padding-x, 12) * 1px);
      --_gap: calc(var(--ds-listbox-option-gap, 8) * 1px);
      --_rad: calc(var(--ds-listbox-option-radius, 6) * 1px);
      --_ico: calc(var(--ds-size-icon-sm, 16) * 1px);
      --_fg: var(--ds-listbox-option-foreground-default);
      --_bg: transparent;
      --_stroke: 0px;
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
      /* the active stroke is drawn inside the box, so an active option never changes the layout */
      box-shadow: inset 0 0 0 var(--_stroke) var(--ds-color-action-primary-focus);
    }
    :host([hidden]) {
      display: none;
    }
    :host([size='sm']) {
      --_h: calc(var(--ds-listbox-option-height-sm, 24) * 1px);
      /* typography/label/sm — mirrors .ds-type-label-sm in typography.css */
      --_fw: var(--ds-typography-weight-label-sm);
      --_fs: calc(var(--ds-typography-size-label-sm) / 16 * 1rem);
      --_lh: calc(var(--ds-typography-line-height-label-sm) / 16 * 1rem);
    }
    :host(:hover:not([disabled])) {
      --_bg: var(--ds-listbox-option-background-active);
    }
    /* Hover and active share one fill; the inset stroke tells them apart (same look as Menu Item, ruled 2026-12-22). */
    :host([active]) {
      --_bg: var(--ds-listbox-option-background-active);
      --_stroke: calc(var(--ds-size-border-focus, 3) * 1px);
    }
    :host([disabled]) {
      --_fg: var(--ds-listbox-option-foreground-disabled);
      cursor: not-allowed;
    }

    .preview {
      flex: none;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      inline-size: calc(var(--ds-listbox-option-preview-width, 36) * 1px);
      block-size: calc(var(--ds-listbox-option-preview-height, 12) * 1px);
    }
    .label {
      flex: 1 1 auto;
      min-inline-size: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .indicator {
      flex: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      inline-size: var(--_ico);
      block-size: var(--_ico);
      color: var(--ds-listbox-option-indicator-foreground);
    }
    :host([disabled]) .indicator {
      color: var(--ds-listbox-option-foreground-disabled);
    }
    .indicator svg {
      display: none;
      inline-size: 100%;
      block-size: 100%;
    }
    :host([selected]) .indicator svg {
      display: block;
    }

    @media (forced-colors: active) {
      :host([active]) {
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
  size: DsListboxOptionSize = 'md';

  @property()
  value = '';

  @property({ type: Boolean, reflect: true })
  selected = false;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  preview = false;

  @property({ type: Boolean, reflect: true })
  active = false;

  private readonly internals = this.attachInternals();

  constructor() {
    super();
    this.internals.role = 'option';
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.id) this.id = `ds-listbox-option-${++counter}`;
    this.addEventListener('click', this.onClick);
    this.syncAria();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('click', this.onClick);
  }

  /** The text the option reads as: used for type-ahead, the trigger text and as the default value. */
  get label(): string {
    let text = '';
    for (const node of Array.from(this.childNodes)) {
      if (node.nodeType === Node.ELEMENT_NODE && (node as Element).getAttribute('slot') === 'preview') continue; // the preview is decoration, never part of the name
      // Text and elements only: a comment's textContent is its data, and a framework's marker comments (Lit's `?lit$…`) are not words.
      if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) text += node.textContent ?? '';
    }
    return text.replace(/\s+/g, ' ').trim();
  }

  /** What the combobox reports when this option is selected. */
  get optionValue(): string {
    return this.value || this.label;
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('selected') || changed.has('disabled')) this.syncAria();
  }

  private syncAria(): void {
    this.internals.ariaSelected = String(this.selected);
    this.internals.ariaDisabled = this.disabled ? 'true' : null;
  }

  private readonly onClick = (): void => {
    if (this.disabled) return;
    this.dispatchEvent(new CustomEvent<DsListboxActivateDetail>('ds-activate', { detail: { value: this.optionValue }, bubbles: true, composed: true }));
  };

  protected override render(): TemplateResult {
    return html`
      ${this.preview ? html`<span class="preview" part="preview" aria-hidden="true"><slot name="preview"></slot></span>` : nothing}
      <span class="label" part="label"><slot></slot></span>
      <span class="indicator" part="indicator" aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.67" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
        </svg>
      </span>
    `;
  }
}

if (!customElements.get(DsListboxOption.tagName)) {
  customElements.define(DsListboxOption.tagName, DsListboxOption);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-listbox-option': DsListboxOption;
  }
}
