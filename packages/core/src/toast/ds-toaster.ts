import { LitElement, css, html, type TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import './ds-toast.js';
import '../button/ds-button.js';
import { DsToast, type DsToastTone } from './ds-toast.js';

/** At most this many toasts show at once; older ones wait (toast.spec.json behavior[1]). */
export const TOAST_MAX_VISIBLE = 3;

/** A toast is announced this long after it arrives: a live region created together with its first toast is known to the screen reader by then. */
const ANNOUNCE_AFTER = 150;
/** How long the words stay in the announcer. They are gone before anyone browses into them, and after they were read. */
const ANNOUNCE_KEEP = 7000;
/** A toast that cannot be heard yet (the toaster is under a modal, or not shown) or has no words yet is tried again this often. */
const ANNOUNCE_RETRY = 500;

/** Whether `node` is inside `ancestor`, through shadow roots and slots. */
const within = (node: Node, ancestor: Node): boolean => {
  for (let n: Node | null = node; n; n = (n as Element).assignedSlot ?? n.parentNode ?? (n as ShadowRoot).host ?? null) if (n === ancestor) return true;
  return false;
};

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
 * `<ds-toaster>` — the place toasts appear. A `role="region"` named "Notifications", fixed to the
 * bottom-right of the viewport from 768 px wide and the bottom-centre below it. It shows at most three toasts, newest on top;
 * older ones wait with their clocks stopped and come back as room appears. It never moves focus; when a toast that held focus
 * leaves, focus goes back to where it was before it entered the toaster.
 * A visually hidden polite live region beside it announces each toast once: title, message and the action's label. Editing a toast that is
 * already on screen is not announced: show a new one.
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
 * @csspart region - The region that holds the toasts.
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

    /* What a screen reader is told: read, never seen. */
    .announcer {
      position: absolute;
      inset-block-end: 0;
      inset-inline-start: 0;
      max-inline-size: 100%;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
      pointer-events: none;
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
  /** The deep element (inside any shadow root) that had focus outside the toaster; null when focus was on nothing; undefined when not seen. */
  private lastOutside: Element | null | undefined;
  /** Whether focus is inside the toaster now, so that moving between toasts does not change `returnTo`. */
  private inside = false;
  private dialogObserver: MutationObserver | undefined;
  private madePopover = false;
  /** Toasts that have arrived and are not announced yet. */
  private pending = new Map<DsToast, ReturnType<typeof setTimeout>>();
  private said = new Set<ReturnType<typeof setTimeout>>();

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener('focusin', this.onFocusIn);
    this.addEventListener('ds-dismiss', this.onDismiss);
    document.addEventListener('focusin', this.onDocFocusIn, true);
    document.addEventListener('focusout', this.onDocFocusOut, true);
    this.inside = false;
    this.becomePopover();
    if (this.hasUpdated) this.reflow();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    const at = hosts.indexOf(this);
    if (at !== -1) hosts.splice(at, 1);
    this.removeEventListener('focusin', this.onFocusIn);
    this.removeEventListener('ds-dismiss', this.onDismiss);
    document.removeEventListener('focusin', this.onDocFocusIn, true);
    document.removeEventListener('focusout', this.onDocFocusOut, true);
    this.pending.forEach((timer) => clearTimeout(timer));
    this.pending.clear();
    this.said.forEach((timer) => clearTimeout(timer));
    this.said.clear();
    this.renderRoot?.querySelector('.announcer')?.replaceChildren();
    this.dialogObserver?.disconnect();
    this.dialogObserver = undefined;
    if (this.madePopover) {
      this.madePopover = false;
      try {
        (this as unknown as { hidePopover?: () => void }).hidePopover?.();
      } catch {
        /* not open as a popover */
      }
      this.removeAttribute('popover');
    }
  }

  /**
   * A toaster inside a native `<dialog>` becomes a manual popover (toast-qa-18): the top layer is placed against the viewport whatever
   * transform, filter or overflow the dialog has, and the toast stays reachable because the toaster is still a descendant of the dialog.
   * A toaster that already has `popover` (the one a `<ds-dialog>` renders) is left alone.
   */
  private becomePopover(): void {
    const dialog = this.closest('dialog');
    if (!dialog || this.hasAttribute('popover') || typeof (this as unknown as { showPopover?: unknown }).showPopover !== 'function') return;
    this.setAttribute('popover', 'manual');
    this.madePopover = true;
    this.showAsPopover(false);
    // A dialog that opens after the popover is above it in the top layer: put the toaster back on top each time the dialog opens.
    this.dialogObserver = new MutationObserver(() => {
      if (dialog.open) this.showAsPopover(true);
    });
    this.dialogObserver.observe(dialog, { attributes: true, attributeFilter: ['open'] });
  }

  private showAsPopover(raise: boolean): void {
    const pop = this as unknown as { showPopover: () => void; hidePopover: () => void };
    try {
      if (this.matches(':popover-open')) {
        if (!raise) return;
        pop.hidePopover();
      }
      pop.showPopover();
    } catch {
      /* a browser without popovers: the toaster stays in the dialog's own box */
    }
  }

  private onDocFocusIn = (event: FocusEvent): void => {
    const path = event.composedPath();
    const target = path[0];
    if (path.includes(this)) {
      if (!this.inside) {
        this.inside = true;
        // the deep element focus came from; with no record, the (retargeted) relatedTarget; from nowhere, none
        const from = event.relatedTarget;
        this.returnTo = this.lastOutside !== undefined ? this.lastOutside : from instanceof Element && !this.contains(from) ? from : null;
      }
    } else {
      this.inside = false;
      this.lastOutside = target instanceof Element ? target : null;
    }
  };

  private onDocFocusOut = (event: FocusEvent): void => {
    // focus goes to nothing: there is nowhere to return to
    if (event.relatedTarget === null) {
      this.lastOutside = null;
      this.inside = false;
    }
  };

  private onFocusIn = (event: FocusEvent): void => {
    // Without the document listener's record (the toaster's own listener runs first when the event is not seen at the document),
    // fall back to the retargeted relatedTarget.
    if (this.inside) return;
    const from = event.relatedTarget;
    this.inside = true;
    this.returnTo = this.lastOutside !== undefined ? this.lastOutside : from instanceof Element && !this.contains(from) ? from : null;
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
    const all = this.toasts;
    // A toast that holds focus is never the one held back (toast-qa-2, SC 2.4.3): it keeps a place, and the newest of the others fill the rest.
    const keep = new Set<DsToast>(all.filter((t) => t.matches(':focus-within')).slice(0, TOAST_MAX_VISIBLE));
    for (const t of all) if (keep.size < TOAST_MAX_VISIBLE) keep.add(t);
    for (const t of all) {
      const wait = !keep.has(t);
      t.canBeHeard = this.canBeHeard;
      if (t.hidden !== wait) t.queue(wait);
    }
    // Oldest first, the order they happened in.
    for (const t of all.reverse()) {
      if (t.spoken || this.pending.has(t)) continue;
      this.pending.set(t, setTimeout(() => this.announce(t), ANNOUNCE_AFTER));
    }
  };

  /** Whether a screen reader can hear the announcer now: it is rendered, and no modal dialog makes this part of the page inert. */
  private audible(announcer: Element): boolean {
    if (announcer.checkVisibility?.() === false) return false;
    for (let n: Node | null = this; n; n = (n as Element).assignedSlot ?? n.parentNode ?? (n as ShadowRoot).host ?? null) {
      if (n instanceof Element && n.hasAttribute('inert')) return false;
    }
    const top = hosts.filter((h) => h.isConnected).pop();
    // The toaster of the dialog that opened last: nothing registered is above it, and a plain dialog beside it was there first.
    if (top === this) return true;
    const modals: Element[] = Array.from(document.querySelectorAll('dialog[open]')).filter((d) => d.matches(':modal'));
    const root = top?.getRootNode();
    const hosting = top?.closest('dialog') ?? (root instanceof ShadowRoot ? root.host : undefined);
    if (hosting) modals.push(hosting);
    return modals.length === 0 || modals.some((m) => within(this, m));
  }

  private canBeHeard = (): boolean => {
    const announcer = this.renderRoot?.querySelector('.announcer');
    return !!announcer && this.audible(announcer);
  };

  /** Says a toast once. One that was dismissed or handed to another toaster in the meantime is not this one's to say. */
  private announce(t: DsToast): void {
    this.pending.delete(t);
    if (t.parentElement !== this || t.isLeaving || t.spoken) return;
    const announcer = this.renderRoot.querySelector('.announcer');
    const audible = this.canBeHeard();
    if (t.isAlert) {
      // An alert speaks for itself. Shown where nobody could hear it, it stays silent when the page comes back, so it is said here instead (toast-qa-36).
      // So is a toast that was already waiting when it became an error (toast-qa-38).
      if (audible && !t.hidden && !t.isWaiting) t.alertHeard = true;
      if (t.hidden || t.alertHeard) return;
      t.deferAlert();
    }
    const text = t.announcement;
    if (!text || !announcer || !audible) {
      // A toast that cannot be heard yet keeps its time: the clock stops until it has been said (toast-qa-36).
      if (text) t.hold(true);
      this.pending.set(t, setTimeout(() => this.announce(t), ANNOUNCE_RETRY));
      return;
    }
    t.hold(false);
    t.spoken = true;
    const entry = document.createElement('div');
    entry.textContent = text;
    announcer.append(entry);
    const timer = setTimeout(() => {
      entry.remove();
      this.said.delete(timer);
    }, ANNOUNCE_KEEP);
    this.said.add(timer);
  }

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
    return html`<div class="region" part="region" role="region" aria-label=${ifDefined(this.label?.trim() || 'Notifications')}>
        <slot @slotchange=${this.reflow}></slot>
      </div>
      <div class="announcer" aria-live="polite" aria-atomic="false"></div>`;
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
 * `<ds-dialog>`), or the page's `<ds-toaster>`, adding one to `<body>` the first time.
 */
export function toast(options: ToastOptions = {}): ToastHandle {
  return activeToastHost().show(options);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-toaster': DsToaster;
  }
}
