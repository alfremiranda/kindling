import { LitElement, css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { property, state } from 'lit/decorators.js';
import '../icon/ds-icon.js';

export type DsAvatarSize = 'xs' | 'sm' | 'md' | 'lg';
export type DsAvatarShape = 'circle' | 'square';
export type DsAvatarStatus = 'none' | 'online' | 'away' | 'busy' | 'offline';

/** The icon size an avatar of each size shows when it has neither an image nor initials. */
const ICON_SIZE: Record<DsAvatarSize, 'sm' | 'md' | 'lg'> = { xs: 'sm', sm: 'sm', md: 'md', lg: 'lg' };

/**
 * The initials of a name: the first letters of its first and last word, in capitals (one letter when it is a single word); one letter only
 * at `xs`, which has room for one.
 */
export function deriveInitials(name: string | null | undefined, size: DsAvatarSize = 'md'): string {
  // Words that start with punctuation ("(Acme)", "@alfredo") count from their first letter, number or emoji; words with none are skipped.
  const marks = String(name ?? '').trim().split(/\s+/).map(firstMark).filter(Boolean);
  if (marks.length === 0) return '';
  const first = marks[0]!;
  const last = marks.length > 1 ? marks[marks.length - 1]! : '';
  return (size === 'xs' ? first : first + last).toLocaleUpperCase();
}

/** The first user-perceived letter, number or emoji of a word, skipping leading punctuation: a letter with its accent, an emoji with its modifiers, not half of either (avatar-qa-11). */
function firstMark(word: string): string {
  const wanted = /[\p{L}\p{N}\p{Extended_Pictographic}\p{Regional_Indicator}]/u;
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new (Intl as unknown as { Segmenter: new (l?: string, o?: object) => { segment(s: string): Iterable<{ segment: string }> } }).Segmenter(undefined, { granularity: 'grapheme' });
    for (const part of segmenter.segment(word)) if (wanted.test(part.segment)) return part.segment;
    return '';
  }
  return Array.from(word).find((c) => wanted.test(c)) ?? '';
}

/** An explicit `initials` shows at most two whole characters (one at xs), never a clipped string (avatar-qa-11). */
function capMarks(text: string, max: number): string {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new (Intl as unknown as { Segmenter: new (l?: string, o?: object) => { segment(s: string): Iterable<{ segment: string }> } }).Segmenter(undefined, { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (p) => p.segment).slice(0, max).join('');
  }
  return Array.from(text).slice(0, max).join('');
}

const STATUSES: readonly DsAvatarStatus[] = ['none', 'online', 'away', 'busy', 'offline'];

/**
 * `<ds-avatar>` — a picture, the initials or an icon that stands for a person or a team, in four sizes, as a circle or a square, with an
 * optional status dot. What it shows is derived, not set: the image once `src` has loaded (the initials stay until then, so nothing
 * shifts), else the initials (`initials`, or derived from `name`), else the user icon. It is `role="img"` named by `name`, with the status
 * after it ("Alfredo Miranda, online"; the dot is never the only cue), unless `decorative` (the name is already next to it). It is not
 * focusable: wrap it in a link or a button when it does something.
 * Generated from avatar.spec.json (0.2.0) · Figma 396:8344.
 *
 * @element ds-avatar
 *
 * @attr {string} src - The image URL. Loaded lazily; the initials show until it has.
 * @attr {string} name - The person or team: the accessible name, the alt of the image and the source of the initials.
 * @attr {string} initials - Overrides the initials derived from `name`.
 * @attr {'xs'|'sm'|'md'|'lg'} size - 24, 32, 40 or 48 px. Default `md`.
 * @attr {'circle'|'square'} shape - Default `circle`.
 * @attr {'none'|'online'|'away'|'busy'|'offline'} status - A dot at the bottom end; it is also in the accessible name. Default `none`.
 * @attr {boolean} decorative - The name is already next to the avatar: it is hidden from assistive technology.
 *
 * @csspart root - The avatar box.
 * @csspart image - The image.
 * @csspart initials - The initials.
 * @csspart icon - The icon.
 * @csspart status - The status dot.
 */
export class DsAvatar extends LitElement {
  static readonly tagName = 'ds-avatar';

