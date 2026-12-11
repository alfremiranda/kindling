import { LitElement, css, html, type TemplateResult } from 'lit';
import { property, state } from 'lit/decorators.js';

export type DsCardVariant = 'outlined' | 'elevated';

let cardIds = 0;

/**
 * `<ds-card>` — a grouping surface for related content: optional 16:9 media, a title and a description, a body slot and a
 * footer of one or two actions. It is a plain surface: not focusable, not a link and not a button. A clickable card uses the
 * stretched-link pattern: one `<a>` inside the title whose `::after` covers the card (see the docs for the two lines of CSS);
 * the footer sits above that link so its buttons stay clickable, and the card draws a focus ring around itself while the link
 * has keyboard focus.
 * Standing alone it is an `article` named by its title; inside a list item it has no role of its own.
 * Generated from card.spec.json (0.2.0) · Figma 366:6223.
 *
 * @element ds-card
 *
 * @attr {'outlined'|'elevated'} variant - Default `outlined`: a 1 px `card/border`. `elevated` has the `elevation/2` shadow and no border.
 *
 * @slot media - One `img`, `picture` or `video`, shown 16:9 and clipped to the corners.
 * @slot title - A heading element at the page's level (h2 to h4). Names the card.
 * @slot description - Short text under the title.
 * @slot - The body: anything.
 * @slot footer - One or two `<ds-button size="sm">`.
 *
 * @csspart root - The surface.
 * @csspart media - The 16:9 media box.
 * @csspart header - The title and the description.
 * @csspart body - The body.
 * @csspart footer - The actions.
 */
export class DsCard extends LitElement {
  static readonly tagName = 'ds-card';

  static override styles = css`
    :host {
      /* Internal alias block (AGENTS.md R5, R10 · internal-alias-block.md). Tokens are unitless; the calc() wrapper is
         the only place px appears. */
      --_rad: calc(var(--ds-radius-surface, 16) * 1px);
      --_pad: calc(var(--ds-spacing-inset-md, 16) * 1px);
      --_gap: calc(var(--ds-spacing-stack-sm, 12) * 1px);
      --_gap-h: calc(var(--ds-spacing-inline-xs, 4) * 1px);
      --_gap-f: calc(var(--ds-spacing-inline-sm, 8) * 1px);
      --_bw: calc(var(--ds-size-border-default, 1) * 1px);
      --_bw-focus: calc(var(--ds-size-border-focus, 3) * 1px);

      display: block;
      /* a grid or flex cell may shrink below its content, so a long word cannot push its neighbour away (card-qa-2) */
      min-inline-size: 0;
      /* the stretched link's ::after is placed against the card */
      position: relative;
    }

    :host([hidden]) {
      display: none;
    }

    [hidden] {
      display: none !important;
    }

    .root {
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      inline-size: 100%;
      /* the corners clip the media; the double focus ring is drawn outside, so it sits on the root's outline, which overflow does not clip */
      overflow: hidden;
      border: var(--_bw) solid var(--ds-card-border);
      border-radius: var(--_rad);
      background: var(--ds-card-background);
      transition-property: border-color, box-shadow;
      transition-duration: var(--ds-duration-fast, 120ms);
      transition-timing-function: var(--ds-easing-standard, ease);
    }
    :host([variant='elevated']) .root {
      border-color: transparent;
      border-width: 0;
      /* a clear ring first, so the hover steps the ring in and the two lists pair up in the transition; the ring is first so the shadow never tints it (card-qa-27) */
      box-shadow: 0 0 0 var(--_bw) transparent, var(--ds-elevation-2);
    }

    /* A clickable card (a stretched link in the title) answers the pointer: the Outlined border steps to card/border/hover and the Elevated shadow
       up to elevation/3 with a card/border/hover ring. There is no pressed state (ruled 2026-11-10). Only where a pointer can hover. */
    @media (hover: hover) {
      .root.link-hover {
        border-color: var(--ds-card-border-hover);
      }
      /* Elevated: elevation/3 plus a one-pixel card/border/hover ring (ruled 2026-12-11: the shadow alone is invisible in dark). The ring is a spread shadow,
         not a border, so the box does not grow and nothing shifts; it is outside the box, so the media does not paint over it. */
      :host([variant='elevated']) .root.link-hover {
        border-color: transparent;
        box-shadow: 0 0 0 var(--_bw) var(--ds-card-border-hover), var(--ds-elevation-3);
      }
    }

    /* F13a double ring around the card while the stretched link has keyboard focus */
    .root.link-focus {
      outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus);
      outline-offset: var(--_bw-focus);
    }

    .media {
      aspect-ratio: 16 / 9;
      overflow: hidden;
      background: var(--ds-card-media-background);
    }
    .media ::slotted(*) {
      display: block;
      inline-size: 100%;
      block-size: 100%;
      object-fit: cover;
    }

    .content {
      display: flex;
      flex-direction: column;
      gap: var(--_gap);
      padding: var(--_pad);
    }

    .header {
      display: flex;
      flex-direction: column;
      gap: var(--_gap-h);
      min-inline-size: 0;
    }

    .title {
      color: var(--ds-card-title-foreground);
      /* typography/heading/sm — mirrors .ds-type-heading-sm in typography.css */
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-heading-sm);
      font-size: calc(var(--ds-typography-size-heading-sm) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-heading-sm) / 16 * 1rem);
      overflow-wrap: anywhere;
    }
    /* the slotted heading takes the card's title style, whatever its level: the level is the page's business, not the look's */
    .title ::slotted(*) {
      margin: 0;
      font: inherit;
      color: inherit;
    }

    .description {
      color: var(--ds-card-description-foreground);
      /* typography/body/sm — mirrors .ds-type-body-sm in typography.css */
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-body-sm);
      font-size: calc(var(--ds-typography-size-body-sm) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-body-sm) / 16 * 1rem);
      overflow-wrap: anywhere;
    }
    .description ::slotted(*) {
      margin: 0;
    }

    .body {
      min-inline-size: 0;
      overflow-wrap: anywhere;
      color: var(--ds-card-title-foreground);
    }

    /* The footer's controls sit above a stretched link's ::after, so they stay clickable; the empty part of the row does not, so a press
       beside a button still follows the link (card-qa-1). */
    .footer {
      display: flex;
      flex-wrap: wrap;
      gap: var(--_gap-f);
      pointer-events: none;
    }
    .footer ::slotted(*) {
      position: relative;
      z-index: 1;
      pointer-events: auto;
    }

    /* Forced colours (High Contrast): fills and shadows are replaced, so a border keeps the card's shape in both variants. */
    @media (forced-colors: active) {
      .root {
        border: calc(var(--ds-size-border-default, 1) * 1px) solid CanvasText;
        background: Canvas;
      }
      :host([variant='elevated']) .root {
        border-width: calc(var(--ds-size-border-default, 1) * 1px);
        border-color: CanvasText;
      }
      .title,
      .description,
      .body {
        color: CanvasText;
      }
      .root.link-focus {
        outline-color: Highlight;
      }
      @media (hover: hover) {
        .root.link-hover,
        :host([variant='elevated']) .root.link-hover {
          border-color: Highlight;
        }
      }
    }
  `;

