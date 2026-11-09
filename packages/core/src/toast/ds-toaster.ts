import { LitElement, css, html, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import './ds-toast.js';
import '../button/ds-button.js';
import { DsToast, type DsToastTone } from './ds-toast.js';

/** At most this many toasts show at once; older ones wait (toast.spec.json behavior[1]). */
export const TOAST_MAX_VISIBLE = 3;

export interface ToastAction {
  /** A verb: "Undo", "Retry", "View". */
  label: string;
  /** Runs when the action is activated, just before the toast leaves with reason `action`. */
  onAction?: () => void;
}

export interface ToastOptions {
  tone?: DsToastTone;
  title?: string;
  message?: string;
  action?: ToastAction;
  /** Milliseconds: default 5000, or 8000 with an action; 0 stays until dismissed. */
  duration?: number;
  icon?: boolean;
  closable?: boolean;
  /** The close button's accessible name, for the page's language (default "Dismiss"). */
  dismissLabel?: string;
}

export interface ToastHandle {
  readonly element: DsToast;
  /** Takes the toast away now. It is reported as reason `close`. */
  dismiss(): void;
}

/**
 * `<ds-toaster>` — the place toasts appear. A `role="region"` named "Notifications" with `aria-live="polite"`, fixed to the
 * bottom-right of the viewport from 768 px wide and the bottom-centre below it. It shows at most three toasts, newest on top;
 * older ones wait with their clocks stopped and come back as room appears. It never moves focus; when a toast that held focus
 * leaves, focus goes back to where it was before it entered the toaster.
 * Put one near the root of the page and call `toast()`; `toast()` adds one to `<body>` if there is none. While a modal `<dialog>` is open the rest
 * of the page is inert under its backdrop, so a toast from the page's toaster would sit under it: put a `<ds-toaster>` inside the dialog and call
 * its `show()` instead.
 * Generated from toast.spec.json (0.2.0) · Figma 359:5719.
 *
 * @element ds-toaster
 *
 * @attr {string} label - The region's accessible name. Default `Notifications`; set it to the page's language.
 *
 * @slot - `<ds-toast>` elements, newest first.
 *
 * @csspart region - The live region.
 */
export class DsToaster extends LitElement {
  static readonly tagName = 'ds-toaster';

  static override styles = css`
    :host {
      /* Internal alias block (AGENTS.md R5). Tokens are unitless; the calc() wrapper is the only place px appears.
         The width and the offsets are not in the Figma drawing (needsToken / needsHumanReview in toast.spec.json). */
      --_w: calc(var(--ds-toast-width, 360) * 1px);
      --_offset: calc(var(--ds-spacing-inset-md, 16) * 1px);
      --_gap: calc(var(--ds-spacing-stack-xs, 8) * 1px);

      /* Below 768 px: bottom-centre. Mobile-first (10 D1): this is the base and tablet up moves it to the end. */
      position: fixed;
      z-index: var(--ds-z-toast, 1400);
      inset-block-end: var(--_offset);
      inset-inline: 0;
      margin-inline: auto;
      box-sizing: border-box;
      inline-size: min(var(--_w), calc(100% - 2 * var(--_offset)));
      display: block;
      /* the toaster never blocks what is behind its empty space */
      pointer-events: none;
    }

    /* As a manual popover (inside a dialog) the toaster is in the top layer, so a transformed dialog does not trap its fixed box. The user
       agent's popover rules (a box in the middle, a border, a background, no display until open) are undone. */
    :host([popover]) {
      inset-block-start: auto;
      padding: 0;
      border: 0;
      background: transparent;
      overflow: visible;
      color: inherit;
    }
    :host([popover]:not(:popover-open)) {
      display: none;
    }

    @media (min-width: 768px) {
      :host {
        inset-inline-start: auto;
        inset-inline-end: var(--_offset);
        margin-inline: 0;
      }
    }

    .region {
      display: flex;
      flex-direction: column;
      gap: var(--_gap);
    }

    ::slotted(ds-toast) {
      pointer-events: auto;
    }
  `;

  /** The region's accessible name, for the page's language (default "Notifications"). */
  @property()
  label = 'Notifications';

  /** Where focus was before it entered the toaster: what a toast that held focus hands back when it leaves. */
  private returnTo: Element | null = null;

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener('focusin', this.onFocusIn);
    this.addEventListener('ds-dismiss', this.onDismiss);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    const at = hosts.indexOf(this);
    if (at !== -1) hosts.splice(at, 1);
    this.removeEventListener('focusin', this.onFocusIn);
    this.removeEventListener('ds-dismiss', this.onDismiss);
  }

  private onFocusIn = (event: FocusEvent): void => {
    const from = event.relatedTarget;
    if (from instanceof Element && !this.contains(from)) this.returnTo = from;
  };

  private onDismiss = (event: Event): void => {
    const toastEl = event.target;
    if (!(toastEl instanceof DsToast)) return;
    // The toast is still in the page while ds-dismiss fires, so focus-within is still true for it.
    if (toastEl.matches(':focus-within')) {
      const to = this.returnTo;
      if (to && to.isConnected && !this.contains(to) && to instanceof HTMLElement) to.focus();
    }
    queueMicrotask(() => this.reflow());
  };

  /** When each toast was first seen here: a counter, so the age of a toast is when it arrived and not where it sits in the DOM. */
  private arrival = new WeakMap<DsToast, number>();
  private arrivals = 0;

  /**
   * The toasts, newest first. Age is the order they arrived in, not their order in the DOM: `show()` puts a toast first, but a framework
   * that appends (a React list that grows) puts the newest last. Toasts that arrive together (markup) keep their DOM order, first = newest.
   */
  get toasts(): DsToast[] {
    const all = Array.from(this.children).filter((c): c is DsToast => c instanceof DsToast);
    const fresh = all.filter((t) => !this.arrival.has(t));
    for (let i = fresh.length - 1; i >= 0; i--) this.arrival.set(fresh[i]!, ++this.arrivals);
    return all.sort((a, b) => this.arrival.get(b)! - this.arrival.get(a)!);
  }

  /** Shows the newest three and holds the rest. */
  reflow = (): void => {
    this.toasts.forEach((t, i) => {
      const wait = i >= TOAST_MAX_VISIBLE;
      if (t.hidden !== wait) t.queue(wait);
    });
  };

  /** Builds a toast from options and puts it on top. */
  show(options: ToastOptions = {}): ToastHandle {
    const element = document.createElement('ds-toast') as DsToast;
    if (options.tone) element.tone = options.tone;
    if (options.icon === false) element.icon = false;
    if (options.closable === false) element.closable = false;
    if (options.dismissLabel) element.dismissLabel = options.dismissLabel;
    if (options.duration !== undefined) element.duration = options.duration;
    if (options.title) {
      const title = document.createElement('span');
      title.slot = 'title';
      title.textContent = options.title;
      element.appendChild(title);
    }
    if (options.message) element.appendChild(document.createTextNode(options.message));
    if (options.action) {
      const button = document.createElement('ds-button');
      button.slot = 'action';
      button.setAttribute('size', 'sm');
      button.setAttribute('variant', 'ghost');
      button.textContent = options.action.label;
      if (options.action.onAction) button.addEventListener('click', options.action.onAction);
      element.appendChild(button);
    }
    this.prepend(element);
    this.reflow();
    return { element, dismiss: () => element.leave('close') };
  }

  protected override render(): TemplateResult {
    return html`<div class="region" part="region" role="region" aria-label=${ifDefined(this.label?.trim() || 'Notifications')} aria-live="polite">
      <slot @slotchange=${this.reflow}></slot>
    </div>`;
  }
}

