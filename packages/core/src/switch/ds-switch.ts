import { LitElement, css, html, type PropertyValues, type TemplateResult } from 'lit';
import { AriaRefs } from '../internal/aria-refs.js';
import { property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { live } from 'lit/directives/live.js';

export type DsSwitchSize = 'sm' | 'md';
export type DsSwitchLabelPosition = 'end' | 'start';

/**
 * `<ds-switch>` — a setting that applies at once. A native `<input type=checkbox role=switch>` visually hidden under a drawn
 * track and thumb, inside a `<label>` whose whole row is the hit area. The label sits at the end of the row, or at the start
 * with the switch at the far end (a settings row). Off and on, hover, focus and disabled; no error state, because a switch
 * applies immediately and there is nothing to validate.
 * Generated from switch.spec.json (0.2.0) · Figma 333:4257.
 *
 * @element ds-switch
 *
 * @slot - The label text (inline content only). It names the setting, never the action or the state.
 * @slot description - Secondary text under the label. Used instead of the `description` attribute when both are given.
 *
 * @attr {'sm'|'md'} size - Default `md`.
 * @attr {boolean} checked - On. Reflects the state after a user toggle.
 * @attr {string} label - The visible label, when no text is slotted.
 * @attr {'end'|'start'} label-position - `start` puts the label first and the switch at the far end, filling its container.
 * @attr {boolean} hide-label - Removes the visible label. The control then needs an `aria-label`.
 * @attr {string} description - Secondary text, wired as the control's accessible description.
 * @attr {string} name - Form field name.
 * @attr {string} value - What an on switch submits under `name`. Default `on`.
 * @attr {boolean} disabled - Renders `aria-disabled="true"`, keeps keyboard focus and ignores activation (R8). Not submitted.
 * @attr {boolean} in-field - Set by `ds-field` on the control it wraps.
 * @attr {string} aria-label - Accessible name, mirrored onto the native input. Needed when the label is hidden.
 * @attr {string} aria-description - Accessible description, mirrored onto the native input.
 *
 * @fires ds-change - The user toggled it; apply the setting immediately. `detail` is `{ checked }`. Bubbles and is composed.
 *
 * @csspart root - The `<label>` wrapping the track and the text: the whole row is the hit area.
 * @csspart track - The drawn track over the visually hidden native input.
 * @csspart thumb - The thumb that moves to show the state.
 * @csspart label - The visible label.
 * @csspart description - The secondary text.
 */
export class DsSwitch extends AriaRefs(LitElement, 'input') {
  static readonly tagName = 'ds-switch';

  static formAssociated = true;

  // R7: focus is delegated to the inner <input>; createRenderRoot() is never overridden.
  static override shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static override styles = css`
    :host {
      /* Internal alias block (AGENTS.md R5, R10 · internal-alias-block.md). Tokens are unitless; the calc() wrapper is
         the only place px appears. */
      --_track-w-md: calc(var(--ds-switch-track-width-md, 40) * 1px);
      --_track-h-md: calc(var(--ds-switch-track-height-md, 24) * 1px);
      --_thumb-md: calc(var(--ds-switch-thumb-size-md, 20) * 1px);
      --_track-w-sm: calc(var(--ds-switch-track-width-sm, 32) * 1px);
      --_track-h-sm: calc(var(--ds-switch-track-height-sm, 20) * 1px);
      --_thumb-sm: calc(var(--ds-switch-thumb-size-sm, 16) * 1px);
      --_inset: calc(var(--ds-switch-thumb-inset, 2) * 1px);
      --_bw: calc(var(--ds-size-border-default, 1) * 1px);
      --_bw-focus: calc(var(--ds-size-border-focus, 3) * 1px);
      --_rad: calc(var(--ds-radius-full, 9999) * 1px);
      --_gap: calc(var(--ds-spacing-inline-md, 12) * 1px);
      --_gap-t: calc(var(--ds-spacing-stack-2xs, 2) * 1px);
      --_touch: calc(var(--ds-size-touch-target, 44) * 1px);

      /* Per-size values, defaulting to md; :host([size='sm']) below swaps them. typography/body/md */
      --_track-w: var(--_track-w-md);
      --_track-h: var(--_track-h-md);
      --_thumb: var(--_thumb-md);
      --_fw: var(--ds-typography-weight-body-md);
      --_fs: calc(var(--ds-typography-size-body-md) / 16 * 1rem);
      --_lh: calc(var(--ds-typography-line-height-body-md) / 16 * 1rem);

      /* The row hugs its content and never exceeds its container: a long label wraps beside the track. */
      display: block;
      inline-size: fit-content;
      max-inline-size: 100%;
      min-width: 0;
    }

    :host([hidden]) {
      display: none;
    }

    :host([size='sm']) {
      --_track-w: var(--_track-w-sm);
      --_track-h: var(--_track-h-sm);
      --_thumb: var(--_thumb-sm);
      /* typography/body/sm */
      --_fw: var(--ds-typography-weight-body-sm);
      --_fs: calc(var(--ds-typography-size-body-sm) / 16 * 1rem);
      --_lh: calc(var(--ds-typography-line-height-body-sm) / 16 * 1rem);
    }

    /* A settings row: the label first, the switch at the far end, the row as wide as its container. */
    :host([label-position='start']) {
      inline-size: 100%;
    }

    .root {
      --_bg: var(--ds-switch-track-off);
      --_th: var(--ds-switch-thumb-default);
      --_lbl: var(--ds-switch-label-foreground);
      --_dsc: var(--ds-switch-description-foreground);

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

    .root.is-start {
      justify-content: space-between;
    }

    .root.is-start .text {
      order: -1;
      flex: 1 1 auto;
    }

    /* The track sits on line one and is centred on it: the control slot is one label line tall, or the track's height. */
    .control {
      flex: none;
      position: relative;
      display: flex;
      align-items: center;
      block-size: max(var(--_lh), var(--_track-h));
      inline-size: var(--_track-w);
    }

    .track {
      position: relative;
      flex: none;
      box-sizing: border-box;
      inline-size: var(--_track-w);
      block-size: var(--_track-h);
      border-radius: var(--_rad);
      background: var(--_bg);
      transition-property: background-color;
      transition-duration: var(--ds-duration-fast, 120ms);
      transition-timing-function: var(--ds-easing-standard, ease);
    }

    /* The thumb slides along the track's inline axis: off is at the start, on at the end, so right-to-left mirrors it. */
    .thumb {
      position: absolute;
      inset-block-start: 50%;
      inset-inline-start: var(--_inset);
      inline-size: var(--_thumb);
      block-size: var(--_thumb);
      margin-block-start: calc(var(--_thumb) / -2);
      border-radius: var(--_rad);
      background: var(--_th);
      pointer-events: none;
      transition-property: inset-inline-start, background-color;
      transition-duration: var(--ds-duration-fast, 120ms);
      transition-timing-function: var(--ds-easing-standard, ease);
    }

    /* The native input is the control: it covers the track, takes the click and the keyboard, and paints nothing. */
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

    /* Source order is the precedence (switch.spec.json stateModel.precedence): default → hover → on → on hover → disabled.
       Focus draws a ring, not a colour. */
    .root:hover:not(.is-disabled) {
      --_bg: var(--ds-switch-track-off-hover);
    }

    .root.is-on {
      --_bg: var(--ds-switch-track-on);
    }

    .root.is-on .thumb {
      inset-inline-start: calc(var(--_track-w) - var(--_thumb) - var(--_inset));
    }

    .root.is-on:hover:not(.is-disabled) {
      --_bg: var(--ds-switch-track-on-hover);
    }

    .root.is-disabled {
      --_bg: var(--ds-switch-track-disabled);
      --_th: var(--ds-switch-thumb-disabled);
      --_lbl: var(--ds-switch-label-disabled);
      --_dsc: var(--ds-switch-label-disabled);
      cursor: not-allowed;
    }

    .root.is-disabled.is-on {
      --_bg: var(--ds-switch-track-on-disabled);
    }

    /* F13a double ring around the track only: size/border/focus in color/action/primary/focus with a gap of the same width
       that shows the surrounding background. It stays visible while disabled (R8: focus survives). */
    .root:has(input:focus-visible) .track {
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

    /* Forced colours (High Contrast): the track and the thumb are backgrounds the browser replaces. System colours keep the
       state: an outlined track with a ButtonText thumb when off, a Highlight track with a HighlightText thumb when on,
       GrayText when disabled. */
    @media (forced-colors: active) {
      .track {
        forced-color-adjust: none;
        background: Canvas;
        box-shadow: inset 0 0 0 var(--_bw) ButtonText;
      }
      .thumb {
        forced-color-adjust: none;
        background: ButtonText;
      }
      .root.is-on .track {
        background: Highlight;
        box-shadow: inset 0 0 0 var(--_bw) Highlight;
      }
      .root.is-on .thumb {
        background: HighlightText;
      }
      .root.is-disabled .track {
        box-shadow: inset 0 0 0 var(--_bw) GrayText;
      }
      .root.is-disabled .thumb {
        background: GrayText;
      }
      .root.is-disabled.is-on .track {
        background: GrayText;
        box-shadow: inset 0 0 0 var(--_bw) GrayText;
      }
      .root.is-disabled.is-on .thumb {
        background: Canvas;
      }
    }
  `;

  /** Size scale (props[size]). Figma's Small/Medium map to sm/md (03 N8a). */
  @property({ reflect: true })
  size: DsSwitchSize = 'md';

  /** On (props[checked]). */
  @property({ type: Boolean, reflect: true })
  checked = false;

  /** The visible label, when no text is slotted (props[label]). */
  @property()
  label = '';

  /** `start` puts the label first and the switch at the far end (props[label-position]). */
  @property({ attribute: 'label-position', reflect: true })
  labelPosition: DsSwitchLabelPosition = 'end';

  /** Removes the visible label (props[hide-label]); an `aria-label` must name the control then. */
  @property({ type: Boolean, reflect: true, attribute: 'hide-label' })
  hideLabel = false;

  /** Secondary text, wired as the accessible description (props[description]). */
  @property()
  description = '';

  @property()
  name = '';

  /** What an on switch submits (props[value]). */
  @property()
  value = 'on';

  /** Renders `aria-disabled`, keeps keyboard focus, ignores activation and is not submitted (R8). */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Set by `ds-field` on the control it wraps. */
  @property({ type: Boolean, attribute: 'in-field' })
  inField = false;

  /** Accessible name, mirrored onto the inner <input>. Needed when the label is hidden. */
  @property({ attribute: 'aria-label' })
  override ariaLabel: string | null = null;

  /** Accessible description, mirrored onto the inner <input>. */
  @property({ attribute: 'aria-description' })
  override ariaDescription: string | null = null;

  @state()
  private slottedLabel = false;

  @state()
  private slottedDescription = false;

  private readonly internals = this.attachInternals();
  private defaultChecked = false;
  private warnedHiddenLabel = false;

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
    if (value !== null && ['aria-label', 'aria-description'].includes(name)) {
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
    const property = ({ 'aria-label': 'ariaLabel', 'aria-description': 'ariaDescription' } as Record<string, 'ariaLabel' | 'ariaDescription' | 'ariaRequired'>)[name];
    if (property && property in this) (this as unknown as Record<string, string | null>)[property] = null;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasUpdated) this.defaultChecked = this.hasAttribute('checked');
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

  /** Focuses the native input itself; before the first render the focus waits for it. */
  override focus(options?: FocusOptions): void {
    const control = this.control;
    if (control) control.focus(options);
    else void this.updateComplete.then(() => (this.control ? this.control.focus(options) : super.focus(options)));
  }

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

  /** Disabled keeps focus but ignores activation (R8). */
  private handleClick = (event: MouseEvent): void => {
    if (this.disabled) event.preventDefault();
  };

  /** Enter toggles a switch (APG allows it, and people expect it). It never submits a form from here. */
  private handleKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Enter' || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    // A held key repeats keydown: one press is one toggle (switch-qa-2).
    if (!this.disabled && !event.repeat) this.control?.click();
  };

  /** The native `change` does not leave the shadow root; ds-change mirrors it. */
  private handleChange = (event: Event): void => {
    event.stopPropagation();
    const input = event.target as HTMLInputElement;
    if (this.disabled) {
      input.checked = this.checked;
      return;
    }
    this.checked = input.checked;
    this.syncFormState();
    this.dispatchEvent(new CustomEvent('ds-change', { detail: { checked: this.checked }, bubbles: true, composed: true }));
  };

  /** The form value: an on, enabled switch submits name=value. */
  private syncFormState(): void {
    // The second argument is the state a history Back restores: an off switch stores nothing as a value, so without it a switch
    // that was on in the markup would come back on (switch-qa-3).
    this.internals.setFormValue(this.checked && !this.disabled ? this.value : null, this.checked ? 'on' : 'off');
  }

  formResetCallback(): void {
    this.checked = this.defaultChecked;
  }

  formStateRestoreCallback(restored: string | File | FormData | null): void {
    if (typeof restored === 'string') this.checked = restored === 'on';
  }

  private warnHiddenLabel(): void {
    if (this.warnedHiddenLabel || !this.hideLabel || this.ariaLabel || typeof console === 'undefined') return;
    this.warnedHiddenLabel = true;
    console.warn('<ds-switch hide-label>: a switch with no visible label needs an accessible name; set aria-label (switch.mdx).');
  }

  protected override updated(changed: PropertyValues): void {
    if (['checked', 'value', 'disabled'].some((name) => changed.has(name))) this.syncFormState();
    this.warnHiddenLabel();
  }

  protected override render(): TemplateResult {
    const classes = ['root', this.checked ? 'is-on' : '', this.disabled ? 'is-disabled' : '', this.labelPosition === 'start' ? 'is-start' : '', this.hasLabel || this.hasDescription ? '' : 'no-label'].filter(Boolean).join(' ');
    const describedBy = this.hasDescription ? 'description' : undefined;
    // The wrapping <label> would name the input from everything inside it, description included: the name is the label alone.
    const labelledBy = this.hasLabel && !this.ariaLabel ? 'label' : undefined;
    return html`<label class=${classes} part="root">
      <span class="control">
        <span class="track" part="track">
          <span class="thumb" part="thumb"></span>
          <input
            type="checkbox"
            role="switch"
            name=${ifDefined(this.name || undefined)}
            value=${this.value}
            .checked=${live(this.checked)}
            aria-disabled=${ifDefined(this.disabled ? 'true' : undefined)}
            aria-label=${ifDefined(this.ariaLabel || undefined)}
            aria-labelledby=${ifDefined(labelledBy)}
            aria-describedby=${ifDefined(describedBy)}
            aria-description=${ifDefined(this.ariaDescription || undefined)}
            @click=${this.handleClick}
            @change=${this.handleChange}
            @keydown=${this.handleKeydown}
          />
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

if (!customElements.get(DsSwitch.tagName)) {
  customElements.define(DsSwitch.tagName, DsSwitch);
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-switch': DsSwitch;
  }
}
