import { LitElement, css, html, nothing, type TemplateResult } from 'lit';
import { property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import '../icon/ds-icon.js';

export type DsAlertTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';
export type DsAlertLive = 'none' | 'polite' | 'assertive';

/** The glyph each tone shows (alert.spec.json: the Figma Icon instance of each Tone variant). */
export const ALERT_GLYPH: Record<DsAlertTone, string> = {
  neutral: 'info',
  info: 'info',
  success: 'check-circle',
  warning: 'alert-triangle',
  danger: 'alert-circle',
};

/** What can take focus when an alert goes away. Custom controls are listed by tag because their hosts are not natively focusable. */
const FOCUSABLE =
  'a[href],button,input:not([type="hidden"]),select,textarea,summary,[tabindex],' +
  'ds-button,ds-input,ds-textarea,ds-select,ds-checkbox,ds-radio,ds-switch';

/**
 * `<ds-alert>` — an inline message in five tones with an optional title, one or two actions and a dismiss button.
 * Read in order with the page. An alert present at load has no live role; one inserted after an action sets `live`
 * so it is announced once. It never auto-dismisses and never takes focus.
 * Generated from alert.spec.json (0.2.0) · Figma 348:5185.
 *
 * @element ds-alert
 *
 * @slot title - A short text element: what happened, in a few words.
 * @slot - The message: why, or what it means, then what to do.
 * @slot actions - One or two `<ds-button size="sm">` (outline, then ghost).
 *
 * @attr {'neutral'|'info'|'success'|'warning'|'danger'} tone - Default `neutral`.
 * @attr {boolean} dismissible - Shows the close button.
 * @attr {string} dismiss-label - The close button's accessible name. Default `Dismiss`; set it to the page's language.
 * @attr {'none'|'polite'|'assertive'} live - Default `none`. `polite` = role="status", `assertive` = role="alert". Set it before the alert is inserted.
 *
 * @fires ds-dismiss - The close button was activated. Cancellable: if you cancel it, the alert stays and you remove it yourself.
 *
 * @csspart root - The box.
 * @csspart icon - The decorative tone icon.
 * @csspart title - The title.
 * @csspart body - The message.
 * @csspart actions - The row of actions.
 * @csspart close - The dismiss button.
 */
export class DsAlert extends LitElement {
  static readonly tagName = 'ds-alert';

  static override styles = css`
    :host {
      /* Internal alias block (AGENTS.md R5, R10 · internal-alias-block.md). Tokens are unitless; the calc() wrapper is
         the only place px appears. */
      --_pad-i: calc(var(--ds-spacing-inline-lg, 16) * 1px);
      --_pad-b: calc(var(--ds-spacing-inset-sm, 12) * 1px);
      --_gap: calc(var(--ds-spacing-inline-md, 12) * 1px);
      --_gap-c: calc(var(--ds-spacing-inline-xs, 4) * 1px);
      --_gap-a: calc(var(--ds-spacing-inline-sm, 8) * 1px);
      --_rad: calc(var(--ds-radius-container, 12) * 1px);
      --_rad-c: calc(var(--ds-radius-control, 6) * 1px);
      --_bw: calc(var(--ds-size-border-default, 1) * 1px);
      --_bw-focus: calc(var(--ds-size-border-focus, 3) * 1px);
      --_ico: calc(var(--ds-size-icon-md, 20) * 1px);
      --_close: calc(var(--ds-size-component-xs, 24) * 1px);
      --_touch: calc(var(--ds-size-touch-target, 44) * 1px);
      /* The icon box is one line tall, the first line of the content: the title's line (label/md) with a title, the message's (body/sm) without. */
      --_line: calc(var(--ds-typography-line-height-body-sm, 20) / 16 * 1rem);
      --_line-title: calc(var(--ds-typography-line-height-label-md, 17) / 16 * 1rem);

      /* neutral: the default; the rules below swap the three colours */
      --_bg: var(--ds-alert-background-neutral);
      --_bd: var(--ds-alert-border-neutral);
      --_ic: var(--ds-alert-icon-neutral);

      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    :host([tone='info']) {
      --_bg: var(--ds-alert-background-info);
      --_bd: var(--ds-alert-border-info);
      --_ic: var(--ds-alert-icon-info);
    }
    :host([tone='success']) {
      --_bg: var(--ds-alert-background-success);
      --_bd: var(--ds-alert-border-success);
      --_ic: var(--ds-alert-icon-success);
    }
    :host([tone='warning']) {
      --_bg: var(--ds-alert-background-warning);
      --_bd: var(--ds-alert-border-warning);
      --_ic: var(--ds-alert-icon-warning);
    }
    :host([tone='danger']) {
      --_bg: var(--ds-alert-background-danger);
      --_bd: var(--ds-alert-border-danger);
      --_ic: var(--ds-alert-icon-danger);
    }

    [hidden] {
      display: none !important;
    }

    .root {
      display: flex;
      align-items: flex-start;
      gap: var(--_gap);
      box-sizing: border-box;
      inline-size: 100%;
      padding-block: var(--_pad-b);
      padding-inline: var(--_pad-i);
      border: var(--_bw) solid var(--_bd);
      border-radius: var(--_rad);
      background: var(--_bg);
      color: var(--ds-alert-body-foreground);
    }

    .icon {
      flex: none;
      display: flex;
      align-items: center;
      justify-content: center;
      inline-size: var(--_ico);
      /* the icon is centred on the first line of text, whichever line that is */
      block-size: var(--_line);
      --ds-icon-foreground-default: var(--_ic);
    }

    .root.has-title .icon {
      block-size: var(--_line-title);
    }

    .content {
      flex: 1 1 auto;
      min-inline-size: 0;
      display: flex;
      flex-direction: column;
      gap: var(--_gap-c);
    }

    /* A slotted <h3> or <p> keeps the browser's size, weight and margins otherwise (alert-qa-6). */
    slot[name='title']::slotted(*) {
      margin: 0;
      font: inherit;
    }

    /* Paragraphs, lists and headings in the message lose their browser margins; the alert's own gaps do the spacing (alert-qa-16). */
    slot:not([name])::slotted(p),
    slot:not([name])::slotted(ul),
    slot:not([name])::slotted(ol),
    slot:not([name])::slotted(h1),
    slot:not([name])::slotted(h2),
    slot:not([name])::slotted(h3),
    slot:not([name])::slotted(h4),
    slot:not([name])::slotted(h5),
    slot:not([name])::slotted(h6) {
      margin-block: 0;
      font: inherit;
    }

    .title {
      color: var(--ds-alert-title-foreground);
      /* typography/label/md — mirrors .ds-type-label-md in typography.css */
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-label-md);
      font-size: calc(var(--ds-typography-size-label-md) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-label-md) / 16 * 1rem);
      letter-spacing: 0;
      overflow-wrap: anywhere;
    }

    .body {
      color: var(--ds-alert-body-foreground);
      /* typography/body/sm — mirrors .ds-type-body-sm in typography.css */
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-body-sm);
      font-size: calc(var(--ds-typography-size-body-sm) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-body-sm) / 16 * 1rem);
      letter-spacing: 0;
      overflow-wrap: anywhere;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--_gap-a);
      padding-block-start: var(--_gap-a);
    }

    .close {
      position: relative;
      flex: none;
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      inline-size: var(--_close);
      block-size: var(--_close);
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: var(--_rad-c);
      background: transparent;
      color: var(--ds-alert-close-foreground);
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
      transition-property: background-color;
      transition-duration: var(--ds-duration-fast, 120ms);
      transition-timing-function: var(--ds-easing-standard, ease);
      --ds-icon-foreground-default: currentColor;
    }

    .close:hover {
      background: var(--ds-color-overlay-hover);
    }

    .close:active {
      background: var(--ds-color-overlay-pressed);
      transition-duration: var(--ds-duration-instant, 0ms);
    }

    /* F13a double ring, for keyboard focus only */
    .close:focus-visible {
      outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus);
      outline-offset: var(--_bw-focus);
    }

    /* F28: the close button is 24 px (2.5.8); on tablet and mobile it gets a transparent extender up to size/touch/target.
       Desktop removes it (--ds-layout-breakpoint-desktop, 1280: CSS cannot read a custom property inside @media). */
    .close::after {
      content: '';
      position: absolute;
      inset-inline: calc((var(--_close) - var(--_touch)) / 2);
      inset-block: calc((var(--_close) - var(--_touch)) / 2);
    }

    @media (min-width: 1280px) {
      .close::after {
        content: none;
      }
    }

    /* Forced colours (High Contrast): fills are replaced, so a border keeps the box's shape and the text its system colour. */
    @media (forced-colors: active) {
      .root {
        border: calc(var(--ds-size-border-default, 1) * 1px) solid CanvasText;
        color: CanvasText;
      }
      .icon,
      .close {
        --ds-icon-foreground-default: CanvasText;
      }
      .title,
      .body {
        color: CanvasText;
      }
      .close {
        border: calc(var(--ds-size-border-default, 1) * 1px) solid ButtonText;
        color: ButtonText;
      }
      .close:hover {
        background: Highlight;
        color: HighlightText;
        --ds-icon-foreground-default: HighlightText;
      }
      .close:focus-visible {
        outline-color: Highlight;
      }
    }
  `;

  /** The tone (props[tone]). */
  @property({ reflect: true })
  tone: DsAlertTone = 'neutral';

  /** Shows the close button (props[dismissible]). */
  @property({ type: Boolean, reflect: true })
  dismissible = false;

  /** `polite` is role="status", `assertive` is role="alert", `none` has no role (props[live]). Set it before the alert is inserted. */
  @property({ reflect: true })
  live: DsAlertLive = 'none';

  /** The close button's accessible name (props[dismiss-label]). Translate it for the page's language. Default "Dismiss". */
  @property({ attribute: 'dismiss-label' })
  dismissLabel = 'Dismiss';

  @state() private hasTitle = false;
  @state() private hasActions = false;

  private warnedActions = false;

  /** Reads which slots have content. The light DOM is read directly so the first render is already right; `slotchange` keeps it so. */
  private syncSlots = (): void => {
    const slotted = (name: string): Element[] => Array.from(this.children).filter((c) => c.getAttribute('slot') === name);
    const title = slotted('title').filter((c) => (c.textContent ?? '').trim() !== '' || c.children.length > 0);
    const actions = slotted('actions');
    this.hasTitle = title.length > 0;
    this.hasActions = actions.length > 0;
    this.warnActions(actions);
  };

  /** Dev only, once: an alert holds one or two actions, and they are small buttons (alert.spec.json slots[actions]). */
  private warnActions(actions: Element[]): void {
    if (this.warnedActions || typeof console === 'undefined') return;
    if (actions.length > 2) {
      this.warnedActions = true;
      console.warn('<ds-alert>: an alert holds one or two actions; more than two crowd the message (alert.spec.json slots[actions]).');
    } else if (actions.some((a) => a.localName === 'ds-button' && a.getAttribute('size') !== 'sm')) {
      this.warnedActions = true;
      console.warn('<ds-alert>: actions are <ds-button size="sm"> (alert.spec.json slots[actions]).');
    }
  }

  protected override willUpdate(): void {
    if (!this.hasUpdated) this.syncSlots();
  }

  /** Something focus can be handed to: how to focus it, and whether it took the focus. */
  private candidate(el: HTMLElement): { el: HTMLElement; focus: () => void } {
    // Another alert is a stop of its own: entered at its first action, else at its Dismiss button (in its shadow root).
    const first = el.localName === 'ds-alert' ? (Array.from(el.children).find((c): c is HTMLElement => c instanceof HTMLElement && c.getAttribute('slot') === 'actions') ?? null) : null;
    const target = el.localName === 'ds-alert' ? (first ?? el.shadowRoot?.querySelector<HTMLElement>('.close') ?? el) : el;
    return { el, focus: () => target.focus() };
  }

  private isStop(el: Element): el is HTMLElement {
    if (!(el instanceof HTMLElement) || this.contains(el) || el.contains(this)) return false;
    const stop =
      el.matches(FOCUSABLE) ||
      el.shadowRoot?.delegatesFocus === true ||
      el.matches('[contenteditable]:not([contenteditable="false"])') ||
      (el.localName === 'ds-alert' && (el.hasAttribute('dismissible') || Array.from(el.children).some((c) => c.getAttribute('slot') === 'actions')));
    if (!stop) return false;
    if (el.getAttribute('tabindex') === '-1' || el.hasAttribute('hidden') || el.closest('[inert]') || el.matches(':disabled')) return false;
    return typeof el.checkVisibility === 'function' ? el.checkVisibility({ visibilityProperty: true } as CheckVisibilityOptions) : true;
  }

  /**
   * Works out, before anything changes, where focus will go if this alert goes away, and returns the hand-off. Order: the
   * focusable elements after the alert in document order (climbing out of shadow roots), then the ones before it (nearest first),
   * then the region it was in, made focusable for the moment. Each is tried until one actually takes focus, so an element that is
   * inert, hidden or outside an open modal dialog is skipped; if none takes it, focus is left where the browser puts it.
   */
  private planFocus(): () => void {
    const following: HTMLElement[] = [];
    const preceding: HTMLElement[] = [];
    let node: Node = this;
    for (let level = 0; level < 20; level++) {
      const root = node.getRootNode() as Document | ShadowRoot;
      const before: HTMLElement[] = [];
      for (const el of Array.from(root.querySelectorAll('*'))) {
        if (!this.isStop(el)) continue;
        const position = node.compareDocumentPosition(el);
        if (position & Node.DOCUMENT_POSITION_FOLLOWING) following.push(el);
        else if (position & Node.DOCUMENT_POSITION_PRECEDING) before.push(el);
      }
      preceding.push(...before.reverse());
      if (!(root instanceof ShadowRoot)) break;
      node = root.host;
    }
    const region = this.parentElement ?? ((this.getRootNode() as ShadowRoot).host as HTMLElement | undefined) ?? null;
    return () => {
      // Only when focus was lost with the alert (on body or nowhere). If the consumer or the person has already put it somewhere, leave it.
      let now: Element | null = document.activeElement;
      while (now?.shadowRoot?.activeElement) now = now.shadowRoot.activeElement; // the deepest focused element
      let here = false;
      for (let n: Node | null = now; n && !here; n = n.parentNode ?? (n as ShadowRoot).host ?? null) here = n === this; // up through shadow hosts
      if (now && now !== document.body && now !== document.documentElement && !here) return;
      for (const el of [...following, ...preceding]) {
        if (!el.isConnected) continue;
        const c = this.candidate(el);
        c.focus();
        if (this.tookFocus(el)) return;
      }
      if (region && region.isConnected && region !== document.body && region !== document.documentElement) {
        const addedTabindex = !region.hasAttribute('tabindex');
        if (addedTabindex) region.setAttribute('tabindex', '-1');
        region.focus();
        if (addedTabindex) {
          if (document.activeElement === region) region.addEventListener('blur', () => region.removeAttribute('tabindex'), { once: true });
          else region.removeAttribute('tabindex');
        }
      }
    };
  }

  /** Whether focus is now on `el` or inside it (a custom element's inner control counts). */
  private tookFocus(el: HTMLElement): boolean {
    const active = document.activeElement;
    return active === el || el.contains(active) || el.matches(':focus-within') || (el.shadowRoot?.activeElement ?? null) !== null;
  }

  /** Set when the consumer cancelled `ds-dismiss` while focus was inside: if they then remove the alert, the hand-off still happens. */
  private pendingHandoff: (() => void) | null = null;
  private pendingTimer: ReturnType<typeof setTimeout> | undefined;

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    const handoff = this.pendingHandoff;
    this.pendingHandoff = null;
    if (this.pendingTimer !== undefined) clearTimeout(this.pendingTimer);
    // After the removal has finished (the consumer's framework may still be committing).
    if (handoff) queueMicrotask(handoff);
  }

  private handleDismiss = (): void => {
    // Whether focus is inside, and where it would go, are read before the event: a listener may remove the alert.
    const hadFocus = this.matches(':focus-within');
    const handoff = hadFocus ? this.planFocus() : null;
    // Armed before the event, so a listener that removes the alert on the spot still gets the hand-off (disconnectedCallback).
    this.pendingHandoff = handoff;
    const event = new CustomEvent('ds-dismiss', { detail: {}, bubbles: true, composed: true, cancelable: true });
    const proceed = this.dispatchEvent(event);
    if (!proceed) {
      // Cancelled: the consumer keeps the alert and removes it itself, now or soon (a framework commits later). If they do not
      // within a second, nothing happens to focus.
      if (this.pendingHandoff) {
        if (this.pendingTimer !== undefined) clearTimeout(this.pendingTimer);
        this.pendingTimer = setTimeout(() => (this.pendingHandoff = null), 1000);
      }
      return;
    }
    // Focus moves only when it was inside the alert (the close button, or an action), and never ends up on <body>.
    this.pendingHandoff = null;
    handoff?.();
    this.remove();
  };

  protected override render(): TemplateResult {
    const glyph = ALERT_GLYPH[this.tone] ?? ALERT_GLYPH.neutral;
    const role = this.live === 'assertive' ? 'alert' : this.live === 'polite' ? 'status' : undefined;
    return html`<div class=${this.hasTitle ? 'root has-title' : 'root'} part="root" role=${ifDefined(role)}>
      <span class="icon" part="icon" aria-hidden="true"><ds-icon name=${glyph} size="md"></ds-icon></span>
      <div class="content">
        <div class="title" part="title" ?hidden=${!this.hasTitle}><slot name="title" @slotchange=${this.syncSlots}></slot></div>
        <div class="body" part="body"><slot @slotchange=${this.syncSlots}></slot></div>
        <div class="actions" part="actions" ?hidden=${!this.hasActions}><slot name="actions" @slotchange=${this.syncSlots}></slot></div>
      </div>
      ${this.dismissible
        ? html`<button class="close" part="close" type="button" aria-label=${this.dismissLabel?.trim() || 'Dismiss'} @click=${this.handleDismiss}>
            <ds-icon name="x" size="sm" aria-hidden="true"></ds-icon>
          </button>`
        : nothing}
    </div>`;
  }
}

if (!customElements.get(DsAlert.tagName)) {
  customElements.define(DsAlert.tagName, DsAlert);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-alert': DsAlert;
  }
}
