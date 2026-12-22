import { LitElement, css, html, type PropertyValues, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import type { DsListboxOption } from '../listbox-option/ds-listbox-option.js';
import '../listbox-option/ds-listbox-option.js';
import './ds-listbox-group.js';

export type DsListboxSize = 'md' | 'sm';

/**
 * `<ds-listbox>` — the popup surface of a combobox: a scrollable column of `<ds-listbox-option>` rows (and optional `<ds-listbox-group>`s),
 * `role="listbox"`. Used alone it is a plain, always-visible surface; `<ds-combobox>` puts it in the top layer and owns every key. The listbox is
 * never focused: DOM focus stays on the combobox, which points at the active option with `aria-activedescendant`. It clips its content (rounded
 * corners and scrolling past `listbox/max-height`), so option focus is an inset stroke.
 * Generated from listbox.spec.json (0.1.0) · Figma 647:1947.
 *
 * @element ds-listbox
 *
 * @attr {'md'|'sm'} size - Row height for every option. Default `md`.
 *
 * @slot - `ds-listbox-option` and `ds-listbox-group`.
 *
 * @csspart surface - The scrolling surface.
 */
export class DsListbox extends LitElement {
  static readonly tagName = 'ds-listbox';

  static override styles = css`
    :host {
      /* Internal alias block (AGENTS.md R5). Tokens are unitless; calc() wraps them. */
      --_pad: calc(var(--ds-listbox-padding, 4) * 1px);
      --_gap: calc(var(--ds-listbox-gap, 2) * 1px);
      --_rad: calc(var(--ds-listbox-radius, 16) * 1px);
      --_bw: calc(var(--ds-size-border-default, 1) * 1px);
      --_minw: calc(var(--ds-listbox-min-width, 240) * 1px);
      --_maxh: calc(var(--ds-listbox-max-height, 360) * 1px);

      display: flex;
      flex-direction: column;
      gap: var(--_gap);
      box-sizing: border-box;
      min-inline-size: var(--_minw);
      max-block-size: var(--_maxh);
      overflow: clip auto;
      padding: var(--_pad);
      border: var(--_bw) solid var(--ds-listbox-border);
      border-radius: var(--_rad);
      background: var(--ds-listbox-background);
      color: var(--ds-listbox-option-foreground-default);
      box-shadow: var(--ds-elevation-3);
    }
    :host([hidden]) {
      display: none;
    }
    @media (forced-colors: active) {
      :host {
        border-color: CanvasText;
        background: Canvas;
        box-shadow: none;
      }
    }
  `;

  @property({ reflect: true })
  size: DsListboxSize = 'md';

  private readonly internals = this.attachInternals();

  constructor() {
    super();
    this.internals.role = 'listbox';
  }

  /** Every option, in document order, including those inside groups. */
  get options(): DsListboxOption[] {
    return [...this.querySelectorAll<DsListboxOption>('ds-listbox-option')];
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('size')) this.syncOptions();
  }

  private syncOptions(): void {
    for (const o of this.options) o.size = this.size;
  }

  protected override render(): TemplateResult {
    return html`<slot @slotchange=${this.syncOptions}></slot>`;
  }
}

if (!customElements.get(DsListbox.tagName)) {
  customElements.define(DsListbox.tagName, DsListbox);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-listbox': DsListbox;
  }
}