  /** The look (props[variant]). */
  @property({ reflect: true })
  variant: DsCardVariant = 'outlined';

  @state() private hasMedia = false;
  @state() private hasTitle = false;
  @state() private hasDescription = false;
  @state() private hasBody = false;
  @state() private hasFooter = false;
  @state() private linkFocus = false;
  @state() private linkHover = false;

  private internals: ElementInternals | undefined;
  private watcher: MutationObserver | undefined;
  /** The `aria-labelledby` this card set itself, so it is only ever removed by the card that wrote it. */
  private ownLabelledBy: string | null = null;

  constructor() {
    super();
    try {
      this.internals = this.attachInternals();
    } catch {
      /* no ElementInternals: the role is the consumer's */
    }
  }

  private slotted = (name: string): Element[] => Array.from(this.children).filter((c) => (c.getAttribute('slot') ?? '') === name);

  /** Reads which slots have content. The light DOM is read directly so the first render is already right; `slotchange` keeps it so. */
  private syncSlots = (): void => {
    const has = (els: Element[]) => els.some((c) => (c.textContent ?? '').trim() !== '' || c.children.length > 0 || c.localName === 'img');
    this.hasMedia = this.slotted('media').length > 0;
    this.hasTitle = has(this.slotted('title'));
    this.hasDescription = has(this.slotted('description'));
    this.hasFooter = this.slotted('footer').length > 0;
    this.hasBody = Array.from(this.childNodes).some((n) =>
      n.nodeType === Node.TEXT_NODE ? (n.textContent ?? '').trim() !== '' : n instanceof Element && !n.hasAttribute('slot'),
    );
    this.syncSemantics();
    this.syncHover();
  };

