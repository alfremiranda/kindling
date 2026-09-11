import { LitElement, css, html, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';

/**
 * `<ds-doc-section>` — a titled block of prose: an `h2` and the slotted body under it. The
 * quiet counterpart to Foundations' `section()` (apps/storybook/stories/foundations/_helpers.ts) —
 * no border, no background, no card. A component docs page is a reference scanned while building
 * something else, not a destination like Foundations; the Canvas and Controls are the real
 * content, so this primitive stays out of their way.
 *
 * @element ds-doc-section
 *
 * @attr {string} heading - the h2 text, e.g. "Accessibility". Omit for an unheaded block.
 *
 * @slot - the body prose.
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

    /* Body prose: style the slot directly (inheriting properties reach bare text and any
       wrapped element alike), not ::slotted() — see ds-doc-hero for why. */
    slot:not([name]) {
      display: block;
      max-width: 80ch;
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
