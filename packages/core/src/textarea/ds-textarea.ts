import { LitElement, css, html, type PropertyValues, type TemplateResult } from 'lit';
import { AriaRefs } from '../internal/aria-refs.js';
import { property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { live } from 'lit/directives/live.js';

export type DsTextareaSize = 'sm' | 'md' | 'lg';

/** The flags of a native textarea's validity that the component passes on to its form unchanged. */
const NATIVE_FLAGS = ['badInput', 'patternMismatch', 'tooShort', 'typeMismatch'] as const;

let missingMessage: string | undefined;
/** The browser's own (localised) "fill out this field" text, read from a detached required textarea; English as a fallback. */
function valueMissingMessage(): string {
  if (missingMessage === undefined) {
    const probe = document.createElement('textarea');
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

/**
 * `<ds-textarea>` — the styled native multi-line text input. Renders the control only: the visible label, helper text,
 * error message, required marker and character counter belong to `ds-field` (textarea.spec.json flags[field-dependency]).
 * Generated from textarea.spec.json (0.2.0) · Figma 303:2284.
 *
 * @element ds-textarea
 *
 * @attr {'sm'|'md'|'lg'} size - Default `md`. Sets the text style and the horizontal padding; the height comes from `rows`.
 * @attr {string} placeholder - Example answer or its shape, shown while the field is empty. Not the accessible name.
 * @attr {string} value - The current text.
 * @attr {number} rows - Default 3. Sets the resting height (rows × line height + the vertical padding); it does not auto-grow.
 * @attr {number} maxlength - The limit `ds-field`'s counter reads. Typing past it is allowed (the native limit is not set); the
 *   text is then too long, the form is invalid and the field shows the error.
 * @attr {number} minlength - The native minimum length.
 * @attr {string} name - Form field name.
 * @attr {string} autocomplete - Passed to the native textarea (WCAG 1.3.5).
 * @attr {boolean} required - The form is invalid until there is a value (reported through ElementInternals, so an
 *   empty required textarea blocks submission). The error is shown only after the control has been touched or a submit
 *   was attempted, and the native textarea carries `aria-required`, never the native `required` attribute.
 * @attr {boolean} disabled - Renders `aria-disabled="true"` on the control and keeps keyboard focus (R8). Typing is ignored
 *   and the grip is gone.
 * @attr {boolean} readonly - The native `readonly`: focusable, selectable and scrollable, not editable, no resize.
 * @attr {boolean} invalid - Draws the error border and sets `aria-invalid="true"`. Set by `ds-field`.
 * @attr {boolean} in-field - Set by `ds-field`: the field owns the error state, so the textarea never shows one from being touched.
 * @attr {string} aria-label - Accessible name, mirrored onto the native textarea. Set by `ds-field`.
 * @attr {string} aria-description - Accessible description, mirrored onto the native textarea. Set by `ds-field`.
 * @attr {string} aria-required - `"true"` marks the control required for assistive technology, without native validation. Set by `ds-field`.
 *
 * @fires ds-input - Every edit. `detail` is `{ value }`. Bubbles and is composed.
 * @fires ds-change - The value is committed (blur). `detail` is `{ value }`. Bubbles and is composed.
 *
 * @csspart root - The native `<textarea>`: fill, border, radius, padding and the focus ring.
 */
export class DsTextarea extends AriaRefs(LitElement, 'textarea') {
  static readonly tagName = 'ds-textarea';

  // Form-associated so `name`, `value` and `required` take part in a real form and `<label for>` reaches the host (Q5).
  static formAssociated = true;

  // R7: focus is delegated to the inner <textarea>; createRenderRoot() is never overridden.
  static override shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static override styles = css`
    :host {
      /* Internal alias block (AGENTS.md R5, R10 · internal-alias-block.md). Tokens are unitless; the calc()
         wrapper is the only place px appears. */
      --_bw: calc(var(--ds-size-border-default, 1) * 1px);
      --_bw-focus: calc(var(--ds-size-border-focus, 3) * 1px);
      --_rad: calc(var(--ds-radius-control-multiline, 6) * 1px);
      --_touch: calc(var(--ds-size-touch-target, 44) * 1px);
      --_pad-sm: calc(var(--ds-spacing-inline-md, 12) * 1px);
      --_pad-md: calc(var(--ds-spacing-inline-lg, 16) * 1px);
      --_pad-lg: calc(var(--ds-spacing-inline-xl, 20) * 1px);
      --_pad-y-sm: calc(var(--ds-spacing-stack-xs, 8) * 1px);
      --_pad-y-lg: calc(var(--ds-spacing-inset-sm, 12) * 1px);

      /* Per-size values, defaulting to md; :host([size]) below swaps them. */
      --_pad: var(--_pad-md);
      --_pad-y: var(--_pad-y-sm);
      /* typography/body/md — mirrors .ds-type-body-md in typography.css */
      --_fw: var(--ds-typography-weight-body-md);
      --_fs: calc(var(--ds-typography-size-body-md) / 16 * 1rem);
      --_lh: calc(var(--ds-typography-line-height-body-md) / 16 * 1rem);

      /* The control fills its container's inline axis and has no intrinsic width; only the height can be dragged
         (textarea.spec.json behavior[1]). */
      display: block;
      min-width: 0;
    }

    :host([size='sm']) {
      --_pad: var(--_pad-sm);
      /* typography/body/sm */
      --_fw: var(--ds-typography-weight-body-sm);
      --_fs: calc(var(--ds-typography-size-body-sm) / 16 * 1rem);
      --_lh: calc(var(--ds-typography-line-height-body-sm) / 16 * 1rem);
    }

    :host([size='lg']) {
      --_pad: var(--_pad-lg);
      --_pad-y: var(--_pad-y-lg);
    }

    textarea {
      --_bg: var(--ds-textarea-background-default);
      --_bd: var(--ds-textarea-border-default);

      display: block;
      box-sizing: border-box;
      inline-size: 100%;
      /* Floor at the touch target, so a textarea dragged short (or given rows=1) is still 44 tall (2.5.8). */
      min-block-size: var(--_touch);
      margin: 0;
      /* The border sits inside the Figma padding, so the box is rows × line height + 2 × the Semantic padding
         (76 / 88 / 96 at rows 3) and the text area is exactly rows lines tall. */
      padding-block: calc(var(--_pad-y) - var(--_bw));
      padding-inline: var(--_pad);
      border: var(--_bw) solid var(--_bd);
      border-radius: var(--_rad);
      outline: 0;
      background: var(--_bg);
      color: var(--ds-textarea-foreground-value);
      caret-color: var(--ds-textarea-foreground-value);
      /* typography/body/md, body/sm at size sm */
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--_fw);
      font-size: var(--_fs);
      line-height: var(--_lh);
      letter-spacing: 0;
      resize: vertical;
      overflow: auto;
      cursor: text;
      transition-property: border-color, background-color;
      transition-duration: var(--ds-duration-fast, 120ms);
      transition-timing-function: var(--ds-easing-standard, ease);
    }

    textarea::placeholder {
      color: var(--ds-textarea-foreground-placeholder);
      opacity: 1;
    }

    /* Source order is the precedence (textarea.spec.json stateModel.precedence): default → filled → hover → read-only →
       error → focus → disabled. */
    textarea.is-filled {
      --_bd: var(--ds-textarea-border-filled);
    }

    textarea:hover {
      --_bg: var(--ds-textarea-background-hover);
      --_bd: var(--ds-textarea-border-hover);
    }

    textarea.is-readonly {
      --_bg: var(--ds-textarea-background-readonly);
      --_bd: var(--ds-textarea-border-readonly);
      resize: none;
    }

    /* error stays visible under hover and under the focus ring (behavior[5], precedence[2]). */
    textarea.is-invalid {
      --_bd: var(--ds-textarea-border-error);
    }

    textarea:focus-visible:not(.is-invalid):not(.is-disabled) {
      --_bd: var(--ds-textarea-border-focus);
    }

    /* F13a double ring: size/border/focus in color/action/primary/focus, outside the box with a gap of the same width
       that shows the surrounding background. It stays visible while disabled (R8: focus survives). */
    textarea:focus-visible {
      outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus);
      outline-offset: var(--_bw-focus);
    }

    textarea.is-disabled {
      --_bg: var(--ds-textarea-background-disabled);
      --_bd: var(--ds-textarea-border-disabled);
      color: var(--ds-textarea-foreground-disabled);
      cursor: not-allowed;
      resize: none;
    }

    textarea.is-disabled::placeholder {
      color: var(--ds-textarea-foreground-disabled);
    }
  `;

  /** Size scale (props[size]). Figma's Small/Medium/Large map to sm/md/lg (03 N8a). */
  @property({ reflect: true })
  size: DsTextareaSize = 'md';

  /** Example answer or its shape (props[placeholder]). The visible field label belongs to ds-field. */
  @property()
  placeholder = '';

  /** The current text (props[value]). */
  @property()
  value = '';

  /** The resting height in lines (props[rows]). */
  @property({ type: Number, reflect: true })
  rows = 3;

  /** The limit ds-field's counter reads (props[maxlength]). It is not passed to the native control: typing past it is allowed. */
  @property({ converter: lengthAttribute })
  maxlength: number | null = null;

  /** The native minimum length (props[minlength]). */
  @property({ converter: lengthAttribute })
  minlength: number | null = null;

  /** Form field name (props[name]). */
  @property({ reflect: true })
  name = '';

  /** Passed to the native textarea (props[autocomplete], WCAG 1.3.5). */
  @property()
  autocomplete = '';

  @property({ type: Boolean, reflect: true })
  required = false;

  /** Renders `aria-disabled`, keeps keyboard focus, blocks typing (R8). */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Native `readonly`: focusable and selectable, not editable. */
  @property({ type: Boolean, reflect: true })
  readonly = false;

  /** Draws the error border and sets `aria-invalid`; set by ds-field. */
  @property({ type: Boolean, reflect: true })
  invalid = false;

  /**
   * Accessible name. Mirrored onto the inner <textarea>, because the host's own aria-label would not name the element that
   * actually has the role. When absent, the text of the associated `<label for>` elements is used.
   */
  @property({ attribute: 'aria-label' })
  override ariaLabel: string | null = null;

  /**
   * Accessible description, mirrored onto the inner <textarea> for the same reason as `aria-label`. `ds-field` sets it to its
   * message: an `aria-describedby` from the field's shadow root could not reach this element's inner textarea.
   */
  @property({ attribute: 'aria-description' })
  override ariaDescription: string | null = null;

  /**
   * "Required" for assistive technology, mirrored onto the inner <textarea>. Unlike `required` it does not take part in form
   * validation, so a pristine control is not reported as invalid. `ds-field` sets it.
   */
  @property({ attribute: 'aria-required' })
  override ariaRequired: string | null = null;

  /**
   * Set by `ds-field` on the control it wraps: the field owns the error state, so the textarea shows an error only when
   * `invalid` is set (by the form, after a failed submit) and never from being touched. A standalone textarea keeps showing
   * its own after a blur, a change or a failed submit.
   */
  @property({ type: Boolean, attribute: 'in-field' })
  inField = false;

  @state()
  private labelText = '';

  /** The user has blurred or edited the control, or a form tried to submit with it invalid: the earliest an error shows. */
  @state()
  private interacted = false;

  /** Whether the validity the form sees is currently invalid (kept in state so a standalone textarea re-renders with it). */
  @state()
  private hasError = false;

  private readonly internals = this.attachInternals();
  private defaultValue = '';
  private labelObserver?: MutationObserver;
  private warnedHostName = false;

  constructor() {
    super();
    // An empty required textarea is invalid to the form (ElementInternals, so it blocks submission), and Chromium exposes
    // that on the host as an invalid generic node next to the real textbox: a second announcement on load. Default ARIA
    // through ElementInternals says the host is not invalid without a DOM attribute and without touching the validity;
    // the state that matters lives on the native textarea (`aria-invalid`).
    this.internals.ariaInvalid = 'false';
  }

  private get control(): HTMLTextAreaElement | null {
    return this.renderRoot?.querySelector('textarea') ?? null;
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
   * Focuses the native textarea itself. Through `delegatesFocus` alone, Chromium selects all the text on a script or label
   * focus; a native control keeps its caret and selection, and so does this one (input-qa-21).
   */
  override focus(options?: FocusOptions): void {
    const control = this.control;
    if (control) control.focus(options);
    else super.focus(options);
  }

  /** Selects the text, as a native textarea's `select()` does. */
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

  /** A whole number of at least 1; anything else falls back to the default of 3. */
  private get rowCount(): number {
    const rows = Math.floor(Number(this.rows));
    return Number.isFinite(rows) && rows >= 1 ? rows : 3;
  }

  private handleBlur = (): void => {
    this.interacted = true;
  };

  private handleInput = (event: Event): void => {
    const textarea = event.target as HTMLTextAreaElement;
    if (this.disabled) {
      // Safety net: beforeinput is cancelled below, but a platform path (autofill, drop) can still change the text.
      event.stopImmediatePropagation();
      textarea.value = this.value;
      return;
    }
    this.interacted = true;
    this.value = textarea.value;
    this.syncControlState();
    this.dispatchEvent(new CustomEvent('ds-input', { detail: { value: this.value }, bubbles: true, composed: true }));
  };

  /** The native `change` does not leave the shadow root and fires only on commit (blur); ds-change mirrors it. */
  private handleChange = (event: Event): void => {
    event.stopPropagation();
    if (this.disabled) return;
    this.dispatchEvent(new CustomEvent('ds-change', { detail: { value: this.value }, bubbles: true, composed: true }));
  };

  private handleBeforeInput = (event: InputEvent): void => {
    if (this.disabled) event.preventDefault();
  };

  /** Form value and validity follow the control's actual text; a required control with no text is value-missing. */
  private syncControlState(): void {
    const textarea = this.control;
    if (!textarea) return;
    this.internals.setFormValue(this.disabled ? null : this.value);
    const flags: ValidityStateFlags = {};
    for (const flag of NATIVE_FLAGS) if (textarea.validity[flag]) flags[flag] = true;
    if (this.required && this.value === '') flags.valueMissing = true;
    // maxlength is not on the native control (typing past it is allowed), so the limit is checked here, as the platform would.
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
      : tooLong && !flags.tooShort
        ? `Please shorten this text to ${limit} characters or less (you are currently using ${this.value.length} characters).`
        : textarea.validationMessage;
    this.internals.setValidity(flags, message, textarea);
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
  }

  /**
   * A name on the host as an attribute makes the browser expose the host as a second named node beside the native
   * textarea (the screen reader says the name twice). The attribute is mirrored onto the native control, so it works, but a
   * `ds-field` or the `ariaLabel` property names it once. (A `<label for>` names the host too, so it is no way around it.)
   * Dev-only, once per element; nothing is moved.
   */
  private warnHostName(): void {
    if (this.warnedHostName || typeof console === 'undefined') return;
    if (!this.hasAttribute('aria-label') && !this.hasAttribute('aria-labelledby')) return;
    this.warnedHostName = true;
    console.warn(
      '<ds-textarea>: aria-label / aria-labelledby on the host also names the host, a second node beside the native textarea. ' +
        'Put the textarea in a <ds-field> or set the ariaLabel property instead (textarea.mdx).',
    );
  }

  protected override updated(changed: PropertyValues): void {
    const textarea = this.control;
    if (!textarea) return;
    if (['value', 'required', 'maxlength', 'minlength'].some((name) => changed.has(name))) this.syncControlState();
    if (changed.has('disabled')) this.internals.setFormValue(this.disabled ? null : this.value);
    if (changed.has('ariaLabel')) this.syncLabels();
    this.warnHostName();
  }

  protected override render(): TemplateResult {
    const invalid = this.invalid || (!this.inField && this.interacted && this.hasError);
    const classes = [this.value !== '' ? 'is-filled' : '', this.readonly ? 'is-readonly' : '', invalid ? 'is-invalid' : '', this.disabled ? 'is-disabled' : '']
      .filter(Boolean)
      .join(' ');
    return html`<textarea
      class=${classes}
      part="root"
      rows=${this.rowCount}
      name=${ifDefined(this.name || undefined)}
      placeholder=${ifDefined(this.placeholder || undefined)}
      autocomplete=${ifDefined(this.autocomplete || undefined)}
      minlength=${ifDefined(this.minlength ?? undefined)}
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
      @blur=${this.handleBlur}
    ></textarea>`;
  }
}

if (!customElements.get(DsTextarea.tagName)) {
  customElements.define(DsTextarea.tagName, DsTextarea);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-textarea': DsTextarea;
  }
}
