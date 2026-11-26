import { LitElement, css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { AriaRefs } from '../internal/aria-refs.js';
import { property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { live } from 'lit/directives/live.js';

export type DsRadioSize = 'sm' | 'md';

let missingMessage: string | undefined;
/** The browser's own (localised) "select one of these options" text, read from a detached required radio; English as a fallback. */
export function radioMissingMessage(): string {
  if (missingMessage === undefined) {
    const probe = document.createElement('input');
    probe.type = 'radio';
    probe.name = 'ds-probe';
    probe.required = true;
    missingMessage = probe.validationMessage || 'Please select one of these options.';
  }
  return missingMessage;
}

/** Every connected radio. A native radio group does not span shadow roots, so the set is worked out here (see `members`). */
const registry = new Set<DsRadio>();

/** Counts focus visits, so the last visited radio of a set is known even when two visits share a millisecond. */
let visits = 0;

/**
 * True from a Shift+Tab keydown until the next task: the browser is about to move focus backwards, so an unchecked set that has not
 * been visited presents its LAST usable radio as its one tab stop, as a native set does. Every radio re-renders on any Tab keydown
 * (a microtask, which runs before the browser acts on the key), so the stop also reflects what is visible right now.
 */
let backward = false;
let backwardTimer: ReturnType<typeof setTimeout> | undefined;
if (typeof document !== 'undefined') {
  document.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'Tab') return;
      backward = event.shiftKey;
      for (const radio of registry) radio.requestUpdate();
      clearTimeout(backwardTimer);
      backwardTimer = setTimeout(() => {
        if (!backward) return;
        backward = false;
        for (const radio of registry) radio.requestUpdate();
      }, 0);
    },
    true,
  );
}

const inDocumentOrder = (a: Node, b: Node): number => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);

/**
 * `<ds-radio>` — one option of a set: a native `<input type=radio>` visually hidden under a drawn circle, inside a `<label>`
 * whose whole row is the hit area. Used inside `ds-field` group mode (a fieldset with the label as its legend).
 * Generated from radio.spec.json (0.2.0) · Figma 327:3663.
 *
 * Grouping. Radios that share a `name`, a root (the page or the same shadow root) and a form are one set. The browser would
 * group native radios by name, but not across shadow roots, and every `ds-radio` keeps its native input in its own, so the
 * component does what the platform does: one checked at a time, one tab stop (the checked radio, else the first enabled), the
 * arrow keys move and select with wrap-around and skip disabled radios (mirrored in right-to-left), and a checked radio cannot
 * be unchecked by clicking it.
 *
 * @element ds-radio
 *
 * @slot - The label text (inline content only). Used instead of the `label` attribute when both are given.
 * @slot description - Secondary text under the label. Used instead of the `description` attribute when both are given.
 *
 * @attr {'sm'|'md'} size - Default `md`. Usually set once on the group (`ds-field`) and forwarded.
 * @attr {boolean} checked - Checked. Setting it from code clears the rest of the set.
 * @attr {string} label - The visible label, when no text is slotted.
 * @attr {string} description - Secondary text, wired as the control's accessible description.
 * @attr {string} value - What a checked radio submits under `name`.
 * @attr {string} name - Shared by the set. `ds-field` group mode gives one to a set that has none.
 * @attr {boolean} disabled - Renders `aria-disabled="true"`, ignores activation and is skipped by the arrow keys (R8). Not submitted.
 * @attr {boolean} invalid - Draws the error border while unchecked and sets `aria-invalid`; set on every radio of the set by `ds-field`.
 * @attr {boolean} in-field - Set by `ds-field` on the control it wraps.
 * @attr {string} aria-label - Accessible name, mirrored onto the native input.
 * @attr {string} aria-description - Accessible description, mirrored onto the native input.
 *
 * @fires ds-change - The user selected this radio. `detail` is `{ value }`. Bubbles and is composed.
 *
 * @csspart root - The `<label>` wrapping the circle and the text: the whole row is the hit area.
 * @csspart circle - The drawn circle over the visually hidden native input.
 * @csspart label - The visible label.
 * @csspart description - The secondary text.
 */
export class DsRadio extends AriaRefs(LitElement, 'input') {
  static readonly tagName = 'ds-radio';

  static formAssociated = true;

