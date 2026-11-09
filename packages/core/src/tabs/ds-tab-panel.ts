import { LitElement, css, html, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';

/**
 * `<ds-tab-panel>` — the content of one tab of a `<ds-tabs>`. Only the selected panel is shown; the others have `hidden`. The role
 * `tabpanel` is set through ElementInternals; `aria-labelledby` (its tab) and the tab stop (`tabindex="0"` while it has no focusable
 * content of its own) are kept by `<ds-tabs>`.
 * Generated from tabs.spec.json (0.2.0) · Figma 387:7586.
 *
 * @element ds-tab-panel
 *
 * @attr {string} value - Required. The `value` of the tab that controls this panel.
 *
 * @slot - Any content.
 */
export class DsTabPanel extends LitElement {
  static readonly tagName = 'ds-tab-panel';

  static override styles = css`
    :host {
      --_bw-focus: calc(var(--ds-size-border-focus, 3) * 1px);
      display: block;
    }
    /* a page style such as ds-tab-panel { display: grid } must not show a hidden panel (tabs-qa-12) */
    :host([hidden]) {
      display: none !important;
    }
    /* F13a ring for a panel that is itself the tab stop */
    :host(:focus) {
      outline: none;
    }
    :host(:focus-visible) {
      outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus);
      outline-offset: var(--_bw-focus);
    }
  `;

  /** The `value` of the tab that controls this panel (props[value]). Required. */
  @property({ reflect: true })
  value = '';

  private internals: ElementInternals | undefined;

  constructor() {
    super();
    try {
      this.internals = this.attachInternals();
      this.internals.role = 'tabpanel';
    } catch {
      /* no ElementInternals: the role is the page's */
    }
  }

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }
}

if (!customElements.get(DsTabPanel.tagName)) {
  customElements.define(DsTabPanel.tagName, DsTabPanel);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-tab-panel': DsTabPanel;
  }
}
