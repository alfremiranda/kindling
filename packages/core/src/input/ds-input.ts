import { LitElement, css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { AriaRefs } from '../internal/aria-refs.js';
import { property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { live } from 'lit/directives/live.js';
import '../icon/ds-icon.js';

export type DsInputSize = 'sm' | 'md' | 'lg';
export type DsInputType = 'text' | 'email' | 'tel' | 'url' | 'search' | 'password' | 'number';
export type DsInputMode = 'none' | 'text' | 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url';

/** The flags of a native input's validity that the component passes on to its form unchanged. */
const NATIVE_FLAGS = ['badInput', 'patternMismatch', 'rangeOverflow', 'rangeUnderflow', 'stepMismatch', 'tooShort', 'typeMismatch'] as const;

let missingMessage: string | undefined;
/** The browser's own (localised) "fill out this field" text, read from a detached required input; English as a fallback. */
function valueMissingMessage(): string {
  if (missingMessage === undefined) {
    const probe = document.createElement('input');
    probe.required = true;
    missingMessage = probe.validationMessage || 'Please fill out this field.';
  }
  return missingMessage;
}

/** A length attribute is a number only when it is written as one: `maxlength=""` is no limit, as it is natively (not 0). */
// The browser's rules for parsing a non-negative integer: leading digits count, anything after them is ignored ("5abc" is 5,
// "3.7" is 3, "1e1" is 1), and no digits or a minus sign is no limit.
const lengthAttribute = {
  fromAttribute: (value: string | null): number | null => {
    const digits = value === null ? null : /^[\t\n\f\r ]*\+?(\d+)/.exec(value);
    return digits ? Number(digits[1]) : null;
  },
};

/** One canvas shared by every input, for measuring text. */
let measureCanvas: CanvasRenderingContext2D | null | undefined;

/** The word (or the white space, or the run of punctuation) around an index: what a double-click selects. Uses the browser's own word rules where it has them. */
function wordAt(value: string, index: number): [number, number] {
  if (value === '') return [0, 0];
  const at = Math.min(index, value.length - 1);
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segments = new (Intl as unknown as { Segmenter: new (l?: string, o?: object) => { segment(s: string): Iterable<{ index: number; segment: string }> } }).Segmenter(undefined, { granularity: 'word' });
    for (const part of segments.segment(value)) {
      if (at >= part.index && at < part.index + part.segment.length) return [part.index, part.index + part.segment.length];
    }
  }
  const kind = (c: string): number => (/[\p{L}\p{N}_]/u.test(c) ? 0 : /\s/.test(c) ? 1 : 2);
  const k = kind(value[at]!);
  let from = at;
  let to = at + 1;
  while (from > 0 && kind(value[from - 1]!) === k) from--;
  while (to < value.length && kind(value[to]!) === k) to++;
  return [from, to];
}

/**
 * `<ds-input>` — the styled native text input. Renders the control only: the visible label, helper text, error
 * message and required marker belong to `ds-field` (input.spec.json flags[field-dependency]).
 * Generated from input.spec.json (0.2.0) · Figma 294:1822.
 *
 * @element ds-input
 *
 * @slot leading - One decorative `<ds-icon>`, shown when `leading-icon` is set.
 *
 * @attr {'sm'|'md'|'lg'} size - Default `md`.
 * @attr {string} placeholder - Example or format shown while the field is empty. Not the accessible name.
 * @attr {string} value - The current text.
 * @attr {'text'|'email'|'tel'|'url'|'search'|'password'|'number'} type - Default `text`. Sets the mobile keyboard and autofill.
 * @attr {string} name - Form field name.
 * @attr {string} autocomplete - Passed to the native input (WCAG 1.3.5).
 * @attr {number} maxlength - The limit `ds-field`'s counter reads. Typing past it is allowed (the native limit is not set); the
 *   text is then too long, the form is invalid and the field shows the error.
 * @attr {number} minlength - The native minimum length.
 * @attr {string} pattern - The native pattern the text must match.
 * @attr {'none'|'text'|'decimal'|'numeric'|'tel'|'search'|'email'|'url'} inputmode - The on-screen keyboard, when `type` does not already choose it.
 * @attr {string} min - `type="number"` only: the smallest value.
 * @attr {string} max - `type="number"` only: the largest value.
 * @attr {string} step - `type="number"` only: the step the value must fit, or `any`.
 * @attr {boolean} required - The form is invalid until there is a value (reported through ElementInternals, so an
 *   empty required input blocks submission). The error is shown only after the control has been touched or a submit
 *   was attempted, and the native input carries `aria-required`, never the native `required` attribute.
 * @attr {boolean} disabled - Renders `aria-disabled="true"` on the control and keeps keyboard focus (R8). Typing and the
 *   clear button are ignored.
 * @attr {boolean} readonly - The native `readonly`: focusable and selectable, not editable, no clear button.
 * @attr {boolean} invalid - Draws the error border and sets `aria-invalid="true"`. Set by `ds-field`.
 * @attr {boolean} leading-icon - Shows the leading slot.
 * @attr {boolean} clearable - `false` removes the clear button. Default true.
 * @attr {boolean} in-field - Set by `ds-field`: the field owns the error state, so the input never shows one from being touched.
 * @attr {string} aria-label - Accessible name, mirrored onto the native input. Set by `ds-field`.
 * @attr {string} aria-description - Accessible description, mirrored onto the native input. Set by `ds-field`.
 * @attr {string} aria-required - `"true"` marks the control required for assistive technology, without native validation. Set by `ds-field`.
 *
 * @fires ds-input - Every edit, including clear. `detail` is `{ value }`. Bubbles and is composed.
 * @fires ds-change - The value is committed (blur or Enter) or cleared. `detail` is `{ value }`. Bubbles and is composed.
 * @fires ds-clear - The clear button emptied the field. `detail` is `{}`. Bubbles and is composed.
 *
 * @csspart root - The box: fill, border, radius, padding and the focus ring.
 * @csspart leading - The wrapper of the leading icon.
 * @csspart value - The native `<input>`.
 * @csspart clear - The clear `<button>`.
 */
export class DsInput extends AriaRefs(LitElement, 'input') {
  static readonly tagName = 'ds-input';

  // Form-associated so `name`, `value` and `required` take part in a real form and `<label for>` reaches the host (Q5).
  static formAssociated = true;

  // R7: focus is delegated to the inner <input>; createRenderRoot() is never overridden.
  static override shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static override styles = css`
    :host {
      /* Internal alias block (AGENTS.md R5, R10 · internal-alias-block.md). Tokens are unitless; the calc()
         wrapper is the only place px appears. */
      --_sz-sm: calc(var(--ds-size-component-sm, 32) * 1px);
      --_sz-md: calc(var(--ds-size-component-md, 40) * 1px);
      --_sz-lg: calc(var(--ds-size-component-lg, 48) * 1px);
      --_clear: calc(var(--ds-size-component-xs, 24) * 1px);
      --_ico-sm: calc(var(--ds-size-icon-sm, 16) * 1px);
      --_ico-md: calc(var(--ds-size-icon-md, 20) * 1px);
      --_ico-lg: calc(var(--ds-size-icon-lg, 24) * 1px);
      --_bw: calc(var(--ds-size-border-default, 1) * 1px);
      --_bw-focus: calc(var(--ds-size-border-focus, 3) * 1px);
      --_rad: calc(var(--ds-radius-control, 6) * 1px);
      --_touch: calc(var(--ds-size-touch-target, 44) * 1px);
      --_pad-sm: calc(var(--ds-spacing-inline-md, 12) * 1px);
      --_pad-md: calc(var(--ds-spacing-inline-lg, 16) * 1px);
      --_pad-lg: calc(var(--ds-spacing-inline-xl, 20) * 1px);
      --_gap-sm: calc(var(--ds-spacing-inline-xs, 4) * 1px);
      --_gap-md: calc(var(--ds-spacing-inline-sm, 8) * 1px);

      /* Per-size values, defaulting to md; :host([size]) below swaps them. */
      --_h: var(--_sz-md);
      --_pad: var(--_pad-md);
      --_pad-end-clear: var(--_gap-md);
      --_gap: var(--_gap-md);
      --_ico: var(--_ico-md);
      /* typography/body/md — mirrors .ds-type-body-md in typography.css */
      --_fw: var(--ds-typography-weight-body-md);
      --_fs: calc(var(--ds-typography-size-body-md) / 16 * 1rem);
      --_lh: calc(var(--ds-typography-line-height-body-md) / 16 * 1rem);

      /* The control fills its container's inline axis and has no intrinsic width (input.spec.json behavior[7]); a
         change of value never changes its width. */
      display: block;
      min-width: 0;
    }

    :host([size='sm']) {
      --_h: var(--_sz-sm);
      --_pad: var(--_pad-sm);
      --_pad-end-clear: var(--_gap-sm);
      --_gap: var(--_gap-sm);
      --_ico: var(--_ico-sm);
      /* typography/body/sm */
      --_fw: var(--ds-typography-weight-body-sm);
      --_fs: calc(var(--ds-typography-size-body-sm) / 16 * 1rem);
      --_lh: calc(var(--ds-typography-line-height-body-sm) / 16 * 1rem);
    }

    :host([size='lg']) {
      --_h: var(--_sz-lg);
      --_pad: var(--_pad-lg);
      --_ico: var(--_ico-lg);
    }

    .root {
      --_bg: var(--ds-input-background-default);
      --_bd: var(--ds-input-border-default);
      --_fg: var(--ds-input-foreground-placeholder);

      position: relative;
      /* Contains the hit-area extender's negative z-index: it sits above neighbouring content but below the
         control, so it never intercepts a click meant for the control itself. */
      isolation: isolate;
      display: flex;
      align-items: center;
      gap: var(--_gap);
      box-sizing: border-box;
      inline-size: 100%;
      min-height: var(--_h); /* R10: on the inner element, never on :host */
      padding-block: 0; /* R10: height comes from min-height, never vertical padding */
      padding-inline: var(--_pad);
      border: var(--_bw) solid var(--_bd);
      border-radius: var(--_rad);
      background: var(--_bg);
      cursor: text;
      transition-property: border-color, background-color;
      transition-duration: var(--ds-duration-fast, 120ms);
      transition-timing-function: var(--ds-easing-standard, ease);
    }

    /* The clear button shows: the right inset drops so the x lines up with the text inset on the left. */
    .root.has-clear {
      padding-inline-end: var(--_pad-end-clear);
    }

    /* Source order is the precedence (input.spec.json stateModel.precedence): default → filled → hover → read-only →
       error → focus → disabled. */
    .root.is-filled {
      --_bd: var(--ds-input-border-filled);
    }

    .root:hover {
      --_bg: var(--ds-input-background-hover);
      --_bd: var(--ds-input-border-hover);
    }

    .root.is-readonly {
      --_bg: var(--ds-input-background-readonly);
      --_bd: var(--ds-input-border-readonly);
      --_fg: var(--ds-input-foreground-value);
    }

    /* error stays visible under hover and under the focus ring (behavior[6], precedence[2]). */
    .root.is-invalid {
      --_bd: var(--ds-input-border-error);
    }

    .root:has(input:focus-visible):not(.is-invalid):not(.is-disabled) {
      --_bd: var(--ds-input-border-focus);
    }

    /* F13a double ring: size/border/focus in color/action/primary/focus, outside the box with a gap of the same width
       that shows the surrounding background. It stays visible while disabled (R8: focus survives). */
    .root:has(input:focus-visible) {
      outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus);
      outline-offset: var(--_bw-focus);
    }

    .root.is-disabled {
      --_bg: var(--ds-input-background-disabled);
      --_bd: var(--ds-input-border-disabled);
      --_fg: var(--ds-input-foreground-disabled);
      cursor: not-allowed;
    }

    input {
      flex: 1 1 0;
      min-width: 0;
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: 0;
      outline: 0;
      background: transparent;
      color: var(--ds-input-foreground-value);
      caret-color: var(--ds-input-foreground-value);
      /* typography/body/md, body/sm at size sm */
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--_fw);
      font-size: var(--_fs);
      line-height: var(--_lh);
      letter-spacing: 0;
      text-overflow: ellipsis;
      cursor: inherit;
      appearance: none;
      -webkit-appearance: none;
    }

    input::placeholder {
      color: var(--ds-input-foreground-placeholder);
      opacity: 1;
    }

    .root.is-disabled input,
    .root.is-disabled input::placeholder {
      color: var(--ds-input-foreground-disabled);
    }

    /* the browser's own clear affordance and number spinners would be a second clear button / a second set of controls */
    input::-webkit-search-cancel-button,
    input::-webkit-search-decoration,
    input::-webkit-inner-spin-button,
    input::-webkit-outer-spin-button {
      -webkit-appearance: none;
      appearance: none;
      margin: 0;
    }

    input[type='number'] {
      -moz-appearance: textfield;
      appearance: textfield;
    }

    .leading {
      flex: none;
      display: inline-flex;
      align-items: center;
      --ds-icon-foreground-default: var(--ds-input-icon-default);
    }

    .root.is-disabled .leading {
      --ds-icon-foreground-default: var(--ds-input-icon-disabled);
    }

    .clear {
      flex: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      inline-size: var(--_clear);
      block-size: var(--_clear);
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: var(--_rad);
      background: transparent;
      cursor: pointer;
      --ds-icon-foreground-default: var(--ds-input-icon-default);
    }

    .clear:focus-visible {
      outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus);
      outline-offset: 0;
    }

    /* F28: on tablet and mobile a control whose visual height is below size/touch/target keeps that visual size and
       gets a transparent extender up to it (sm 32 → 44, md 40 → 44; lg needs none, hence the min()). A click on it
       lands on .root and is forwarded to the input. Mobile-first (10 D1): the extender is the base and desktop removes
       it. The breakpoint is the Layout-mode boundary the token build uses (--ds-layout-breakpoint-desktop, 1280): CSS
       cannot read a custom property inside @media. */
    .root::after {
      content: '';
      position: absolute;
      z-index: -1;
      inset-inline: 0;
      /* the border is on .root, outside the padding box this is positioned in, so the extender reaches past it too */
      inset-block: calc(min(0px, (var(--_h) - var(--_touch)) / 2) - var(--_bw));
    }

    @media (min-width: 1280px) {
      .root::after {
        content: none;
      }
    }
  `;

  /** Size scale (props[size]). Figma's Small/Medium/Large map to sm/md/lg (03 N8a). */
  @property({ reflect: true })
  size: DsInputSize = 'md';

  /** Example or format (props[placeholder]). The visible field label belongs to ds-field. */
  @property()
  placeholder = '';

  /** The current text (props[value]). */
  @property()
  value = '';

  /** Sets the mobile keyboard and autofill (props[type]). */
  @property({ reflect: true })
  type: DsInputType = 'text';

  /** Form field name (props[name]). */
  @property({ reflect: true })
  name = '';

  /** Passed to the native input (props[autocomplete], WCAG 1.3.5). */
  @property()
  autocomplete = '';

  /** The limit ds-field's counter reads (props[maxlength]). It is not passed to the native input: typing past it is allowed. */
  @property({ converter: lengthAttribute })
  maxlength: number | null = null;

  /** The native minimum length (props[minlength]). */
  @property({ converter: lengthAttribute })
  minlength: number | null = null;

  /** The native pattern (props[pattern]). */
  @property()
  pattern = '';

  /** The on-screen keyboard (props[inputmode]). */
  @property()
  inputmode: DsInputMode | null = null;

  /** `type="number"` only (props[min]). */
  @property()
  min = '';

  /** `type="number"` only (props[max]). */
  @property()
  max = '';

  /** `type="number"` only (props[step]); `any` turns the step check off. */
  @property()
  step = '';

  @property({ type: Boolean, reflect: true })
  required = false;

  /** Renders `aria-disabled`, keeps keyboard focus, blocks typing and clear (R8). */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Native `readonly`: focusable and selectable, not editable. */
  @property({ type: Boolean, reflect: true })
  readonly = false;

  /** Draws the error border and sets `aria-invalid`; set by ds-field. */
  @property({ type: Boolean, reflect: true })
  invalid = false;

  /** Shows the leading slot (props[leading-icon]). */
  @property({ type: Boolean, reflect: true, attribute: 'leading-icon' })
  leadingIcon = false;

  // Default true, so the attribute cannot mean "on": the string "false" is false. React sets the property
  // (`clearable={false}`), which needs no attribute at all.
  @property({ attribute: 'clearable', converter: { fromAttribute: (value: string | null) => value !== 'false' } })
  clearable = true;

  /**
   * Accessible name. Mirrored onto the inner <input>, because the host's own aria-label would not name the element that
   * actually has the role. When absent, the text of the associated `<label for>` elements is used.
   */
  @property({ attribute: 'aria-label' })
  override ariaLabel: string | null = null;

  /**
   * Accessible description, mirrored onto the inner <input> for the same reason as `aria-label`. `ds-field` sets it to its
   * message: an `aria-describedby` from the field's shadow root could not reach this element's inner input.
   */
  @property({ attribute: 'aria-description' })
  override ariaDescription: string | null = null;

  /**
   * "Required" for assistive technology, mirrored onto the inner <input>. Unlike `required` it does not take part in form
   * validation, so a pristine control is not reported as invalid. `ds-field` sets it.
   */
  @property({ attribute: 'aria-required' })
  override ariaRequired: string | null = null;

  /**
   * Set by `ds-field` on the control it wraps: the field owns the error state, so the input shows an error only when
   * `invalid` is set (by the form, after a failed submit) and never from being touched. A standalone input keeps showing
   * its own after a blur, a change or a failed submit.
   */
  @property({ type: Boolean, attribute: 'in-field' })
  inField = false;

  @state()
  private labelText = '';

  /** The user has blurred or edited the control, or a form tried to submit with it invalid: the earliest an error shows. */
  @state()
  private interacted = false;

  /** Whether the validity the form sees is currently invalid (kept in state so a standalone input re-renders with it). */
  @state()
  private hasError = false;

  private readonly internals = this.attachInternals();
  private defaultValue = '';
  private labelObserver?: MutationObserver;
  private warnedHostName = false;

  constructor() {
    super();
    // An empty required input is invalid to the form (ElementInternals, so it blocks submission), and Chromium exposes
    // that on the host as an invalid generic node next to the real textbox: a second announcement on load. Default ARIA
    // through ElementInternals says the host is not invalid without a DOM attribute and without touching the validity;
    // the state that matters lives on the native input (`aria-invalid`).
    this.internals.ariaInvalid = 'false';
  }

  private get control(): HTMLInputElement | null {
    return this.renderRoot?.querySelector('input') ?? null;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.defaultValue = this.getAttribute('value') ?? '';
    // A form that cannot submit fires `invalid` at the control: that is a submit attempt.
    this.addEventListener('invalid', this.handleInvalid);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.labelObserver?.disconnect();
    this.removeEventListener('invalid', this.handleInvalid);
  }

  private handleInvalid = (): void => {
    this.interacted = true;
  };

  // The form-associated surface a parent needs: `ds-field` reads the validity and the browser's own message from here.
  get form(): HTMLFormElement | null {
    return this.internals.form;
  }
  get validity(): ValidityState {
    return this.internals.validity;
  }
  get validationMessage(): string {
    return this.internals.validationMessage;
  }
  get willValidate(): boolean {
    return this.internals.willValidate;
  }
  checkValidity(): boolean {
    return this.internals.checkValidity();
  }
  reportValidity(): boolean {
    return this.internals.reportValidity();
  }

  /**
   * Focuses the native input itself. Through `delegatesFocus` alone, Chromium selects all the text on a script or label
   * focus; a native control keeps its caret and selection, and so does this one (input-qa-21).
   */
  override focus(options?: FocusOptions): void {
    const control = this.control;
    if (control) control.focus(options);
    else super.focus(options);
  }

  /** Selects the text, as a native input's `select()` does. */
  select(): void {
    this.control?.select();
  }

  /** Text of the `<label for>` elements associated with the host: the name a label association cannot deliver alone. */
  private syncLabels(): void {
    const labels = Array.from(this.internals.labels ?? []) as HTMLElement[];
    const text = labels.map((l) => (l.textContent ?? '').replace(/\s+/g, ' ').trim()).filter(Boolean).join(' ');
    if (text !== this.labelText) this.labelText = text;
    this.labelObserver?.disconnect();
    if (labels.length) {
      this.labelObserver = this.labelObserver ?? new MutationObserver(() => this.syncLabels());
      for (const l of labels) this.labelObserver.observe(l, { childList: true, subtree: true, characterData: true });
    }
  }

  private get accessibleName(): string | undefined {
    return this.ariaLabel || this.labelText || undefined;
  }

  private get showClear(): boolean {
    return this.clearable && this.value !== '' && !this.disabled && !this.readonly;
  }

  private handleBlur = (): void => {
    this.interacted = true;
  };

  private handleInput = (event: Event): void => {
    const input = event.target as HTMLInputElement;
    if (this.disabled) {
      // Safety net: beforeinput is cancelled below, but a platform path (autofill, drop) can still change the text.
      event.stopImmediatePropagation();
      input.value = this.value;
      return;
    }
    this.interacted = true;
    this.value = input.value;
    this.syncControlState();
    this.dispatchEvent(new CustomEvent('ds-input', { detail: { value: this.value }, bubbles: true, composed: true }));
  };

  /** The native `change` does not leave the shadow root and fires only on commit (blur, Enter); ds-change mirrors it. */
  private handleChange = (event: Event): void => {
    event.stopPropagation();
    if (this.disabled) return;
    this.dispatchEvent(new CustomEvent('ds-change', { detail: { value: this.value }, bubbles: true, composed: true }));
  };

  private handleBeforeInput = (event: InputEvent): void => {
    if (this.disabled) event.preventDefault();
  };

  private handleKeydown = (event: KeyboardEvent): void => {
    // A native input submits its form on Enter; inside a shadow root of a form-associated element the browser does not.
    if (event.key !== 'Enter' || event.isComposing || this.disabled) return;
    const form = this.internals.form;
    if (!form) return;
    // After the native `change` (the commit), as a native input does, so ds-change reaches the form before its submit; and
    // not at all when a listener cancelled the keydown, which cancels a native input's implicit submission too.
    setTimeout(() => {
      if (!event.defaultPrevented) this.submitLikeNative(form);
    });
  };

  /**
   * Implicit submission as the HTML spec defines it: the form's default button is the submitter and is clicked; with no
   * default button the form submits only when it has at most one field that blocks implicit submission.
   */
  private submitLikeNative(form: HTMLFormElement): void {
    const isSubmit = (el: Element): boolean => (el instanceof HTMLButtonElement && el.type === 'submit') || (el instanceof HTMLInputElement && (el.type === 'submit' || el.type === 'image'));
    const submitter = Array.from(form.elements).find(isSubmit) as HTMLElement | undefined;
    if (submitter) {
      // A click, as for a native input, so the button's own handlers run and can cancel the submit.
      if (!(submitter as HTMLButtonElement).disabled) submitter.click();
      return;
    }
    const blocking = Array.from(form.elements).filter((el) => el instanceof DsInput || (el instanceof HTMLInputElement && !['checkbox', 'radio', 'button', 'reset', 'hidden', 'file', 'range', 'color'].includes(el.type)));
    if (blocking.length <= 1) form.requestSubmit();
  }

  /**
   * A press on the box, the leading icon or the F28 extender (outside the input's own box) focuses the input with the caret at the
   * end, as a native input's padding does (input-qa-23, ruled 2026-11-09). Left to itself the browser focuses the input through
   * the shadow host's delegatesFocus, which selects all the text like Tab; the press is taken over so it never does.
   */
  private handleRootMouseDown = (event: MouseEvent): void => {
    const target = event.target as Element;
    const input = this.control;
    // A shift+click extends a selection natively, so it is left to the browser (input-qa-27).
    if (event.button !== 0 || event.shiftKey || !input || target.closest('.clear') || target === input) return;
    // Left to itself the browser would focus the input through delegatesFocus and select all of it, which is not what a native input
    // does either. The press is taken over and each gesture is given the result a native input gives it (ruled 2026-11-09, input-qa-27):
    // a single press puts the caret at the end; a double-click selects the word, a triple-click all of it, and a drag selects from the
    // press to the pointer.
    event.preventDefault();
    const stood = input.scrollLeft; // focusing scrolls to the caret the input holds; the text stays where it stood until the press is over
    input.focus();
    input.scrollLeft = stood;
    try {
      const end = input.value.length;
      const at = this.indexAt(input, event.clientX);
      if (event.detail === 2) {
        // a password shows no words: a native one selects all of it
        const [from, to] = input.type === 'password' ? [0, end] : wordAt(input.value, at);
        input.setSelectionRange(from, to);
        if (from === 0) input.scrollLeft = 0;
      } else if (event.detail >= 3) {
        input.setSelectionRange(0, end);
      } else {
        input.setSelectionRange(end, end);
        input.scrollLeft = stood;
        // The box scrolls to the caret (input-qa-26) once the press is over: a drag measures the pointer against the text where it
        // stood when it began, so the scroll waits (input-qa-30). A tap has no drag at all (input-qa-29).
        const scrollToCaret = (): void => {
          if (input.selectionStart === end && input.selectionEnd === end) input.scrollLeft = input.scrollWidth;
        };
        if (this.pointerKind === 'touch') scrollToCaret();
        else this.dragFrom(input, at, event.clientX, scrollToCaret);
      }
    } catch {
      /* types without a text selection (email, number) keep the browser's caret */
    }
  };

  /** The index in the value nearest to a pointer's x, measured with the input's own font (a press outside the text is 0 or the end). */
  private indexAt(input: HTMLInputElement, clientX: number): number {
    const value = input.value;
    const style = getComputedStyle(input);
    if (value === '' || style.direction === 'rtl') return value.length;
    const rect = input.getBoundingClientRect();
    const left = rect.left + (parseFloat(style.borderLeftWidth) || 0) + (parseFloat(style.paddingLeft) || 0);
    const right = rect.right - (parseFloat(style.borderRightWidth) || 0) - (parseFloat(style.paddingRight) || 0);
    if (clientX <= left) return 0;
    if (clientX >= right) return value.length;
    const x = clientX - left + input.scrollLeft;
    const ctx = (measureCanvas ??= document.createElement('canvas').getContext('2d'));
    if (!ctx) return value.length;
    ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    if ('letterSpacing' in ctx && style.letterSpacing !== 'normal') (ctx as unknown as { letterSpacing: string }).letterSpacing = style.letterSpacing;
    const shown = input.type === 'password' ? '\u2022'.repeat(value.length) : value;
    let lo = 0;
    let hi = shown.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ctx.measureText(shown.slice(0, mid)).width < x) lo = mid + 1;
      else hi = mid;
    }
    // lo is the first index whose width reaches x: the nearer of lo - 1 and lo wins
    if (lo === 0) return 0;
    const before = ctx.measureText(shown.slice(0, lo - 1)).width;
    const after = ctx.measureText(shown.slice(0, lo)).width;
    return x - before < after - x ? lo - 1 : lo;
  }

  private stopDrag?: () => void;
  /** The kind of pointer that last went down on the box: a tap (touch) never starts a drag, its mousedown comes after its pointerup. */
  private pointerKind = 'mouse';
  private handleRootPointerDown = (event: PointerEvent): void => {
    this.pointerKind = event.pointerType;
  };

  /** While the button stays down after a press on the box, the selection runs from where it began to the pointer, as in a native input. */
  private dragFrom(input: HTMLInputElement, anchor: number, startX: number, done: () => void): void {
    this.stopDrag?.();
    let moved = false;
    const move = (e: PointerEvent): void => {
      if ((e.buttons & 1) === 0 || !input.isConnected) return stop();
      if (!moved && Math.abs(e.clientX - startX) < 3) return;
      moved = true;
      const to = this.indexAt(input, e.clientX);
      try {
        input.setSelectionRange(Math.min(anchor, to), Math.max(anchor, to), to < anchor ? 'backward' : 'forward');
      } catch {
        stop();
      }
    };
    const stop = (): void => {
      if (!moved) done();
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', stop);
      document.removeEventListener('pointercancel', stop);
      if (this.stopDrag === stop) this.stopDrag = undefined;
    };
    this.stopDrag = stop;
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', stop);
    document.addEventListener('pointercancel', stop);
  }

  /** A click on the box, the leading icon or the F28 extender (outside the input's own box) focuses the input. */
  private handleRootClick = (event: MouseEvent): void => {
    const target = event.target as Element;
    if (target.closest('.clear') || target === this.control) return;
    this.control?.focus();
  };

  private handleClear = (): void => {
    if (this.disabled || this.readonly) return;
    this.value = '';
    this.interacted = true;
    const input = this.control;
    if (input) input.value = '';
    this.syncControlState();
    input?.focus();
    const detail = { value: '' };
    this.dispatchEvent(new CustomEvent('ds-clear', { detail: {}, bubbles: true, composed: true }));
    this.dispatchEvent(new CustomEvent('ds-input', { detail, bubbles: true, composed: true }));
    this.dispatchEvent(new CustomEvent('ds-change', { detail, bubbles: true, composed: true }));
  };

  /** Size and decorative state of the slotted leading icon follow the input. */
  private syncLeading = (event?: Event): void => {
    const slot = (event?.target as HTMLSlotElement | undefined) ?? this.renderRoot?.querySelector<HTMLSlotElement>('slot[name="leading"]');
    for (const el of slot?.assignedElements({ flatten: true }) ?? []) {
      if (el.localName === 'ds-icon') el.setAttribute('size', this.size);
      el.setAttribute('aria-hidden', 'true');
    }
  };

  /** Form value and validity follow the control's actual text; a required control with no text is value-missing. */
  private syncControlState(): void {
    const input = this.control;
    if (!input) return;
    this.internals.setFormValue(this.disabled ? null : this.value);
    const flags: ValidityStateFlags = {};
    for (const flag of NATIVE_FLAGS) if (input.validity[flag]) flags[flag] = true;
    if (this.required && this.value === '') flags.valueMissing = true;
    // maxlength is not on the native input (typing past it is allowed), so the limit is checked here, as the platform would.
    const limit = this.limit;
    const tooLong = limit !== null && this.value.length > limit;
    if (tooLong) flags.tooLong = true;
    if (Object.keys(flags).length === 0) {
      this.internals.setValidity({});
      this.hasError = false;
      return;
    }
    const message = flags.valueMissing
      ? valueMissingMessage()
      : tooLong && Object.keys(flags).length === 1
        ? `Please shorten this text to ${limit} characters or less (you are currently using ${this.value.length} characters).`
        : input.validationMessage;
    this.internals.setValidity(flags, message, input);
    this.hasError = true;
  }

  /** The limit when it is a number of at least 0, cut to a whole number as the native property does; anything else (empty, negative, NaN) means no limit. */
  private get limit(): number | null {
    const max = this.maxlength;
    return typeof max === 'number' && Number.isFinite(max) && max >= 0 ? Math.trunc(max) : null;
  }

  formResetCallback(): void {
    this.interacted = false;
    this.value = this.defaultValue;
  }

  formStateRestoreCallback(restored: string | File | FormData | null): void {
    if (typeof restored === 'string') this.value = restored;
  }

  protected override firstUpdated(): void {
    this.syncLabels();
    this.syncLeading();
  }

  /**
   * A name on the host as an attribute makes the browser expose the host as a second named node beside the native
   * input (the screen reader says the name twice). The attribute is mirrored onto the native input, so it works, but a
   * `ds-field` or the `ariaLabel` property names it once. (A `<label for>` names the host too, so it is no way around it.)
   * Dev-only, once per element; nothing is moved.
   */
  private warnHostName(): void {
    if (this.warnedHostName || typeof console === 'undefined') return;
    if (!this.hasAttribute('aria-label') && !this.hasAttribute('aria-labelledby')) return;
    this.warnedHostName = true;
    console.warn(
      '<ds-input>: aria-label / aria-labelledby on the host also names the host, a second node beside the native input. ' +
        'Put the input in a <ds-field> or set the ariaLabel property instead (input.mdx).',
    );
  }

  protected override updated(changed: PropertyValues): void {
    const input = this.control;
    if (!input) return;
    if (['type', 'value', 'required', 'maxlength', 'minlength', 'pattern', 'min', 'max', 'step'].some((name) => changed.has(name))) this.syncControlState();
    if (changed.has('disabled')) this.internals.setFormValue(this.disabled ? null : this.value);
    if (changed.has('ariaLabel')) this.syncLabels();
    if (changed.has('size') || changed.has('leadingIcon')) this.syncLeading();
    this.warnHostName();
  }

  protected override render(): TemplateResult {
    const invalid = this.invalid || (!this.inField && this.interacted && this.hasError);
    const numeric = this.type === 'number';
    const classes = ['root', this.value !== '' ? 'is-filled' : '', this.readonly ? 'is-readonly' : '', invalid ? 'is-invalid' : '', this.disabled ? 'is-disabled' : '', this.showClear ? 'has-clear' : '']
      .filter(Boolean)
      .join(' ');
    return html`<div class=${classes} part="root" @pointerdown=${this.handleRootPointerDown} @mousedown=${this.handleRootMouseDown} @click=${this.handleRootClick}>
      ${this.leadingIcon
        ? html`<span class="leading" part="leading" aria-hidden="true"><slot name="leading" @slotchange=${this.syncLeading}></slot></span>`
        : nothing}
      <input
        part="value"
        type=${this.type}
        name=${ifDefined(this.name || undefined)}
        placeholder=${ifDefined(this.placeholder || undefined)}
        autocomplete=${ifDefined(this.autocomplete || undefined)}
        inputmode=${ifDefined(this.inputmode ?? undefined)}
        minlength=${ifDefined(this.minlength ?? undefined)}
        pattern=${ifDefined(this.pattern || undefined)}
        min=${ifDefined(numeric && this.min !== '' ? this.min : undefined)}
        max=${ifDefined(numeric && this.max !== '' ? this.max : undefined)}
        step=${ifDefined(numeric && this.step !== '' ? this.step : undefined)}
        .value=${live(this.value)}
        ?readonly=${this.readonly}
        aria-disabled=${ifDefined(this.disabled ? 'true' : undefined)}
        aria-invalid=${ifDefined(invalid ? 'true' : undefined)}
        aria-label=${ifDefined(this.accessibleName)}
        aria-description=${ifDefined(this.ariaDescription || undefined)}
        aria-required=${ifDefined(this.required || this.ariaRequired === 'true' ? 'true' : undefined)}
        @input=${this.handleInput}
        @change=${this.handleChange}
        @beforeinput=${this.handleBeforeInput}
        @keydown=${this.handleKeydown}
        @blur=${this.handleBlur}
      />
      ${this.showClear
        ? html`<button class="clear" part="clear" type="button" aria-label="Clear" @click=${this.handleClear}>
            <ds-icon name="x" size="sm" aria-hidden="true"></ds-icon>
          </button>`
        : nothing}
    </div>`;
  }
}

if (!customElements.get(DsInput.tagName)) {
  customElements.define(DsInput.tagName, DsInput);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-input': DsInput;
  }
}
