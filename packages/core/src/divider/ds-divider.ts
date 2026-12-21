import { LitElement, css, html, nothing, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';

export type DsDividerOrientation = 'horizontal' | 'vertical';

/**
 * `<ds-divider>` — a thin rule that separates groups of content or controls: the native `<hr>` in the shadow root, so a browser and assistive
 * technology both read it as a separator. It is decorative: it carries no name, takes no focus and never fires an event, and it must never be the only
 * cue for a group (a group that needs a name gets a heading or a label). `horizontal` fills the width of its container; `vertical` fills its height
 * (a toolbar, a menu bar) and sets `aria-orientation="vertical"`, because horizontal is the implicit default of a separator. Length always comes from
 * layout; the thickness is the one token `divider/thickness`.
 * Generated from divider.spec.json (0.1.0) · Figma 600:11133.
 *
 * @element ds-divider
 *
 * @attr {'horizontal'|'vertical'} orientation - Default `horizontal`. Any other value is treated as `horizontal`.
 *
 * @csspart root - The native `<hr>`.
 */
export class DsDivider extends LitElement {
  static readonly tagName = 'ds-divider';

  static override styles = css`
    :host {
      /* Internal alias block (AGENTS.md R5 · internal-alias-block.md). Tokens are unitless; the calc() wrapper is
         the only place px appears. */
      --_t: calc(var(--ds-divider-thickness, 1) * 1px);
      --_bg: var(--ds-divider-color);

      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    /* A vertical divider is a flex or grid item that stretches to the height of its row; the host takes the thickness and the rule fills it. */
    :host([orientation='vertical']) {
      align-self: stretch;
      inline-size: var(--_t);
      flex: none;
    }

    hr {
      display: block;
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      border: 0;
      background: var(--_bg);
      inline-size: 100%;
      block-size: var(--_t);
    }

    :host([orientation='vertical']) hr {
      inline-size: var(--_t);
      block-size: 100%;
      /* a vertical rule in a container with no height of its own still shows; the container sets the real length */
      min-block-size: var(--_t);
    }

    /* Forced colours (High Contrast): the background fill is replaced, so the rule is drawn in a system colour to stay visible. */
    @media (forced-colors: active) {
      hr {
        forced-color-adjust: none;
        background: CanvasText;
      }
    }
  `;

  /** The axis of the rule (props[orientation]). */
  @property({ reflect: true })
  orientation: DsDividerOrientation = 'horizontal';

  protected override render(): TemplateResult {
    const vertical = this.orientation === 'vertical';
    return html`<hr part="root" aria-orientation=${vertical ? 'vertical' : nothing} />`;
  }
}

if (!customElements.get(DsDivider.tagName)) {
  customElements.define(DsDivider.tagName, DsDivider);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-divider': DsDivider;
  }
}