  /** Article named by its title when it stands alone; no role inside a list item. */
  private syncSemantics = (): void => {
    const inList = !!this.parentElement?.closest('li, [role="listitem"]');
    if (this.internals) this.internals.role = inList ? 'none' : 'article';
    const title = this.slotted('title')[0];
    const own = this.getAttribute('aria-label') !== null || (this.getAttribute('aria-labelledby') !== null && this.getAttribute('aria-labelledby') !== this.ownLabelledBy);
    if (own) return;
    if (title && !inList) {
      if (!title.id) title.id = `ds-card-title-${++cardIds}`;
      this.setAttribute('aria-labelledby', title.id);
      this.ownLabelledBy = title.id;
    } else if (this.ownLabelledBy !== null) {
      this.removeAttribute('aria-labelledby');
      this.ownLabelledBy = null;
    }
  };

  override connectedCallback(): void {
    super.connectedCallback();
    this.syncSlots();
    this.addEventListener('focusin', this.onFocusChange);
    this.addEventListener('focusout', this.onFocusChange);
    this.addEventListener('pointerenter', this.onPointerEnter);
    this.addEventListener('pointerleave', this.onPointerLeave);
    this.addEventListener('pointerover', this.onPointerOver);
    // slotchange does not fire when the text of a slotted element is cleared or filled (a framework updating a string): watch for it (card-qa-4)
    if (typeof MutationObserver !== 'undefined') {
      this.watcher = new MutationObserver(this.syncSlots);
      this.watcher.observe(this, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['href'] });
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('focusin', this.onFocusChange);
    this.removeEventListener('focusout', this.onFocusChange);
    this.removeEventListener('pointerenter', this.onPointerEnter);
    this.removeEventListener('pointerleave', this.onPointerLeave);
    this.removeEventListener('pointerover', this.onPointerOver);
    this.pointerIn = this.overInner = false;
    this.linkHover = false;
    this.watcher?.disconnect();
    this.watcher = undefined;
  }

  /** The ring shows around the card while a link in the title has keyboard focus (the stretched-link pattern). */
  private onFocusChange = (): void => {
    const active = this.querySelector(':focus-visible');
    // the link must be this card's own: an inner card's title link rings the inner card only (card-qa-3)
    const title = active?.closest('[slot="title"]');
    this.linkFocus = !!active && active.localName === 'a' && !!title && title.parentElement === this;
  };

  /** A card answers the pointer only when it is clickable (its own title holds the stretched link) and the pointer is a mouse or a pen. */
  private pointerIn = false;
  private overInner = false;

  /**
   * Hover is shown while a mouse or pen is over this card, the card is clickable (its own title holds the stretched link, an `<a href>`:
   * an anchor with no href is not a link) and the pointer is not over a card inside it, where a press goes to the inner one (card-qa-21,
   * -23). It is worked out again whenever the content changes, so a link added or removed under a resting pointer is picked up.
   */
  private syncHover = (): void => {
    this.linkHover = this.pointerIn && !this.overInner && !!this.querySelector(':scope > [slot="title"] a[href]');
  };
  private onPointerEnter = (e: PointerEvent): void => {
    this.pointerIn = e.pointerType !== 'touch';
    this.syncHover();
  };
  private onPointerOver = (e: PointerEvent): void => {
    this.overInner = (e.target as Element).closest?.('ds-card') !== this;
    this.syncHover();
  };
  private onPointerLeave = (): void => {
    this.pointerIn = false;
    this.overInner = false;
    this.syncHover();
  };

  protected override render(): TemplateResult {
    const cls = ['root', this.linkFocus ? 'link-focus' : '', this.linkHover ? 'link-hover' : ''].filter(Boolean).join(' ');
    return html`<div class=${cls} part="root">
      <div class="media" part="media" ?hidden=${!this.hasMedia}><slot name="media" @slotchange=${this.syncSlots}></slot></div>
      <div class="content">
        <div class="header" part="header" ?hidden=${!this.hasTitle && !this.hasDescription}>
          <div class="title" ?hidden=${!this.hasTitle}><slot name="title" @slotchange=${this.syncSlots}></slot></div>
          <div class="description" ?hidden=${!this.hasDescription}><slot name="description" @slotchange=${this.syncSlots}></slot></div>
        </div>
        <div class="body" part="body" ?hidden=${!this.hasBody}><slot @slotchange=${this.syncSlots}></slot></div>
        <div class="footer" part="footer" ?hidden=${!this.hasFooter}><slot name="footer" @slotchange=${this.syncSlots}></slot></div>
      </div>
    </div>`;
  }
}

if (!customElements.get(DsCard.tagName)) {
  customElements.define(DsCard.tagName, DsCard);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-card': DsCard;
  }
}
