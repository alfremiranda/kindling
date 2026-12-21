import { LitElement, css, html, nothing, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';

let counter = 0;

/**
 * `<ds-menu-group>` — a labelled run of rows inside a `<ds-menu>`: `role="group"` named by its label. The label is optional; without one
 * the group is only a scope for radio rows. The host takes no box of its own, so the menu's gap and padding stay in charge of the spacing.
 *
 * @element ds-menu-group
 *
 * @attr {string} label - The group's visible name. It is `aria-labelledby` of the group.
 *
 * @slot - `ds-menu-item` rows (and dividers).
 *
 * @csspart label - The group label.
 */
export class DsMenuGroup extends LitElement {
  static readonly tagName = 'ds-menu-group';

  static override styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: calc(var(--ds-menu-gap, 2) * 1px);
    }
    :host([hidden]) {
      display: none;
    }
    .label {
      padding-inline: calc(var(--ds-menu-item-padding-x, 12) * 1px);
      padding-block: calc(var(--ds-menu-gap, 2) * 1px);
      color: var(--ds-menu-group-label-foreground);
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      /* typography/label/sm — mirrors .ds-type-label-sm in typography.css */
      font-weight: var(--ds-typography-weight-label-sm);
      font-size: calc(var(--ds-typography-size-label-sm) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-label-sm) / 16 * 1rem);
    }
    .items {
      display: flex;
      flex-direction: column;
      gap: calc(var(--ds-menu-gap, 2) * 1px);
    }
  `;

  @property()
  label = '';

  private readonly uid = `ds-menu-group-${++counter}`;

  protected override render(): TemplateResult {
    return html`
      ${this.label ? html`<div class="label" part="label" id=${this.uid}>${this.label}</div>` : nothing}
      <div class="items" role="group" aria-labelledby=${this.label ? this.uid : nothing}><slot></slot></div>
    `;
  }
}

if (!customElements.get(DsMenuGroup.tagName)) {
  customElements.define(DsMenuGroup.tagName, DsMenuGroup);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-menu-group': DsMenuGroup;
  }
}
