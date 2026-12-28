import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, type TemplateResult } from 'lit';
import { ref } from 'lit/directives/ref.js';
import '@kindling-ds/core';
import type { DsField } from '@kindling-ds/core';

/**
 * Story order and naming come from field.spec.json storyPlan (03 §3, N10–N13): Docs (auto), Playground first,
 * one story per size, the states and booleans, a composition, Overview last.
 *
 * Every story slots a real `ds-select`: the field exists to wire a control, so a story without one shows nothing
 * of what the field does. The select is given no `size`, `required` or `invalid` of its own: the field forwards
 * them, which is what these stories demonstrate.
 */
type Args = {
  label: string;
  size: string;
  required: boolean;
  message: string;
  showMessage: boolean;
  invalid: boolean;
  requiredLabel: string;
};

const COUNTRIES = [
  ['ar', 'Argentina'],
  ['br', 'Brazil'],
  ['ca', 'Canada'],
  ['mx', 'Mexico'],
  ['us', 'United States'],
];

const control = (disabled = false, value = ''): TemplateResult => html`<ds-select label="Choose a country" ?disabled=${disabled} value=${value}>
  ${COUNTRIES.map(([v, text]) => html`<option value=${v}>${text}</option>`)}
</ds-select>`;

/** The field at the width a form gives it: it fills its container and has no width of its own. */
const field = (args: Partial<Args>, opts: { disabled?: boolean; value?: string } = {}): TemplateResult => html`<div style="width: 320px; max-width: 100%;">
  <ds-field
    size=${args.size ?? 'md'}
    label=${args.label ?? 'Country'}
    message=${args.message ?? 'Choose where we ship your order.'}
    ?required=${args.required}
    required-label=${args.requiredLabel || 'required'}
    ?invalid=${args.invalid}
    .showMessage=${args.showMessage ?? true}
  >
    ${control(opts.disabled, opts.value)}
  </ds-field>
</div>`;