  static override styles = css`
    :host {
      /* Internal alias block (AGENTS.md R5, R10 · internal-alias-block.md). Tokens are unitless; the calc() wrapper is
         the only place px appears. */
      --_s: calc(var(--ds-size-component-md, 40) * 1px);
      --_ico: calc(var(--ds-size-icon-md, 20) * 1px);
      --_dot: calc(var(--ds-avatar-status-size-md, 12) * 1px);
      --_rad: calc(var(--ds-radius-full, 9999) * 1px);
      --_bw: calc(var(--ds-size-border-default, 1) * 1px);
      --_ring: calc(var(--ds-size-border-strong, 2) * 1px);
      --_dot-c: var(--ds-avatar-status-online);

      display: inline-flex;
      flex: none;
      vertical-align: middle;
    }

    :host([hidden]),
    :host([folded]) {
      display: none;
    }

    /* In a group the first avatar is on top: the group gives each its place in the stack as --ds-avatar-z, and the host is its own stacking context */
    :host([grouped]) {
      position: relative;
      z-index: var(--ds-avatar-z, auto);
    }

    :host([size='xs']) {
      --_s: calc(var(--ds-size-component-xs, 24) * 1px);
      --_ico: calc(var(--ds-size-icon-sm, 16) * 1px);
      --_dot: calc(var(--ds-avatar-status-size-xs, 6) * 1px);
    }
    :host([size='sm']) {
      --_s: calc(var(--ds-size-component-sm, 32) * 1px);
      --_ico: calc(var(--ds-size-icon-sm, 16) * 1px);
      --_dot: calc(var(--ds-avatar-status-size-sm, 8) * 1px);
    }
    :host([size='lg']) {
      --_s: calc(var(--ds-size-component-lg, 48) * 1px);
      --_ico: calc(var(--ds-size-icon-lg, 24) * 1px);
      --_dot: calc(var(--ds-avatar-status-size-lg, 16) * 1px);
    }
    :host([shape='square']) {
      --_rad: calc(var(--ds-radius-control, 6) * 1px);
    }
    .status[data-status='away'] {
      --_dot-c: var(--ds-avatar-status-away);
    }
    .status[data-status='busy'] {
      --_dot-c: var(--ds-avatar-status-busy);
    }
    .status[data-status='offline'] {
      --_dot-c: var(--ds-avatar-status-offline);
    }

    [hidden] {
      display: none !important;
    }

    .root {
      position: relative;
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      inline-size: var(--_s);
      block-size: var(--_s);
      border-radius: var(--_rad);
      background: var(--ds-avatar-background);
      color: var(--ds-avatar-foreground);
      /* typography/label/md — the same size and weight as .ds-type-label-md, in px: the initials scale with the box, not with text zoom (ruled 2026-11-10) */
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-label-md);
      font-size: calc(var(--ds-typography-size-label-md) * 1px);
      line-height: calc(var(--ds-typography-line-height-label-md) * 1px);
      user-select: none;
      --ds-icon-foreground-default: var(--ds-avatar-foreground);
    }
    :host([size='xs']) .root,
    :host([size='sm']) .root {
      /* typography/label/sm */
      font-weight: var(--ds-typography-weight-label-sm);
      font-size: calc(var(--ds-typography-size-label-sm) * 1px);
      line-height: calc(var(--ds-typography-line-height-label-sm) * 1px);
    }
    :host([size='lg']) .root {
      /* typography/heading/sm */
      font-weight: var(--ds-typography-weight-heading-sm);
      font-size: calc(var(--ds-typography-size-heading-sm) * 1px);
      line-height: calc(var(--ds-typography-line-height-heading-sm) * 1px);
    }

    /* the hairline border sits over the image, inside the box */
    .root::after {
      content: '';
      position: absolute;
      inset: 0;
      border: var(--_bw) solid var(--ds-avatar-border);
      border-radius: inherit;
      pointer-events: none;
    }

    /* In a group each avatar has a ring in the page colour, so the overlap reads as a stack (set by ds-avatar-group). */
    :host([grouped]) .root {
      box-shadow: 0 0 0 var(--_ring) var(--ds-avatar-group-ring);
    }

    /* Transparent, not hidden, until it has loaded: a lazy image that is display:none never loads. The initials show meanwhile. */
    .image {
      position: absolute;
      inset: 0;
      inline-size: 100%;
      block-size: 100%;
      object-fit: cover;
      border-radius: inherit;
      opacity: 0;
    }
    .image.loaded {
      opacity: 1;
    }
    .initials {
      overflow: hidden;
      white-space: nowrap;
    }
    .icon {
      display: inline-flex;
      inline-size: var(--_ico);
      block-size: var(--_ico);
    }

    .status {
      position: absolute;
      /* the dot sits on the corner with a quarter of its box (ring included) outside the avatar; logical, so right-to-left puts it bottom-left */
      inset-block-end: calc(-0.25 * (var(--_dot) + 2 * var(--_ring)));
      inset-inline-end: calc(-0.25 * (var(--_dot) + 2 * var(--_ring)));
      box-sizing: content-box;
      inline-size: var(--_dot);
      block-size: var(--_dot);
      border: var(--_ring) solid var(--ds-avatar-status-ring);
      border-radius: calc(var(--ds-radius-full, 9999) * 1px);
      background: var(--_dot-c);
    }

    /* A shape on the dot besides its colour (SC 1.4.1): away a clock with two hands (an L), busy a bar, offline a hole. md and
       lg only: at xs (6) and sm (8) the dot is too small to hold a mark. Laid out on a grid of the dot's own size (--_u is a twelfth at md, a
       sixteenth at lg), so the strokes are whole pixels. In right-to-left the short hand points the other way: still an L. */
    .status::before,
    .status::after {
      content: none;
      position: absolute;
      background: var(--ds-avatar-status-glyph);
    }
    :host(:not([size='xs']):not([size='sm']):not([size='lg'])) .status {
      --_u: calc(var(--_dot) / 12);
    }
    :host(:not([size='xs']):not([size='sm']):not([size='lg'])) .status[data-status='away']::after {
      content: '';
      inset-inline-start: calc(var(--_u) * 5);
      inset-block-start: calc(var(--_u) * 2);
      inline-size: calc(var(--_u) * 2);
      block-size: calc(var(--_u) * 5);
    }
    :host(:not([size='xs']):not([size='sm']):not([size='lg'])) .status[data-status='away']::before {
      content: '';
      inset-inline-start: calc(var(--_u) * 5);
      inset-block-start: calc(var(--_u) * 5);
      inline-size: calc(var(--_u) * 4);
      block-size: calc(var(--_u) * 2);
    }
    :host(:not([size='xs']):not([size='sm']):not([size='lg'])) .status[data-status='busy']::after {
      content: '';
      inset-inline-start: calc(var(--_u) * 2);
      inset-block-start: calc(var(--_u) * 5);
      inline-size: calc(var(--_u) * 8);
      block-size: calc(var(--_u) * 2);
    }
    :host(:not([size='xs']):not([size='sm']):not([size='lg'])) .status[data-status='offline']::after {
      content: '';
      inset-inline-start: calc(var(--_u) * 3);
      inset-block-start: calc(var(--_u) * 3);
      inline-size: calc(var(--_u) * 6);
      block-size: calc(var(--_u) * 6);
      border-radius: calc(var(--ds-radius-full, 9999) * 1px);
    }
    :host([size='lg']) .status {
      --_u: calc(var(--_dot) / 16);
    }
    :host([size='lg']) .status[data-status='away']::after {
      content: '';
      inset-inline-start: calc(var(--_u) * 7);
      inset-block-start: calc(var(--_u) * 2);
      inline-size: calc(var(--_u) * 2);
      block-size: calc(var(--_u) * 7);
    }
    :host([size='lg']) .status[data-status='away']::before {
      content: '';
      inset-inline-start: calc(var(--_u) * 7);
      inset-block-start: calc(var(--_u) * 7);
      inline-size: calc(var(--_u) * 5);
      block-size: calc(var(--_u) * 2);
    }
    :host([size='lg']) .status[data-status='busy']::after {
      content: '';
      inset-inline-start: calc(var(--_u) * 3);
      inset-block-start: calc(var(--_u) * 7);
      inline-size: calc(var(--_u) * 10);
      block-size: calc(var(--_u) * 2);
    }
    :host([size='lg']) .status[data-status='offline']::after {
      content: '';
      inset-inline-start: calc(var(--_u) * 4);
      inset-block-start: calc(var(--_u) * 4);
      inline-size: calc(var(--_u) * 8);
      block-size: calc(var(--_u) * 8);
      border-radius: calc(var(--ds-radius-full, 9999) * 1px);
    }

    /* Forced colours (High Contrast): fills are replaced, so a border keeps the shape and the dot keeps a system colour. */
    @media (forced-colors: active) {
      .root {
        border: calc(var(--ds-size-border-default, 1) * 1px) solid CanvasText;
        color: CanvasText;
        --ds-icon-foreground-default: CanvasText;
      }
      .status {
        background: CanvasText;
        border-color: Canvas;
      }
      .status::before,
      .status::after {
        background: Canvas;
      }
    }
  `;

