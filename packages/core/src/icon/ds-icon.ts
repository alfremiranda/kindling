import { LitElement, css, svg, nothing, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { GLYPHS, type DsIconName } from './glyphs.js';

export type { DsIconName } from './glyphs.js';
export type DsIconSize = 'sm' | 'md' | 'lg';

/**
 * `<ds-icon>` — a single Lucide glyph on a 24-grid, sized by the control that places it and
 * coloured by the text it sits next to. Generated from icon.spec.json (0.1.0) · Figma 64:256.
 *
 * @element ds-icon
 *
 * @attr {string} name - Lucide glyph id. Unknown names render nothing and log a dev warning
 *   instead of a broken box (icon.spec.json behavior[]).
 * @attr {'sm'|'md'|'lg'} size - code-only, no Figma variant (05 F27b). Default `md`.
 * @attr {string} label - accessible name. Empty (default) = decorative: `aria-hidden="true"`,
 *   no role. Set = `role="img"` + `aria-label`.
 *
 * @csspart glyph - the inner `<svg>` element, for host-level colour/size overrides.
 */
export class DsIcon extends LitElement {
  static readonly tagName = 'ds-icon';

  // No interactive behaviour of its own (a11y.focus.model = "none", R7) — delegatesFocus is the
  // house default for every component regardless, so a future interactive glyph never regresses it.
  static override shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static override styles = css`
    :host {
      /* Size tokens (AGENTS.md R5, R8 · internal-alias-block.md) */
      --_ico-sm: calc(var(--ds-size-icon-sm, 16) * 1px);
      --_ico-md: calc(var(--ds-size-icon-md, 20) * 1px);
      --_ico-lg: calc(var(--ds-size-icon-lg, 24) * 1px);

      display: inline-flex;
      inline-size: var(--_ico-md);
      block-size: var(--_ico-md);
      color: var(--ds-icon-foreground-default, currentColor);
      flex-shrink: 0;
      line-height: 0;
    }

    :host([size='sm']) {
      inline-size: var(--_ico-sm);
      block-size: var(--_ico-sm);
    }

    :host([size='lg']) {
      inline-size: var(--_ico-lg);
      block-size: var(--_ico-lg);
    }

    svg {
      display: block;
      inline-size: 100%;
      block-size: 100%;
    }

    /*
     * name="loader": continuous rotation. Native CSS, not a @kindling-ds/motion preset — a single-element,
     * non-orchestrated loop is native-first territory (09 M1/M2; icon.spec.json flags[].native-css-motion).
     * duration/loop resolves to 0ms under prefers-reduced-motion / [data-motion="reduced"]
     * (motion.json $extensions.kindling.modes.reduced), which stops the rotation and leaves the
     * static glyph in place — satisfying a11y.reducedMotion without a second code path (09 M12).
     */
    :host([name='loader']) svg {
      animation: ds-icon-spin var(--ds-duration-loop, 1000ms) var(--ds-easing-linear, linear) infinite;
      transform-origin: 50% 50%;
    }

    @keyframes ds-icon-spin {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }
  `;

  /** Lucide glyph id. Unknown values render nothing (behavior[] · icon-cnt-1). */
  @property({ reflect: true })
  name: DsIconName | (string & {}) = 'plus';

  /** code-only size — no Figma variant (props[].size.note). */
  @property({ reflect: true })
  size: DsIconSize = 'md';

  /** Accessible name. Empty = decorative (a11y.accessibleName). */
  @property()
  label = '';

  protected override render(): TemplateResult | typeof nothing {
    // an own key only: a name like "constructor" or "toString" is on every object and is not a glyph (icon-qa-5)
    const body = Object.hasOwn(GLYPHS, this.name) ? GLYPHS[this.name as DsIconName] : undefined;

    if (!body) {
      if (typeof console !== 'undefined') {
        console.warn(
          `<ds-icon>: unknown icon name "${this.name}" — rendering nothing. ` +
            'See https://lucide.dev/icons/ for the shipped set (icon.spec.json props[].name.values).',
        );
      }
      return nothing;
    }

    const decorative = this.label === '';

    return svg`<svg
      part="glyph"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden=${decorative ? 'true' : nothing}
      role=${decorative ? nothing : 'img'}
      aria-label=${decorative ? nothing : this.label}
    >${unsafeSVG(body)}</svg>`;
  }
}

if (!customElements.get(DsIcon.tagName)) {
  customElements.define(DsIcon.tagName, DsIcon);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-icon': DsIcon;
  }
}
