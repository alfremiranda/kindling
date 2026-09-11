import { LitElement, css, html, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';

/**
 * `<ds-doc-section>` — a titled block: an `h2` and the slotted body under it. No border, no
 * background, no card. Used for both component docs pages (a prose paragraph as the body) and,
 * since 03 §3's Foundations migration, Foundations pages (a wide grid or table as the body) —
 * the body is not assumed to be prose, so nothing here constrains its width. A component that
 * wants prose measure (icon.mdx's sections) gets it from the page's own max-width, same as
 * Foundations always has.
 *
 * @element ds-doc-section
 *
 * @attr {string} heading - the h2 text, e.g. "Accessibility". Omit for an unheaded block.
 *
 * @slot - the body: prose, a grid, a table, whatever the section holds.
 */
export class DsDocSection extends LitElement {
  static readonly tagName = 'ds-doc-section';

  static override styles = css`
    :host {
      display: grid;
      gap: calc(var(--ds-spacing-stack-sm, 12) * 1px);
      margin-top: calc(var(--ds-spacing-stack-xl, 32) * 1px);
    }

    h2 {
      margin: 0;
      color: var(--ds-color-foreground-strong);
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-heading-md);
      font-size: calc(var(--ds-typography-size-heading-md, 20) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-heading-md, 28) / 16 * 1rem);
    }

    /* Body: style the slot directly (inheriting properties reach bare text and any wrapped
       element alike), not ::slotted() — see ds-doc-hero for why. No max-width here: the body
       is not assumed to be prose (Foundations' grids and tables need the full column width);
       a consumer that wants a prose measure sets it on its own content, same as _helpers.ts's
       .k-section h2 + p always did rather than the section wrapper itself. */
    slot:not([name]) {
      display: block;
      color: var(--ds-color-foreground-default);
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-body-md);
      font-size: calc(var(--ds-typography-size-body-md, 16) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-body-md, 24) / 16 * 1rem);
    }
  `;

  /** The h2 text, e.g. "Accessibility". Omit for an unheaded block. */
  @property()
  heading = '';

  protected override render(): TemplateResult {
    return html`
      ${this.heading ? html`<h2>${this.heading}</h2>` : ''}
      <slot></slot>
    `;
  }
}

if (!customElements.get(DsDocSection.tagName)) {
  customElements.define(DsDocSection.tagName, DsDocSection);
}