const meta: Meta<Args> = {
  // Storybook title = atomic layer + component (03 §3): field.spec.json layer = "atom".
  title: 'Atoms/Field',
  component: 'ds-field',
  argTypes: {
    label: { control: 'text', description: 'The visible label, and the control\'s accessible name.' },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'], description: 'Forwarded to the control; `sm` also switches the label style.' },
    required: { control: 'boolean', description: 'Shows the asterisk and sets `required` on the control.' },
    message: { control: 'text', description: 'Helper text, or the error message while invalid. One node.' },
    requiredLabel: { control: 'text', description: "The hidden word a required checkbox group adds to its legend (`required-label`), for the page's language. Default `required`." },
    showMessage: { control: 'boolean', description: '`false` removes the message row; it reserves no space.' },
    invalid: { control: 'boolean', description: 'Error state: message colour, alert-circle icon, `invalid` on the control.' },
  },
  args: {
    label: 'Label',
    size: 'md',
    required: false,
    message: 'Choose where we ship your order.',
    showMessage: true,
    invalid: false,
  },
  parameters: {
    docs: {
      description: {
        component:
          'The wrapper that turns a bare control into a labelled form field: label, required marker, one slotted control ' +
          'and one message line. It paints no box of its own. Generated from field.spec.json (0.2.0) · Figma 246:1628.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {
  render: (args) => field(args),
};

export const Small: Story = { args: { size: 'sm', label: 'Country', message: 'Choose where we ship your order.' }, render: (args) => field(args) };
export const Medium: Story = { args: { size: 'md', label: 'Country', message: 'Choose where we ship your order.' }, render: (args) => field(args) };
export const Large: Story = { args: { size: 'lg', label: 'Country', message: 'Choose where we ship your order.' }, render: (args) => field(args) };

export const Required: Story = { args: { required: true, label: 'Country', message: 'Choose where we ship your order.' }, render: (args) => field(args) };
export const Error: Story = { args: { invalid: true, label: 'Country', message: 'Choose a country' }, render: (args) => field(args) };
export const WithoutMessage: Story = {
  name: 'Without Message',
  args: { showMessage: false, label: 'Country' },
  render: (args) => field(args),
};

/** The default: no `message` given, so there is no message row and the control has no description. Nothing reserves space for one. */
export const NoMessage: Story = {
  name: 'No Message',
  args: { label: 'Country', message: '' },
  render: (args) => field(args),
};

/** The label keeps its colour: it is still the accessible name, and the control keeps keyboard focus (R8). */
export const DisabledControl: Story = {
  name: 'Disabled Control',
  args: { label: 'Country', message: 'Shipping is unavailable for this order.' },
  render: (args) => field(args, { disabled: true, value: 'br' }),
};

const HELPER = 'Choose where we ship your order.';

/**
 * The form's half of the contract. The field announces nothing and owns the error state, so the form validates on
 * submit, sets `invalid` and the error `message` on the field that failed, and clears them when the user chooses.
 * The failed submit itself is the browser's: an empty required select blocks `requestSubmit()` and takes focus.
 * `invalid` does not bubble, so it is captured on the form.
 */
function wireForm(form?: Element): void {
  if (!(form instanceof HTMLFormElement) || form.dataset.wired) return;
  form.dataset.wired = 'true';
  const field = form.querySelector('ds-field') as DsField;
  const status = form.querySelector('[data-status]') as HTMLElement;
  form.addEventListener(
    'invalid',
    () => {
      field.invalid = true;
      field.message = 'Choose a country';
      status.textContent = '';
    },
    true,
  );
  form.addEventListener('ds-change', () => {
    field.invalid = false;
    field.message = HELPER;
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    status.textContent = 'Order placed.';
  });
}

/** A form that does nothing about `invalid`: it only reacts to a successful submit. */
function wireSubmitOnly(form?: Element): void {
  if (!(form instanceof HTMLFormElement) || form.dataset.wired) return;
  form.dataset.wired = 'true';
  const status = form.querySelector('[data-status]') as HTMLElement;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    status.textContent = 'Order placed.';
  });
}

/** Press Place order with nothing chosen: the select takes focus, and the field shows border, icon and message together. */
export const FormSubmit: Story = {
  name: 'Form Submit',
  render: () => html`<form style="width: 320px; max-width: 100%; display: grid; gap: 16px;" ${ref(wireForm)}>
    <ds-field label="Country" message=${HELPER} required>${control()}</ds-field>
    <ds-button type="submit" style="justify-self: start;">Place order</ds-button>
    <p data-status role="status" style="margin: 0; font: 14px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-default);"></p>
  </form>`,
};

/**
 * The same form with no handler at all. Inside a field the browser's own validation popup never shows, so the field
 * goes into Error itself, with the control's own localized message (the browser's text, not the field's) in its error
 * line, the icon and the border; choosing a country clears it and restores the helper text.
 */
export const FormSubmitFallback: Story = {
  name: 'Form Submit Fallback',
  render: () => html`<form style="width: 320px; max-width: 100%; display: grid; gap: 16px;" ${ref(wireSubmitOnly)}>
    <ds-field label="Country" message=${HELPER} required>${control()}</ds-field>
    <ds-button type="submit" style="justify-self: start;">Place order</ds-button>
    <p data-status role="status" style="margin: 0; font: 14px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-default);"></p>
  </form>`,
};

const NOTE = 'Leave it at the front desk if nobody answers.';
const LONG_NOTE = 'Leave it at the front desk if nobody answers, ring twice and wait by the side door. Gate code 4521. The dog is friendly.';

/**
 * The character counter. It reads the slotted control's `maxlength` (`ds-textarea` and `ds-input` have one) and shows
 * `n / max` at the end of the message row. Typing past the limit is allowed: the counter turns `field/counter/over`, the
 * message row becomes the error line ("Shorten by n characters") and the control is invalid. The second field is over its
 * limit already; type in either one to see it change.
 */
export const WithCounter: Story = {
  name: 'With Counter',
  render: () => html`<div style="width: 320px; max-width: 100%; display: grid; gap: 24px;">
    <ds-field label="Delivery notes" message="Anything the courier should know." counter>
      <ds-textarea .maxlength=${200} value=${NOTE} placeholder="Leave it at the front desk…"></ds-textarea>
    </ds-field>
    <ds-field label="Gate and directions" message="Anything the courier should know." counter>
      <ds-textarea .maxlength=${60} value=${LONG_NOTE} placeholder="Leave it at the front desk…"></ds-textarea>
    </ds-field>
    <ds-field label="Nickname" message="What we call you in emails." counter>
      <ds-input .maxlength=${12} value="Ana" placeholder="Ana"></ds-input>
    </ds-field>
  </div>`,
};

/** `show-message="false"` hides helper text, never an error: over the limit the error line is shown anyway (field-qa-23). */
export const OverLimitMessageHidden: Story = {
  name: 'Over Limit, Message Hidden',
  render: () => html`<div style="width: 320px; max-width: 100%;">
    <ds-field label="Gate and directions" message="Anything the courier should know." show-message="false" counter>
      <ds-textarea .maxlength=${60} value=${LONG_NOTE} placeholder="Leave it at the front desk…"></ds-textarea>
    </ds-field>
  </div>`,
};

/**
 * Group mode: a fieldset with the field's label as its legend, the options stacked, one message described on the fieldset.
 * The field finds a group by itself (more than one control, or a radio set); `group` states it. `required` means at least
 * one is checked, and a failed submit puts the group into Error with "Choose at least one".
 */
export const Group: Story = {
  render: (args) => html`<div style="width: 320px; max-width: 100%; display: grid; gap: 32px;">
    <ds-field group label="Notify me about" message="Pick the ones you want.">
      <ds-checkbox name="topics" value="orders" label="Orders" checked></ds-checkbox>
      <ds-checkbox name="topics" value="offers" label="Offers"></ds-checkbox>
      <ds-checkbox name="topics" value="news" label="Product news" description="About once a month."></ds-checkbox>
    </ds-field>
    <ds-field group required required-label=${args.requiredLabel || 'required'} invalid label="Notify me about" message="Choose at least one.">
      <ds-checkbox name="topics2" value="orders" label="Orders"></ds-checkbox>
      <ds-checkbox name="topics2" value="offers" label="Offers"></ds-checkbox>
    </ds-field>
    <ds-field group size="sm" label="Notify me about" message="Small options follow the field.">
      <ds-checkbox name="topics3" value="orders" label="Orders"></ds-checkbox>
      <ds-checkbox name="topics3" value="offers" label="Offers"></ds-checkbox>
    </ds-field>
  </div>`,
};

const STATES: ReadonlyArray<{ name: string; args: Partial<Args>; disabled?: boolean }> = [
  { name: 'default', args: {} },
  { name: 'required', args: { required: true } },
  { name: 'error', args: { invalid: true, message: 'Choose a country' } },
  { name: 'without message', args: { showMessage: false } },
  { name: 'disabled control', args: {}, disabled: true },
];
const caption = 'font: 12px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-subtle);';

/**
 * Every size × state in the active theme, each cell captioned with its state. The cells sit in a grid that fills the row
 * (240 px at the narrowest), so the five states share a row at desktop width and wrap evenly, not one alone, on a
 * tablet.
 */
export const Overview: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 32px;">
      ${(['sm', 'md', 'lg'] as const).map(
        (size) => html`
          <section>
            <div style="${caption} margin-bottom: 12px;">${size}</div>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 24px 24px; align-items: stretch;">
              ${STATES.map(
                (s) => html`<figure style="margin: 0; min-width: 0; display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: 1fr auto; gap: 8px;">
                  ${field({ size, ...s.args }, s.disabled ? { disabled: true, value: 'br' } : {})}
                  <figcaption style="${caption}">${s.name}</figcaption>
                </figure>`,
              )}
            </div>
          </section>
        `,
      )}
    </div>
  `,
};