  // R7: focus is delegated to the inner <input>; createRenderRoot() is never overridden.
  static override shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static override styles = css`
    :host {
      /* Internal alias block (AGENTS.md R5, R10 · internal-alias-block.md). Tokens are unitless; the calc() wrapper is
         the only place px appears. */
      --_circle-md: calc(var(--ds-size-icon-md, 20) * 1px);
      --_circle-sm: calc(var(--ds-size-icon-sm, 16) * 1px);
      --_dot-md: calc(var(--ds-radio-dot-size-md, 10) * 1px);
      --_dot-sm: calc(var(--ds-radio-dot-size-sm, 8) * 1px);
      --_bw: calc(var(--ds-size-border-default, 1) * 1px);
      --_bw-focus: calc(var(--ds-size-border-focus, 3) * 1px);
      --_rad: calc(var(--ds-radius-full, 9999) * 1px);
      --_gap: calc(var(--ds-spacing-inline-md, 12) * 1px);
      --_gap-t: calc(var(--ds-spacing-stack-2xs, 2) * 1px);
      --_touch: calc(var(--ds-size-touch-target, 44) * 1px);
      --_touch-min: calc(var(--ds-size-touch-min, 24) * 1px);

      /* Per-size values, defaulting to md; :host([size='sm']) below swaps them. typography/body/md */
      --_circle: var(--_circle-md);
      --_dot: var(--_dot-md);
      --_fw: var(--ds-typography-weight-body-md);
      --_fs: calc(var(--ds-typography-size-body-md) / 16 * 1rem);
      --_lh: calc(var(--ds-typography-line-height-body-md) / 16 * 1rem);

      /* The row hugs its content and never exceeds its container: a long label wraps beside the circle. */
      display: block;
      inline-size: fit-content;
      max-inline-size: 100%;
      min-width: 0;
    }

    :host([hidden]) {
      display: none;
    }

    :host([size='sm']) {
      --_circle: var(--_circle-sm);
      --_dot: var(--_dot-sm);
      /* typography/body/sm */
      --_fw: var(--ds-typography-weight-body-sm);
      --_fs: calc(var(--ds-typography-size-body-sm) / 16 * 1rem);
      --_lh: calc(var(--ds-typography-line-height-body-sm) / 16 * 1rem);
    }

    .root {
      --_bg: var(--ds-radio-background-unchecked);
      --_bd: var(--ds-radio-border-default);
      --_dt: var(--ds-radio-dot-default);
      --_lbl: var(--ds-radio-label-foreground);
      --_dsc: var(--ds-radio-description-foreground);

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

    /* The circle sits on line one and is centred on it: the control slot is one label line tall. */
    .control {
      flex: none;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      block-size: var(--_lh);
      min-inline-size: var(--_circle);
    }

    .root.no-label .control {
      block-size: max(var(--_lh), var(--_touch-min));
      min-inline-size: max(var(--_circle), var(--_touch-min));
    }

    .circle {
      position: relative;
      flex: none;
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      inline-size: var(--_circle);
      block-size: var(--_circle);
      border: var(--_bw) solid var(--_bd);
      border-radius: var(--_rad);
      background: var(--_bg);
      transition-property: background-color, border-color;
      transition-duration: var(--ds-duration-fast, 120ms);
      transition-timing-function: var(--ds-easing-standard, ease);
    }

    /* The native input is the control: it covers the circle, takes the click and the keyboard, and paints nothing. */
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

    /* The dot is half the circle, centred, and decorative: the state is the input's. */
    .dot {
      flex: none;
      inline-size: var(--_dot);
      block-size: var(--_dot);
      border-radius: var(--_rad);
      background: var(--_dt);
      pointer-events: none;
    }

    .text {
      display: flex;
      flex-direction: column;
      gap: var(--_gap-t);
      min-width: 0;
    }

    .root.no-label .text {
      display: none;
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

    /* Source order is the precedence (radio.spec.json stateModel.precedence): default → on → hover → error (unchecked
       only) → disabled. Focus draws a ring, not a colour. */
    .root.is-on {
      --_bg: var(--ds-radio-background-checked);
      --_bd: var(--ds-radio-border-checked);
    }

    .root:hover:not(.is-on):not(.is-disabled):not(.is-invalid) {
      --_bd: var(--ds-radio-border-hover);
    }

    .root.is-on:hover:not(.is-disabled) {
      --_bg: var(--ds-radio-background-checked-hover);
      --_bd: var(--ds-radio-border-checked-hover);
    }

    /* error is about the requirement: a selected radio is no longer in error and keeps its fill. */
    .root.is-invalid:not(.is-on) {
      --_bd: var(--ds-radio-border-error);
    }

    .root.is-disabled {
      --_bg: var(--ds-radio-background-disabled);
      --_bd: var(--ds-radio-border-disabled);
      --_lbl: var(--ds-radio-label-disabled);
      --_dsc: var(--ds-radio-label-disabled);
      cursor: not-allowed;
    }

    .root.is-disabled.is-on {
      --_bg: var(--ds-radio-background-checked-disabled);
      --_dt: var(--ds-radio-dot-disabled);
    }

    /* F13a double ring around the circle only: size/border/focus in color/action/primary/focus with a gap of the same width
       that shows the surrounding background. It stays visible while disabled (R8: focus survives). */
    .root:has(input:focus-visible) .circle {
      outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus);
      outline-offset: var(--_bw-focus);
    }

    /* F28: on tablet and mobile a row shorter than size/touch/target keeps its visual size and gets a transparent extender
       up to it. A click on it lands on the label, which selects the input. Mobile-first (10 D1): the extender is the base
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

    /* Forced colours (High Contrast): the browser replaces author colours, and the dot and the fill are backgrounds, so a
       checked radio would look like an unchecked one (SC 1.4.11). System colours keep the state: the border and the dot are
       Highlight when selected, ButtonText when not, GrayText when disabled. Error cannot be a colour here; aria-invalid and
       the field's message carry it. */
    @media (forced-colors: active) {
      .circle {
        forced-color-adjust: none;
        background: Canvas;
        border-color: ButtonText;
      }
      .root.is-on .circle {
        border-color: Highlight;
      }
      .dot {
        forced-color-adjust: none;
        background: Highlight;
      }
      .root.is-disabled .circle {
        border-color: GrayText;
      }
      .root.is-disabled .dot {
        background: GrayText;
      }
    }
  `;

