import { LitElement, css, html, type PropertyValues, type TemplateResult } from 'lit';
import { AriaRefs } from '../internal/aria-refs.js';
import { property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import '../icon/ds-icon.js';

export type DsSelectSize = 'sm' | 'md' | 'lg';

/** Keys that would open the list or change the value of a native select. Blocked while disabled (R8). */
const BLOCKED_KEYS = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown', 'Enter', ' ']);

let missingMessage: string | undefined;
/** The browser's own (localised) "choose an item" text, read from a detached required select; English as a fallback. */
function valueMissingMessage(): string {
  if (missingMessage === undefined) {
    const probe = document.createElement('select');
    probe.required = true;
    missingMessage = probe.validationMessage || 'Choose an option.';
  }
  return missingMessage;
}

/**
 * `<ds-select>` — the styled native select control. Renders the control only: the visible label, helper text,
 * error message and required marker belong to `ds-field` (select.spec.json flags[field-dependency]).
 * Generated from select.spec.json (0.2.0) · Figma 214:1255.
 *
 * Options are the host's own `<option>` and `<optgroup>` children. A `<slot>` inside a native `<select>`
 * projects nothing (checked in Chromium: `options.length` stays 0), so they are mirrored into the internal
 * select and kept in sync with the host's children.
 *
 * @element ds-select
 *
 * @slot - `<option>` and `<optgroup>` children. Mirrored into the native select.
 *
 * @attr {'sm'|'md'|'lg'} size - Default `md`.
 * @attr {string} label - Placeholder text, shown until a value is chosen. Not the accessible name.
 * @attr {string} value - The selected option's value. `''` shows the placeholder.
 * @attr {string} name - Form field name.
 * @attr {boolean} required - The form is invalid until a value is chosen (reported through ElementInternals, so an
 *   empty required select blocks submission). The error is shown only after the control has been touched or a submit
 *   was attempted, and the native select carries `aria-required`, never the native `required` attribute: Chromium
 *   reports a natively required empty select as invalid from page load.
 * @attr {boolean} disabled - Renders `aria-disabled="true"` on the control and keeps keyboard focus (R8).
 * @attr {boolean} invalid - Draws the error border and sets `aria-invalid="true"`. Set by `ds-field`.
 * @attr {boolean} in-field - Set by `ds-field`: the field owns the error state, so the select never shows one from being touched.
 * @attr {string} aria-label - Accessible name, mirrored onto the native select. Set by `ds-field`.
 * @attr {string} aria-description - Accessible description, mirrored onto the native select. Set by `ds-field`.
 * @attr {string} aria-required - `"true"` marks the control required for assistive technology, without native validation. Set by `ds-field`.
 *
 * @fires ds-change - The user commits a different option. `detail` is `{ value }`. Bubbles and is composed.
 *
 * @csspart root - The native `<select>`.
 * @csspart value - The selected or placeholder text. The native control paints its own text, so this is a
 *   second part name on the same element as `root`.
 */
export class DsSelect extends AriaRefs(LitElement, 'select') {
  static readonly tagName = 'ds-select';

  // Form-associated so `name`, `value` and `required` take part in a real form and `<label for>` reaches the
  // host (Q5). Caveat, checked in Chromium only: a `disabled` attribute on a form-associated host would make
  // the browser treat it as disabled; focus into the shadow root survived there, but see select-qa-1.
  static formAssociated = true;

  // R7: focus is delegated to the inner <select>; createRenderRoot() is never overridden.
  static override shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static override styles = css`
    :host {
      /* Internal alias block (AGENTS.md R5, R10 · internal-alias-block.md). Tokens are unitless; the calc()
         wrapper is the only place px appears. */
      --_sz-sm: calc(var(--ds-size-component-sm, 32) * 1px);
      --_sz-md: calc(var(--ds-size-component-md, 40) * 1px);
      --_sz-lg: calc(var(--ds-size-component-lg, 48) * 1px);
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
      --_gap: var(--_gap-md);
      --_ico: var(--_ico-md);
      /* typography/body/md — mirrors .ds-type-body-md in typography.css */
      --_fw: var(--ds-typography-weight-body-md);
      --_fs: calc(var(--ds-typography-size-body-md) / 16 * 1rem);
      --_lh: calc(var(--ds-typography-line-height-body-md) / 16 * 1rem);

      /* The control fills its container's inline axis and has no intrinsic width (select.spec.json
         behavior[5]); a change of value never changes its width. */
      display: block;
      min-width: 0;
    }

    :host([size='sm']) {
      --_h: var(--_sz-sm);
      --_pad: var(--_pad-sm);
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
      --_gap: var(--_gap-md);
      --_ico: var(--_ico-lg);
    }

    .control {
      position: relative;
      /* Contains the hit-area extender's negative z-index: it sits above neighbouring content but below the
         select, so it never intercepts a click meant for the control itself. */
      isolation: isolate;
    }

    select {
      --_bg: var(--ds-select-background-default);
      --_bd: var(--ds-select-border-default);
      --_fg: var(--ds-select-foreground-placeholder);

      display: block;
      box-sizing: border-box;
      inline-size: 100%;
      min-height: var(--_h); /* R10: on the inner element, never on :host */
      margin: 0;
      padding-block: 0; /* R10: height comes from min-height, never vertical padding */
      padding-inline-start: var(--_pad);
      padding-inline-end: calc(var(--_pad) + var(--_ico) + var(--_gap)); /* clears the chevron */
      border: var(--_bw) solid var(--_bd);
      border-radius: var(--_rad);
      background: var(--_bg);
      color: var(--_fg);
      /* the native control draws its own arrow; the chevron below replaces it */
      appearance: none;
      -webkit-appearance: none;
      /* typography/body/md, body/sm at size sm */
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--_fw);
      font-size: var(--_fs);
      line-height: var(--_lh);
      letter-spacing: 0;
      text-overflow: ellipsis;
      white-space: nowrap;
      overflow: hidden;
      cursor: pointer;
      transition-property: border-color, background-color;
      transition-duration: var(--ds-duration-fast, 120ms);
      transition-timing-function: var(--ds-easing-standard, ease);
    }

    /* Source order is the precedence (select.spec.json stateModel.precedence): default → filled → hover →
       error → focus → disabled. */
    select.is-filled {
      --_fg: var(--ds-select-foreground-value);
      --_bd: var(--ds-select-border-filled);
    }

    select:hover {
      --_bg: var(--ds-select-background-hover);
      --_bd: var(--ds-select-border-hover);
    }

    /* error stays visible under hover and under the focus ring (behavior[4], precedence[1]). */
    select[aria-invalid='true'] {
      --_bd: var(--ds-select-border-error);
    }

    select:focus-visible:not([aria-invalid='true']) {
      --_bd: var(--ds-select-border-focus);
    }

    /* F13a double ring: size/border/focus in color/action/primary/focus, outside the element with a gap of the
       same width that shows the surrounding background. Drawn for keyboard focus only. It stays visible while
       disabled (R8: focus survives). */
    select:focus-visible {
      outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus);
      outline-offset: var(--_bw-focus);
    }

    select[aria-disabled='true'] {
      --_bg: var(--ds-select-background-disabled);
      --_bd: var(--ds-select-border-disabled);
      --_fg: var(--ds-select-foreground-disabled);
      cursor: not-allowed;
    }

    /* The native list is painted by the platform; give it the control's own colours so it reads in both modes. */
    option,
    optgroup {
      background: var(--ds-select-background-default);
      color: var(--ds-select-foreground-value);
    }

    .chevron {
      position: absolute;
      /* centred under the Input's clear button: its gap plus half its box, less half the icon */
      inset-inline-end: calc(var(--_gap) + calc(var(--ds-size-component-xs, 24) * 1px) / 2 - var(--_ico) / 2 + var(--_bw));
      inset-block-start: 50%;
      translate: 0 -50%;
      pointer-events: none;
      --ds-icon-foreground-default: var(--ds-select-icon-default);
    }

    :host([disabled]) .chevron {
      --ds-icon-foreground-default: var(--ds-select-icon-disabled);
    }

    /* F28: on tablet and mobile a control whose visual height is below size/touch/target keeps that visual size
       and gets a transparent extender up to it (sm 32 → 44, md 40 → 44; lg needs none, hence the min()). A
       <select> cannot carry a pseudo-element, so the extender belongs to .control and a click on it is
       forwarded to the select. Mobile-first (10 D1): the extender is the base and desktop removes it. The
       breakpoint is the Layout-mode boundary the token build uses (--ds-layout-breakpoint-desktop, 1280): CSS
       cannot read a custom property inside @media. */
    .control::after {
      content: '';
      position: absolute;
      z-index: -1;
      inset-inline: 0;
      inset-block: min(0px, calc((var(--_h) - var(--_touch)) / 2));
    }

    @media (min-width: 1280px) {
      .control::after {
        content: none;
      }
    }
  `;

  /** Size scale (props[size]). Figma's Small/Medium/Large map to sm/md/lg (03 N8a). */
  @property({ reflect: true })
  size: DsSelectSize = 'md';

  /** Placeholder text (props[label]). The visible field label belongs to ds-field. */
  @property()
  label = 'Choose an option';

  /** The selected option's value (props[value]); `''` shows the placeholder. */
  @property()
  value = '';

  /** Form field name (props[name]). */
  @property({ reflect: true })
  name = '';

  @property({ type: Boolean, reflect: true })
  required = false;

  /** Renders `aria-disabled`, keeps keyboard focus, blocks activation (R8). */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Draws the error border and sets `aria-invalid`; set by ds-field. */
  @property({ type: Boolean, reflect: true })
  invalid = false;

  /**
   * Accessible name. Mirrored onto the inner <select>, because the host's own aria-label would not name the
   * element that actually has the role. When absent, the text of the associated `<label for>` elements is used.
   */
  @property({ attribute: 'aria-label' })
  override ariaLabel: string | null = null;

  /**
   * Accessible description, mirrored onto the inner <select> for the same reason as `aria-label`. `ds-field` sets it
   * to its message: an `aria-describedby` from the field's shadow root could not reach this element's inner select.
   */
  @property({ attribute: 'aria-description' })
  override ariaDescription: string | null = null;

  /**
   * "Required" for assistive technology, mirrored onto the inner <select>. Unlike `required` it does not take part in
   * form validation, so a pristine control is not reported as invalid. `ds-field` sets it.
   */
  @property({ attribute: 'aria-required' })
  override ariaRequired: string | null = null;

  @state()
  private optionNodes: Node[] = [];

  @state()
  private labelText = '';

  /**
   * Set by `ds-field` on the control it wraps: the field owns the error state, so the select shows an error only when
   * `invalid` is set (by the form, after a failed submit) and never from being touched. A standalone select keeps
   * showing its own after a blur, a change or a failed submit.
   */
  @property({ type: Boolean, attribute: 'in-field' })
  inField = false;

  /** The user has blurred or changed the control, or a form tried to submit with it empty: the earliest an error shows. */
  @state()
  private interacted = false;

  private readonly internals = this.attachInternals();
  private defaultValue = '';
  private optionObserver?: MutationObserver;
  private labelObserver?: MutationObserver;

  constructor() {
    super();
    // An empty required select is invalid to the form (ElementInternals, so it blocks submission), and Chromium exposes
    // that on the host as an invalid generic node next to the real combobox: a second announcement, "invalid data", on
    // load. Default ARIA through ElementInternals says the host is not invalid without a DOM attribute and without
    // touching the validity; the state that matters lives on the native select (`aria-invalid`).
    this.internals.ariaInvalid = 'false';
  }

  private get control(): HTMLSelectElement | null {
    return this.renderRoot?.querySelector('select') ?? null;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.defaultValue = this.getAttribute('value') ?? '';
    this.mirrorOptions();
    this.optionObserver = new MutationObserver(() => this.mirrorOptions());
    this.optionObserver.observe(this, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['value', 'disabled', 'label', 'selected', 'hidden'] });
    // A form that cannot submit fires `invalid` at the control: that is a submit attempt.
    this.addEventListener('invalid', this.handleInvalid);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.optionObserver?.disconnect();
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

  private warnedHostName = false;

  private handleBlur = (): void => {
    this.interacted = true;
  };

  /** Copy the host's option / optgroup children into the native select. */
  private mirrorOptions(): void {
    const nodes = Array.from(this.children)
      .filter((el) => el instanceof HTMLOptionElement || el instanceof HTMLOptGroupElement)
      .map((el) => el.cloneNode(true));
    // Honour `selected` on a child option when no value was given.
    if (this.value === '') {
      const chosen = Array.from(this.children).find((el): el is HTMLOptionElement => el instanceof HTMLOptionElement && el.hasAttribute('selected'));
      if (chosen) this.value = chosen.value;
    }
    this.optionNodes = nodes;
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

  private handleChange = (event: Event): void => {
    event.stopPropagation();
    const select = event.target as HTMLSelectElement;
    if (this.disabled) {
      // Safety net: keyboard and pointer are blocked below, but a platform path (touch picker) can still commit.
      select.value = this.value;
      this.syncControlState();
      return;
    }
    this.interacted = true;
    if (select.value === this.value) return;
    this.value = select.value;
    this.syncControlState();
    this.dispatchEvent(new CustomEvent('ds-change', { detail: { value: this.value }, bubbles: true, composed: true }));
  };

  private handleInput = (event: Event): void => {
    if (this.disabled) event.stopImmediatePropagation();
  };

  private handleKeydown = (event: KeyboardEvent): void => {
    if (!this.disabled || event.ctrlKey || event.metaKey) return;
    if (BLOCKED_KEYS.has(event.key) || event.key.length === 1) event.preventDefault();
  };

  private handleMousedown = (event: MouseEvent): void => {
    if (!this.disabled) return;
    // preventDefault stops the list opening but would also stop the click focusing the control: focus it here.
    event.preventDefault();
    this.control?.focus();
  };

  /** A click on the F28 extender (outside the select's own box) opens the control the way a tap on it would. */
  private handleControlClick = (event: MouseEvent): void => {
    if (event.target !== event.currentTarget) return;
    const select = this.control;
    if (!select) return;
    select.focus();
    if (!this.disabled) select.showPicker?.();
  };

  /** Filled state, form value and validity follow the control's actual selection. */
  private syncControlState(): void {
    const select = this.control;
    if (!select) return;
    const filled = select.selectedIndex >= 0 && select.value !== '';
    select.classList.toggle('is-filled', filled);
    this.internals.setFormValue(this.disabled ? null : filled ? select.value : '');
    if (this.required && !filled) this.internals.setValidity({ valueMissing: true }, valueMissingMessage(), select);
    else this.internals.setValidity({});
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
   * select (the screen reader says the name twice). The attribute is mirrored onto the native select, so it works, but a
   * `ds-field` or the `ariaLabel` property names it once. (A `<label for>` names the host too, so it is no way around it.)
   * Dev-only, once per element; nothing is moved.
   */
  private warnHostName(): void {
    if (this.warnedHostName || typeof console === 'undefined') return;
    if (!this.hasAttribute('aria-label') && !this.hasAttribute('aria-labelledby')) return;
    this.warnedHostName = true;
    console.warn(
      '<ds-select>: aria-label / aria-labelledby on the host also names the host, a second node beside the native select. ' +
        'Put the select in a <ds-field> or set the ariaLabel property instead (select.mdx).',
    );
  }

  protected override updated(changed: PropertyValues): void {
    const select = this.control;
    if (!select) return;
    // Options are re-created when they change, and a fresh select defaults to its first enabled option:
    // always restore the wanted value (the placeholder option has the value '').
    if (select.value !== this.value) select.value = this.value;
    if (select.selectedIndex < 0) select.selectedIndex = 0;
    this.syncControlState();
    if (changed.has('optionNodes') || changed.has('ariaLabel')) this.syncLabels();
    this.warnHostName();
  }

  protected override render(): TemplateResult {
    return html`<div class="control" @click=${this.handleControlClick}>
      <select
        part="root value"
        name=${ifDefined(this.name || undefined)}
        aria-disabled=${ifDefined(this.disabled ? 'true' : undefined)}
        aria-invalid=${ifDefined(this.invalid || (!this.inField && this.required && this.interacted && !this.value) ? 'true' : undefined)}
        aria-label=${ifDefined(this.accessibleName)}
        aria-description=${ifDefined(this.ariaDescription || undefined)}
        aria-required=${ifDefined(this.required || this.ariaRequired === 'true' ? 'true' : undefined)}
        @change=${this.handleChange}
        @input=${this.handleInput}
        @keydown=${this.handleKeydown}
        @blur=${this.handleBlur}
        @mousedown=${this.handleMousedown}
      >
        <option value="" disabled hidden>${this.label}</option>
        ${this.optionNodes}
      </select>
      <ds-icon class="chevron" name="chevron-down" size=${this.size} aria-hidden="true"></ds-icon>
    </div>`;
  }
}

if (!customElements.get(DsSelect.tagName)) {
  customElements.define(DsSelect.tagName, DsSelect);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-select': DsSelect;
  }
}