  /** The image URL (props[src]). */
  @property()
  src = '';

  /** The person or team (props[name]). */
  @property()
  name = '';

  /** Overrides the initials derived from `name` (props[initials]). */
  @property()
  initials = '';

  /** The size (props[size]). */
  @property({ reflect: true })
  size: DsAvatarSize = 'md';

  /** The shape (props[shape]). */
  @property({ reflect: true })
  shape: DsAvatarShape = 'circle';

  /** The status dot (props[status]). */
  @property({ reflect: true })
  status: DsAvatarStatus = 'none';

  /** The name is already next to the avatar (props[decorative]). */
  @property({ type: Boolean, reflect: true })
  decorative = false;

  /** Set by `<ds-avatar-group>`: this avatar is in a stack (a ring, a list item). A property, so an avatar moved in or out is put right. */
  @property({ type: Boolean, reflect: true })
  grouped = false;

  /** Set by `<ds-avatar-group>`: past `max`, folded into the +N tile. */
  @property({ type: Boolean, reflect: true })
  folded = false;

  @state() private loaded = false;

  private internals: ElementInternals | undefined;

  constructor() {
    super();
    try {
      this.internals = this.attachInternals();
    } catch {
      /* no ElementInternals: the role and the name are the page's */
    }
  }

  /** What the avatar shows: the image once it has loaded; the initials until then, or when there is no image; the icon when there is no name. */
  get type(): 'image' | 'initials' | 'icon' {
    if (this.src && this.loaded) return 'image';
    return this.shownInitials ? 'initials' : 'icon';
  }

