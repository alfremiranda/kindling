import { LitElement, css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { AriaRefs } from '../internal/aria-refs.js';
import { property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { live } from 'lit/directives/live.js';
import '../icon/ds-icon.js';

export type DsCheckboxSize = 'sm' | 'md';

let missingMessage: string | undefined;
/** The browser's own (localised) "check this box" text, read from a detached required checkbox; English as a fallback. */
function valueMissingMessage(): string {
  if (missingMessage === undefined) {
    const probe = document.createElement('input');
    probe.type = 'checkbox';
    probe.required = true;
    missingMessage = probe.validationMessage || 'Please check this box if you want to proceed.';
  }
  return missingMessage;
}

/**
 * `<ds-checkbox>` — a native `<input type=checkbox>` visually hidden under a drawn box, inside a `<label>` whose whole row
 * is the hit area. Checked, mixed (`indeterminate`), disabled and error states bound to the `checkbox/*` component tokens.
 * Generated from checkbox.spec.json (0.2.0) · Figma 320:3003.
 *
 * @element ds-checkbox
 *
 * @slot - The label text (inline content only). Used instead of the `label` attribute when both are given.
 * @slot description - Secondary text under the label. Used instead of the `description` attribute when both are given.
 *
 * @attr {'sm'|'md'} size - Default `md`.
 * @attr {boolean} checked - Checked. Reflects the state after a user toggle.
 * @attr {boolean} indeterminate - Mixed: the minus mark, exposed as `mixed`. The next activation checks it and clears this.
 * @attr {string} label - The visible label, when no text is slotted.
 * @attr {boolean} hide-label - Removes the visible label. The control then needs an `aria-label`.
 * @attr {string} description - Secondary text, wired as the control's accessible description.
 * @attr {string} value - What a checked checkbox submits under `name`. Default `on`.
 * @attr {string} name - Form field name.
 * @attr {boolean} required - The form is invalid until the box is checked (ElementInternals, so it blocks submission).
 * @attr {boolean} disabled - Renders `aria-disabled="true"`, keeps keyboard focus and ignores activation (R8). Not submitted.
 * @attr {boolean} invalid - Draws the error border while unchecked and sets `aria-invalid`; set by `ds-field`.
 * @attr {boolean} in-field - Set by `ds-field` on the control it wraps.
 * @attr {string} aria-label - Accessible name, mirrored onto the native input. Needed when the label is hidden.
 * @attr {string} aria-description - Accessible description, mirrored onto the native input. Set by `ds-field`.
 * @attr {string} aria-required - `"true"` marks the control required for assistive technology without native validation.
 *
 * @fires ds-change - The user toggled it. `detail` is `{ checked, indeterminate, value }`. Bubbles and is composed.
 *
 * @csspart root - The `<label>` wrapping the box and the text: the whole row is the hit area.
 * @csspart box - The drawn box over the visually hidden native input.
 * @csspart label - The visible label.
 * @csspart description - The secondary text.
 */
export class DsCheckbox extends AriaRefs(LitElement, 'input') {
  static readonly tagName = 'ds-checkbox';

  // Form-associated so `name`, `value`, `required` and reset take part in a real form.
  static formAssociated = true;

  // R7: focus is delegated to the inner <input>; createRenderRoot() is never overridden.
  static override shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static override styles = css`
    :host {
      /* Internal alias block (AGENTS.md R5, R10 · internal-alias-block.md). Tokens are unitless; the calc() wrapper is
         the only place px appears. */
      --_box-md: calc(var(--ds-size-icon-md, 20) * 1px);
      --_box-sm: calc(var(--ds-size-icon-sm, 16) * 1px);
      --_mark: calc(var(--ds-size-icon-sm, 16) * 1px);
      --_bw: calc(var(--ds-size-border-default, 1) * 1px);
      --_bw-focus: calc(var(--ds-size-border-focus, 3) * 1px);
      --_rad: calc(var(--ds-radius-indicator, 4) * 1px);
      --_gap: calc(var(--ds-spacing-inline-md, 12) * 1px);
      --_gap-t: calc(var(--ds-spacing-stack-2xs, 2) * 1px);
      --_touch: calc(var(--ds-size-touch-target, 44) * 1px);
      --_touch-min: calc(var(--ds-size-touch-min, 24) * 1px);

      /* Per-size values, defaulting to md; :host([size='sm']) below swaps them. typography/body/md */
      --_box: var(--_box-md);
      --_fw: var(--ds-typography-weight-body-md);
      --_fs: calc(var(--ds-typography-size-body-md) / 16 * 1rem);
      --_lh: calc(var(--ds-typography-line-height-body-md) / 16 * 1rem);

      /* The row hugs its content and never exceeds its container: a long label wraps beside the box. */
      display: block;
      inline-size: fit-content;
      max-inline-size: 100%;
      min-width: 0;
    }

    :host([hidden]) {
      display: none;
    }

    :host([size='sm']) {
      --_box: var(--_box-sm);
      /* typography/body/sm */
      --_fw: var(--ds-typography-weight-body-sm);
      --_fs: calc(var(--ds-typography-size-body-sm) / 16 * 1rem);
      --_lh: calc(var(--ds-typography-line-height-body-sm) / 16 * 1rem);
    }

    .root {
      --_bg: var(--ds-checkbox-background-unchecked);
      --_bd: var(--ds-checkbox-border-default);
      --_mk: var(--ds-checkbox-mark-default);
      --_lbl: var(--ds-checkbox-label-foreground);
      --_dsc: var(--ds-checkbox-description-foreground);

      position: relative;
      /* Contains the hit-area extender's negative z-index: above neighbouring content, below the control. */
      isolation: isolate;
      display: flex;
      align-items: flex-start;
      gap: var(--_gap);
      box-sizing: border-box;
      margin: 0;
      cursor: pointer;
    }

    /* The box sits on line one and is centred on it: the control slot is one label line tall. */
    .control {
      flex: none;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      block-size: var(--_lh);
      min-inline-size: var(--_box);
    }

    /* A label-less checkbox keeps a 24 by 24 target (SC 2.5.8). */
    .root.no-label .control {
      block-size: max(var(--_lh), var(--_touch-min));
      min-inline-size: max(var(--_box), var(--_touch-min));
    }

    .box {
      position: relative;
      flex: none;
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      inline-size: var(--_box);
      block-size: var(--_box);
      border: var(--_bw) solid var(--_bd);
      border-radius: var(--_rad);
      background: var(--_bg);
      transition-property: background-color, border-color;
      transition-duration: var(--ds-duration-fast, 120ms);
      transition-timing-function: var(--ds-easing-standard, ease);
    }

    /* The native input is the control: it covers the box, takes the click and the keyboard, and paints nothing. */
    input {
      position: absolute;
      inset: 0;
      inline-size: 100%;
      block-size: 100%;
      margin: 0;
      padding: 0;
      opacity: 0;
      cursor: inherit;
      appearance: none;
      -webkit-appearance: none;
    }

    .mark {
      position: relative;
      flex: none;
      inline-size: var(--_mark);
      block-size: var(--_mark);
      pointer-events: none;
      --ds-icon-foreground-default: var(--_mk);
    }

    .text {
      display: flex;
      flex-direction: column;
      gap: var(--_gap-t);
      min-width: 0;
    }

    .label,
    .description {
      min-width: 0;
      overflow-wrap: anywhere;
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      letter-spacing: 0;
    }

    .label {
      color: var(--_lbl);
      font-weight: var(--_fw);
      font-size: var(--_fs);
      line-height: var(--_lh);
    }

    /* typography/body/sm, whatever the size */
    .description {
      color: var(--_dsc);
      font-weight: var(--ds-typography-weight-body-sm);
      font-size: calc(var(--ds-typography-size-body-sm) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-body-sm) / 16 * 1rem);
    }

    .root.no-label .text {
      display: none;
    }

    /* Source order is the precedence (checkbox.spec.json stateModel.precedence): default → on → hover → error (unchecked
       only) → disabled. Focus draws a ring, not a colour. */
    .root.is-on {
      --_bg: var(--ds-checkbox-background-checked);
      --_bd: var(--ds-checkbox-border-checked);
    }

    .root:hover:not(.is-on):not(.is-disabled):not(.is-invalid) {
      --_bd: var(--ds-checkbox-border-hover);
    }

    .root.is-on:hover:not(.is-disabled) {
      --_bg: var(--ds-checkbox-background-checked-hover);
      --_bd: var(--ds-checkbox-border-checked-hover);
    }

    /* error is about the requirement: a checked box is no longer in error and keeps its fill. */
    .root.is-invalid:not(.is-on) {
      --_bd: var(--ds-checkbox-border-error);
    }

    .root.is-disabled {
      --_bg: var(--ds-checkbox-background-disabled);
      --_bd: var(--ds-checkbox-border-disabled);
      --_lbl: var(--ds-checkbox-label-disabled);
      --_dsc: var(--ds-checkbox-label-disabled);
      cursor: not-allowed;
    }

    .root.is-disabled.is-on {
      --_bg: var(--ds-checkbox-background-checked-disabled);
      --_mk: var(--ds-checkbox-mark-disabled);
    }

    /* F13a double ring around the box only: size/border/focus in color/action/primary/focus with a gap of the same width
       that shows the surrounding background. It stays visible while disabled (R8: focus survives). */
    .root:has(input:focus-visible) .box {
      outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus);
      outline-offset: var(--_bw-focus);
    }

    /* F28: on tablet and mobile a row shorter than size/touch/target keeps its visual size and gets a transparent extender
       up to it. A click on it lands on the label, which toggles the input. Mobile-first (10 D1): the extender is the base
       and desktop removes it. The breakpoint is the Layout-mode boundary the token build uses
       (--ds-layout-breakpoint-desktop, 1280): CSS cannot read a custom property inside @media. */
    .root::after {
      content: '';
      position: absolute;
      z-index: -1;
      inset-inline: 0;
      inset-block: min(0px, calc((100% - var(--_touch)) / 2));
    }

    @media (min-width: 1280px) {
      .root::after {
        content: none;
      }
    }

    /* Forced colours (High Contrast): the fill is a background the browser replaces, so system colours keep the states:
       Highlight when selected or mixed (the mark takes HighlightText), ButtonText when not, GrayText when disabled. Error
       cannot be a colour here; aria-invalid and the field's message carry it. */
    @media (forced-colors: active) {
      .box {
        forced-color-adjust: none;
        background: Canvas;
        border-color: ButtonText;
      }
      .root.is-on .box {
        background: Highlight;
        border-color: Highlight;
        --ds-icon-foreground-default: HighlightText;
      }
      .root.is-disabled .box {
        border-color: GrayText;
      }
      .root.is-disabled.is-on .box {
        background: GrayText;
      }
    }
  `;

  /** Size scale (props[size]). Figma's Small/Medium map to sm/md (03 N8a). */
  @property({ reflect: true })
  size: DsCheckboxSize = 'md';

  /** Checked (props[checked]); Figma Checked=true. */
  @property({ type: Boolean, reflect: true })
  checked = false;

  /** Mixed (props[indeterminate]); Figma Checked=mixed. The next activation checks the box and clears this. */
  @property({ type: Boolean, reflect: true })
  indeterminate = false;

  /** The visible label, when no text is slotted (props[label]). */
  @property()
  label = '';

  /** Removes the visible label (props[hide-label]); an `aria-label` must name the control then. */
  @property({ type: Boolean, reflect: true, attribute: 'hide-label' })
  hideLabel = false;

  /** Secondary text, wired as the accessible description (props[description]). */
  @property()
  description = '';

  /** What a checked checkbox submits (props[value]). */
  @property()
  value = 'on';

  @property()
  name = '';

  /** Invalid to the form until checked (props[required]). */
  @property({ type: Boolean, reflect: true })
  required = false;

  /** Renders `aria-disabled`, keeps keyboard focus, ignores activation and is not submitted (R8). */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Draws the error border while unchecked and sets `aria-invalid`; set by ds-field. */
  @property({ type: Boolean, reflect: true })
  invalid = false;

  /** Set by `ds-field` on the control it wraps. */
  @property({ type: Boolean, attribute: 'in-field' })
  inField = false;

  /** Accessible name, mirrored onto the inner <input>. Needed when the label is hidden. */
  @property({ attribute: 'aria-label' })
  override ariaLabel: string | null = null;

  /** Accessible description, mirrored onto the inner <input>. `ds-field` sets it to its message. */
  @property({ attribute: 'aria-description' })
  override ariaDescription: string | null = null;

  /** "Required" for assistive technology, without native validation. `ds-field` sets it. */
  @property({ attribute: 'aria-required' })
  override ariaRequired: string | null = null;

  /** Whether the default slot / the description slot hold anything. */
  @state()
  private slottedLabel = false;

  @state()
  private slottedDescription = false;

  private readonly internals = this.attachInternals();
  private defaultChecked = false;
  private defaultIndeterminate = false;
  private warnedHiddenLabel = false;

  constructor() {
    super();
    // The host is not the checkbox: the native input is. Default ARIA through ElementInternals keeps the host from being
    // a second node that says "invalid" on its own.
    this.internals.ariaInvalid = 'false';
  }

  private get control(): HTMLInputElement | null {
    return this.renderRoot?.querySelector('input') ?? null;
  }

  /**
   * aria-label and aria-description given as attributes are mirrored onto the native input. Left on the host they make the
   * browser expose the host as a second named node above the control, so the attribute is taken off once the property has it
   * (the value stays in the property). The attribute is the documented form and the one the React wrapper uses.
   */
  private readonly strippedAria = new Set<string>();

  override attributeChangedCallback(name: string, old: string | null, value: string | null): void {
    // The removal below fires this callback again, later and with no value: that one is ours and must not clear the property.
    if (value === null && this.strippedAria.delete(name)) return;
    super.attributeChangedCallback(name, old, value);
    if (value !== null && ['aria-label', 'aria-description', 'aria-required'].includes(name)) {
      this.strippedAria.add(name);
      super.removeAttribute(name);
    }
  }

  /**
   * The attribute was taken off the host once mirrored, so a framework that drops the prop (`aria-label={undefined}`) calls
   * removeAttribute on an attribute that is not there and no callback fires: the name would stay. Removing it clears the
   * property, which is what dropping it means (checkbox-qa-11, radio-qa-16).
   */
  override removeAttribute(name: string): void {
    super.removeAttribute(name);
    const property = ({ 'aria-label': 'ariaLabel', 'aria-description': 'ariaDescription', 'aria-required': 'ariaRequired' } as Record<string, 'ariaLabel' | 'ariaDescription' | 'ariaRequired'>)[name];
    if (property && property in this) (this as unknown as Record<string, string | null>)[property] = null;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    // What a form reset goes back to: the attributes as written.
    if (!this.hasUpdated) {
      this.defaultChecked = this.hasAttribute('checked');
      this.defaultIndeterminate = this.hasAttribute('indeterminate');
    }
  }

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
   * Focuses the native input itself, as a native checkbox focuses. Before the first render there is no input yet: the focus
   * waits for it, so `append()` then `focus()` in one task works as it does for a native control.
   */
  override focus(options?: FocusOptions): void {
    const control = this.control;
    if (control) control.focus(options);
    else void this.updateComplete.then(() => (this.control ? this.control.focus(options) : super.focus(options)));
  }

  /** Whether the visible label has anything to show. */
  private get hasLabel(): boolean {
    return !this.hideLabel && (this.label !== '' || this.slottedLabel);
  }

  private get hasDescription(): boolean {
    return this.description !== '' || this.slottedDescription;
  }

  private handleLabelSlot = (event: Event): void => {
    this.slottedLabel = (event.target as HTMLSlotElement).assignedNodes({ flatten: true }).some((n) => n.nodeType === Node.ELEMENT_NODE || (n.textContent ?? '').trim() !== '');
  };

  private handleDescriptionSlot = (event: Event): void => {
    this.slottedDescription = (event.target as HTMLSlotElement).assignedNodes({ flatten: true }).some((n) => n.nodeType === Node.ELEMENT_NODE || (n.textContent ?? '').trim() !== '');
  };

  /** A native checkbox that is clicked while `aria-disabled` would toggle: cancel it, so it keeps focus but ignores activation (R8). */
  private handleClick = (event: MouseEvent): void => {
    if (this.disabled) event.preventDefault();
  };

  /** The native `change` does not leave the shadow root; ds-change mirrors it. */
  private handleChange = (event: Event): void => {
    event.stopPropagation();
    const input = event.target as HTMLInputElement;
    if (this.disabled) {
      input.checked = this.checked;
      return;
    }
    // Activating a mixed checkbox checks it, whatever the box held before.
    const wasMixed = this.indeterminate;
    this.checked = wasMixed ? true : input.checked;
    this.indeterminate = false;
    input.checked = this.checked;
    input.indeterminate = false;
    this.syncFormState();
    this.dispatchEvent(new CustomEvent('ds-change', { detail: { checked: this.checked, indeterminate: false, value: this.value }, bubbles: true, composed: true }));
  };

  /** A custom error from outside (a ds-field group that needs at least one box checked), as on a native control. */
  private customMessage = '';

  setCustomValidity(message: string): void {
    this.customMessage = message;
    this.syncFormState();
  }

  /** The form value and validity: a checked, enabled box submits name=value; a required unchecked one is value-missing. */
  private syncFormState(): void {
    const input = this.control;
    // The second argument is the state a history Back restores: an unchecked box stores no value, so without it a box that was
    // checked in the markup would come back checked (switch-qa-3).
    this.internals.setFormValue(this.checked && !this.disabled ? this.value : null, this.indeterminate ? 'mixed' : this.checked ? 'on' : 'off');
    const flags: ValidityStateFlags = {};
    let message = '';
    if (this.customMessage) {
      flags.customError = true;
      message = this.customMessage;
    }
    if (this.required && !this.checked) {
      flags.valueMissing = true;
      message = message || valueMissingMessage();
    }
    if (flags.customError || flags.valueMissing) this.internals.setValidity(flags, message, input ?? undefined);
    else this.internals.setValidity({});
  }

  formResetCallback(): void {
    this.checked = this.defaultChecked;
    this.indeterminate = this.defaultIndeterminate;
  }

  formStateRestoreCallback(restored: string | File | FormData | null): void {
    if (typeof restored !== 'string') return;
    // The state is on, off or mixed, so a box that was mixed in the markup and was then clicked comes back as the user left it.
    this.indeterminate = restored === 'mixed';
    this.checked = restored === 'on';
  }

  private warnHiddenLabel(): void {
    if (this.warnedHiddenLabel || !this.hideLabel || this.ariaLabel || typeof console === 'undefined') return;
    this.warnedHiddenLabel = true;
    console.warn('<ds-checkbox hide-label>: a checkbox with no visible label needs an accessible name; set aria-label (checkbox.mdx).');
  }

  protected override updated(changed: PropertyValues): void {
    if (['checked', 'value', 'required', 'disabled'].some((name) => changed.has(name))) this.syncFormState();
    this.warnHiddenLabel();
  }

  protected override render(): TemplateResult {
    const on = this.checked || this.indeterminate;
    const classes = ['root', on ? 'is-on' : '', this.invalid ? 'is-invalid' : '', this.disabled ? 'is-disabled' : '', this.hasLabel || this.hasDescription ? '' : 'no-label'].filter(Boolean).join(' ');
    const describedBy = this.hasDescription ? 'description' : undefined;
    // The wrapping <label> would name the input from everything inside it, description included. The name is the label alone:
    // aria-labelledby points at it, and an explicit aria-label (a hidden label, or a name from outside) takes its place.
    const labelledBy = this.hasLabel && !this.ariaLabel ? 'label' : undefined;
    return html`<label class=${classes} part="root">
      <span class="control">
        <span class="box" part="box">
          <input
            type="checkbox"
            name=${ifDefined(this.name || undefined)}
            value=${this.value}
            .checked=${live(this.checked)}
            .indeterminate=${live(this.indeterminate)}
            aria-disabled=${ifDefined(this.disabled ? 'true' : undefined)}
            aria-invalid=${ifDefined(this.invalid ? 'true' : undefined)}
            aria-label=${ifDefined(this.ariaLabel || undefined)}
            aria-labelledby=${ifDefined(labelledBy)}
            aria-describedby=${ifDefined(describedBy)}
            aria-description=${ifDefined(this.ariaDescription || undefined)}
            aria-required=${ifDefined(this.required || this.ariaRequired === 'true' ? 'true' : undefined)}
            @click=${this.handleClick}
            @change=${this.handleChange}
          />
          ${on ? html`<ds-icon class="mark" name=${this.indeterminate ? 'minus' : 'check'} size="sm" aria-hidden="true"></ds-icon>` : nothing}
        </span>
      </span>
      <span class="text">
        <span class="label" id="label" part="label" ?hidden=${!this.hasLabel}><slot @slotchange=${this.handleLabelSlot}>${this.label}</slot></span>
        <span class="description" id="description" part="description" ?hidden=${!this.hasDescription}
          ><slot name="description" @slotchange=${this.handleDescriptionSlot}>${this.description}</slot></span
        >
      </span>
    </label>`;
  }
}

if (!customElements.get(DsCheckbox.tagName)) {
  customElements.define(DsCheckbox.tagName, DsCheckbox);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-checkbox': DsCheckbox;
  }
}
