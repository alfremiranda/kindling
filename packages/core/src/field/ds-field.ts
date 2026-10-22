import { LitElement, css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { property, state } from 'lit/decorators.js';
import '../icon/ds-icon.js';

export type DsFieldSize = 'sm' | 'md' | 'lg';

/** The ARIA attributes the field sets through the element's property rather than its attribute (see setAria). */
const ARIA_PROPERTY = { 'aria-label': 'ariaLabel', 'aria-description': 'ariaDescription', 'aria-required': 'ariaRequired' } as const;
type AriaAttribute = keyof typeof ARIA_PROPERTY;

/** Runs `fn` once, after the task that called it has finished and before the next paint (a timeout is the backstop). */
function afterTask(fn: () => void): void {
  let done = false;
  const run = (): void => {
    if (done) return;
    done = true;
    fn();
  };
  requestAnimationFrame(run);
  setTimeout(run, 100);
}

/**
 * `<ds-field>` — the wrapper that turns a bare control into a labelled form field: label, required marker, one
 * slotted control and one message line. It paints no box of its own: the background, border, padding, focus ring
 * and target size all belong to the control it wraps.
 * Generated from field.spec.json (0.2.0) · Figma 246:1628.
 *
 * Wiring. The label and the message are `::part`s, so they live in this element's shadow root, and the control
 * is slotted, so it lives in the page. An `id` reference does not cross that boundary (checked in Chromium: a
 * shadow `<label for>` gives a light-DOM control no name, and an `aria-describedby` from here gives it no
 * description), so the field cannot use `label[for]` or `aria-describedby`. It wires the control through the
 * control's own public API instead, from this one place: `size`, `invalid` and `required` as attributes,
 * `aria-required`, and the label and message text as `aria-label` and `aria-description`, which a control mirrors
 * onto its native element (`ds-select` does). `required` is the control's to enforce (a `ds-select` reports
 * value-missing through ElementInternals and shows it only after it is touched or a submit fails); the field never
 * announces an error itself, the form does (WCAG 4.1.3). Whatever the field set is put back when the control leaves.
 *
 * Validation. Inside a field the browser's own validation popup never shows: the field prevents the control's
 * `invalid` event. Cancelling it also cancels the browser's move of focus to the first invalid control, so the field
 * does that itself. After the task that failed the submit, the field goes into Error: with the form's `invalid` and
 * `message` if the form set them (the form's copy wins, and the control's own message is never shown first), otherwise
 * with the control's localized `validationMessage`, the browser's text and not the field's. Choosing a value clears an
 * error the field raised itself. `checkValidity()` on an empty required control fires `invalid` too, so it does the same.
 *
 * @element ds-field
 *
 * @slot - The one form control (`ds-select` today).
 *
 * @attr {'sm'|'md'|'lg'} size - Default `md`. Forwarded to the control; `sm` also switches the label style.
 * @attr {string} label - The visible label, and the control's accessible name.
 * @attr {boolean} required - Shows the asterisk and sets `required` and `aria-required` on the control, which enforces it.
 * @attr {string} message - Helper text, or the error message while `invalid`. One node, one description.
 * @attr {boolean} show-message - `false` removes the message row entirely. Default true.
 * @attr {boolean} invalid - Error state: message colour, alert-circle icon, `invalid` on the control.
 * @attr {string} for - Id of the slotted control when there is more than one candidate. Kept for parity with a native
 *   `<label for>`; the wiring does not depend on ids.
 *
 * @csspart root - The wrapper.
 * @csspart label - The visible label.
 * @csspart message - The message row: helper text or error message.
 */
export class DsField extends LitElement {
  static readonly tagName = 'ds-field';

  static override styles = css`
    :host {
      display: block;
      min-width: 0;
      /* Internal alias block (AGENTS.md R5 · internal-alias-block.md). Tokens are unitless; the calc() wrapper is
         the only place px appears. */
      --_gap-rows: calc(var(--ds-spacing-stack-xs, 8) * 1px);
      --_gap-inline: calc(var(--ds-spacing-inline-xs, 4) * 1px);
    }

    .root {
      display: flex;
      flex-direction: column;
      gap: var(--_gap-rows);
    }

    .label-row {
      display: flex;
      align-items: flex-start;
      gap: var(--_gap-inline);
      /* typography/label/md — mirrors .ds-type-label-md in typography.css */
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-label-md);
      font-size: calc(var(--ds-typography-size-label-md) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-label-md) / 16 * 1rem);
    }
    :host([size='sm']) .label-row {
      /* typography/label/sm */
      font-weight: var(--ds-typography-weight-label-sm);
      font-size: calc(var(--ds-typography-size-label-sm) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-label-sm) / 16 * 1rem);
    }

    .label {
      min-width: 0;
      overflow-wrap: anywhere;
      color: var(--ds-field-label-foreground);
    }
    .required {
      flex: none;
      color: var(--ds-field-required-foreground);
    }

    .message {
      display: flex;
      align-items: center;
      gap: var(--_gap-inline);
      color: var(--ds-field-helper-foreground);
      /* typography/body/sm at every size — mirrors .ds-type-body-sm in typography.css */
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-body-sm);
      font-size: calc(var(--ds-typography-size-body-sm) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-body-sm) / 16 * 1rem);
    }
    :host([invalid]) .message {
      color: var(--ds-field-error-foreground);
    }
    .message-text {
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .icon {
      flex: none;
      --ds-icon-foreground-default: var(--ds-field-error-icon);
    }
  `;

  @property({ reflect: true })
  size: DsFieldSize = 'md';

  @property()
  label = 'Label';

  @property({ type: Boolean, reflect: true })
  required = false;

  @property()
  message = 'Helper text';

  // An HTML boolean attribute cannot default to true and be switched off by leaving it out, so this one reads the
  // string "false" as false. React sets the property (`showMessage={false}`), which needs no attribute at all.
  @property({ attribute: 'show-message', converter: { fromAttribute: (value: string | null) => value !== 'false' } })
  showMessage = true;

  @property({ type: Boolean, reflect: true })
  invalid = false;

  @property()
  for = '';

  /** The control's own `validationMessage`, while the field is in Error because of a failed submit the form did not handle. */
  @state()
  private autoMessage: string | null = null;

  /** The element the field is wiring now, and what each attribute held before the field set it. */
  private control: Element | null = null;
  private readonly wasSet = new Map<string, string | null>();

  private findControl(): Element | null {
    const slot = this.renderRoot?.querySelector('slot');
    const candidates = slot ? slot.assignedElements({ flatten: true }) : [];
    return (this.for && candidates.find((element) => element.id === this.for)) || candidates[0] || null;
  }

  /** What the attribute (or, for an ARIA string, the property) held before the field first set it. */
  private remember(name: string): void {
    if (!this.control || this.wasSet.has(name)) return;
    this.wasSet.set(name, this.read(name));
  }

  private read(name: string): string | null {
    const control = this.control as unknown as Record<string, string | null>;
    const property = ARIA_PROPERTY[name as AriaAttribute];
    return property && property in control ? control[property]! : this.control!.getAttribute(name);
  }

  private write(control: Element, name: string, value: string | null): void {
    const property = ARIA_PROPERTY[name as AriaAttribute];
    if (property && property in control) (control as unknown as Record<string, string | null>)[property] = value;
    else if (value === null) control.removeAttribute(name);
    else control.setAttribute(name, value);
  }

  private setText(name: string, value: string | null): void {
    const control = this.control!;
    this.remember(name);
    if (value === null) control.removeAttribute(name);
    else if (control.getAttribute(name) !== value) control.setAttribute(name, value);
  }

  /**
   * An ARIA string set through the element's property, not its attribute. On a native element the property reflects to
   * the attribute, which is what it needs; on a `ds-*` control it is a plain property, so the host gets no attribute
   * and therefore no accessible name or description of its own. Chromium exposed the host as a named group beside the
   * real control when these were attributes, a second announcement of the same name and description.
   */
  private setAria(attribute: AriaAttribute, value: string | null): void {
    this.remember(attribute);
    this.write(this.control!, attribute, value);
  }

  private setFlag(name: string, on: boolean): void {
    this.remember(name);
    this.control!.toggleAttribute(name, on);
  }

  /** Puts back what the field set on the control it is leaving. */
  private release(): void {
    const control = this.control;
    if (control) {
      for (const [name, value] of this.wasSet) this.write(control, name, value);
    }
    this.wasSet.clear();
    this.control = null;
  }

  /** The one place the control is wired: its size, required, invalid, name and description. */
  private wire = (): void => {
    const next = this.findControl();
    if (next !== this.control) {
      this.release();
      this.control = next;
    }
    if (!this.control) return;
    // A custom element that is not defined yet has only the native reflecting ARIA properties: wait for its own, so
    // the name and description do not land on the host as attributes.
    const tag = this.control.localName;
    if (tag.includes('-') && !customElements.get(tag)) {
      void customElements.whenDefined(tag).then(this.wire);
      return;
    }
    this.setText('size', this.size);
    this.setFlag('in-field', true);
    this.setFlag('required', this.required);
    this.setFlag('invalid', this.invalid);
    this.setAria('aria-required', this.required ? 'true' : null);
    this.setAria('aria-label', this.label || null);
    this.setAria('aria-description', this.showMessage && this.shownMessage ? this.shownMessage : null);
  };

  /** What the message row says: the form's `message`, or the control's own text while the field raised the error itself. */
  private get shownMessage(): string {
    return this.invalid && this.autoMessage !== null ? this.autoMessage : this.message;
  }

  /** A label is not a labelled control to the platform from inside a shadow root, so a click is relayed. */
  private focusControl = (): void => {
    (this.control as HTMLElement | null)?.focus?.();
  };

  override connectedCallback(): void {
    super.connectedCallback();
    // `invalid` does not bubble, so it is caught on the way down. The capture phase also puts a form's own capture
    // listener (the form is an ancestor) before this one, which is what lets the form's message win.
    this.addEventListener('invalid', this.handleInvalid, true);
    for (const type of ['change', 'ds-change', 'input']) this.addEventListener(type, this.handleChange);
    if (this.hasUpdated) this.wire();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('invalid', this.handleInvalid, true);
    for (const type of ['change', 'ds-change', 'input']) this.removeEventListener(type, this.handleChange);
    this.release();
  }

  /** The control failed validation: no browser popup, focus it if it is the first, and show the error. */
  private handleInvalid = (event: Event): void => {
    const control = this.control as (Element & { validationMessage?: string }) | null;
    if (!control || event.target !== control) return;
    event.preventDefault();
    const message = this.message;
    afterTask(() => {
      this.focusIfFirstInvalid(control);
      // Anything the form set during the dispatch is the form's: its copy wins and the control's text never shows.
      if (this.invalid || this.message !== message || !control.validationMessage) return;
      this.autoMessage = control.validationMessage;
      this.invalid = true;
    });
  };

  /** Cancelling `invalid` cancels the browser's own focus move, so the first invalid control in the form is focused here. */
  private focusIfFirstInvalid(control: Element): void {
    const form = (control as Element & { form?: HTMLFormElement | null }).form ?? control.closest('form');
    const first = form ? Array.from(form.elements).find((el) => (el as HTMLInputElement).validity?.valid === false) : control;
    if (first === control) (control as HTMLElement).focus?.();
  }

  /** Choosing a value clears an error the field raised itself; an error the form set is the form's to clear. */
  private handleChange = (): void => {
    const control = this.control as (Element & { validity?: ValidityState }) | null;
    if (this.autoMessage !== null && control?.validity?.valid) this.invalid = false;
  };

  protected override willUpdate(changed: PropertyValues): void {
    // The form clearing `invalid` or setting its own `message` ends the field's own error.
    if ((changed.has('invalid') && !this.invalid) || (changed.has('message') && changed.get('message') !== undefined)) this.autoMessage = null;
  }

  protected override firstUpdated(): void {
    this.wire();
  }

  protected override updated(changed: PropertyValues): void {
    if (!changed.has('for') && !['size', 'label', 'required', 'message', 'showMessage', 'invalid', 'autoMessage'].some((name) => changed.has(name))) return;
    this.wire();
  }

  protected override render(): TemplateResult {
    const showMessage = this.showMessage && !!this.shownMessage;
    return html`<div class="root" part="root">
      ${this.label
        ? html`<div class="label-row">
            <label class="label" part="label" @click=${this.focusControl}>${this.label}</label>
            ${this.required ? html`<span class="required" aria-hidden="true">*</span>` : nothing}
          </div>`
        : nothing}
      <slot @slotchange=${this.wire}></slot>
      ${showMessage
        ? html`<div class="message" part="message">
            ${this.invalid ? html`<ds-icon class="icon" name="alert-circle" size="sm" aria-hidden="true"></ds-icon>` : nothing}
            <span class="message-text">${this.shownMessage}</span>
          </div>`
        : nothing}
    </div>`;
  }
}

if (!customElements.get(DsField.tagName)) customElements.define(DsField.tagName, DsField);

declare global {
  interface HTMLElementTagNameMap {
    'ds-field': DsField;
  }
}
