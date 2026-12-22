import { LitElement, css, html, nothing, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';

let counter = 0;

/**
 * `<ds-listbox-group>` — a labelled run of options inside a `<ds-listbox>` or `<ds-combobox>`: `role="group"` named by its label. The label is
 * optional. The host takes no box of its own, so the listbox's gap and padding stay in charge of the spacing.
 *
 * @element ds-listbox-group
 *
 * @attr {string} label - The group's visible name. It is `aria-labelledby` of the group.
 *
 * @slot - `ds-listbox-option` rows.
 *
 * @csspart label - The group label.
 */
export class DsListboxGroup extends LitElement {
  static readonly tagName = 'ds-listbox-group';

  static override styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: calc(var(--ds-listbox-gap, 2) * 1px);
    }
    :host([hidden]) {
      display: none;
    }
    .label {
      padding-inline: calc(var(--ds-listbox-option-padding-x, 12) * 1px);
      padding-block: calc(var(--ds-listbox-gap, 2) * 1px);
      color: var(--ds-listbox-group-label-foreground);
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      /* typography/label/sm — mirrors .ds-type-label-sm in typography.css */
      font-weight: var(--ds-typography-weight-label-sm);
      font-size: calc(var(--ds-typography-size-label-sm) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-label-sm) / 16 * 1rem);
    }
    .items {
      display: flex;
      flex-direction: column;
      gap: calc(var(--ds-listbox-gap, 2) * 1px);
    }
  `;

  @property()
  label = '';

  private readonly uid = `ds-listbox-group-${++counter}`;

  protected override render(): TemplateResult {
    return html`
      ${this.label ? html`<div class="label" part="label" id=${this.uid}>${this.label}</div>` : nothing}
      <div class="items" role="group" aria-labelledby=${this.label ? this.uid : nothing}><slot></slot></div>
    `;
  }
}

if (!customElements.get(DsListboxGroup.tagName)) {
  customElements.define(DsListboxGroup.tagName, DsListboxGroup);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-listbox-group': DsListboxGroup;
  }
}
