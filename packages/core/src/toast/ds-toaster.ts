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
 * Put one near the root of the page and call `toast()`; `toast()` adds one to `<body>` if there is none, and while a modal `<dialog>` is open it
 * uses (or adds) one inside that dialog, because the rest of the page is inert under the dialog's backdrop.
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

  /** The toasts in the order they sit: first is the newest and shows on top. */
  get toasts(): DsToast[] {
    return Array.from(this.children).filter((c): c is DsToast => c instanceof DsToast);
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

/**
 * Shows a toast: `toast({ tone: 'success', title: 'Message sent' })`. Uses the page's `<ds-toaster>`, or adds one to `<body>`
 * the first time (mount your own early so its live region exists before the first toast, or some screen readers miss it).
 */
export function toast(options: ToastOptions = {}): ToastHandle {
  // While a native modal dialog is open the rest of the page is inert and sits under its backdrop, so a toast placed there could
  // not be seen, reached or announced (toast-qa-1). The toast goes to a toaster inside the topmost open modal instead; it then
  // lives and leaves with that dialog.
  const modal = Array.from(document.querySelectorAll('dialog[open]')).filter((d) => d.matches(':modal')).pop() ?? null;
  const scope: ParentNode = modal ?? document;
  let toaster = (modal ? Array.from(modal.children).find((c) => c.localName === 'ds-toaster') : Array.from(scope.querySelectorAll('ds-toaster')).find((t) => !t.closest('dialog'))) as DsToaster | undefined | null;
  if (!toaster) {
    toaster = document.createElement('ds-toaster') as DsToaster;
    (modal ?? document.body).appendChild(toaster);
  }
  return toaster.show(options);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-toaster': DsToaster;
  }
}