  private get shownInitials(): string {
    const own = String(this.initials ?? '').trim();
    return own !== '' ? capMarks(own, this.size === 'xs' ? 1 : 2) : deriveInitials(this.name, this.size);
  }

  /** The status the avatar shows: one of the four, or none. A missing or unknown value (React `status={undefined}`) is none, never a green dot (avatar-qa-2). */
  get shownStatus(): DsAvatarStatus {
    return STATUSES.includes(this.status) ? this.status : 'none';
  }

  /** The accessible name: the name, then the status after a comma ("Alfredo Miranda, online"). */
  get accessibleName(): string {
    const status = this.shownStatus === 'none' ? '' : this.shownStatus;
    return [String(this.name ?? '').trim() || (status ? '' : 'Avatar'), status].filter(Boolean).join(', ');
  }

  protected override willUpdate(changed: PropertyValues): void {
    if (changed.has('src')) this.loaded = false;
  }

  protected override updated(): void {
    // An image already in the cache is complete before its load event: show it at once instead of one frame of initials (avatar-qa-10).
    const img = this.renderRoot.querySelector<HTMLImageElement>('img.image');
    if (img && !this.loaded && img.complete && img.naturalWidth > 0) this.loaded = true;
    const i = this.internals;
    if (!i) return;
    const inGroup = this.grouped;
    if (this.decorative) {
      i.role = 'none';
      i.ariaHidden = 'true';
      i.ariaLabel = null;
    } else {
      // standing alone it is an image with a name. In a group the host is the list item and carries no name of its own: the image inside
      // (.root, role=img) is named, so a screen reader says "Marta Lima, image, 3 of 5", never "empty group" (ruled 2026-12-10).
      i.role = inGroup ? 'listitem' : 'img';
      i.ariaHidden = null;
      i.ariaLabel = inGroup ? null : this.accessibleName;
    }
  }

  private onLoad = (): void => {
    this.loaded = true;
  };
  private onError = (): void => {
    this.loaded = false;
  };

  protected override render(): TemplateResult {
    const type = this.type;
    const named = this.grouped && !this.decorative;
    return html`<span class="root" part="root" role=${named ? 'img' : nothing} aria-label=${named ? this.accessibleName : nothing}>
      ${this.src
        ? html`<img class=${this.loaded ? 'image loaded' : 'image'} part="image" alt="" src=${this.src} loading="lazy" decoding="async" @load=${this.onLoad} @error=${this.onError} />`
        : nothing}
      ${type === 'initials' ? html`<span class="initials" part="initials" aria-hidden="true">${this.shownInitials}</span>` : nothing}
      ${type === 'icon'
        ? html`<span class="icon" part="icon" aria-hidden="true"><ds-icon name="user" size=${ICON_SIZE[this.size] ?? 'md'}></ds-icon></span>`
        : nothing}
      ${this.shownStatus !== 'none' ? html`<span class="status" part="status" aria-hidden="true" data-status=${this.shownStatus}></span>` : nothing}
    </span>`;
  }
}

if (!customElements.get(DsAvatar.tagName)) {
  customElements.define(DsAvatar.tagName, DsAvatar);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-avatar': DsAvatar;
  }
}
