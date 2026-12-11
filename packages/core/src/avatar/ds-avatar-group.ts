import { LitElement, css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { DsAvatar, type DsAvatarSize } from './ds-avatar.js';
import './ds-avatar.js';

/**
 * `<ds-avatar-group>` — a stack of avatars that overlap, with the ones past `max` folded into a "+N" tile. It is a list: each `<ds-avatar>`
 * in it is a list item holding an image that carries its name, and the tile reads "N more" the same way. It sets `size` on every avatar and rings each one in the page colour
 * so the overlap reads as a stack; the first is on top, and in right-to-left the stack overlaps from the right.
 * Generated from avatar.spec.json (0.2.0) · Figma 399:8376.
 *
 * @element ds-avatar-group
 *
 * @attr {'xs'|'sm'|'md'|'lg'} size - Set on every avatar. Default `md`.
 * @attr {number} max - Avatars shown before the "+N" tile. Default 4.
 *
 * @slot - `<ds-avatar>` elements.
 *
 * @csspart overflow - The "+N" tile.
 */
export class DsAvatarGroup extends LitElement {
  static readonly tagName = 'ds-avatar-group';

  static override styles = css`
    :host {
      /* Internal alias block (AGENTS.md R5). The overlap tokens are unitless; the calc() wrapper is the only place px appears. */
      --_overlap: calc(var(--ds-avatar-group-overlap-md, 8) * 1px);
      --_s: calc(var(--ds-size-component-md, 40) * 1px);
      --_ring: calc(var(--ds-size-border-strong, 2) * 1px);

      display: inline-flex;
      align-items: center;
      vertical-align: middle;
      /* its own stacking context: the avatars' z-index does not leak over a sticky header (avatar-qa-5) */
      isolation: isolate;
    }
    :host([hidden]) {
      display: none;
    }
    :host([size='xs']) {
      --_overlap: calc(var(--ds-avatar-group-overlap-xs, 4) * 1px);
      --_s: calc(var(--ds-size-component-xs, 24) * 1px);
    }
    :host([size='sm']) {
      --_overlap: calc(var(--ds-avatar-group-overlap-sm, 6) * 1px);
      --_s: calc(var(--ds-size-component-sm, 32) * 1px);
    }
    :host([size='lg']) {
      --_overlap: calc(var(--ds-avatar-group-overlap-lg, 10) * 1px);
      --_s: calc(var(--ds-size-component-lg, 48) * 1px);
    }

    /* every avatar after the first overlaps the one before it; "margin-inline-start" so right-to-left overlaps from the right */
    ::slotted(ds-avatar:not(:first-child)),
    .overflow {
      margin-inline-start: calc(-1 * var(--_overlap));
    }

    .overflow {
      position: relative;
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex: none;
      min-inline-size: var(--_s);
      block-size: var(--_s);
      /* the previous avatar's overlap covers the start of the tile: the text starts after it, and a long count widens the tile */
      padding-inline: var(--_overlap) calc(var(--_overlap) / 2);
      border-radius: calc(var(--ds-radius-full, 9999) * 1px);
      background: var(--ds-avatar-background);
      color: var(--ds-avatar-foreground);
      box-shadow: 0 0 0 var(--_ring) var(--ds-avatar-group-ring);
      /* typography/label/md — the same size and weight as .ds-type-label-md, in px: the initials scale with the box, not with text zoom (ruled 2026-11-10) */
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-label-md);
      font-size: calc(var(--ds-typography-size-label-md) * 1px);
      line-height: calc(var(--ds-typography-line-height-label-md) * 1px);
      user-select: none;
    }
    /* the count reads +N in a right-to-left page too (avatar-qa-18) */
    .overflow span {
      direction: ltr;
      unicode-bidi: isolate;
    }
    :host([size='xs']) .overflow,
    :host([size='sm']) .overflow {
      font-weight: var(--ds-typography-weight-label-sm);
      font-size: calc(var(--ds-typography-size-label-sm) * 1px);
      line-height: calc(var(--ds-typography-line-height-label-sm) * 1px);
    }
    :host([size='lg']) .overflow {
      font-weight: var(--ds-typography-weight-heading-sm);
      font-size: calc(var(--ds-typography-size-heading-sm) * 1px);
      line-height: calc(var(--ds-typography-line-height-heading-sm) * 1px);
    }
    .overflow::after {
      content: '';
      position: absolute;
      inset: 0;
      border: calc(var(--ds-size-border-default, 1) * 1px) solid var(--ds-avatar-border);
      border-radius: inherit;
    }

    @media (forced-colors: active) {
      .overflow {
        border: calc(var(--ds-size-border-default, 1) * 1px) solid CanvasText;
        color: CanvasText;
      }
    }
  `;

  /** The size, set on every avatar (props[size]). */
  @property({ reflect: true })
  size: DsAvatarSize = 'md';

  /** Avatars shown before the "+N" tile (props[max]). */
  @property({ type: Number })
  max = 4;

  private internals: ElementInternals | undefined;
  private watcher: MutationObserver | undefined;

  constructor() {
    super();
    try {
      this.internals = this.attachInternals();
      this.internals.role = 'list';
    } catch {
      /* no ElementInternals: the role is the page's */
    }
  }

  get avatars(): DsAvatar[] {
    return Array.from(this.children).filter((c): c is DsAvatar => c instanceof DsAvatar);
  }

  /** How many avatars are folded into the tile. */
  get hiddenCount(): number {
    // at least one avatar shows; a missing or odd max is 4 (avatar-qa-8)
    const shown = Number.isFinite(this.max) ? Math.max(1, Math.floor(this.max)) : 4;
    // an avatar the consumer has hidden is not counted (avatar-qa-16)
    return Math.max(0, this.avatars.filter((a) => !a.hidden).length - shown);
  }

  /** Puts the avatars right: size, ring, which are shown, and who is on top. */
  private sync = (): void => {
    const avatars = this.avatars;
    let seen = 0;
    const shown = avatars.filter((a) => !a.hidden).length - this.hiddenCount;
    avatars.forEach((avatar, i) => {
      avatar.size = this.size;
      avatar.grouped = true;
      avatar.folded = !avatar.hidden && seen++ >= shown;
      // the first is on top: the stack position descends along the group, and the avatar's own CSS uses it
      avatar.style.setProperty('--ds-avatar-z', String(avatars.length - i));
    });
    this.requestUpdate();
  };

  override connectedCallback(): void {
    super.connectedCallback();
    this.sync();
    if (typeof MutationObserver !== 'undefined') {
      this.watcher = new MutationObserver((records) => {
        // an avatar taken out of the group is put back to standing alone
        for (const record of records) {
          record.removedNodes.forEach((node) => {
            if (node instanceof DsAvatar && node.parentElement !== this) {
              node.grouped = false;
              node.folded = false;
              node.style.removeProperty('--ds-avatar-z');
            }
          });
        }
        this.sync();
      });
      this.watcher.observe(this, { childList: true });
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    // records not yet delivered (an avatar moved out in the same task as the group's removal) are handled before the observer goes (avatar-qa-17)
    const pending = this.watcher?.takeRecords() ?? [];
    for (const record of pending) {
      record.removedNodes.forEach((node) => {
        if (node instanceof DsAvatar && node.parentElement !== this) {
          node.grouped = false;
          node.folded = false;
          node.style.removeProperty('--ds-avatar-z');
        }
      });
    }
    this.watcher?.disconnect();
    this.watcher = undefined;
  }

  protected override willUpdate(changed: PropertyValues): void {
    if (changed.has('size') || changed.has('max')) this.sync();
  }

  protected override render(): TemplateResult {
    const hidden = this.hiddenCount;
    return html`<slot @slotchange=${this.sync}></slot>${hidden > 0
        ? html`<span class="overflow" part="overflow" role="listitem"><span role="img" aria-label=${`${hidden} more`}>+${hidden}</span></span>`
        : nothing}`;
  }
}

if (!customElements.get(DsAvatarGroup.tagName)) {
  customElements.define(DsAvatarGroup.tagName, DsAvatarGroup);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-avatar-group': DsAvatarGroup;
  }
}
