import { LitElement, css, html, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';

/**
 * `<ds-doc-hero>` — the title block a docs page opens with: eyebrow, heading, lead prose
 * (default slot) and a row of short meta chips (`slot="meta"`). Same visual language as
 * Foundations' `page()` hero (apps/storybook/stories/foundations/_helpers.ts) and
 * Foundations/Overview's hand-written header — this replaces both with one shared source.
 *
 * Custom element, not a lit-html helper, because MDX pages never run the CSF `render()` that
 * calls `page()` today — a real element is the only thing an `.mdx` file can place directly.
 *
 * @element ds-doc-hero
 *
 * @attr {string} eyebrow - small label above the heading, e.g. "Atoms", "Foundations".
 * @attr {string} heading - the h1 text, e.g. "Icon".
 *
 * @slot - the lead paragraph. Rich prose (code spans, emphasis, links) is fine — it is placed,
 *   not read as a string, so MDX/JSX children render normally.
 * @slot meta - zero or more short chip elements, e.g. `<span slot="meta">Spec 0.1.0</span>`.
 */
export class DsDocHero extends LitElement {
  static readonly tagName = 'ds-doc-hero';

  static override styles = css`
    :host {
      display: grid;
      gap: calc(var(--ds-spacing-stack-xs, 4) * 1px);
      padding-bottom: calc(var(--ds-spacing-stack-lg, 24) * 1px);
      border-bottom: calc(var(--ds-size-border-default, 1) * 1px) solid var(--ds-color-border-subtle);
    }

    /* Typography is re-declared from tokens rather than the light-DOM .ds-type-* classes —
       shadow DOM does not see global class rules, only inherited CSS custom properties. */
    .eyebrow {
      margin: 0;
      color: var(--ds-color-action-primary-default);
      text-transform: uppercase;
      letter-spacing: 0.04em;
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-label-sm);
      font-size: calc(var(--ds-typography-size-label-sm, 12) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-label-sm, 16) / 16 * 1rem);
    }

    h1 {
      margin: 0;
      color: var(--ds-color-foreground-strong);
      font-family: var(--ds-typography-family-display), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-display-md);
      font-size: calc(var(--ds-typography-size-display-md, 36) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-display-md, 44) / 16 * 1rem);
      letter-spacing: calc(var(--ds-typography-letter-spacing-display-md, 0) * 1px);
    }

    /* The default slot's assigned nodes are frequently bare text (MDX prose with no wrapping
       element) — ::slotted() cannot select text nodes, but properties that naturally inherit
       (color, font-*) do cascade from the <slot> itself through the flat tree, so style the
       slot directly rather than ::slotted(). */
    slot:not([name]) {
      display: block;
      max-width: 72ch;
      color: var(--ds-color-foreground-muted);
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-body-lg);
      font-size: calc(var(--ds-typography-size-body-lg, 18) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-body-lg, 28) / 16 * 1rem);
    }

    .meta {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--ds-spacing-inline-sm, 8) * 1px);
      margin-top: calc(var(--ds-spacing-stack-xs, 4) * 1px);
    }

    /* Chips are real slotted elements (<span slot="meta">), so ::slotted() can style them
       directly — unlike the lead, this is top-level slotted-element styling, not inheritance. */
    ::slotted([slot='meta']) {
      display: inline-flex;
      align-items: center;
      height: calc(var(--ds-size-component-xs, 24) * 1px);
      padding: 0 calc(var(--ds-spacing-inline-md, 12) * 1px);
      border-radius: calc(var(--ds-radius-full, 999) * 1px);
      background: var(--ds-color-background-muted);
      color: var(--ds-color-foreground-muted);
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-label-sm);
      font-size: calc(var(--ds-typography-size-label-sm, 12) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-label-sm, 16) / 16 * 1rem);
    }
  `;

  /** Small label above the heading, e.g. "Atoms". Omit for none. */
  @property()
  eyebrow = '';

  /** The h1 text, e.g. "Icon". */
  @property()
  heading = '';

  protected override render(): TemplateResult {
    return html`
      ${this.eyebrow ? html`<p class="eyebrow">${this.eyebrow}</p>` : ''}
      <h1>${this.heading}</h1>
      <slot></slot>
      <div class="meta"><slot name="meta"></slot></div>
    `;
  }
}

if (!customElements.get(DsDocHero.tagName)) {
  customElements.define(DsDocHero.tagName, DsDocHero);
}