if (!customElements.get(DsToaster.tagName)) {
  customElements.define(DsToaster.tagName, DsToaster);
}

/** The toast hosts that have registered themselves, in the order they opened: the last is the topmost (a modal dialog's toaster). */
const hosts: DsToaster[] = [];

/** The page's own toaster: one that is not inside a dialog's markup. Created on `<body>` the first time it is needed. */
function pageToaster(): DsToaster {
  let toaster = (Array.from(document.querySelectorAll('ds-toaster')).find((t) => !t.closest('dialog')) ?? null) as DsToaster | null;
  if (!toaster) {
    toaster = document.createElement('ds-toaster') as DsToaster;
    document.body.appendChild(toaster);
  }
  return toaster;
}

/**
 * Makes `host` the topmost toast host: `toast()` shows its toasts there until it unregisters. A modal dialog registers its own
 * toaster while it is open, because the rest of the page is inert under its backdrop.
 */
export function registerToastHost(host: DsToaster): void {
  const at = hosts.indexOf(host);
  if (at !== -1) hosts.splice(at, 1);
  hosts.push(host);
}

/** The toast host `toast()` uses now: the topmost registered host, or the page's toaster. */
export function activeToastHost(): DsToaster {
  for (let i = hosts.length - 1; i >= 0; i--) if (hosts[i]!.isConnected) return hosts[i]!;
  return pageToaster();
}

/** Removes `host` from the registry and hands its live toasts, oldest first, to the next host (or the page's toaster). */
export function unregisterToastHost(host: DsToaster): void {
  const at = hosts.indexOf(host);
  if (at !== -1) hosts.splice(at, 1);
  const live = host.toasts;
  if (live.length === 0) return;
  const next = activeToastHost();
  if (next === host) return;
  for (let i = live.length - 1; i >= 0; i--) next.prepend(live[i]!);
  next.reflow();
}

/**
 * Shows a toast: `toast({ tone: 'success', title: 'Message sent' })`. Uses the topmost toast host (the toaster of an open
 * `<ds-dialog>`), or the page's `<ds-toaster>`, adding one to `<body>` the first time (mount your own early so its live region exists
 * before the first toast, or some screen readers miss it).
 */
export function toast(options: ToastOptions = {}): ToastHandle {
  return activeToastHost().show(options);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-toaster': DsToaster;
  }
}
