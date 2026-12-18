import { LitElement, css, html, type PropertyValues, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { DsAccordionItem, type DsAccordionSize, type DsAccordionVariant } from './ds-accordion-item.js';

/**
 * `<ds-accordion>` — a stack of `<ds-accordion-item>`. It has no role of its own. It gives every item its `variant` and `size`, moves focus
 * between headers (Down/Up wrap, Home/End), closes the others when `multiple` is off, and drops the panels' `region` role when it holds
 * more than six items (WAI-ARIA accordion pattern).
 * Generated from accordion.spec.json (0.1.0) · Figma 573:275.
 *
 * @element ds-accordion
 *
 * @attr {'divided'|'contained'} variant - Divided (default): a line between items. Contained: each item is an outlined surface.
 * @attr {'md'|'sm'} size - Header height 40 (md, default) or 32 (sm).
 * @attr {boolean} multiple - Any number of items can stay open. Off: opening an item closes the others.
 *
 * @slot - `<ds-accordion-item>` elements.
 */
export class DsAccordion extends LitElement {
  static readonly tagName = 'ds-accordion';

  static override styles = css`
    :host {
      display: block;
    }
    :host([hidden]) {
      display: none;
    }
    .stack {
      display: flex;
      flex-direction: column;
    }
    :host([variant='contained']) .stack {
      gap: calc(var(--ds-spacing-inline-sm, 8) * 1px);
    }
  `;

  @property({ reflect: true })
  variant: DsAccordionVariant = 'divided';

  @property({ reflect: true })
  size: DsAccordionSize = 'md';

  @property({ type: Boolean, reflect: true })
  multiple = false;

  private get items(): DsAccordionItem[] {
    return Array.from(this.children).filter((c): c is DsAccordionItem => c instanceof DsAccordionItem || c.localName === 'ds-accordion-item');
  }

  private sync = (): void => {
    const items = this.items;
    for (const item of items) {
      item.variant = this.variant;
      item.size = this.size;
      item.noRegion = items.length > 6;
    }
  };

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener('ds-toggle', this.onToggle);
    this.addEventListener('keydown', this.onKeydown);
  }

  override disconnectedCallback(): void {
    this.removeEventListener('ds-toggle', this.onToggle);
    this.removeEventListener('keydown', this.onKeydown);
    super.disconnectedCallback();
  }

  protected override updated(changed: PropertyValues): void {
    if (changed.has('variant') || changed.has('size')) this.sync();
  }

  /** The person opened an item: with `multiple` off, the others close (no event: they were not toggled by the person). */
  private onToggle = (event: Event): void => {
    const detail = (event as CustomEvent<{ open: boolean }>).detail;
    const source = event.target as Element;
    if (this.multiple || !detail?.open || source.parentElement !== this) return;
    for (const item of this.items) if (item !== source) item.open = false;
  };

  private onKeydown = (event: KeyboardEvent): void => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const keys = ['ArrowDown', 'ArrowUp', 'Home', 'End'];
    if (!keys.includes(event.key)) return;
    const items = this.items;
    const here = items.findIndex((item) => event.composedPath().includes(item));
    if (here < 0) return;
    // Only the header moves focus; arrows inside a panel (a text field, say) are the content's.
    const path = event.composedPath();
    const header = path.find((n) => n instanceof HTMLElement && n.getAttribute?.('part') === 'header');
    if (!header) return;
    event.preventDefault();
    const n = items.length;
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? n - 1 : (here + (event.key === 'ArrowDown' ? 1 : -1) + n) % n;
    items[next].focus();
  };

  protected override render(): TemplateResult {
    return html`<div class="stack"><slot @slotchange=${this.sync}></slot></div>`;
  }
}

if (!customElements.get(DsAccordion.tagName)) {
  customElements.define(DsAccordion.tagName, DsAccordion);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-accordion': DsAccordion;
  }
}
