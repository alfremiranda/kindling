import { LitElement, css, html, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';

/**
 * `<ds-doc-code>` — a labelled card around a code sample. Card chrome mirrors Foundations'
 * `.k-card` (apps/storybook/stories/foundations/_helpers.ts); the label is the block-level
 * counterpart to `_helpers.ts`'s inline `code()`/`.k-code`.
 *
 * The slotted `<pre>` is the top-level slotted node (unlike table cells or list markers), so
 * `::slotted(pre)` can style it directly — the mono font and colour then inherit normally into
 * whatever `<code>`/syntax-highlight spans are nested inside, no global CSS needed here.
 *
 * @element ds-doc-code
 *
 * @attr {string} label - short caption above the sample, e.g. "HTML", "React".
 *
 * @slot - one `<pre><code>…</code></pre>` block (what an MDX fenced code block compiles to).
 */
export class DsDocCode extends LitElement {
  static readonly tagName = 'ds-doc-code';

  static override styles = css`
    :host {
      display: block;
      margin-top: calc(var(--ds-spacing-stack-sm, 12) * 1px);
    }

    .label {
      margin: 0 0 calc(var(--ds-spacing-stack-xs, 4) * 1px);
      color: var(--ds-color-foreground-subtle);
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-label-sm);
      font-size: calc(var(--ds-typography-size-label-sm, 12) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-label-sm, 16) / 16 * 1rem);
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    .card {
      padding: calc(var(--ds-spacing-inset-sm, 12) * 1px);
      border-radius: calc(var(--ds-radius-container, 8) * 1px);
      background: var(--ds-color-background-subtle);
    }

    ::slotted(pre) {
      margin: 0;
      overflow-wrap: anywhere;
      white-space: pre-wrap;
      color: var(--ds-color-foreground-muted);
      font-family: var(--ds-typography-family-mono), ui-monospace, monospace;
      font-size: calc(var(--ds-typography-size-body-sm, 14) / 16 * 1rem);
    }
  `;

  /** Short caption above the sample, e.g. "HTML". Omit for none. */
  @property()
  label = '';

  protected override render(): TemplateResult {
    return html`
      ${this.label ? html`<p class="label">${this.label}</p>` : ''}
      <div class="card"><slot></slot></div>
    `;
  }
}

if (!customElements.get(DsDocCode.tagName)) {
  customElements.define(DsDocCode.tagName, DsDocCode);
}
