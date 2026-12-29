import { LitElement, css, html, nothing, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { AriaRefs } from '../internal/aria-refs.js';
import '../icon/ds-icon.js';

export type DsAccordionVariant = 'divided' | 'contained';
export type DsAccordionSize = 'md' | 'sm';
export type DsAccordionHeadingLevel = 2 | 3 | 4 | 5 | 6;

let uid = 0;

/**
 * `<ds-accordion-item>` — one header and its panel. The header is a native `<button>` inside a heading (WAI-ARIA accordion pattern): it
 * carries `aria-expanded` and `aria-controls`, and the panel is a `region` named by it. The title is the `heading` slot and the panel
 * content the default slot. `<ds-accordion>` sets `variant` and `size`, moves focus between headers and closes the others when
 * `multiple` is off; an item on its own works too.
 * Generated from accordion.spec.json (0.1.0) · Figma 573:202.
 *
 * Motion (09 §3 `expand` / `collapse`, native CSS per 09 M1): the panel's height runs 0fr ↔ 1fr with an opacity fade over
 * `duration/base` and `easing/standard`. Under prefers-reduced-motion (or `data-motion="reduced"`) every duration token is 0, so the
 * panel just appears or disappears and the chevron swaps without turning (09 §4, R16). A closed panel is `visibility: hidden` once the
 * collapse ends, so nothing in it can be focused or read while invisible.
 *
 * @element ds-accordion-item
 *
 * @attr {boolean} open - The panel is shown. Reflects. Setting it from code fires no event.
 * @attr {boolean} disabled - `aria-disabled`; the header stays focusable (R8) but never toggles.
 * @attr {2|3|4|5|6} heading-level - The level of the heading that wraps the header button. Default 3.
 * @attr {'divided'|'contained'} variant - Set by `<ds-accordion>`; default `divided`.
 * @attr {'md'|'sm'} size - Set by `<ds-accordion>`; default `md`.
 * @attr {boolean} no-region - Set by `<ds-accordion>` with more than six items: no `region` role on the panel.
 *
 * @fires {CustomEvent<{open: boolean}>} ds-toggle - The person opened or closed the item.
 *
 * @slot heading - The title: a short noun phrase.
 * @slot - The panel content.
 *
 * @csspart header - The header button.
 * @csspart panel - The panel region.
 */
export class DsAccordionItem extends AriaRefs(LitElement, 'button') {
  static readonly tagName = 'ds-accordion-item';

  static override shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static override styles = css`
    :host {
      /* Internal alias block (AGENTS.md R5, R10 · internal-alias-block.md). */
      --_h: calc(var(--ds-size-component-md, 40) * 1px);
      --_ico: calc(var(--ds-size-icon-md, 20) * 1px);
      --_pad: calc(var(--ds-spacing-inline-md, 12) * 1px);
      --_gap: calc(var(--ds-spacing-inline-sm, 8) * 1px);
      --_touch: calc(var(--ds-size-touch-target, 44) * 1px);
      --_bw: calc(var(--ds-size-border-default, 1) * 1px);
      --_bw-focus: calc(var(--ds-size-border-focus, 3) * 1px);
      --_rad: 0px;
      --_ring-rad: calc(var(--ds-radius-control-multiline, 6) * 1px);

      --_fg: var(--ds-accordion-header-foreground-default);
      --_chev: var(--ds-accordion-chevron-foreground-default);

      display: block;
      box-sizing: border-box;
      color: var(--ds-accordion-panel-foreground);
      /* typography/body/md */
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-body-md);
      font-size: calc(var(--ds-typography-size-body-md) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-body-md) / 16 * 1rem);
      border-block-end: var(--_bw) solid var(--ds-accordion-divider);
    }
    :host([hidden]) {
      display: none;
    }

    /* Contained: an outlined surface (radius/container), the gap between items is the accordion's */
    :host([variant='contained']) {
      --_rad: calc(var(--ds-radius-container, 8) * 1px);
      background: var(--ds-accordion-contained-background);
      border: var(--_bw) solid var(--ds-accordion-contained-border);
      border-radius: var(--_rad);
    }

    :host([size='sm']) {
      --_h: calc(var(--ds-size-component-sm, 32) * 1px);
      --_ico: calc(var(--ds-size-icon-sm, 16) * 1px);
      /* typography/body/sm */
      font-weight: var(--ds-typography-weight-body-sm);
      font-size: calc(var(--ds-typography-size-body-sm) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-body-sm) / 16 * 1rem);
    }

    .heading {
      margin: 0;
      font: inherit;
    }

    button {
      position: relative;
      box-sizing: border-box;
      display: flex;
      inline-size: 100%;
      align-items: center;
      gap: var(--_gap);
      min-block-size: var(--_h);
      margin: 0;
      padding: 0 var(--_pad);
      border: 0;
      border-radius: var(--_rad);
      background: transparent;
      color: var(--_fg);
      cursor: pointer;
      text-align: start;
      -webkit-tap-highlight-color: transparent;
      /* typography/label/md */
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-label-md);
      font-size: calc(var(--ds-typography-size-label-md) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-label-md) / 16 * 1rem);
      transition-property: background-color;
      transition-duration: var(--ds-duration-fast, 120ms);
      transition-timing-function: var(--ds-easing-standard, ease);
    }
    :host([size='sm']) button {
      /* typography/label/sm */
      font-weight: var(--ds-typography-weight-label-sm);
      font-size: calc(var(--ds-typography-size-label-sm) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-label-sm) / 16 * 1rem);
    }
    /* Under the open item's own panel the header's bottom corners are square (Contained) */
    :host([variant='contained'][open]) button {
      border-end-start-radius: 0;
      border-end-end-radius: 0;
    }

    /* F28: on tablet and mobile the header gets a transparent extender up to size/touch/target (44) tall, like Button. */
    button::before {
      content: '';
      position: absolute;
      inset-inline: 0;
      inset-block: calc((var(--_h) - var(--_touch)) / 2);
    }
    @media (min-width: 1280px) {
      button::before {
        content: none;
      }
    }

    button:hover {
      background: var(--ds-accordion-header-background-hover);
    }
    /* F13a: 3 px ring inset inside the header, never clipped */
    button:focus {
      outline: none;
    }
    button:focus-visible::after {
      content: '';
      position: absolute;
      inset: 0;
      border: var(--_bw-focus) solid var(--ds-color-action-primary-focus);
      border-radius: var(--_ring-rad);
      pointer-events: none;
    }
    button[aria-disabled='true'] {
      --_fg: var(--ds-accordion-header-foreground-disabled);
      --_chev: var(--ds-accordion-chevron-foreground-disabled);
      cursor: default;
    }
    button[aria-disabled='true']:hover {
      background: transparent;
    }

    .label {
      flex: 1 1 auto;
      min-inline-size: 0;
    }
    .chevron {
      flex: none;
      --ds-icon-foreground-default: var(--_chev);
      transition-property: transform;
      transition-duration: var(--ds-duration-base, 200ms);
      transition-timing-function: var(--ds-easing-standard, ease);
    }
    :host([open]) .chevron {
      transform: rotate(180deg);
    }

    /* Expand / collapse (09 §3): height 0fr ↔ 1fr + opacity. visibility flips after the collapse so a closed panel leaves the
       accessibility tree and the tab order. Reduced motion: the duration tokens are 0, so it is instant. */
    .panel {
      display: grid;
      grid-template-rows: 0fr;
      opacity: 0;
      visibility: hidden;
      transition-property: grid-template-rows, opacity, visibility;
      transition-duration: var(--ds-duration-base, 200ms), var(--ds-duration-base, 200ms), 0s;
      transition-timing-function: var(--ds-easing-standard, ease), var(--ds-easing-standard, ease), linear;
      transition-delay: 0s, 0s, var(--ds-duration-base, 200ms);
    }
    :host([open]) .panel {
      grid-template-rows: 1fr;
      opacity: 1;
      visibility: visible;
      transition-delay: 0s;
    }
    .inner {
      min-block-size: 0;
      overflow: hidden;
    }
    .content {
      padding: 0 var(--_pad) var(--_pad);
    }
  `;

  /** The panel is shown (props[open], Figma Expanded). */
  @property({ type: Boolean, reflect: true })
  open = false;

  /** `aria-disabled`; stays focusable, never toggles (R8). */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** The level of the heading around the header button (2–6). */
  @property({ type: Number, attribute: 'heading-level' })
  headingLevel: DsAccordionHeadingLevel = 3;

  /** Set by `<ds-accordion>`. */
  @property({ reflect: true })
  variant: DsAccordionVariant = 'divided';

  /** Set by `<ds-accordion>`. */
  @property({ reflect: true })
  size: DsAccordionSize = 'md';

  /** Set by `<ds-accordion>` when it holds more than six items: the panel then has no `region` role (APG: too many landmarks). */
  @property({ type: Boolean, attribute: 'no-region' })
  noRegion = false;

  private readonly _id = `ds-acc-${++uid}`;

  private _toggle(): void {
    if (this.disabled) return;
    this.open = !this.open;
    this.dispatchEvent(new CustomEvent('ds-toggle', { detail: { open: this.open }, bubbles: true, composed: true }));
  }

  protected override render(): TemplateResult {
    const level = Math.min(6, Math.max(2, Math.round(Number(this.headingLevel)) || 3));
    return html`
      <div class="heading" role="heading" aria-level=${level}>
        <button
          id="${this._id}-h"
          part="header"
          type="button"
          aria-expanded=${this.open ? 'true' : 'false'}
          aria-controls="${this._id}-p"
          aria-disabled=${this.disabled ? 'true' : nothing}
          @click=${this._toggle}
        >
          <span class="label"><slot name="heading"></slot></span>
          <ds-icon class="chevron" name="chevron-down" size=${this.size} aria-hidden="true"></ds-icon>
        </button>
      </div>
      <div class="panel" id="${this._id}-p" part="panel" role=${this.noRegion ? 'presentation' : 'region'} aria-labelledby=${this.noRegion ? nothing : `${this._id}-h`}>
        <div class="inner"><div class="content"><slot></slot></div></div>
      </div>
    `;
  }
}

if (!customElements.get(DsAccordionItem.tagName)) {
  customElements.define(DsAccordionItem.tagName, DsAccordionItem);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-accordion-item': DsAccordionItem;
  }
}
