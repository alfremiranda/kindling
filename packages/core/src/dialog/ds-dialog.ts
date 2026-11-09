import { LitElement, css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import '../icon/ds-icon.js';
import '../toast/ds-toaster.js';
import { registerToastHost, unregisterToastHost, type DsToaster } from '../toast/ds-toaster.js';

export type DsDialogSize = 'sm' | 'md' | 'lg';
export type DsDialogIntent = 'default' | 'destructive';
export type DsDialogReason = 'escape' | 'close-button' | 'backdrop' | 'action';
export interface DsDialogCloseDetail {
  reason: DsDialogReason;
  returnValue: string;
}

/** What can take focus inside the dialog's slotted content. The `ds-*` controls delegate focus to their native element. */
const FOCUSABLE = [
  'a[href]',
  'button',
  'input:not([type="hidden"])',
  'select',
  'textarea',
  '[tabindex]',
  'ds-button',
  'ds-input',
  'ds-select',
  'ds-textarea',
  'ds-checkbox',
  'ds-radio',
  'ds-switch',
].join(',');
const usable = (el: Element): boolean =>
  !el.hasAttribute('disabled') && !el.hasAttribute('hidden') && el.getAttribute('tabindex') !== '-1' && !el.closest('[hidden], [inert]');

/** The page does not scroll behind an open dialog. A count, so the last dialog to close gives the scroll back. */
let scrollLocks = 0;
let savedOverflow = '';
const lockScroll = (): void => {
  if (scrollLocks++ === 0) {
    savedOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
  }
};
const unlockScroll = (): void => {
  if (scrollLocks > 0 && --scrollLocks === 0) document.documentElement.style.overflow = savedOverflow;
};

/** The element that has focus, looking through shadow roots. */
const deepActive = (): HTMLElement | null => {
  let el = document.activeElement as HTMLElement | null;
  while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement as HTMLElement;
  return el;
};

/**
 * `<ds-dialog>` — a modal dialog for a task or a decision that needs an answer before the person continues, in three widths and
 * two intents. It is a native `<dialog>` opened with `showModal()`: the page behind is inert and the dialog sits in the top layer.
 * A fixed header (the title and a close button), a body that scrolls (the description first, then anything) and a fixed footer of
 * one or two actions, primary last. While it is open it is the topmost toast host: `toast()` shows its toasts above the dialog.
 * Focus moves in on open (the first focusable element of the body; the first action for `intent="destructive"`) and returns to the
 * opener on close. Escape and the close button close it; so does a press on the backdrop, except for a destructive dialog.
 * An element with `data-ds-close` (in the footer, say) closes it with reason `action` and that attribute's value as the return value.
 * Generated from dialog.spec.json (0.2.0) · Figma 372:6735.
 *
 * @element ds-dialog
 *
 * @attr {'sm'|'md'|'lg'} size - Width: 400, 560 or 720 px (`dialog/width/*`), never wider than the viewport less 16 px each side. Default `md`.
 * @attr {'default'|'destructive'} intent - `destructive`: a press on the backdrop does not close it, and focus starts on the first action (the cancel). Default `default`.
 * @attr {boolean} open - Opens the dialog with `showModal()`; setting it to false closes it. Reflects.
 * @attr {boolean} closable - Shows the close button. Default true; `closable="false"` removes it (Escape still closes).
 *
 * @slot title - The title: a few words that ask the question or name the task.
 * @slot - The body: a `<p>` with the description first, then anything.
 * @slot footer - One or two `<ds-button size="md">`; the primary last.
 *
 * @fires {CustomEvent<{reason: string, returnValue: string}>} ds-close - The dialog is about to close; cancellable.
 *
 * @csspart root - The native dialog.
 * @csspart header - The title and the close button.
 * @csspart title - The title heading.
 * @csspart close - The close button.
 * @csspart body - The scrolling body.
 * @csspart footer - The actions.
 */
export class DsDialog extends LitElement {
  static readonly tagName = 'ds-dialog';

  static override styles = css`
    :host {
      /* Internal alias block (AGENTS.md R5, R10 · internal-alias-block.md). Tokens are unitless; the calc() wrapper is
         the only place px appears. */
      --_w: calc(var(--ds-dialog-width-md, 560) * 1px);
      --_gutter: calc(var(--ds-spacing-inline-lg, 16) * 1px);
      --_rad: calc(var(--ds-radius-surface, 16) * 1px);
      --_pad: calc(var(--ds-spacing-inset-md, 16) * 1px);
      --_pad-s: calc(var(--ds-spacing-stack-sm, 12) * 1px);
      --_pad-x: calc(var(--ds-spacing-stack-xs, 8) * 1px);
      --_gap-h: calc(var(--ds-spacing-inline-md, 12) * 1px);
      --_gap-f: calc(var(--ds-spacing-inline-sm, 8) * 1px);
      --_gap-b: calc(var(--ds-spacing-stack-sm, 12) * 1px);
      --_bw: calc(var(--ds-size-border-default, 1) * 1px);
      --_bw-focus: calc(var(--ds-size-border-focus, 3) * 1px);
      --_close: calc(var(--ds-size-component-sm, 32) * 1px);
      --_rad-c: calc(var(--ds-radius-control, 6) * 1px);

      /* the host takes no box: the dialog lives in the top layer */
      display: contents;
    }

    :host([size='sm']) {
      --_w: calc(var(--ds-dialog-width-sm, 400) * 1px);
    }
    :host([size='lg']) {
      --_w: calc(var(--ds-dialog-width-lg, 720) * 1px);
    }

    [hidden] {
      display: none !important;
    }

    dialog {
      box-sizing: border-box;
      inline-size: min(var(--_w), calc(100vw - 2 * var(--_gutter)));
      max-inline-size: none;
      max-block-size: calc(100dvh - 2 * var(--_gutter));
      margin: auto;
      padding: 0;
      overflow: hidden;
      border: var(--_bw) solid var(--ds-dialog-border);
      border-radius: var(--_rad);
      background: var(--ds-dialog-background);
      color: var(--ds-dialog-title-foreground);
      box-shadow: var(--ds-elevation-5);
    }
    dialog[open] {
      display: flex;
      flex-direction: column;
      /* Fades in and scales up slightly over duration/fast. Under reduced motion duration/fast is 0, so it just appears. */
      animation: enter var(--ds-duration-fast, 120ms) var(--ds-easing-standard, ease) both;
    }
    dialog::backdrop {
      background: var(--ds-dialog-scrim);
      animation: fade var(--ds-duration-fast, 120ms) var(--ds-easing-standard, ease) both;
    }

    @keyframes enter {
      from {
        opacity: 0;
        transform: scale(0.98);
      }
      to {
        opacity: 1;
        transform: none;
      }
    }
    @keyframes fade {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    .header {
      flex: none;
      display: flex;
      align-items: flex-start;
      gap: var(--_gap-h);
      padding-block-start: var(--_pad);
      padding-block-end: var(--_pad-s);
      padding-inline: var(--_pad);
    }

    .title {
      flex: 1 1 auto;
      min-inline-size: 0;
      margin: 0;
      color: var(--ds-dialog-title-foreground);
      /* typography/heading/sm — mirrors .ds-type-heading-sm in typography.css */
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-heading-sm);
      font-size: calc(var(--ds-typography-size-heading-sm) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-heading-sm) / 16 * 1rem);
      overflow-wrap: anywhere;
    }

    .close {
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
      color: var(--ds-dialog-close-foreground);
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

    .divider {
      flex: none;
      block-size: var(--_bw);
      background: var(--ds-dialog-divider);
      visibility: hidden;
    }
    .divider.show {
      visibility: visible;
    }

    .body {
      flex: 1 1 auto;
      min-block-size: 0;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: var(--_gap-b);
      padding-block-start: var(--_pad-x);
      padding-block-end: var(--_pad);
      padding-inline: var(--_pad);
      color: var(--ds-dialog-body-foreground);
      /* typography/body/md — mirrors .ds-type-body-md in typography.css */
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-body-md);
      font-size: calc(var(--ds-typography-size-body-md) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-body-md) / 16 * 1rem);
    }
    .body ::slotted(*) {
      margin: 0;
    }
    /* F13a ring for keyboard focus on a scrolling body, drawn inside it: the dialog clips whatever is outside */
    .body:focus-visible {
      outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus);
      outline-offset: calc(-1 * var(--_bw-focus));
    }

    .footer {
      flex: none;
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: var(--_gap-f);
      padding-block-start: var(--_pad-s);
      padding-block-end: var(--_pad);
      padding-inline: var(--_pad);
    }

    /* Forced colours (High Contrast): fills and shadows are replaced, so a border keeps the dialog's shape. */
    @media (forced-colors: active) {
      dialog {
        border: calc(var(--ds-size-border-default, 1) * 1px) solid CanvasText;
        background: Canvas;
        color: CanvasText;
      }
      .title,
      .body {
        color: CanvasText;
      }
      .close {
        border: calc(var(--ds-size-border-default, 1) * 1px) solid ButtonText;
        color: ButtonText;
        --ds-icon-foreground-default: ButtonText;
      }
      .close:hover {
        background: Highlight;
        color: HighlightText;
        --ds-icon-foreground-default: HighlightText;
      }
      .close:focus-visible {
        outline-color: Highlight;
      }
      .divider {
        background: CanvasText;
      }
    }
  `;

  /** The width (props[size]). */
  @property({ reflect: true })
  size: DsDialogSize = 'md';

  /** The intent (props[intent]). */
  @property({ reflect: true })
  intent: DsDialogIntent = 'default';

  /** Open: `showModal()` (props[open]). Reflects. */
  @property({ type: Boolean, reflect: true })
  open = false;

  /** Shows the close button (props[closable]). Default true; `closable="false"` removes it. */
  @property({ converter: { fromAttribute: (value: string | null) => value !== 'false' } })
  closable = true;

  /** The value the dialog closed with (the `data-ds-close` value of the action that closed it, or what `close()` was given). */
  returnValue = '';

  @state() private hasTitle = false;
  @state() private hasFooter = false;
  @state() private dividerTop = false;
  @state() private dividerBottom = false;
  /** The body has more than fits: it takes a tab stop so the keyboard can scroll it (SC 2.1.1). */
  @state() private scrollable = false;

  private returnTo: HTMLElement | null = null;
  private locked = false;
  private resizer: ResizeObserver | undefined;

  private get dialog(): HTMLDialogElement | null {
    return this.renderRoot?.querySelector('dialog') ?? null;
  }
  private get toaster(): DsToaster | null {
    return this.renderRoot?.querySelector('ds-toaster') ?? null;
  }

  private slotted = (name: string): Element[] => Array.from(this.children).filter((c) => (c.getAttribute('slot') ?? '') === name);
  private bodyChildren = (): Element[] => Array.from(this.children).filter((c) => !c.hasAttribute('slot'));

  /** Reads which slots have content. The light DOM is read directly so the first render is already right; `slotchange` keeps it so. */
  private syncSlots = (): void => {
    this.hasTitle = this.slotted('title').some((c) => (c.textContent ?? '').trim() !== '');
    this.hasFooter = this.slotted('footer').length > 0;
    this.syncDescription();
    this.updateDividers();
  };

  /** The description is the first element of the body when it is a paragraph; the dialog is described by it. */
  private syncDescription = (): void => {
    const dialog = this.dialog as (HTMLDialogElement & { ariaDescribedByElements?: Element[] | null }) | null;
    if (!dialog) return;
    const first = this.bodyChildren()[0];
    const description = first && first.localName === 'p' && (first.textContent ?? '').trim() !== '' ? first : null;
    if ('ariaDescribedByElements' in dialog) {
      dialog.ariaDescribedByElements = description ? [description] : null;
      dialog.removeAttribute('aria-description');
    } else if (description) (dialog as HTMLElement).setAttribute('aria-description', (description.textContent ?? '').trim());
    else (dialog as HTMLElement).removeAttribute('aria-description');
  };

  /** Dividers show while the body has content hidden above or below the part in view. */
  private updateDividers = (): void => {
    const body = this.renderRoot?.querySelector<HTMLElement>('.body');
    if (!body) return;
    const above = body.scrollTop > 1;
    const below = body.scrollHeight - body.clientHeight - body.scrollTop > 1;
    if (above !== this.dividerTop) this.dividerTop = above;
    if (below !== this.dividerBottom) this.dividerBottom = below;
    const scrolls = body.scrollHeight - body.clientHeight > 1;
    if (scrolls !== this.scrollable) this.scrollable = scrolls;
  };

  override connectedCallback(): void {
    super.connectedCallback();
    this.syncSlots();
    this.addEventListener('click', this.onHostClick);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('click', this.onHostClick);
    this.resizer?.disconnect();
    this.resizer = undefined;
    if (this.toaster) unregisterToastHost(this.toaster);
    if (this.locked) {
      this.locked = false;
      unlockScroll();
    }
  }

  protected override firstUpdated(): void {
    this.syncDescription();
    if (typeof ResizeObserver !== 'undefined') {
      const body = this.renderRoot.querySelector('.body');
      if (body) {
        this.resizer = new ResizeObserver(() => this.updateDividers());
        this.resizer.observe(body);
      }
    }
  }

  protected override updated(changed: PropertyValues): void {
    if (changed.has('open')) {
      if (this.open) this.doOpen();
      else if (changed.get('open') === true) this.doClose();
    }
  }

  private doOpen(): void {
    const dialog = this.dialog;
    if (!dialog || dialog.open) return;
    this.returnTo = deepActive();
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    if (!this.locked) {
      this.locked = true;
      lockScroll();
    }
    const toaster = this.toaster;
    if (toaster) {
      registerToastHost(toaster);
      try {
        (toaster as unknown as { showPopover?: () => void }).showPopover?.();
      } catch {
        /* a browser without popovers: the toaster stays in the dialog's own box */
      }
    }
    this.focusInitial();
    this.syncDescription();
    this.updateDividers();
  }

  private doClose(): void {
    const dialog = this.dialog;
    const toaster = this.toaster;
    if (toaster) {
      try {
        (toaster as unknown as { hidePopover?: () => void }).hidePopover?.();
      } catch {
        /* not open as a popover */
      }
      unregisterToastHost(toaster);
    }
    if (dialog?.open) {
      if (typeof dialog.close === 'function') dialog.close(this.returnValue);
      else dialog.removeAttribute('open');
    }
    if (this.locked) {
      this.locked = false;
      unlockScroll();
    }
    const to = this.returnTo;
    this.returnTo = null;
    if (to && to.isConnected && typeof to.focus === 'function') to.focus();
  }

  /** Where focus starts: the first focusable element of the body; the first action for a destructive dialog; the close button only if nothing else exists. */
  private focusInitial(): void {
    const within = (els: Element[]): HTMLElement | null => {
      for (const el of els) {
        const hit = el.matches(FOCUSABLE) && usable(el) ? el : Array.from(el.querySelectorAll(FOCUSABLE)).find(usable);
        if (hit) return hit as HTMLElement;
      }
      return null;
    };
    const body = within(this.bodyChildren());
    const footer = within(this.slotted('footer'));
    const target = this.intent === 'destructive' ? (footer ?? body) : (body ?? footer);
    if (target) target.focus();
    else this.renderRoot.querySelector<HTMLElement>('.close')?.focus();
  }

  /** Asks to close: `ds-close` fires first and a listener may cancel it. */
  private requestClose(reason: DsDialogReason, returnValue = ''): boolean {
    if (!this.open) return false;
    const proceed = this.dispatchEvent(new CustomEvent<DsDialogCloseDetail>('ds-close', { detail: { reason, returnValue }, bubbles: true, composed: true, cancelable: true }));
    if (!proceed) return false;
    this.returnValue = returnValue;
    this.open = false;
    return true;
  }

  /** Closes the dialog from code (reason `action`). `ds-close` fires first and may be cancelled. */
  close(returnValue = ''): boolean {
    return this.requestClose('action', returnValue);
  }

  /** An element with `data-ds-close` closes the dialog: its value is the return value. */
  private onHostClick = (event: MouseEvent): void => {
    const hit = event.composedPath().find((n): n is Element => n instanceof Element && n.hasAttribute('data-ds-close'));
    if (hit && this.contains(hit)) this.requestClose('action', hit.getAttribute('data-ds-close') ?? '');
  };

  /** Escape: the native `cancel` is taken over so `ds-close` can be cancelled. */
  private onCancel = (event: Event): void => {
    event.preventDefault();
    this.requestClose('escape');
  };

  /** The browser closed it anyway (a second Escape after a cancelled one): the state follows. */
  private onNativeClose = (): void => {
    if (!this.open) return;
    this.open = false;
    this.dispatchEvent(new CustomEvent<DsDialogCloseDetail>('ds-close', { detail: { reason: 'escape', returnValue: this.returnValue }, bubbles: true, composed: true }));
  };

  /** A press on the backdrop (the dialog element itself, outside its box) closes a default dialog. */
  private onDialogClick = (event: MouseEvent): void => {
    const dialog = this.dialog;
    if (this.intent === 'destructive' || !dialog || event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    const outside = event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
    if (outside) this.requestClose('backdrop');
  };

  protected override render(): TemplateResult {
    return html`<dialog
      class="root"
      part="root"
      aria-labelledby=${ifDefined(this.hasTitle ? 'title' : undefined)}
      @cancel=${this.onCancel}
      @close=${this.onNativeClose}
      @click=${this.onDialogClick}
    >
      <div class="header" part="header">
        <h2 class="title" part="title" id="title"><slot name="title" @slotchange=${this.syncSlots}></slot></h2>
        ${this.closable
          ? html`<button class="close" part="close" type="button" aria-label="Close" @click=${() => this.requestClose('close-button')}>
              <ds-icon name="x" size="md" aria-hidden="true"></ds-icon>
            </button>`
          : nothing}
      </div>
      <div class=${this.dividerTop ? 'divider show' : 'divider'} aria-hidden="true"></div>
      <div class="body" part="body" tabindex=${ifDefined(this.scrollable ? '0' : undefined)} @scroll=${this.updateDividers}><slot @slotchange=${this.syncSlots}></slot></div>
      <div class=${this.dividerBottom ? 'divider show' : 'divider'} aria-hidden="true"></div>
      <div class="footer" part="footer" ?hidden=${!this.hasFooter}><slot name="footer" @slotchange=${this.syncSlots}></slot></div>
      <ds-toaster class="toaster" popover="manual"></ds-toaster>
    </dialog>`;
  }
}

if (!customElements.get(DsDialog.tagName)) {
  customElements.define(DsDialog.tagName, DsDialog);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-dialog': DsDialog;
  }
}
