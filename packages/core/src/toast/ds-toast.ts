import { LitElement, css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import '../icon/ds-icon.js';

export type DsToastTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';
/** Why a toast left (toast.spec.json events[ds-dismiss]). */
export type DsToastReason = 'timeout' | 'close' | 'escape' | 'action';

/** The glyph each tone shows (toast.spec.json: the Figma Icon instance of each Tone variant). */
export const TOAST_GLYPH: Record<DsToastTone, string> = {
  neutral: 'info',
  info: 'info',
  success: 'check-circle',
  warning: 'alert-triangle',
  danger: 'alert-circle',
};

/** The longest wait setTimeout supports (2^31 - 1 ms); a longer duration never leaves by itself. */
const MAX_TIMER = 2147483647;

/** Auto-dismiss after 5 s; after 8 s when there is an action (toast.spec.json props[duration]). */
export const TOAST_DURATION = 5000;
export const TOAST_DURATION_WITH_ACTION = 8000;

/**
 * `<ds-toast>` — a brief message that confirms something the person just did, with an optional action and a close button. It
 * leaves by itself after `duration`, and the timer waits while the pointer is over it, focus is inside it, or the tab is hidden.
 * Put it in a `<ds-toaster>` (or call `toast()`), which owns the announcement, the placement and the stacking. A toast never moves
 * focus.
 * Generated from toast.spec.json (0.2.0) · Figma 359:5719.
 *
 * @element ds-toast
 *
 * @slot title - A short text element: what happened, in a few words, past tense for done things.
 * @slot - The message: only if it adds something.
 * @slot action - One `<ds-button size="sm" variant="ghost">`: a verb ("Undo", "Retry", "View").
 *
 * @attr {'neutral'|'info'|'success'|'warning'|'danger'} tone - Default `neutral`. The tone colours the icon only.
 * @attr {boolean} icon - `icon="false"` removes the tone icon. Default true.
 * @attr {boolean} closable - `closable="false"` removes the close button; only for brief, action-free confirmations. Default true.
 * @attr {string} dismiss-label - The close button's accessible name. Default `Dismiss`; set it to the page's language.
 * @attr {number} duration - Milliseconds before it leaves. Default 5000, or 8000 with an action; 0 stays until dismissed.
 *
 * @fires ds-dismiss - The toast leaves. `detail.reason` is `timeout`, `close`, `escape` or `action`. Cancellable: if you cancel it the toast stays and you remove it yourself (the React `Toast` always does, and leaves when state unmounts it).
 *
 * @csspart root - The card.
 * @csspart icon - The decorative tone icon.
 * @csspart title - The title.
 * @csspart message - The message.
 * @csspart action - The action.
 * @csspart close - The dismiss button.
 */
export class DsToast extends LitElement {
  static readonly tagName = 'ds-toast';

  static override styles = css`
    :host {
      /* Internal alias block (AGENTS.md R5, R10 · internal-alias-block.md). Tokens are unitless; the calc() wrapper is
         the only place px appears. */
      --_pad-i: calc(var(--ds-spacing-inline-lg, 16) * 1px);
      --_pad-b: calc(var(--ds-spacing-inset-sm, 12) * 1px);
      --_gap: calc(var(--ds-spacing-inline-md, 12) * 1px);
      --_gap-c: calc(var(--ds-spacing-stack-2xs, 2) * 1px);
      --_rad: calc(var(--ds-radius-container, 12) * 1px);
      --_rad-c: calc(var(--ds-radius-control, 6) * 1px);
      --_bw: calc(var(--ds-size-border-default, 1) * 1px);
      --_bw-focus: calc(var(--ds-size-border-focus, 3) * 1px);
      --_ico: calc(var(--ds-size-icon-md, 20) * 1px);
      --_close: calc(var(--ds-size-component-xs, 24) * 1px);
      --_touch: calc(var(--ds-size-touch-target, 44) * 1px);
      --_line: calc(var(--ds-typography-line-height-body-sm, 20) * 1px);
      --_slide: calc(var(--ds-spacing-inline-sm, 8) * 1px);
      --_gap-r: calc(var(--ds-spacing-stack-xs, 8) * 1px);

      --_ic: var(--ds-toast-icon-neutral);

      display: block;
      /* the card's own width decides the narrow layout below (a 320 px viewport gives it 288 px) */
      container-type: inline-size;
    }

    :host([hidden]) {
      display: none;
    }

    :host([tone='info']) {
      --_ic: var(--ds-toast-icon-info);
    }
    :host([tone='success']) {
      --_ic: var(--ds-toast-icon-success);
    }
    :host([tone='warning']) {
      --_ic: var(--ds-toast-icon-warning);
    }
    :host([tone='danger']) {
      --_ic: var(--ds-toast-icon-danger);
    }

    [hidden] {
      display: none !important;
    }

    .root {
      display: flex;
      align-items: center;
      gap: var(--_gap);
      box-sizing: border-box;
      inline-size: 100%;
      padding-block: var(--_pad-b);
      padding-inline: var(--_pad-i);
      border: var(--_bw) solid var(--ds-toast-border);
      border-radius: var(--_rad);
      background: var(--ds-toast-background);
      box-shadow: var(--ds-elevation-3);
      color: var(--ds-toast-title-foreground);
      /* Slides up and fades in over duration/fast. Under reduced motion duration/fast is 0, so it just appears. */
      animation: enter var(--ds-duration-fast, 120ms) var(--ds-easing-standard, ease) both;
    }

    @keyframes enter {
      from {
        opacity: 0;
        transform: translateY(var(--_slide));
      }
      to {
        opacity: 1;
        transform: none;
      }
    }

    .icon {
      flex: none;
      display: flex;
      align-items: center;
      justify-content: center;
      inline-size: var(--_ico);
      block-size: var(--_line);
      --ds-icon-foreground-default: var(--_ic);
    }

    .content {
      flex: 1 1 auto;
      min-inline-size: 0;
      display: flex;
      flex-direction: column;
      gap: var(--_gap-c);
    }

    .title {
      color: var(--ds-toast-title-foreground);
      /* typography/label/md — mirrors .ds-type-label-md in typography.css */
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-label-md);
      font-size: calc(var(--ds-typography-size-label-md) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-label-md) / 16 * 1rem);
      letter-spacing: 0;
      overflow-wrap: anywhere;
    }

    .message {
      color: var(--ds-toast-message-foreground);
      /* typography/body/sm — mirrors .ds-type-body-sm in typography.css */
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-body-sm);
      font-size: calc(var(--ds-typography-size-body-sm) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-body-sm) / 16 * 1rem);
      letter-spacing: 0;
      overflow-wrap: anywhere;
    }

    .action {
      flex: none;
      display: flex;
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
      color: var(--ds-toast-close-foreground);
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

    /* Narrow (the card is under 320 px wide: a 320 px viewport gives it 288): the action moves under the text, start-aligned with it, and the
       close button stays top-right. The threshold is 320, not the 360 of toast/width (ruled 2026-11-10); CSS cannot read a custom property in a container query. */
    @container (width < 320px) {
      .root {
        flex-wrap: wrap;
        align-items: flex-start;
        row-gap: var(--_gap-r);
      }
      /* the text takes what the icon and the close button leave (basis 0), so only the action's full row wraps */
      .content {
        flex: 1 1 0;
      }
      .close {
        order: 2;
      }
      .action {
        order: 3;
        flex: 0 0 auto;
        margin-inline-start: 0;
      }
      .root.has-icon .action {
        margin-inline-start: calc(var(--_ico) + var(--_gap));
      }
      /* the action takes the row below the text: the content may not leave room for it beside it */
      .action {
        inline-size: 100%;
        box-sizing: border-box;
      }
      .root.has-icon .action {
        inline-size: calc(100% - var(--_ico) - var(--_gap));
      }
    }

    /* Forced colours (High Contrast): fills and shadows are replaced, so a border keeps the card's shape and the text its system colour. */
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
      .message {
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

  /** The tone (props[tone]). It colours the icon only. */
  @property({ reflect: true })
  tone: DsToastTone = 'neutral';

  /** Shows the tone icon (props[icon]). Default true; `icon="false"` removes it. */
  @property({ converter: { fromAttribute: (value: string | null) => value !== 'false' } })
  icon = true;

  /** Shows the close button (props[closable]). Default true; `closable="false"` removes it. */
  @property({ converter: { fromAttribute: (value: string | null) => value !== 'false' } })
  closable = true;

  /** Milliseconds before the toast leaves (props[duration]). 5000, or 8000 with an action; 0 stays until dismissed. */
  @property({ type: Number, noAccessor: true })
  get duration(): number {
    return this._duration ?? TOAST_DURATION;
  }
  set duration(value: number) {
    const old = this.duration;
    // undefined (React duration={undefined}) is "not set": the default applies, 8 s with an action. Any number, 5000 included, is explicit (toast-qa-10).
    this._duration = value as number | undefined;
    this.requestUpdate('duration', old);
  }
  private _duration: number | undefined = undefined;

  /** The close button's accessible name, for the page's language (props[dismiss-label]). Default "Dismiss". */
  @property({ attribute: 'dismiss-label' })
  dismissLabel = 'Dismiss';

  @state() private hasTitle = false;
  @state() private hasMessage = false;
  @state() private hasAction = false;
  /** @internal This toast has been announced, by a toaster or by its own role: once in its life. */
  @state() spoken = false;
  /** It is, or was, on screen as an alert. The role stays until the toast is held back, moved or stops being an alert. */
  private alerting = false;
  /** Whether the alert arrived where nobody could hear it, so the toaster says it later instead (toast-qa-36). */
  @state() private unheard = false;
  /** @internal Set by the toaster once the alert was on screen where it could be heard: it is never said again. */
  alertHeard = false;
  /** Whether a screen reader can hear this part of the page now. */
  private canBeHeard: (() => boolean) | undefined;

  /** What the timer is waiting for. It runs only while this is empty. */
  private paused = new Set<'hover' | 'focus' | 'hidden' | 'queued' | 'unheard'>();
  private timer: ReturnType<typeof setTimeout> | undefined;
  private startedAt = 0;
  private remaining = 0;
  private left = false;
  /** The time left when the toast was taken out of the page without leaving (moved in the DOM): it runs on from here when it is put back. */
  private kept: number | undefined;

  /** The time this toast stays: `duration`, or 8 s instead of the default 5 s when there is an action. 0 or less never leaves. */
  get effectiveDuration(): number {
    // undefined (React duration={undefined}) and NaN are "not given": the default (toast-qa-20)
    const set = typeof this._duration === 'number' && !Number.isNaN(this._duration);
    const d = set ? (this._duration as number) : TOAST_DURATION;
    // setTimeout overflows above 2^31 - 1 ms and fires at once: a longer wait, or Infinity, is as good as never (toast-qa-5).
    const wanted = this.hasAction && !set ? TOAST_DURATION_WITH_ACTION : d;
    return wanted > MAX_TIMER ? 0 : wanted;
  }

  private slotted = (name: string): Element[] => Array.from(this.children).filter((c) => (c.getAttribute('slot') ?? '') === name);

  /** Reads which slots have content. The light DOM is read directly so the first render is already right; `slotchange` keeps it so. */
  private syncSlots = (): void => {
    const has = (els: Element[]) => els.some((c) => (c.textContent ?? '').trim() !== '' || c.children.length > 0);
    this.hasTitle = has(this.slotted('title'));
    this.hasAction = this.slotted('action').length > 0;
    this.hasMessage = Array.from(this.childNodes).some((n) =>
      n.nodeType === Node.TEXT_NODE ? (n.textContent ?? '').trim() !== '' : n instanceof Element && !n.hasAttribute('slot'),
    );
  };

  override connectedCallback(): void {
    super.connectedCallback();
    this.left = false;
    this.syncSlots();
    this.addEventListener('pointerenter', this.onEnter);
    this.addEventListener('pointerleave', this.onLeave);
    this.addEventListener('focusin', this.onFocusIn);
    this.addEventListener('focusout', this.onFocusOut);
    this.addEventListener('keydown', this.onKeydown);
    this.addEventListener('click', this.onHostClick);
    document.addEventListener('visibilitychange', this.onVisibility);
    // Outside a toaster nobody else says it: it speaks for itself again, and its clock does not wait (toast-qa-42).
    if (this.parentElement?.localName !== 'ds-toaster') {
      this.canBeHeard = undefined;
      this.unheard = false;
      this.paused.delete('unheard');
    }
    if (document.hidden) this.paused.add('hidden');
    if (this.hidden) this.paused.add('queued');
    this.remaining = this.kept ?? this.effectiveDuration;
    this.kept = undefined;
    this.schedule();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    // A toast that is moved (disconnect, then connect) keeps the time it had left (toast-qa-10). The pointer and focus are not in it any more.
    if (!this.left) {
      this.spendAlert(true);
      if (this.timer !== undefined) this.remaining = Math.max(0, this.remaining - (Date.now() - this.startedAt));
      this.kept = this.remaining;
    }
    this.paused.delete('hover');
    this.paused.delete('focus');
    this.clear();
    this.removeEventListener('pointerenter', this.onEnter);
    this.removeEventListener('pointerleave', this.onLeave);
    this.removeEventListener('focusin', this.onFocusIn);
    this.removeEventListener('focusout', this.onFocusOut);
    this.removeEventListener('keydown', this.onKeydown);
    this.removeEventListener('click', this.onHostClick);
    document.removeEventListener('visibilitychange', this.onVisibility);
  }

  protected override willUpdate(changed: PropertyValues): void {
    // An alert that becomes an ordinary toast while it is on screen has been spoken too, if anyone could hear it.
    if (this.alerting && !this.isAlert) this.spendAlert();
    else this.checkAlert();
    // A new duration (or an action that arrives later) restarts the clock. This includes a duration set after the element connected but
    // before its first update, which is when a framework sets properties.
    if (changed.has('duration') || changed.has('hasAction')) {
      this.remaining = this.effectiveDuration;
      this.schedule();
    }
  }

  /** Called by the toaster: a toast beyond the visible three waits, with its clock stopped, until there is room. */
  queue(on: boolean): void {
    if (on) this.spendAlert();
    else if (this.hasUpdated) {
      this.checkAlert();
      if (this.isAlert) this.alerting = true;
    }
    this.hidden = on;
    if (on) this.pause('queued');
    else this.resume('queued');
  }

  /** Called by the toaster: while no screen reader can hear the announcer (a modal dialog makes this part of the page inert) the clock waits, so the toast does not leave unsaid (toast-qa-36). */
  hold(on: boolean): void {
    if (on) this.pause('unheard');
    else if (this.paused.has('unheard')) this.resume('unheard');
  }

  /** Whether the toast announces itself (an error that stays, until it has been shown once), so the toaster does not. */
  get isAlert(): boolean {
    return this.tone === 'danger' && this.duration <= 0 && !this.spoken && !this.unheard && !this.isWaiting;
  }

  /** Called by the toaster that holds this toast. An alert that rendered before its toaster was ready is checked now (toast-qa-41). */
  listenWith(canBeHeard: () => boolean): void {
    const first = !this.canBeHeard;
    this.canBeHeard = canBeHeard;
    if (first && this.alerting && this.isAlert && !this.alertHeard && !canBeHeard()) this.deferAlert();
  }

  /** An alert that would appear where nobody can hear it never takes the role: the toaster says it instead (toast-qa-36, -40). */
  private checkAlert(): void {
    if (this.isAlert && !this.alerting && !this.hidden && this.canBeHeard?.() === false) this.unheard = true;
  }

  /** Called by the toaster: this alert arrived while a modal dialog kept it from being heard. A role is not spoken when the page comes back, so the toaster says it then. */
  deferAlert(): void {
    this.alerting = false;
    this.unheard = true;
  }

  /** Whether the toaster is waiting to say this toast, with its clock stopped. */
  get isWaiting(): boolean {
    return this.paused.has('unheard');
  }

  /** Whether the toast has left, or asked to (a framework that owns the node may still hold it in the page). */
  get isLeaving(): boolean {
    return this.left;
  }

  /** What a screen reader is told when the toast arrives: title, message, then the action's label. Never the close button. */
  get announcement(): string {
    const tidy = (text: string): string => text.replace(/\s+/g, ' ').trim();
    /** What is read of a node: its `aria-label`, or its text without what is hidden from a screen reader. */
    const read = (n: Node): string => {
      if (n.nodeType === Node.TEXT_NODE) return n.textContent ?? '';
      if (!(n instanceof Element) || n.hasAttribute('hidden') || n.getAttribute('aria-hidden') === 'true') return '';
      return n.getAttribute('aria-label')?.trim() || Array.from(n.childNodes, read).join('');
    };
    const message = Array.from(this.childNodes)
      .filter((n) => !(n instanceof Element) || !n.getAttribute('slot'))
      .map(read)
      .join('');
    const action = this.slotted('action')[0];
    const parts = [this.slotted('title').map(read).join(' '), message, action ? read(action) : ''].map(tidy).filter(Boolean);
    return parts.map((part, i) => (i < parts.length - 1 && !/[.!?:;,\u2026\u3002\uff01\uff1f\u061f]$/.test(part) ? `${part}.` : part)).join(' ');
  }

  /**
   * An alert that has been on screen has been spoken: it keeps its look and loses the role. One that nobody could hear, or that is moved before
   * the toaster counted it as heard (a dialog that closes at once hands it on), is left for the toaster to say (toast-qa-37).
   */
  private spendAlert(moved = false): void {
    if (!this.alerting) return;
    if (!this.canBeHeard || this.alertHeard || (!moved && this.canBeHeard())) this.spoken = true;
    else this.deferAlert();
  }

  protected override updated(): void {
    if (this.isAlert && !this.hidden) this.alerting = true;
  }

  private clear(): void {
    if (this.timer !== undefined) clearTimeout(this.timer);
    this.timer = undefined;
  }

  private schedule(): void {
    this.clear();
    if (this.left || this.remaining <= 0 || !this.isConnected || this.paused.size > 0) return;
    this.startedAt = Date.now();
    this.timer = setTimeout(() => this.leave('timeout'), this.remaining);
  }

  private pause(why: 'hover' | 'focus' | 'hidden' | 'queued' | 'unheard'): void {
    if (this.timer !== undefined) {
      this.remaining = Math.max(0, this.remaining - (Date.now() - this.startedAt));
      this.clear();
    }
    this.paused.add(why);
  }

  private resume(why: 'hover' | 'focus' | 'hidden' | 'queued' | 'unheard'): void {
    this.paused.delete(why);
    this.schedule();
  }

  private onEnter = (): void => this.pause('hover');
  private onLeave = (): void => this.resume('hover');
  private onFocusIn = (): void => this.pause('focus');
  private onFocusOut = (event: FocusEvent): void => {
    // Focus moving between the close button, the action and the rest of the toast stays inside it.
    const next = event.relatedTarget;
    if (next instanceof Node && this.contains(next)) return;
    this.resume('focus');
  };
  private onVisibility = (): void => (document.hidden ? this.pause('hidden') : this.resume('hidden'));

  private onKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && !event.defaultPrevented) {
      event.preventDefault();
      this.leave('escape');
    }
  };

  /** The toast leaves: `ds-dismiss` fires (so a toaster can hand focus back while the toast is still in the page), then it is removed. */
  leave(reason: DsToastReason): void {
    if (this.left) return;
    this.left = true;
    this.kept = undefined;
    this.clear();
    // Cancellable, like Alert's: a framework that owns the node (React) cancels it and unmounts the toast from state.
    const proceed = this.dispatchEvent(new CustomEvent('ds-dismiss', { detail: { reason }, bubbles: true, composed: true, cancelable: true }));
    if (proceed) this.remove();
  }

  /** A click that comes from the slotted action (or from inside it) ends the toast; the action's own handler has already run. */
  private onHostClick = (event: MouseEvent): void => {
    const fromAction = event.composedPath().some((n) => n instanceof Element && n.parentElement === this && n.getAttribute('slot') === 'action');
    if (fromAction) this.leave('action');
  };

  protected override render(): TemplateResult {
    const glyph = TOAST_GLYPH[this.tone] ?? TOAST_GLYPH.neutral;
    // The toaster announces a toast once, so it has no role of its own; an error that stays until it is dismissed (its fix is the
    // action) is role="alert" instead, until it has been shown once.
    const role = this.isAlert ? 'alert' : undefined;
    return html`<div class=${this.icon ? 'root has-icon' : 'root'} part="root" role=${ifDefined(role)}>
      ${this.icon ? html`<span class="icon" part="icon" aria-hidden="true"><ds-icon name=${glyph} size="md"></ds-icon></span>` : nothing}
      <div class="content">
        <div class="title" part="title" ?hidden=${!this.hasTitle}><slot name="title" @slotchange=${this.syncSlots}></slot></div>
        <div class="message" part="message" ?hidden=${!this.hasMessage}><slot @slotchange=${this.syncSlots}></slot></div>
      </div>
      <div class="action" part="action" ?hidden=${!this.hasAction}><slot name="action" @slotchange=${this.syncSlots}></slot></div>
      ${this.closable
        ? html`<button class="close" part="close" type="button" aria-label=${this.dismissLabel?.trim() || 'Dismiss'} @click=${() => this.leave('close')}>
            <ds-icon name="x" size="sm" aria-hidden="true"></ds-icon>
          </button>`
        : nothing}
    </div>`;
  }
}

if (!customElements.get(DsToast.tagName)) {
  customElements.define(DsToast.tagName, DsToast);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-toast': DsToast;
  }
}
