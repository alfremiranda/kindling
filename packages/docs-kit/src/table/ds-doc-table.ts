import { LitElement, css, html, type TemplateResult } from 'lit';

/**
 * `<ds-doc-table>` — a styled frame around a real, hand-written `<table>`. Mirrors Foundations'
 * `.k-table` class (apps/storybook/stories/foundations/_helpers.ts), used today in Colors'
 * Action/Status tables.
 *
 * The slotted `<table>` keeps its own semantics (`<thead>`, `<th scope="col">`, …) — this element
 * only supplies the outer border-collapse/width via `::slotted(table)` (the table itself is the
 * top-level slotted node, so this works). Cell padding/borders cannot come from `::slotted()`
 * (it never reaches `<th>`/`<td>` nested inside the slotted table), so those rules live in the
 * global stylesheet instead (apps/storybook/.storybook/preview.css already styles every `td`/`th`
 * inside a Docs page for the same reason markdown tables need it — one rule serves both).
 *
 * @element ds-doc-table
 *
 * @slot - one `<table>` element.
 */
export class DsDocTable extends LitElement {
  static readonly tagName = 'ds-doc-table';

  static override styles = css`
    :host {
      display: block;
      margin-top: calc(var(--ds-spacing-stack-sm, 12) * 1px);
    }

    ::slotted(table) {
      width: 100%;
      border-collapse: collapse;
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-size: calc(var(--ds-typography-size-body-sm, 14) / 16 * 1rem);
      color: var(--ds-color-foreground-default);
    }
  `;

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(DsDocTable.tagName)) {
  customElements.define(DsDocTable.tagName, DsDocTable);
}
