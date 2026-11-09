import { LitElement, css, html, nothing, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import '../icon/ds-icon.js';

export type DsBadgeTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';
export type DsBadgeEmphasis = 'subtle' | 'solid';

/** The glyph a tone shows when `icon` is set and no icon is slotted (badge.spec.json props[icon]). */
export const BADGE_GLYPH: Record<DsBadgeTone, string> = {
  neutral: 'info',
  info: 'info',
  success: 'check-circle',
  warning: 'alert-triangle',
  danger: 'alert-circle',
};

/**
 * `<ds-badge>` — a short status label, 24 px tall, in five tones and two emphases, with an optional leading icon. Plain
 * inline text: not interactive, not focusable, no role. If a badge changes after load and the change matters, the
 * consumer announces it (a `role="status"` container), not the badge.
 * Generated from badge.spec.json (0.2.0) · Figma 342:4568.
 *
 * @element ds-badge
 *
 * @slot - The status text: one to three words or a number. Used instead of the `label` attribute when both are given.
 * @slot icon - One `<ds-icon>`, shown when `icon` is set; replaces the tone's default glyph.
 *
 * @attr {'neutral'|'info'|'success'|'warning'|'danger'} tone - Default `neutral`.
 * @attr {'subtle'|'solid'} emphasis - Default `subtle`: a tinted fill with a hairline border. `solid` is a strong fill with no border.
 * @attr {string} label - The status text, when no text is slotted.
 * @attr {boolean} icon - Shows the leading icon: the tone's default glyph, or the one you slot. Decorative.
 *
 * @csspart root - The inline element consumers place and style.
 * @csspart icon - The decorative icon wrapper.
 * @csspart label - The status text.
 */
export class DsBadge extends LitElement {
  static readonly tagName = 'ds-badge';

  static override styles = css`
    :host {
      /* Internal alias block (AGENTS.md R5, R10 · internal-alias-block.md). Tokens are unitless; the calc() wrapper is
         the only place px appears. */
      --_h: calc(var(--ds-size-component-xs, 24) * 1px);
      --_pad: calc(var(--ds-spacing-inline-sm, 8) * 1px);
      --_gap: calc(var(--ds-spacing-inline-xs, 4) * 1px);
      --_rad: calc(var(--ds-radius-control, 6) * 1px);
      --_bw: calc(var(--ds-size-border-default, 1) * 1px);
      --_ico: calc(var(--ds-size-icon-sm, 16) * 1px);

      /* neutral, subtle: the default; the rules below swap the three colours */
      --_bg: var(--ds-badge-background-neutral-subtle);
      --_fg: var(--ds-badge-foreground-neutral-subtle);
      --_bd: var(--ds-badge-border-neutral-subtle);

      display: inline-flex;
      /* Centred on the text of its line: sitting on the baseline made a 24 px box lift a 30 px heading line by a pixel. */
      vertical-align: middle;
    }

    :host([tone='info']) {
      --_bg: var(--ds-badge-background-info-subtle);
      --_fg: var(--ds-badge-foreground-info-subtle);
      --_bd: var(--ds-badge-border-info-subtle);
    }
    :host([tone='success']) {
      --_bg: var(--ds-badge-background-success-subtle);
      --_fg: var(--ds-badge-foreground-success-subtle);
      --_bd: var(--ds-badge-border-success-subtle);
    }
    :host([tone='warning']) {
      --_bg: var(--ds-badge-background-warning-subtle);
      --_fg: var(--ds-badge-foreground-warning-subtle);
      --_bd: var(--ds-badge-border-warning-subtle);
    }
    :host([tone='danger']) {
      --_bg: var(--ds-badge-background-danger-subtle);
      --_fg: var(--ds-badge-foreground-danger-subtle);
      --_bd: var(--ds-badge-border-danger-subtle);
    }

    /* solid: a strong fill, inverse text, no border */
    :host([emphasis='solid']) {
      --_bg: var(--ds-badge-background-neutral-solid);
      --_fg: var(--ds-badge-foreground-neutral-solid);
      --_bw: 0;
    }
    :host([emphasis='solid'][tone='info']) {
      --_bg: var(--ds-badge-background-info-solid);
      --_fg: var(--ds-badge-foreground-info-solid);
    }
    :host([emphasis='solid'][tone='success']) {
      --_bg: var(--ds-badge-background-success-solid);
      --_fg: var(--ds-badge-foreground-success-solid);
    }
    :host([emphasis='solid'][tone='warning']) {
      --_bg: var(--ds-badge-background-warning-solid);
      --_fg: var(--ds-badge-foreground-warning-solid);
    }
    :host([emphasis='solid'][tone='danger']) {
      --_bg: var(--ds-badge-background-danger-solid);
      --_fg: var(--ds-badge-foreground-danger-solid);
    }

    .root {
      display: inline-flex;
      align-items: center;
      gap: var(--_gap);
      box-sizing: border-box;
      min-block-size: var(--_h);
      padding-inline: var(--_pad);
      border: var(--_bw) solid var(--_bd);
      border-radius: var(--_rad);
      background: var(--_bg);
      color: var(--_fg);
      /* typography/label/sm — mirrors .ds-type-label-sm in typography.css; the label never wraps */
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-label-sm);
      font-size: calc(var(--ds-typography-size-label-sm) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-label-sm) / 16 * 1rem);
      letter-spacing: 0;
      white-space: nowrap;
    }

    .icon {
      flex: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      inline-size: var(--_ico);
      block-size: var(--_ico);
      --ds-icon-foreground-default: var(--_fg);
    }

    /* A slotted icon is held to the 16 px slot (badge-qa-2). */
    ::slotted(*) {
      inline-size: var(--_ico);
      block-size: var(--_ico);
    }

    .label {
      min-width: 0;
    }

    /* Forced colours (High Contrast): the fill is replaced, so a border keeps the badge's shape and the text its system colour. */
    @media (forced-colors: active) {
      .root {
        border: calc(var(--ds-size-border-default, 1) * 1px) solid ButtonText;
        color: ButtonText;
      }
      .icon {
        --ds-icon-foreground-default: ButtonText;
      }
    }
  `;

  /** The tone (props[tone]). */
  @property({ reflect: true })
  tone: DsBadgeTone = 'neutral';

  /** `subtle` is a tinted fill with a hairline border; `solid` a strong fill with none (props[emphasis]). */
  @property({ reflect: true })
  emphasis: DsBadgeEmphasis = 'subtle';

  /** The status text, when no text is slotted (props[label]). */
  @property()
  label = '';

  /** Shows the leading icon (props[icon]). */
  @property({ type: Boolean, reflect: true })
  icon = false;

  private warnedEmpty = false;

  /** Dev only, once (badge-qa-5): a badge with no text is a blank chip that assistive technology cannot read. */
  protected override updated(): void {
    if (this.warnedEmpty || typeof console === 'undefined') return;
    const hasText = this.label.trim() !== '' || Array.from(this.childNodes).some((n) => (n.nodeType === Node.TEXT_NODE ? (n.textContent ?? '').trim() !== '' : n instanceof Element && n.getAttribute('slot') !== 'icon'));
    if (!hasText) {
      this.warnedEmpty = true;
      console.warn('<ds-badge>: no text. A badge says its status in words: set `label` or slot text (badge.spec.json content.note).');
    }
  }

  protected override render(): TemplateResult {
    const glyph = BADGE_GLYPH[this.tone] ?? BADGE_GLYPH.neutral;
    return html`<span class="root" part="root">
      ${this.icon ? html`<span class="icon" part="icon" aria-hidden="true"><slot name="icon"><ds-icon name=${glyph} size="sm"></ds-icon></slot></span>` : nothing}
      <span class="label" part="label"><slot>${this.label}</slot></span>
    </span>`;
  }
}

if (!customElements.get(DsBadge.tagName)) {
  customElements.define(DsBadge.tagName, DsBadge);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-badge': DsBadge;
  }
}
