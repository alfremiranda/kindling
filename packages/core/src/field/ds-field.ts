import { LitElement, css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import '../icon/ds-icon.js';

export type DsFieldSize = 'sm' | 'md' | 'lg';

/** The ARIA attributes the field sets through the element's property rather than its attribute (see setAria). */
const ARIA_PROPERTY = { 'aria-label': 'ariaLabel', 'aria-description': 'ariaDescription', 'aria-required': 'ariaRequired' } as const;
type AriaAttribute = keyof typeof ARIA_PROPERTY;

/** How long a count stays unannounced after the last edit: a screen reader hears a threshold, never each keystroke. */
const ANNOUNCE_DELAY = 1000;

/** The elements a field wires (a group holds several of them). */
const CONTROL_TAGS = new Set(['ds-checkbox', 'ds-radio', 'ds-switch', 'ds-input', 'ds-select', 'ds-combobox', 'ds-textarea', 'input', 'select', 'textarea']);

/** Controls that carry their own visible label: a field around one of them does not rename it (SC 2.5.3). */
const SELF_LABELLED = new Set(['ds-checkbox', 'ds-radio', 'ds-switch']);

/** What a required group of checkboxes says while none is checked: no browser has text for it (a radio set uses the browser's own). */
const AT_LEAST_ONE = 'Choose at least one';

/** What a required radio set says while none is selected: the browser's own (localised) text, read from a detached required radio. */
let radioMessage: string | undefined;
function radioMissing(): string {
  if (radioMessage === undefined) {
    const probe = document.createElement('input');
    probe.type = 'radio';
    // Without a name the browser has no group to be missing a choice from, and its message is empty (field-qa-37).
    probe.name = 'ds-probe';
    probe.required = true;
    radioMessage = probe.validationMessage || 'Please select one of these options.';
  }
  return radioMessage;
}

let groupSeq = 0;

const plural = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;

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
 * Counter. With `counter` set, the field shows `n / max` at the end of the message row, where `max` is the slotted control's
 * `maxlength` (`ds-input`, `ds-textarea`) and `n` its text length. Typing past the limit is allowed: the counter turns
 * `field/counter/over`, and the field shows its error with the message "Shorten by n characters" (the form's `invalid` and
 * `message` still win). The count is announced through a polite live region, after typing pauses, only when it reaches a
 * threshold: close to the limit (a tenth of it, at most 20 left), at none left, and over; never on every keystroke (4.1.3).
 *
 * @slot - The one form control (`ds-select`, `ds-input`, `ds-textarea`).
 *
 * @attr {'sm'|'md'|'lg'} size - Default `md`. Forwarded to the control; `sm` also switches the label style.
 * @attr {string} label - The visible label, and the control's accessible name.
 * @attr {string} required-label - The visually hidden word a required checkbox group adds to its legend. Default `required`; set it to the page's language.
 * @attr {boolean} required - Shows the asterisk and sets `required` and `aria-required` on the control, which enforces it.
 * @attr {string} message - Helper text, or the error message while `invalid`. Empty by default: no row and no description. One node, one description.
 * @attr {boolean} show-message - `false` removes the message row entirely. Default true. Over the counter's limit the error
 *   line is shown anyway: it hides helper text, never an error.
 * @attr {boolean} invalid - Error state: message colour, alert-circle icon, `invalid` on the control.
 * @attr {boolean} counter - Shows `n / max` at the end of the message row. `max` is the slotted control's `maxlength`; with
 *   none the field shows the length alone.
 * @attr {boolean} group - Group mode (set by itself when the field holds more than one control, or a radio set): a `<fieldset>`
 *   with the label as its `<legend>`, the options stacked, one message for the group, described on the fieldset. `required`
 *   means at least one is checked; invalid marks every option; no counter.
 * @attr {string} for - Id of the slotted control when there is more than one candidate. Kept for parity with a native
 *   `<label for>`; the wiring does not depend on ids.
 *
 * @csspart root - The wrapper.
 * @csspart label - The visible label.
 * @csspart message - The helper text or error message, with its icon.
 * @csspart counter - The character count.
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
      position: relative;
      display: flex;
      flex-direction: column;
      gap: var(--_gap-rows);
    }

    /* Group mode: a fieldset with the label as its legend. The browser's own fieldset box is reset; the options stack with
       spacing/stack/xs and the message sits under them, as in single mode. */
    .group {
      display: flex;
      flex-direction: column;
      gap: var(--_gap-rows);
      min-width: 0;
      margin: 0;
      padding: 0;
      border: 0;
    }
    .group legend {
      padding: 0;
      margin-block-end: var(--_gap-rows);
    }
    .options {
      display: grid;
      gap: var(--_gap-rows);
      min-width: 0;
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
    /* In a checkbox group (a plain group, where aria-required is not allowed) the legend says "required" in words for assistive
       technology, after the visible asterisk; a radio group carries aria-required instead. */
    .visually-hidden {
      position: absolute;
      max-inline-size: 0;
      max-block-size: 0;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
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
    .root.is-over .message {
      color: var(--ds-field-error-foreground);
    }
    .status {
      display: flex;
      align-items: flex-start;
      gap: var(--_gap-inline);
    }
    .status .message {
      flex: 1 1 auto;
      min-width: 0;
    }
    .counter {
      flex: none;
      margin-inline-start: auto;
      color: var(--ds-field-counter-foreground);
      /* typography/body/sm, like the message it sits beside */
      font-family: var(--ds-typography-family-sans), system-ui, sans-serif;
      font-weight: var(--ds-typography-weight-body-sm);
      font-size: calc(var(--ds-typography-size-body-sm) / 16 * 1rem);
      line-height: calc(var(--ds-typography-line-height-body-sm) / 16 * 1rem);
      font-variant-numeric: tabular-nums;
    }
    .root.is-over .counter {
      color: var(--ds-field-counter-over);
    }
    /* the live region: in the accessibility tree, off the screen */
    .announce {
      position: absolute;
      inset-block-start: 0;
      inset-inline-start: 0;
      max-inline-size: 100%;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
      pointer-events: none;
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

  /** The word a required checkbox group adds to its legend for assistive technology (props[required-label]). Default "required"; set it to the page's language. */
  @property({ attribute: 'required-label' })
  requiredLabel = 'required';

  @property()
  message = '';

  // An HTML boolean attribute cannot default to true and be switched off by leaving it out, so this one reads the
  // string "false" as false. React sets the property (`showMessage={false}`), which needs no attribute at all.
  @property({ attribute: 'show-message', converter: { fromAttribute: (value: string | null) => value !== 'false' } })
  showMessage = true;

  @property({ type: Boolean, reflect: true })
  invalid = false;

  /** Shows the character count at the end of the message row (props[counter]). Figma's `Count` is sample text only. */
  @property({ type: Boolean, reflect: true })
  counter = false;

  /**
   * Group mode (props[group]): a fieldset with the label as its legend. Set by the field when it holds more than one
   * control or a radio set; a form can also set it.
   */
  @property({ type: Boolean, reflect: true })
  group = false;

  /** Whether the field holds more than one control, or a radio set (and no `for` names one): group mode without the attribute. */
  @state()
  private autoGroup = false;

  /** Group mode, set by the form or found by the field. */
  private get inGroup(): boolean {
    return this.group || this.autoGroup;
  }

  private computeAutoGroup(): boolean {
    if (this.for) return false;
    const controls = this.findControls();
    return controls.length > 1 || controls.some((c) => c.localName === 'ds-radio');
  }

  @property()
  for = '';

  /** The text length of the slotted control, and its `maxlength` (null when it has none). Plain fields, not state: they are
   * read in `wire()`, which runs inside `updated()`, and an update is requested explicitly once they change. */
  private length = 0;
  private limit: number | null = null;

  /** What the polite live region says now; set only at a threshold, after typing pauses. */
  @state()
  private announcement = '';
  private announceTimer?: ReturnType<typeof setTimeout>;
  private announcedBucket: 'none' | 'near' | 'zero' | 'over' = 'none';
  private announcedLength = -1;
  /** Hooked onto the control's own update cycle, so a value or limit set from code (a reset, a controlled value) is counted too. */
  private readonly countWatcher = { hostConnected() {}, hostUpdated: () => this.handleEdit() };
  private watching: { removeController?: (c: unknown) => void } | null = null;

  /** The control's own `validationMessage`, while the field is in Error because of a failed submit the form did not handle. */
  @state()
  private autoMessage: string | null = null;

  /** The element the field is wiring now, and what each attribute held before the field set it. */
  private control: Element | null = null;
  private readonly wasSet = new Map<string, string | null>();

  /** Group mode: the controls the field wires, what it set on each, and the name it gave a radio set that had none. */
  private groupControls: Element[] = [];
  private readonly groupWasSet = new Map<Element, Map<string, string | null>>();
  private readonly groupName = `ds-group-${++groupSeq}`;
  private readonly groupWatcher = { hostConnected() {}, hostUpdated: () => this.applyGroupValidity() };
  private groupWatching = new Set<Element>();

  /** Every control in the default slot (group mode wires all of them). */
  private findControls(): Element[] {
    const slot = this.renderRoot?.querySelector('slot');
    return (slot ? slot.assignedElements({ flatten: true }) : []).filter((element) => CONTROL_TAGS.has(element.localName));
  }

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
    this.unwatch();
    this.control = null;
  }

  /** Follows the control's updates (Lit's ReactiveController hook) while the field has `counter`; any other control is left alone. */
  private watch(): void {
    const control = this.control as unknown as { addController?: (c: unknown) => void; removeController?: (c: unknown) => void } | null;
    if (this.watching === control) return;
    this.unwatch();
    if (control?.addController) {
      control.addController(this.countWatcher);
      this.watching = control;
    }
  }

  private unwatch(): void {
    this.watching?.removeController?.(this.countWatcher);
    this.watching = null;
  }

  /** Reads the control's text length and limit. Returns whether either changed. */
  private readCount(): boolean {
    const control = this.control as (Element & { value?: unknown; maxlength?: unknown }) | null;
    const length = typeof control?.value === 'string' ? control.value.length : 0;
    const limit = typeof control?.maxlength === 'number' && Number.isFinite(control.maxlength) && control.maxlength >= 0 ? Math.trunc(control.maxlength) : null;
    const changed = length !== this.length || limit !== this.limit;
    this.length = length;
    this.limit = limit;
    return changed;
  }

  /** Over the limit: the counter is on, the control has a limit and its text is longer. */
  private get over(): boolean {
    return !this.inGroup && this.counter && this.limit !== null && this.length > this.limit;
  }

  /** The field is in Error: the form set it, or the text is over the limit. */
  private get showsInvalid(): boolean {
    return this.invalid || this.over;
  }

  private get bucket(): 'none' | 'near' | 'zero' | 'over' {
    if (this.inGroup || !this.counter || this.limit === null) return 'none';
    const left = this.limit - this.length;
    if (left < 0) return 'over';
    if (left === 0) return 'zero';
    return left <= Math.min(20, Math.max(1, Math.floor(this.limit / 10))) ? 'near' : 'none';
  }

  /** `n / max`, or `n` when the control has no limit. */
  private get counterText(): string {
    return this.limit === null ? `${this.length}` : `${this.length} / ${this.limit}`;
  }

  /** The message row says how far over the text is while the form has said nothing itself. */
  private get overMessage(): string {
    return `Shorten by ${plural(this.length - (this.limit ?? 0), 'character', 'characters')}`;
  }

  /** The count changed through an edit: schedule a spoken update, which waits for typing to pause. */
  private scheduleAnnouncement(): void {
    clearTimeout(this.announceTimer);
    if (!this.counter) return;
    this.announceTimer = setTimeout(() => {
      const bucket = this.bucket;
      const crossed = bucket !== this.announcedBucket;
      // Inside the over band the number keeps changing; say it again once typing has paused, not per key.
      if (!crossed && !(bucket === 'over' && this.length !== this.announcedLength)) return;
      const wasOver = this.announcedBucket === 'over';
      this.announcedBucket = bucket;
      this.announcedLength = this.length;
      const left = (this.limit ?? 0) - this.length;
      // Leaving the over band is said once, so the error going away is not silent.
      this.announcement =
        bucket === 'over' ? `${plural(-left, 'character', 'characters')} over the limit` : bucket === 'zero' ? 'No characters left' : bucket === 'near' ? `${plural(left, 'character', 'characters')} left` : wasOver ? 'Within the limit' : '';
    }, ANNOUNCE_DELAY);
  }

  /** The control's text changed through an edit. */
  private handleEdit = (): void => {
    if (!this.control) return;
    if (this.readCount()) {
      this.scheduleAnnouncement();
      this.wire();
      this.requestUpdate();
    }
  };

  /** The one place the control is wired: its size, required, invalid, name and description. */
  private wire = (): void => {
    // A field that has left the page puts everything back (disconnectedCallback) and wires nothing again.
    if (!this.isConnected) return;
    // More than one control, or a radio set, is a group (props[group]): decided here, applied on the next update.
    // wire() runs inside updated(): a state change from here goes on a microtask.
    if (this.computeAutoGroup() !== this.autoGroup) queueMicrotask(() => void (this.autoGroup = this.computeAutoGroup()));
    if (this.inGroup) {
      this.release();
      this.wireGroup();
      return;
    }
    this.releaseGroup();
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
    this.watch();
    // wire() runs inside updated(): an update requested synchronously from here would warn, so it goes on a microtask.
    if (this.readCount()) queueMicrotask(() => this.requestUpdate());
    this.setFlag('invalid', this.showsInvalid);
    this.setAria('aria-required', this.required ? 'true' : null);
    // A checkbox, radio or switch has its own visible label: the field's label would replace it in the name (SC 2.5.3).
    if (!SELF_LABELLED.has(tag)) this.setAria('aria-label', this.label || null);
    this.setAria('aria-description', this.description);
  };

  /** Sets an attribute on one control of the group, remembering what it held, so it can be put back. */
  private groupSet(control: Element, name: string, value: string | null): void {
    let held = this.groupWasSet.get(control);
    if (!held) this.groupWasSet.set(control, (held = new Map()));
    if (!held.has(name)) held.set(name, control.getAttribute(name));
    if (value === null) control.removeAttribute(name);
    else if (control.getAttribute(name) !== value) control.setAttribute(name, value);
  }

  /**
   * Group mode: every option gets the size and `in-field`, and `invalid` while the group is in Error; a radio set with no
   * `name` is given one, so the set is one set. The group's name and description live on the fieldset, so none of the
   * single-control wiring (aria-label, aria-description, aria-required) is applied to an option.
   */
  private wireGroup(): void {
    const controls = this.findControls();
    for (const old of this.groupControls) if (!controls.includes(old)) this.releaseGroupControl(old);
    this.groupControls = controls;
    const error = this.showsInvalid;
    for (const control of controls) {
      this.groupSet(control, 'size', this.size);
      this.groupSet(control, 'in-field', '');
      if (error) this.groupSet(control, 'invalid', '');
      else if (this.groupWasSet.get(control)?.has('invalid') || control.hasAttribute('invalid')) this.groupSet(control, 'invalid', null);
      if (control.localName === 'ds-radio' && !control.getAttribute('name')) this.groupSet(control, 'name', this.groupName);
      const host = control as unknown as { addController?: (c: unknown) => void };
      if (host.addController && !this.groupWatching.has(control)) {
        host.addController(this.groupWatcher);
        this.groupWatching.add(control);
      }
    }
    this.applyGroupValidity();
    this.warnUnnamedOptions();
    // Radios added or removed after the first render change the fieldset's role: render again (wire() runs inside updated()).
    if (controls.some((c) => c.localName === 'ds-radio') !== this.renderedRadios) queueMicrotask(() => this.requestUpdate());
  }

  /** Whether the last render found radios among the options: the role of the fieldset follows it (field-qa-39). */
  private renderedRadios = false;

  private warnedUnnamed = false;

  /** A group names the fieldset, not an option: a text input, select or textarea in it needs its own name (field.mdx). Dev-only, once per field. */
  private warnUnnamedOptions(): void {
    if (this.warnedUnnamed || typeof console === 'undefined') return;
    const unnamed = this.groupControls.find((c) => !SELF_LABELLED.has(c.localName) && !(c as Element & { ariaLabel?: string | null }).ariaLabel && !c.hasAttribute('aria-label') && !c.hasAttribute('aria-labelledby'));
    if (!unnamed) return;
    this.warnedUnnamed = true;
    console.warn(`<ds-field group>: a <${unnamed.localName}> in a group has no accessible name. The group is named by the legend; give each option its own aria-label (or ariaLabel property) (field.mdx).`);
  }

  /** `required` on a group is at least one: the first checkbox carries the custom error while none is checked, so the form blocks and focuses it. */
  private applyGroupValidity(): void {
    type Option = Element & { setCustomValidity?: (message: string) => void; checked?: boolean; indeterminate?: boolean; disabled?: boolean };
    // A checkbox set needs one checked; a radio set needs one selected, in the browser's own words (there are none for checkboxes).
    for (const [tag, message] of [['ds-checkbox', AT_LEAST_ONE], ['ds-radio', undefined]] as const) {
      const options = this.groupControls.filter((c) => c.localName === tag) as Option[];
      if (!options.length) continue;
      const none = !options.some((c) => c.checked || c.indeterminate);
      // On the first option that can be validated: a disabled one is barred from validation, so the error would never block (field-qa-29).
      const carrier = options.find((c) => !c.disabled);
      options.forEach((option) => option.setCustomValidity?.(this.required && none && option === carrier ? (message ?? radioMissing()) : ''));
    }
    // An option changed from code: an error the field raised itself ends once the group is valid again (radio-qa-10).
    if (this.autoMessage !== null && this.groupControls.every((c) => (c as Element & { validity?: ValidityState }).validity?.valid !== false)) this.invalid = false;
  }

  private releaseGroupControl(control: Element): void {
    for (const [name, value] of this.groupWasSet.get(control) ?? []) {
      if (value === null) control.removeAttribute(name);
      else control.setAttribute(name, value);
    }
    this.groupWasSet.delete(control);
    if (this.groupWatching.delete(control)) (control as unknown as { removeController?: (c: unknown) => void }).removeController?.(this.groupWatcher);
    (control as Element & { setCustomValidity?: (message: string) => void }).setCustomValidity?.('');
  }

  /** Leaving group mode (or the field leaving the page): everything the field set on the options is put back. */
  private releaseGroup(): void {
    for (const control of this.groupControls) this.releaseGroupControl(control);
    this.groupControls = [];
  }

  /** What the message row says: the form's `message`, or the control's own text while the field raised the error itself, or how far over the limit the text is. */
  private get shownMessage(): string {
    if (this.invalid) return this.autoMessage !== null ? this.autoMessage : this.message;
    return this.over ? this.overMessage : this.message;
  }

  /**
   * What the message row says. `show-message="false"` hides the helper text and never an error: over the counter's
   * limit the error line is shown anyway, since the red counter and border alone would leave colour as the only cue (1.4.1).
   */
  private get rowMessage(): string {
    if (this.showMessage) return this.shownMessage;
    if (!this.over) return '';
    return this.invalid && this.shownMessage ? this.shownMessage : this.overMessage;
  }

  /** The control's description: the message, then the count. */
  private get description(): string | null {
    const message = this.rowMessage;
    const count = this.counter ? (this.limit === null ? `${this.length} characters` : `${this.length} of ${this.limit} characters`) : '';
    if (!message || !count) return message || count || null;
    return `${message}${/[.!?…]$/.test(message) ? '' : '.'} ${count}`;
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
    this.form = this.closest('form');
    this.form?.addEventListener('reset', this.handleReset);
    for (const type of ['change', 'ds-change', 'input']) this.addEventListener(type, this.handleChange);
    for (const type of ['input', 'ds-input', 'ds-clear']) this.addEventListener(type, this.handleEdit);
    if (this.hasUpdated) this.wire();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('invalid', this.handleInvalid, true);
    this.form?.removeEventListener('reset', this.handleReset);
    this.form = null;
    for (const type of ['change', 'ds-change', 'input']) this.removeEventListener(type, this.handleChange);
    for (const type of ['input', 'ds-input', 'ds-clear']) this.removeEventListener(type, this.handleEdit);
    clearTimeout(this.announceTimer);
    this.release();
    this.releaseGroup();
  }

  /** The control failed validation: no browser popup, focus it if it is the first, and show the error. */
  private handleInvalid = (event: Event): void => {
    const control = (this.inGroup ? this.groupControls.find((c) => c === event.target) ?? null : this.control) as (Element & { validationMessage?: string }) | null;
    if (!control || event.target !== control) return;
    event.preventDefault();
    const message = this.message;
    afterTask(() => {
      this.focusIfFirstInvalid(control);
      // Anything the form set during the dispatch is the form's: its copy wins and the control's text never shows.
      // Over the counter limit the field already says how much to cut; the browser's longer sentence would replace it.
      if (this.invalid || this.over || this.message !== message || !control.validationMessage) return;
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

  private form: HTMLFormElement | null = null;

  /** A form reset puts the controls back, and with them an error the field raised itself (field-qa-31). */
  private handleReset = (): void => {
    if (this.autoMessage === null) return;
    afterTask(() => {
      this.autoMessage = null;
      this.invalid = false;
    });
  };

  /** Choosing a value clears an error the field raised itself; an error the form set is the form's to clear. */
  private handleChange = (): void => {
    if (this.inGroup) {
      this.applyGroupValidity();
      if (this.autoMessage !== null && this.groupControls.every((c) => (c as Element & { validity?: ValidityState }).validity?.valid !== false)) this.invalid = false;
      return;
    }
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
    if (!changed.has('for') && !['size', 'label', 'required', 'requiredLabel', 'message', 'showMessage', 'invalid', 'autoMessage', 'counter', 'group', 'autoGroup'].some((name) => changed.has(name))) return;
    this.wire();
  }

  protected override render(): TemplateResult {
    const rowMessage = this.rowMessage;
    const showMessage = !!rowMessage;
    const status = showMessage || this.counter;
    const error = this.showsInvalid;
    if (this.inGroup) {
      // Group mode: a fieldset named by its legend (the field's label), the options stacked, one message described on the fieldset.
      // A radio set is a radiogroup, which can be required for assistive technology before any submit (SC 3.3.2); a checkbox
      // set stays a group, because aria-required is not allowed on one.
      const radios = Array.from(this.children).some((c) => c.localName === 'ds-radio');
      this.renderedRadios = radios;
      return html`<fieldset class="group" part="root" role=${ifDefined(radios ? 'radiogroup' : undefined)} aria-required=${ifDefined(radios && this.required ? 'true' : undefined)} aria-describedby=${ifDefined(showMessage ? 'message' : undefined)}>
        ${this.label
          ? html`<legend part="label">
              <span class="label-row"><span class="label">${this.label}</span>${this.required ? html`<span class="required" aria-hidden="true">*</span>` : nothing}${this.required && !radios ? html`<span class="visually-hidden"> ${this.requiredLabel?.trim() || 'required'}</span>` : nothing}</span>
            </legend>`
          : nothing}
        <div class="options"><slot @slotchange=${this.wire}></slot></div>
        ${showMessage
          ? html`<div class="status">
              <div class="message" id="message" part="message">
                ${error ? html`<ds-icon class="icon" name="alert-circle" size="sm" aria-hidden="true"></ds-icon>` : nothing}
                <span class="message-text">${rowMessage}</span>
              </div>
            </div>`
          : nothing}
      </fieldset>`;
    }
    return html`<div class=${this.over ? 'root is-over' : 'root'} part="root">
      ${this.label
        ? html`<div class="label-row">
            <label class="label" part="label" @click=${this.focusControl}>${this.label}</label>
            ${this.required ? html`<span class="required" aria-hidden="true">*</span>` : nothing}
          </div>`
        : nothing}
      <slot @slotchange=${this.wire}></slot>
      ${status
        ? html`<div class="status">
            ${showMessage
              ? html`<div class="message" part="message">
                  ${error ? html`<ds-icon class="icon" name="alert-circle" size="sm" aria-hidden="true"></ds-icon>` : nothing}
                  <span class="message-text">${rowMessage}</span>
                </div>`
              : nothing}
            ${this.counter ? html`<span class="counter" part="counter" aria-hidden="true">${this.counterText}</span>` : nothing}
          </div>`
        : nothing}
      ${this.counter ? html`<span class="announce" role="status" aria-live="polite">${this.announcement}</span>` : nothing}
    </div>`;
  }
}

if (!customElements.get(DsField.tagName)) customElements.define(DsField.tagName, DsField);

declare global {
  interface HTMLElementTagNameMap {
    'ds-field': DsField;
  }
}
