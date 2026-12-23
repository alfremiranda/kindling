import { LitElement, css, html, type PropertyValues, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';

export type DsTabVariant = 'line' | 'pill' | 'segmented';
export type DsTabSize = 'md' | 'sm';

/**
 * `<ds-tab>` — one tab of a `<ds-tabs>`. Its label is the default slot and an optional icon the `icon` slot. The role `tab`, `aria-selected`
 * and `aria-disabled` are set through ElementInternals, so `aria-controls` (the panel) and the id stay in the light DOM. `<ds-tabs>` owns
 * everything else: it puts the tab in its tablist, sets `variant`, `size` and `selected`, and keeps the roving tabindex.
 * Generated from tabs.spec.json (0.2.0) · Figma 387:7526.
 *
 * @element ds-tab
 *
 * @attr {string} value - Required. Names the tab and the panel it controls.
 * @attr {boolean} disabled - `aria-disabled`; stays focusable (the arrow keys land on it) but is never selected.
 *
 * @slot - The label: one or two words, sentence case.
 * @slot icon - One `<ds-icon>`. The icon is decorative: an icon-only tab has no name, so it needs `aria-label` on the `<ds-tab>` (SC 4.1.2; `<ds-tabs>` warns in development).
 *
 * @csspart label - The label.
 * @csspart icon - The icon wrapper.
 */
export class DsTab extends LitElement {
  static readonly tagName = 'ds-tab';

  static override styles = css`
    :host {
      /* Internal alias block (AGENTS.md R5, R10 · internal-alias-block.md). Tokens are unitless; the calc() wrapper is
         the only place px appears. */
      --_pad: calc(var(--ds-spacing-inline-md, 12) * 1px);
      --_gap: calc(var(--ds-spacing-inline-sm, 8) * 1px);
      --_h: calc(var(--ds-size-component-md, 40) * 1px);
      --_ico: calc(var(--ds-size-icon-md, 20) * 1px);
      --_touch: calc(var(--ds-size-touch-target, 44) * 1px);
      --_bw: calc(var(--ds-size-border-default, 1) * 1px);
      --_bw-focus: calc(var(--ds-size-border-focus, 3) * 1px);
      --_bw-gap: calc(var(--ds-size-border-strong, 2) * 1px);
      --_ind: calc(var(--ds-tabs-indicator-thickness, 2) * 1px);
      --_rad: 0px;

      --_fg: var(--ds-tabs-tab-foreground-default);
      --_bg: transparent;
      --_bd: transparent;

      position: relative;
      box-sizing: border-box;
      display: inline-flex;
      flex: none;
      align-items: center;
      justify-content: center;
      gap: var(--_gap);
      min-block-size: var(--_h);
      padding-inline: var(--_pad);
      border: var(--_bw) solid var(--_bd);
      border-radius: var(--_rad);
      background: var(--_bg);
      color: var(--_fg);
      cursor: pointer;
      user-select: none;
      -webkit-tap-highlight-color: transparent;
      /* typography/label/md — mirrors .ds-type-label-md in typography.css */
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-label-md);
      font-size: calc(var(--ds-typography-size-label-md) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-label-md) / 16 * 1rem);
      white-space: nowrap;
      transition-property: color, background-color;
      transition-duration: var(--ds-duration-fast, 120ms);
      transition-timing-function: var(--ds-easing-standard, ease);
      --ds-icon-foreground-default: currentColor;
    }

    :host([hidden]) {
      display: none;
    }

    /* F28: on tablet and mobile the tab gets a transparent extender up to size/touch/target (44) tall, like Button. Desktop removes it
       (--ds-layout-breakpoint-desktop, 1280: CSS cannot read a custom property inside @media). */
    :host::before {
      content: '';
      position: absolute;
      inset-inline: 0;
      inset-block: calc((var(--_h) - var(--_touch)) / 2);
    }
    /* Segmented draws a transparent 1 px border, and an inset is measured from the padding box: take the border back so the extender is 44 tall, not 42 */
    :host([variant='segmented'])::before {
      inset-inline: calc(-1 * var(--_bw));
      inset-block: calc((var(--_h) - var(--_touch)) / 2 - var(--_bw));
    }
    @media (min-width: 1280px) {
      :host::before {
        content: none;
      }
    }

    /* Line: the list draws the selected indicator; a hovered tab draws its own hairline. Its border box is the height, so no border here. */
    :host([variant='line']) {
      border-color: transparent;
      border-width: 0;
    }
    :host([variant='line']:hover:not([selected]):not([disabled]))::after {
      content: '';
      position: absolute;
      inset-inline: 0;
      inset-block-end: 0;
      block-size: var(--_ind);
      background: var(--ds-tabs-indicator-hover);
    }

    :host([variant='pill']) {
      --_rad: calc(var(--ds-radius-full, 9999) * 1px);
      border-width: 0;
    }
    :host([variant='segmented']) {
      --_rad: calc(var(--ds-radius-control, 6) * 1px);
      --_h: calc(var(--ds-size-component-sm, 32) * 1px);
    }

    /* Small */
    :host([size='sm']) {
      --_pad: calc(var(--ds-spacing-inline-sm, 8) * 1px);
      --_gap: calc(var(--ds-spacing-inline-xs, 4) * 1px);
      --_h: calc(var(--ds-size-component-sm, 32) * 1px);
      --_ico: calc(var(--ds-size-icon-sm, 16) * 1px);
      /* typography/label/sm — mirrors .ds-type-label-sm in typography.css */
      font-weight: var(--ds-typography-weight-label-sm);
      font-size: calc(var(--ds-typography-size-label-sm) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-label-sm) / 16 * 1rem);
    }
    :host([size='sm'][variant='segmented']) {
      --_h: calc(var(--ds-size-component-xs, 24) * 1px);
    }

    /* Hover (not selected, not disabled) */
    /* a selected tab keeps its own colour under the pointer (tabs-qa-11) */
    :host(:hover:not([disabled]):not([selected])) {
      --_fg: var(--ds-tabs-tab-foreground-hover);
    }
    :host([variant='pill']:hover:not([selected]):not([disabled])) {
      --_bg: var(--ds-tabs-pill-background-hover);
    }
    :host([variant='segmented']:hover:not([selected]):not([disabled])) {
      --_bg: var(--ds-tabs-segmented-background-hover);
    }

    /* Selected */
    :host([selected]) {
      --_fg: var(--ds-tabs-tab-foreground-selected);
    }
    :host([variant='pill'][selected]) {
      --_fg: var(--ds-tabs-pill-foreground-selected);
      --_bg: var(--ds-tabs-pill-background-selected);
    }
    :host([variant='segmented'][selected]) {
      --_bg: var(--ds-tabs-segmented-background-selected);
      --_bd: var(--ds-tabs-segmented-border-selected);
      box-shadow: var(--ds-elevation-1);
    }

    /* Disabled */
    :host([disabled]) {
      --_fg: var(--ds-tabs-tab-foreground-disabled);
      cursor: not-allowed;
    }
    :host([variant='pill'][selected][disabled]) {
      --_bg: var(--ds-tabs-pill-background-disabled);
    }
    :host([variant='segmented'][selected][disabled]) {
      --_bd: var(--ds-color-border-muted);
    }

    /* F13a ring, inset inside the tab so the list never clips it */
    :host(:focus) {
      outline: none;
    }
    :host(:focus-visible) {
      outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus);
      outline-offset: calc(-1 * var(--_bw-focus));
    }
    /* On the filled Pill the focus colour is close to the fill's own (1.4:1), so the selected tab gets a double ring drawn inside it: the
       focus colour at the edge, where it meets the page at full contrast, and a gap in the text colour inside it, which meets the fill at
       4.5:1 or more (tabs-qa-1, -22). */
    :host([variant='pill'][selected]:focus-visible) {
      outline: none;
      box-shadow: inset 0 0 0 var(--_bw-focus) var(--ds-color-action-primary-focus), inset 0 0 0 calc(var(--_bw-focus) + var(--_bw-gap)) var(--ds-tabs-pill-foreground-selected);
    }

    .icon {
      display: none;
      flex: none;
      align-items: center;
      justify-content: center;
      inline-size: var(--_ico);
      block-size: var(--_ico);
    }
    .icon.has-icon {
      display: inline-flex;
    }
    .icon ::slotted(*) {
      inline-size: var(--_ico);
      block-size: var(--_ico);
    }

    /* Forced colours (High Contrast): fills are replaced, so the selected tab keeps a system-colour mark. */
    @media (forced-colors: active) {
      :host {
        color: ButtonText;
        --ds-icon-foreground-default: ButtonText;
      }
      :host([disabled]) {
        color: GrayText;
        --ds-icon-foreground-default: GrayText;
      }
      :host([selected]) {
        color: HighlightText;
        background: Highlight;
        forced-color-adjust: none;
        --ds-icon-foreground-default: HighlightText;
      }
      :host(:focus-visible) {
        outline-color: Highlight;
      }
      /* the selected tab is a Highlight fill: its ring is CanvasText: it reads against the Canvas page at the edge and against the Highlight fill (tabs-qa-2, -26); box-shadow is dropped in forced colours, so the Pill
         gets an outline too (tabs-qa-23) */
      :host([selected]:focus-visible),
      :host([variant='pill'][selected]:focus-visible) {
        outline: var(--_bw-focus) solid CanvasText;
        outline-offset: calc(-1 * var(--_bw-focus));
        box-shadow: none;
      }
    }
  `;

  /** Names the tab and the panel it controls (props[value]). Required. */
  @property({ reflect: true })
  value = '';

  /** `aria-disabled`: stays focusable (the arrow keys land on it) but is never selected (props[disabled]). */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Set by `<ds-tabs>`: the look of the tablist this tab is in. */
  @property({ reflect: true })
  variant: DsTabVariant = 'line';

  /** Set by `<ds-tabs>`. */
  @property({ reflect: true })
  size: DsTabSize = 'md';

  /** Set by `<ds-tabs>`: the one selected tab. */
  @property({ type: Boolean, reflect: true })
  selected = false;

  private internals: ElementInternals | undefined;

  constructor() {
    super();
    try {
      this.internals = this.attachInternals();
      this.internals.role = 'tab';
    } catch {
      /* no ElementInternals: the role is the page's */
    }
  }

  override connectedCallback(): void {
    super.connectedCallback();
    // The tab goes into the tablist of its <ds-tabs>, not into the panels' slot.
    if (!this.hasAttribute('slot')) this.setAttribute('slot', 'tab');
  }

  protected override updated(changed: PropertyValues): void {
    if (this.internals && (changed.has('selected') || changed.has('disabled'))) {
      this.internals.ariaSelected = this.selected ? 'true' : 'false';
      this.internals.ariaDisabled = this.disabled ? 'true' : null;
    }
  }

  private syncIcon = (event: Event): void => {
    const slot = event.target as HTMLSlotElement;
    slot.parentElement?.classList.toggle('has-icon', slot.assignedElements().length > 0);
  };

  protected override render(): TemplateResult {
    return html`<span class="icon" part="icon" aria-hidden="true"><slot name="icon" @slotchange=${this.syncIcon}></slot></span
      ><span class="label" part="label"><slot></slot></span>`;
  }
}

if (!customElements.get(DsTab.tagName)) {
  customElements.define(DsTab.tagName, DsTab);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-tab': DsTab;
  }
}
