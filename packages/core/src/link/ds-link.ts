import { LitElement, css, html, nothing, type TemplateResult } from 'lit';
import { AriaRefs } from '../internal/aria-refs.js';
import { property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import '../icon/ds-icon.js';

export type DsLinkVariant = 'inline' | 'standalone';
export type DsLinkSize = 'md' | 'sm';

/**
 * `<ds-link>` — a link that goes somewhere: the native `<a href>` in the shadow root, so it is a real link to the browser and to assistive
 * technology (Tab focuses it, Enter follows it, never Space). `inline` sits in running text, inherits its font and is always underlined, because
 * colour alone must never mark a link inside text; `standalone` (a link on its own, in a list or under a field) uses the label text style and is
 * underlined on hover and focus. A link navigates: anything that acts in place (save, open a dialog) is a Button. With no `href` it renders its
 * text and is not a link. `external` opens a new tab (`rel="noopener"`), shows an icon and adds a hidden "(opens in a new tab)" to the name.
 * Visited and active are the browser's: no style of its own.
 * Generated from link.spec.json (0.2.0) · Figma 403:8598.
 *
 * @element ds-link
 *
 * @attr {string} href - Required: where it goes. Without it there is no link, only text.
 * @attr {'inline'|'standalone'} variant - Default `inline`.
 * @attr {'md'|'sm'} size - Standalone only; an inline link inherits the surrounding font. Default `md`.
 * @attr {boolean} external - Opens in a new tab, shows the external-link icon and adds the hidden words to the name.
 * @attr {string} external-label - The hidden words an external link adds to its name, for the page's language. Default `opens in a new tab`, drawn in brackets.
 * @attr {string} download - Passed to the native `download`: the file name, or empty for the default.
 *
 * @slot - The text: it must make sense out of context ("billing settings", not "click here").
 * @slot icon - One `<ds-icon>` after the text; `external` shows its own.
 *
 * @csspart link - The native anchor.
 * @csspart icon - The icon wrapper.
 */
export class DsLink extends AriaRefs(LitElement, 'a') {
  static readonly tagName = 'ds-link';

  static override shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static override styles = css`
    :host {
      /* Internal alias block (AGENTS.md R5, R10 · internal-alias-block.md). Tokens are unitless; the calc() wrapper is
         the only place px appears. */
      --_gap: calc(var(--ds-spacing-inline-xs, 4) * 1px);
      --_ico: calc(var(--ds-size-icon-sm, 16) * 1px);
      --_ul: calc(var(--ds-size-border-default, 1) * 1px);
      --_ul-hover: calc(var(--ds-size-border-strong, 2) * 1px);
      --_offset: calc(3 * 1px);
      --_bw-focus: calc(var(--ds-size-border-focus, 3) * 1px);
      --_rad: calc(var(--ds-radius-indicator, 4) * 1px);
      --_fg: var(--ds-link-foreground-default);

      display: inline;
    }

    :host([hidden]) {
      display: none;
    }

    [hidden] {
      display: none !important;
    }

    a,
    .text {
      /* inline: the surrounding font; the standalone rules below set the text style */
      font: inherit;
      /* an unbroken string breaks rather than overflowing its column (link-qa-1); break-word, not anywhere, so a link in a table cell or a flex row keeps its whole word as plain text does (link-qa-13) */
      overflow-wrap: break-word;
      -webkit-tap-highlight-color: transparent;
    }
    /* with no href it is plain text in the surrounding colour, not something that looks like a link (link-qa-5) */
    .text {
      color: inherit;
    }

    a {
      color: var(--_fg);
      max-inline-size: 100%;
      /* a link that wraps gets its decoration and its ring on every line */
      box-decoration-break: clone;
      -webkit-box-decoration-break: clone;
      border-radius: var(--_rad);
      text-decoration-line: underline;
      text-decoration-thickness: var(--_ul);
      text-underline-offset: var(--_offset);
      cursor: pointer;
      transition-property: color;
      transition-duration: var(--ds-duration-fast, 120ms);
      transition-timing-function: var(--ds-easing-standard, ease);
      --ds-icon-foreground-default: currentColor;
    }
    /* only where there is a pointer that can hover: after a tap a link must not stay in its hover look (link-qa-7) */
    @media (hover: hover) {
      a:hover {
        --_fg: var(--ds-link-foreground-hover);
        text-decoration-thickness: var(--_ul-hover);
      }
    }

    /* Standalone: the label text style, underlined only on hover and focus */
    :host([variant='standalone']) a {
      /* a standalone link is a target of its own: at least 24 px tall (SC 2.5.8) */
      display: inline-flex;
      align-items: center;
      min-block-size: calc(var(--ds-size-component-xs, 24) * 1px);
      text-decoration-line: none;
      /* typography/label/md — mirrors .ds-type-label-md in typography.css */
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-label-md);
      font-size: calc(var(--ds-typography-size-label-md) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-label-md) / 16 * 1rem);
    }
    :host([variant='standalone'][size='sm']) a {
      /* typography/label/sm */
      font-weight: var(--ds-typography-weight-label-sm);
      font-size: calc(var(--ds-typography-size-label-sm) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-label-sm) / 16 * 1rem);
    }
    :host([variant='standalone']) a:focus-visible {
      text-decoration-line: underline;
    }
    @media (hover: hover) {
      :host([variant='standalone']) a:hover {
        text-decoration-line: underline;
      }
    }

    /* F13a double ring on keyboard focus only */
    a:focus {
      outline: none;
    }
    a:focus-visible {
      outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus);
      outline-offset: var(--_bw-focus);
    }

    .icon {
      display: inline-flex;
      vertical-align: middle;
      inline-size: var(--_ico);
      block-size: var(--_ico);
      margin-inline-start: var(--_gap);
      /* the underline stops at the text: the icon is not underlined */
      text-decoration-line: none;
    }
    .label {
      min-inline-size: 0;
    }
    .joiner {
      white-space: nowrap;
    }
    .icon ::slotted(*) {
      inline-size: var(--_ico);
      block-size: var(--_ico);
    }
    .icon:not(.has-icon) {
      display: none;
    }

    .visually-hidden {
      position: absolute;
      max-inline-size: 0;
      max-block-size: 0;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    /* Forced colours (High Contrast): links take the system link colour, and the underline stays. */
    @media (forced-colors: active) {
      a {
        color: LinkText;
        --ds-icon-foreground-default: LinkText;
      }
      a:focus-visible {
        outline-color: Highlight;
      }
    }
  `;

  /** Where it goes (props[href]). Without it there is no link. */
  @property()
  href = '';

  /** Inline in text or on its own (props[variant]). */
  @property({ reflect: true })
  variant: DsLinkVariant = 'inline';

  /** Standalone only (props[size]). */
  @property({ reflect: true })
  size: DsLinkSize = 'md';

  /** Opens in a new tab and says so (props[external]). */
  @property({ type: Boolean, reflect: true })
  external = false;

  /** The hidden words an external link adds to its name, for the page's language (code-only). */
  @property({ attribute: 'external-label' })
  externalLabel = 'opens in a new tab';

  /** Passed to `<a download>` (props[download]). An empty attribute downloads under the file's own name. */
  @property()
  download: string | undefined = undefined;

  private syncIcon = (event: Event): void => {
    const slot = event.target as HTMLSlotElement;
    slot.parentElement?.classList.toggle('has-icon', slot.assignedElements().length > 0);
  };

  protected override render(): TemplateResult {
    if (!this.href) return html`<span class="text" part="link"><slot></slot></span>`;
    const external = this.external;
    return html`<a
      part="link"
      href=${this.href}
      target=${ifDefined(external ? '_blank' : undefined)}
      rel=${ifDefined(external ? 'noopener' : undefined)}
      download=${ifDefined(this.download === undefined ? undefined : this.download)}
      ><span class="label"><slot></slot></span
      >${external
        ? html`<span class="joiner" aria-hidden="true">&#8288;</span><span class="icon has-icon" part="icon" aria-hidden="true"><ds-icon name="external-link" size="sm"></ds-icon></span
            ><span class="visually-hidden"> (${this.externalLabel?.trim() || 'opens in a new tab'})</span>`
        : html`<span class="icon" part="icon" aria-hidden="true"><slot name="icon" @slotchange=${this.syncIcon}></slot></span>`}</a
    >`;
  }
}

if (!customElements.get(DsLink.tagName)) {
  customElements.define(DsLink.tagName, DsLink);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-link': DsLink;
  }
}