  /** Size scale (props[size]). Figma's Small/Medium map to sm/md (03 N8a). */
  @property({ reflect: true })
  size: DsRadioSize = 'md';

  /** Checked (props[checked]); Figma Checked=true. Setting it from code clears the rest of the set. */
  @property({ type: Boolean, reflect: true })
  checked = false;

  /** The visible label, when no text is slotted (props[label]). */
  @property()
  label = '';

  /** Secondary text, wired as the accessible description (props[description]). */
  @property()
  description = '';

  /** What a checked radio submits (props[value]). Defaults to "on", as the platform's does. */
  @property()
  value = 'on';

  /** Shared by the set (props[name]). */
  @property()
  name = '';

  /** Renders `aria-disabled`, ignores activation, is skipped by the arrow keys and is not submitted (R8). */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Draws the error border while unchecked and sets `aria-invalid`; set on every radio of the set by ds-field. */
  @property({ type: Boolean, reflect: true })
  invalid = false;

  /** Set by `ds-field` on the control it wraps. */
  @property({ type: Boolean, attribute: 'in-field' })
  inField = false;

  /** Accessible name, mirrored onto the inner <input>. */
  @property({ attribute: 'aria-label' })
  override ariaLabel: string | null = null;

  /** Accessible description, mirrored onto the inner <input>. */
  @property({ attribute: 'aria-description' })
  override ariaDescription: string | null = null;

  /** "Required" for assistive technology, without native validation. */
  @property({ attribute: 'aria-required' })
  override ariaRequired: string | null = null;

  @state()
  private slottedLabel = false;

  @state()
  private slottedDescription = false;

  private readonly internals = this.attachInternals();
  private defaultChecked = false;
  private customMessage = '';
  /** Set when a form restore (history Back) put this radio's choice back: it then outranks a radio checked in the markup. */
  private restored = false;

