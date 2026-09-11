import { LitElement, css, html, type TemplateResult } from 'lit';

/**
 * `<ds-doc-dos-donts>` — two labelled columns, Do and Don't. Baseline from figma-specsheet's
 * `11 · Do / Don't` frame (`_docs/Guidance Card`, references/docs-kit.md): "carries an icon and
 * a label, never colour alone." Do and Don't use different glyphs (✓/✕) and different text
 * labels, so the distinction survives with colour removed entirely (SC 1.4.1) — the marker
 * glyph's status colour is additive, not load-bearing. Colour contrast is verified against the
 * real generated tokens in ds-doc-dos-donts.test.ts (SC 1.4.11, ≥ 3:1), same pattern as Icon's
 * icon-a11y-3.
 *
 * List text stays neutral (`foreground-default`) — only the marker glyph carries colour, so the
 * page reads calm even where this primitive is at its most colourful.
 *
 * @element ds-doc-dos-donts
 *
 * @slot do - a `<ul>` of things to do.
 * @slot dont - a `<ul>` of things not to do.
 */
export class DsDocDosDonts extends LitElement {
  static readonly tagName = 'ds-doc-dos-donts';

  static override styles = css`
    :host {
      display: block;
      margin-top: calc(var(--ds-spacing-stack-sm, 12) * 1px);
    }

    .columns {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: calc(var(--ds-spacing-inline-lg, 24) * 1px);
    }

    .heading {
      display: flex;
      align-items: center;
      gap: calc(var(--ds-spacing-inline-sm, 8) * 1px);
      margin: 0 0 calc(var(--ds-spacing-stack-xs, 4) * 1px);
      color: var(--ds-color-foreground-default);
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-label-md);
      font-size: calc(var(--ds-typography-size-label-md, 14) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-label-md, 20) / 16 * 1rem);
    }

    /* Marker glyph carries status colour; text stays neutral (see file header). */
    .marker.do {
      color: var(--ds-color-status-success-foreground);
    }
    .marker.dont {
      color: var(--ds-color-status-danger-foreground);
    }

    ::slotted([slot='do']),
    ::slotted([slot='dont']) {
      margin: 0;
      padding-left: 1.2em;
      color: var(--ds-color-foreground-default);
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-body-md);
      font-size: calc(var(--ds-typography-size-body-md, 16) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-body-md, 24) / 16 * 1rem);
    }
  `;

  protected override render(): TemplateResult {
    return html`
      <div class="columns">
        <div class="col do">
          <p class="heading"><span class="marker do" aria-hidden="true">✓</span> Do</p>
          <slot name="do"></slot>
        </div>
        <div class="col dont">
          <p class="heading"><span class="marker dont" aria-hidden="true">✕</span> Don't</p>
          <slot name="dont"></slot>
        </div>
      </div>
    `;
  }
}

if (!customElements.get(DsDocDosDonts.tagName)) {
  customElements.define(DsDocDosDonts.tagName, DsDocDosDonts);
}
