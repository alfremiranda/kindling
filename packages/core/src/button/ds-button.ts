import { LitElement, css, html, nothing, unsafeCSS, type TemplateResult } from 'lit';
import { AriaRefs } from '../internal/aria-refs.js';
import { property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import '../icon/ds-icon.js';

export type DsButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type DsButtonSize = 'sm' | 'md' | 'lg';
export type DsButtonType = 'button' | 'submit' | 'reset';

const VARIANTS: readonly DsButtonVariant[] = ['primary', 'secondary', 'outline', 'ghost', 'danger'];

/**
 * One rule set per variant. Every colour is a component token (R1) — `button/<property>/<variant>/<state>`.
 * The states resolve into three private custom properties (`--_bg`, `--_fg`, `--_bd`) so the base rule
 * below reads them once and never restates a colour. Source order is the precedence (button.spec.json
 * stateModel.precedence): default → hover → focus → active → loading → disabled, so `loading` beats the
 * pointer states and `disabled` beats everything, `disabled AND loading` included.
 */
const variantStyles = (variant: DsButtonVariant) => {
  const t = (property: 'background' | 'foreground' | 'border', state: string) =>
    `var(--ds-button-${property}-${variant}-${state})`;
  const set = (state: string) => `--_bg: ${t('background', state)}; --_fg: ${t('foreground', state)}; --_bd: ${t('border', state)};`;
  const root = `:host([variant='${variant}']) button`;
  return unsafeCSS(`
    ${root} { ${set('default')} }
    ${root}:hover { ${set('hover')} }
    ${root}:focus-visible { ${set('focus')} }
    ${root}:active { ${set('active')} }
    ${root}[aria-busy='true'] { ${set('loading')} }
    ${root}[aria-disabled='true'] { ${set('disabled')} }
  `);
};

/**
 * `<ds-button>` — triggers an action. One primary per view (01 U1). Generated from button.spec.json
 * (0.2.0) · Figma 8:1054.
 *
 * @element ds-button
 *
 * @slot - The label. Verbs in sentence case, ≤ 3 words (`Save changes`).
 * @slot leading - Icon shown before the label. Revealed by `leading-icon`.
 * @slot trailing - Icon shown after the label. Revealed by `trailing-icon`.
 *
 * @attr {'primary'|'secondary'|'outline'|'ghost'|'danger'} variant - Default `primary`.
 * @attr {'sm'|'md'|'lg'} size - Default `md`.
 * @attr {boolean} disabled - Renders `aria-disabled="true"`, never the `disabled` attribute (R8).
 * @attr {boolean} loading - Renders `aria-busy="true"` and a spinner; activation is ignored.
 * @attr {boolean} leading-icon - Reveals the `leading` slot.
 * @attr {boolean} trailing-icon - Reveals the `trailing` slot.
 * @attr {boolean} full-width - Fills the container's inline axis.
 * @attr {'button'|'submit'|'reset'} type - Default `button`. `submit`/`reset` act on the owning form.
 *
 * @fires ds-click - Activated while neither disabled nor loading. Bubbles and is composed.
 *
 * @csspart root - The inner `<button>`.
 * @csspart label - The label wrapper.
 * @csspart leading - The leading-icon wrapper (present only while `leading-icon` is set and not loading).
 * @csspart trailing - The trailing-icon wrapper (present only while `trailing-icon` is set).
 */
export class DsButton extends AriaRefs(LitElement, 'button') {
  static readonly tagName = 'ds-button';

  // R7: focus is delegated to the inner <button>; createRenderRoot() is never overridden.
  static override shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static override styles = [
    css`
      :host {
        /* Internal alias block (AGENTS.md R5, R10 · internal-alias-block.md). Tokens are unitless; the
           calc() wrapper is the only place px appears. */
        --_sz-sm: calc(var(--ds-size-component-sm, 32) * 1px);
        --_sz-md: calc(var(--ds-size-component-md, 40) * 1px);
        --_sz-lg: calc(var(--ds-size-component-lg, 48) * 1px);
        --_ico-sm: calc(var(--ds-size-icon-sm, 16) * 1px);
        --_ico-md: calc(var(--ds-size-icon-md, 20) * 1px);
        --_ico-lg: calc(var(--ds-size-icon-lg, 24) * 1px);
        --_bw: calc(var(--ds-size-border-default, 1) * 1px);
        --_bw-focus: calc(var(--ds-size-border-focus, 3) * 1px);
        --_rad: calc(var(--ds-radius-control, 6) * 1px);
        --_touch: calc(var(--ds-size-touch-target, 44) * 1px);
        --_pad-sm: calc(var(--ds-spacing-inline-md, 12) * 1px);
        --_pad-md: calc(var(--ds-spacing-inline-lg, 16) * 1px);
        --_pad-lg: calc(var(--ds-spacing-inline-xl, 20) * 1px);
        --_gap-sm: calc(var(--ds-spacing-inline-xs, 4) * 1px);
        --_gap-md: calc(var(--ds-spacing-inline-sm, 8) * 1px);

        /* Per-size values, defaulting to md; :host([size]) below swaps them. */
        --_h: var(--_sz-md);
        --_pad: var(--_pad-md);
        --_gap: var(--_gap-md);
        --_ico: var(--_ico-md);

        display: inline-flex;
        max-width: 100%;
        vertical-align: middle;
      }

      :host([size='sm']) {
        --_h: var(--_sz-sm);
        --_pad: var(--_pad-sm);
        --_gap: var(--_gap-sm);
        --_ico: var(--_ico-sm);
      }

      :host([size='lg']) {
        --_h: var(--_sz-lg);
        --_pad: var(--_pad-lg);
        --_gap: var(--_gap-md);
        --_ico: var(--_ico-lg);
      }

      :host([full-width]) {
        display: flex;
        width: 100%;
      }

      button {
        position: relative;
        box-sizing: border-box;
        max-width: 100%;
        display: inline-flex;
        align-items: center; /* R10: height comes from min-height; centring is align-items, not padding */
        justify-content: center;
        gap: var(--_gap);
        min-height: var(--_h); /* R10: on the inner element, never on :host */
        margin: 0;
        padding-block: 0;
        padding-inline: var(--_pad);
        border: var(--_bw) solid var(--_bd);
        border-radius: var(--_rad);
        background: var(--_bg);
        color: var(--_fg);
        /* typography/label/md — mirrors .ds-type-label-md in typography.css */
        font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
        font-weight: var(--ds-typography-weight-label-md);
        font-size: calc(var(--ds-typography-size-label-md) / 16 * 1rem);
        line-height: calc(var(--ds-typography-line-height-label-md) / 16 * 1rem);
        letter-spacing: 0;
        cursor: pointer;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
        transition-property: background-color, color, border-color;
        transition-duration: var(--ds-duration-fast, 120ms);
        transition-timing-function: var(--ds-easing-standard, ease);
      }

      :host([full-width]) button {
        width: 100%;
      }

      /* default → active is duration/instant (09 M19). Under reduced motion both durations are 0. */
      button:active {
        transition-duration: var(--ds-duration-instant, 0ms);
      }

      /* F13a double ring: size/border/focus in color/action/primary/focus, outside the element with a gap
         of the same width that shows the surrounding background. Drawn for keyboard focus only. It stays
         visible while loading or disabled (R8: focus survives). */
      button:focus-visible {
        outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus);
        outline-offset: var(--_bw-focus);
      }

      button[aria-disabled='true'] {
        cursor: not-allowed;
      }

      button[aria-busy='true']:not([aria-disabled='true']) {
        cursor: progress;
      }

      /* min-width and overflow-wrap let a long label wrap, even one with no break opportunity, instead of
         pushing the button wider than its container. */
      [part='label'] {
        display: inline-flex;
        align-items: center;
        min-width: 0;
        overflow-wrap: anywhere;
        text-align: center;
      }

      /* Loading keeps the button's width (button.spec.json behavior[2], button-qa-2). With a leading icon the
         spinner takes that slot's box, so nothing moves. With none, the spinner is prepended and would add
         its box plus one gap; an idle button with no leading icon therefore already holds that space, split
         evenly across the label's two sides so it stays centred. The reserved amount is the spinner's own box
         (--_ico) plus the flex gap (--_gap), never a literal length. */
      :host(:not([leading-icon])) button:not([aria-busy='true']) [part='label'] {
        margin-inline: calc((var(--_ico) + var(--_gap)) / 2);
      }

      [part='leading'],
      [part='trailing'] {
        display: inline-flex;
        align-items: center;
        flex-shrink: 0;
      }

      /* leading / trailing / spinner all render at size/icon/<size> (button.spec.json tokens[]). */
      ::slotted(*) {
        inline-size: var(--_ico);
        block-size: var(--_ico);
        flex-shrink: 0;
      }

      /* Every icon in the button takes the label's colour, not the icon token (Figma binds each glyph to
         button/foreground/<variant>/<state>). ds-icon colours itself with --ds-icon-foreground-default, which
         tokens.css defines on :root, so without this a slotted <ds-icon> never reaches currentColor. Custom
         properties inherit along the flat tree, so setting it on the slot wrappers reaches the slotted icon.
         The spinner is a <ds-icon> (name="loader") in the button's own tree. It rotates with duration/loop +
         easing/linear and stops under reduced motion because duration/loop resolves to 0 there (09 M12); no
         second code path. */
      [part='leading'],
      [part='trailing'],
      ds-icon.spinner {
        --ds-icon-foreground-default: currentColor;
      }

      /* F28: on tablet and mobile a button whose visual height is below size/touch/target keeps that visual
         size and gets a transparent extender up to it (sm 32 → 44, md 40 → 44; lg needs none, hence the
         min()). inset is measured from the padding box, so the border width is folded in. Mobile-first
         (10 D1): the extender is the base and desktop removes it. The breakpoint is the Layout-mode
         boundary the token build uses (--ds-layout-breakpoint-desktop, 1280): CSS cannot read a custom
         property inside @media. */
      button::after {
        content: '';
        position: absolute;
        inset-inline: 0;
        inset-block: min(0px, calc((var(--_h) - var(--_touch)) / 2 - var(--_bw)));
      }

      @media (min-width: 1280px) {
        button::after {
          content: none;
        }
      }
    `,
    ...VARIANTS.map(variantStyles),
  ];

  /** Visual alternative (props[variant]). */
  @property({ reflect: true })
  variant: DsButtonVariant = 'primary';

  /** Size scale (props[size]). Figma's Small/Medium/Large map to sm/md/lg (03 N8a). */
  @property({ reflect: true })
  size: DsButtonSize = 'md';

  /** Renders `aria-disabled`, never `disabled` (R8). */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Renders `aria-busy` and the spinner; activation is ignored. */
  @property({ type: Boolean, reflect: true })
  loading = false;

  /** Reveals the `leading` slot. */
  @property({ type: Boolean, reflect: true, attribute: 'leading-icon' })
  leadingIcon = false;

  /** Reveals the `trailing` slot. */
  @property({ type: Boolean, reflect: true, attribute: 'trailing-icon' })
  trailingIcon = false;

  /** Fills the container's inline axis (code-only). */
  @property({ type: Boolean, reflect: true, attribute: 'full-width' })
  fullWidth = false;

  /** Forwarded to the inner <button> and, for submit/reset, to the owning form (code-only). */
  @property({ reflect: true })
  type: DsButtonType = 'button';

  /**
   * Accessible name for icon-only use. Mirrored onto the inner <button>, because the host's own
   * aria-label would not name the element that actually has the role.
   */
  @property({ attribute: 'aria-label' })
  override ariaLabel: string | null = null;

  private warnedNoName = false;

  /** Blocked = disabled or loading: no ds-click, no native click, no form action (R8, button-int-9). */
  private get blocked(): boolean {
    return this.disabled || this.loading;
  }

  private handleClick = (event: MouseEvent): void => {
    if (this.blocked) {
      // Stop before the event leaves the inner button so neither the host's `click` listeners nor a
      // parent form ever see it. preventDefault stops the native activation behaviour too.
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }

    this.dispatchEvent(new CustomEvent('ds-click', { detail: {}, bubbles: true, composed: true }));

    // A <button> inside a shadow root is not associated with the page's form, so submit/reset are relayed
    // to the nearest ancestor form. This deliberately avoids `formAssociated`: a form-associated element
    // honours a `disabled` attribute by going unfocusable, which would break R8 (keyboard focus survives).
    const form = this.closest('form');
    if (form && this.type === 'submit') form.requestSubmit();
    else if (form && this.type === 'reset') form.reset();
  };

  /** True when the default slot has content: non-blank text or any element that is not slotted elsewhere. */
  private get hasLabel(): boolean {
    return Array.from(this.childNodes).some((n) =>
      n.nodeType === Node.TEXT_NODE ? (n.textContent ?? '').trim() !== '' : n instanceof Element && !n.hasAttribute('slot'),
    );
  }

  protected override updated(): void {
    // button-cnt-2: an icon with no label needs an aria-label. Dev-only, once per element.
    // A name from outside counts too: a `<ds-tooltip purpose="label">` gives it through ariaLabelledByElements.
    if (this.warnedNoName || this.ariaLabel || this.ariaLabelledByElements?.length) return;
    const iconOnly = (this.leadingIcon || this.trailingIcon) && !this.hasLabel;
    if (iconOnly && typeof console !== 'undefined') {
      this.warnedNoName = true;
      console.warn(
        '<ds-button>: an icon with no label has no accessible name — set aria-label on the button ' +
          '(button.spec.json a11y.accessibleName).',
      );
    }
  }

  protected override render(): TemplateResult {
    // stateModel.precedence[0]: loading swaps the leading slot for the spinner, or prepends it when there is
    // no leading icon. The label and the trailing slot stay.
    const start = this.loading
      ? html`<ds-icon class="spinner" name="loader" size=${this.size} aria-hidden="true"></ds-icon>`
      : this.leadingIcon
        ? html`<span part="leading"><slot name="leading"></slot></span>`
        : nothing;

    return html`<button
      part="root"
      type=${this.type}
      aria-disabled=${ifDefined(this.disabled ? 'true' : undefined)}
      aria-busy=${ifDefined(this.loading ? 'true' : undefined)}
      aria-label=${ifDefined(this.ariaLabel ?? undefined)}
      @click=${this.handleClick}
    >
      ${start}<span part="label"><slot></slot></span
      >${this.trailingIcon ? html`<span part="trailing"><slot name="trailing"></slot></span>` : nothing}
    </button>`;
  }
}

if (!customElements.get(DsButton.tagName)) {
  customElements.define(DsButton.tagName, DsButton);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-button': DsButton;
  }
}