  constructor() {
    super();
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

  /** The radios of this one's set, in document order: same `name`, same root, same form. An unnamed radio is a set of one. */
  private get members(): DsRadio[] {
    if (!this.name) return [this];
    const root = this.getRootNode();
    const form = this.internals.form;
    return [...registry].filter((r) => r.name === this.name && r.getRootNode() === root && r.internals.form === form).sort(inDocumentOrder);
  }

  /** Asks every radio that shares this one's root to render again: the set's checked radio and tab stop may have changed. */
  private refreshSets(root: Node = this.getRootNode()): void {
    for (const r of registry) if (r !== this && r.getRootNode() === root) r.requestUpdate();
  }

  /** The root this radio was last connected in: once it is removed, `getRootNode()` is the radio itself. */
  private connectedRoot: Node | null = null;

  /** When focus last entered this radio, for the set's remembered tab stop (a native set returns to the last visited radio). */
  private lastFocusedAt = 0;

  /** Drawn and not inert: a radio that is hidden (display:none, visibility:hidden, a hidden parent) or inert cannot take focus (radio-qa-25, -26). */
  private get rendered(): boolean {
    if (this.closest('[inert]')) return false;
    return typeof this.checkVisibility === 'function' ? this.checkVisibility({ visibilityProperty: true } as CheckVisibilityOptions) : true;
  }

  /** Enabled and rendered. */
  private get usable(): boolean {
    return !this.disabled && this.rendered;
  }

  /**
   * Whether Tab lands here. One radio of the set is the stop: the checked one; else the one focus last visited; else the first
   * usable radio (the last, while Shift+Tab is going down). Walking back out of the set then takes one Shift+Tab, as natively.
   */
  private get tabbable(): boolean {
    const set = this.members;
    // The checked radio is the stop unless it is not drawn (a hidden selected option must not take the whole set out of the Tab order).
    const checked = set.find((r) => r.checked && r.rendered);
    if (checked) return checked === this;
    const usable = set.filter((r) => r.usable);
    if (usable.length === 0) return false;
    const visited = usable.reduce<DsRadio | undefined>((best, r) => (r.lastFocusedAt > (best?.lastFocusedAt ?? 0) ? r : best), undefined);
    return (visited ?? (backward ? usable[usable.length - 1]! : usable[0]!)) === this;
  }

  /** Remembers the visit, and renders the set again so the radio focus is on is its one tab stop. */
  private onFocusIn = (): void => {
    this.lastFocusedAt = ++visits; // a counter: two focus() calls in one task still order (radio-qa-28)
    this.requestUpdate();
    this.refreshSets();
  };

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener('focusin', this.onFocusIn);
    if (!this.hasUpdated) this.defaultChecked = this.hasAttribute('checked');
    registry.add(this);
    this.connectedRoot = this.getRootNode();
    // A radio that arrives checked (markup, or appended) clears the rest of its set, so the last one wins, as natively (radio-qa-4).
    // A choice restored from history is the exception: it was the user's, so a radio checked in the markup that connects later loses to it (radio-qa-3).
    if (this.checked) {
      if (this.members.some((r) => r !== this && r.restored && r.checked)) this.checked = false;
      else for (const r of this.members) if (r !== this) r.checked = false;
    }
    this.refreshSets();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('focusin', this.onFocusIn);
    registry.delete(this);
    this.refreshSets(this.connectedRoot ?? undefined);
  }

  // The form-associated surface a parent needs.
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

  /** A custom error from outside (a ds-field group that needs one radio selected), as on a native control. */
  setCustomValidity(message: string): void {
    this.customMessage = message;
    this.syncFormState();
  }

  /** Focuses the native input itself; before the first render the focus waits for it. */
  override focus(options?: FocusOptions): void {
    const control = this.control;
    if (control) control.focus(options);
    else void this.updateComplete.then(() => (this.control ? this.control.focus(options) : super.focus(options)));
  }

  private get hasLabel(): boolean {
    return this.label !== '' || this.slottedLabel;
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

  /** Disabled keeps focus but ignores activation (R8). */
  private handleClick = (event: MouseEvent): void => {
    if (this.disabled) event.preventDefault();
  };

  /** The user selected this radio: it is checked, the rest of the set is cleared, and ds-change says so once. */
  private choose(): void {
    if (this.checked || this.disabled) return;
    this.checked = true;
    for (const r of this.members) if (r !== this) r.checked = false;
    this.syncFormState();
    this.dispatchEvent(new CustomEvent('ds-change', { detail: { value: this.value }, bubbles: true, composed: true }));
  }

  /** The native `change` does not leave the shadow root; ds-change mirrors it. */
  private handleChange = (event: Event): void => {
    event.stopPropagation();
    const input = event.target as HTMLInputElement;
    if (this.disabled || this.checked) {
      input.checked = this.checked;
      return;
    }
    this.choose();
  };

  /** Arrow keys move to the next or previous enabled radio of the set, select it and wrap, as a native radio group does. */
  private handleKeydown = (event: KeyboardEvent): void => {
    const rtl = getComputedStyle(this).direction === 'rtl';
    const step = ({ ArrowDown: 1, ArrowRight: rtl ? -1 : 1, ArrowUp: -1, ArrowLeft: rtl ? 1 : -1 } as Record<string, number>)[event.key];
    if (!step || event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
    const set = this.members;
    const from = set.indexOf(this);
    for (let i = 1; i < set.length; i++) {
      const next = set[(from + step * i + set.length * i) % set.length]!;
      // Disabled radios and radios that cannot be seen (display:none, hidden) are skipped, as natively (radio-qa-5).
      if (next.disabled || (typeof next.checkVisibility === 'function' && !next.checkVisibility())) continue;
      event.preventDefault();
      next.focus();
      next.choose();
      return;
    }
  };

  /** The form value and validity: the checked, enabled radio submits name=value; a custom error from the field blocks. */
  private syncFormState(): void {
    const input = this.control;
    // The second argument is the state a history Back restores (switch-qa-3).
    this.internals.setFormValue(this.checked && !this.disabled ? this.value : null, this.checked ? 'on' : 'off');
    if (this.customMessage) this.internals.setValidity({ customError: true }, this.customMessage, input ?? undefined);
    else this.internals.setValidity({});
  }

  formResetCallback(): void {
    this.checked = this.defaultChecked;
  }

  formStateRestoreCallback(restored: string | File | FormData | null): void {
    if (typeof restored !== 'string') return;
    if (restored !== 'on') {
      this.checked = false;
      return;
    }
    // What the user chose before leaving the page wins over a radio that is checked in the markup, whichever connects first (radio-qa-3).
    this.restored = true;
    this.checked = true;
    for (const r of this.members) if (r !== this) r.checked = false;
  }

  protected override willUpdate(changed: PropertyValues): void {
    // A radio checked from code clears the rest of its set, with no event. Not on the first render: a radio checked in the
    // markup did that when it connected, and clearing again here would undo a choice restored in between (radio-qa-3).
    // Renaming a checked radio into another set does the same to that set (radio-qa-4).
    if (this.hasUpdated && (changed.has('checked') || changed.has('name')) && this.checked) for (const r of this.members) if (r !== this) r.checked = false;
  }

  protected override updated(changed: PropertyValues): void {
    if (['checked', 'value', 'disabled'].some((name) => changed.has(name))) this.syncFormState();
    if (['checked', 'disabled', 'name'].some((name) => changed.has(name))) this.refreshSets();
  }

  protected override render(): TemplateResult {
    const classes = ['root', this.checked ? 'is-on' : '', this.invalid ? 'is-invalid' : '', this.disabled ? 'is-disabled' : '', this.hasLabel || this.hasDescription ? '' : 'no-label'].filter(Boolean).join(' ');
    const describedBy = this.hasDescription ? 'description' : undefined;
    // The wrapping <label> would name the input from everything inside it, description included: the name is the label alone.
    const labelledBy = this.hasLabel && !this.ariaLabel ? 'label' : undefined;
    return html`<label class=${classes} part="root">
      <span class="control">
        <span class="circle" part="circle">
          <input
            type="radio"
            tabindex=${this.tabbable ? '0' : '-1'}
            .checked=${live(this.checked)}
            aria-disabled=${ifDefined(this.disabled ? 'true' : undefined)}
            aria-invalid=${ifDefined(this.invalid ? 'true' : undefined)}
            aria-label=${ifDefined(this.ariaLabel || undefined)}
            aria-labelledby=${ifDefined(labelledBy)}
            aria-describedby=${ifDefined(describedBy)}
            aria-description=${ifDefined(this.ariaDescription || undefined)}
            aria-required=${ifDefined(this.ariaRequired === 'true' ? 'true' : undefined)}
            @click=${this.handleClick}
            @change=${this.handleChange}
            @keydown=${this.handleKeydown}
          />
          ${this.checked ? html`<span class="dot" aria-hidden="true"></span>` : nothing}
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

if (!customElements.get(DsRadio.tagName)) {
  customElements.define(DsRadio.tagName, DsRadio);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-radio': DsRadio;
  }
}
