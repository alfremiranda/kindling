import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, type CSSResult, type TemplateResult } from 'lit';
import { ref } from 'lit/directives/ref.js';
import '@kindling-ds/core';
import type { DsInput } from '@kindling-ds/core';

/**
 * Story order and naming come from input.spec.json storyPlan (03 §3, N10–N13): Docs (auto), Playground first, one
 * story per size, one per state, compositions, Overview last.
 *
 * Hover and Focus cannot be reached by a static render, so `forceState` clones the component's own `:hover` /
 * `:focus-visible` rules onto a `[data-force]` attribute (on the box for hover, on the native input for focus). It reads
 * the shipped stylesheet rather than restating any token, so a story can never drift from the component. Nothing is
 * added to the component for this (input.spec.json: State is documentation, not a prop).
 *
 * Every story names its control through the `ariaLabel` property, never an `aria-label` attribute on the host and never
 * a `<label for>`: either one also names the host, which the browser exposes as a second named node beside the native
 * input (checked in Chromium). The placeholder is not an accessible name (a11y.accessibleName), and in a product
 * ds-field supplies the name.
 */
const PSEUDO = { hover: ':hover', focus: ':focus-visible' } as const;
type ForcedState = keyof typeof PSEUDO;

const forcedSheets = new Map<ForcedState, CSSStyleSheet>();

function forcedSheet(state: ForcedState, ctor: typeof DsInput): CSSStyleSheet {
  let sheet = forcedSheets.get(state);
  if (sheet) return sheet;
  const rules: string[] = [];
  const styles = [ctor.styles].flat(Infinity) as CSSResult[];
  for (const style of styles) {
    const probe = new CSSStyleSheet();
    probe.replaceSync(style.cssText);
    for (const rule of Array.from(probe.cssRules)) {
      if (rule instanceof CSSStyleRule && rule.selectorText.includes(PSEUDO[state])) {
        rules.push(rule.cssText.split(PSEUDO[state]).join(`[data-force='${state}']`));
      }
    }
  }
  sheet = new CSSStyleSheet();
  sheet.replaceSync(rules.join('\n'));
  forcedSheets.set(state, sheet);
  return sheet;
}

async function applyForcedState(el: Element | undefined, state: ForcedState | undefined): Promise<void> {
  if (!el || !state) return;
  const input = el as DsInput;
  await input.updateComplete;
  const root = input.shadowRoot;
  if (!root) return;
  const sheet = forcedSheet(state, input.constructor as typeof DsInput);
  if (!root.adoptedStyleSheets.includes(sheet)) root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
  // hover is a rule on the box; focus is a rule on the native input (the box reads it through :has())
  const target = state === 'hover' ? root.querySelector('.root') : root.querySelector('input');
  target?.setAttribute('data-force', state);
}

type Args = {
  placeholder: string;
  size: string;
  value: string;
  type: string;
  disabled: boolean;
  readonly: boolean;
  invalid: boolean;
  required: boolean;
  leadingIcon: boolean;
  clearable: boolean;
  name: string;
  autocomplete: string;
  maxlength: number | undefined;
  minlength: number | undefined;
  pattern: string;
  inputmode: string;
  min: string;
  max: string;
  step: string;
  forceState?: ForcedState;
};

/** The control at the width a form field gives it: an input fills its container and has no width of its own. */
const input = (args: Partial<Args>, name = 'Email'): TemplateResult => html`<div style="width: 240px; max-width: 100%;">
  <ds-input
    .ariaLabel=${name}
    size=${args.size ?? 'md'}
    type=${args.type ?? 'text'}
    placeholder=${args.placeholder ?? 'ana@company.com'}
    value=${args.value ?? ''}
    name=${args.name ?? ''}
    autocomplete=${args.autocomplete ?? ''}
    .clearable=${args.clearable ?? true}
    ?disabled=${args.disabled}
    ?readonly=${args.readonly}
    ?invalid=${args.invalid}
    ?required=${args.required}
    ?leading-icon=${args.leadingIcon}
    ${ref((el) => void applyForcedState(el, args.forceState))}
  >
    ${args.leadingIcon ? html`<ds-icon slot="leading" name="search"></ds-icon>` : ''}
  </ds-input>
</div>`;

const meta: Meta<Args> = {
  // Storybook title = atomic layer + component (03 §3): input.spec.json layer = "atom".
  title: 'Atoms/Input',
  component: 'ds-input',
  argTypes: {
    placeholder: { control: 'text', description: 'Example or format, shown while the field is empty. Not the accessible name.' },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    value: { control: 'text', description: 'The current text.' },
    type: { control: 'select', options: ['text', 'email', 'tel', 'url', 'search', 'password', 'number'], description: 'Sets the mobile keyboard and autofill.' },
    disabled: { control: 'boolean', description: 'Renders `aria-disabled`, never the `disabled` attribute on the control; keeps keyboard focus (R8).' },
    readonly: { control: 'boolean', description: 'Native `readonly`: focusable and selectable, not editable.' },
    invalid: { control: 'boolean', description: 'Draws the error border and sets `aria-invalid`. Set by ds-field.' },
    required: { control: 'boolean' },
    leadingIcon: { control: 'boolean', description: 'Shows the leading slot.' },
    clearable: { control: 'boolean', description: 'The clear button shows only while there is a value and the field is neither disabled nor read-only.' },
    name: { control: 'text', description: 'Form field name.' },
    autocomplete: { control: 'text', description: 'Passed to the native input (WCAG 1.3.5).' },
    maxlength: { control: 'number', description: "The limit ds-field's counter reads. Typing past it is allowed; the field then shows an error." },
    minlength: { control: 'number', description: 'The native minimum length (a native error once typed).' },
    pattern: { control: 'text', description: 'The native pattern the text must match.' },
    inputmode: { control: 'select', options: ['', 'none', 'text', 'decimal', 'numeric', 'tel', 'search', 'email', 'url'], description: 'The on-screen keyboard, when `type` does not already choose it.' },
    min: { control: 'text', description: '`type="number"` only.' },
    max: { control: 'text', description: '`type="number"` only.' },
    step: { control: 'text', description: '`type="number"` only: a number or `any`.' },
    forceState: { table: { disable: true } },
  },
  args: {
    placeholder: 'ana@company.com',
    size: 'md',
    value: '',
    type: 'text',
    disabled: false,
    readonly: false,
    invalid: false,
    required: false,
    leadingIcon: false,
    clearable: true,
    name: '',
    autocomplete: '',
    maxlength: undefined,
    minlength: undefined,
    pattern: '',
    inputmode: '',
    min: '',
    max: '',
    step: '',
  },
  parameters: {
    docs: {
      description: {
        component:
          'A styled native text input. Renders the control only: label, helper text, error message and required marker ' +
          'belong to ds-field. Generated from input.spec.json (0.2.0) · Figma 294:1822.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<Args>;

/** Playground shows a visible caption beside a control named through the same words; in a product ds-field does both. */
export const Playground: Story = {
  render: (args) => html`<div style="width: 240px; max-width: 100%; display: grid; gap: 6px;">
    <span style="font: 14px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-default);">Email</span>
    <ds-input
      .ariaLabel=${'Email'}
      size=${args.size}
      type=${args.type}
      placeholder=${args.placeholder}
      value=${args.value}
      name=${args.name}
      autocomplete=${args.autocomplete}
      .maxlength=${args.maxlength ?? null}
      .minlength=${args.minlength ?? null}
      pattern=${args.pattern}
      .inputmode=${args.inputmode || null}
      min=${args.min}
      max=${args.max}
      step=${args.step}
      .clearable=${args.clearable}
      ?disabled=${args.disabled}
      ?readonly=${args.readonly}
      ?invalid=${args.invalid}
      ?required=${args.required}
      ?leading-icon=${args.leadingIcon}
    >
      ${args.leadingIcon ? html`<ds-icon slot="leading" name="search"></ds-icon>` : ''}
    </ds-input>
  </div>`,
};

export const Small: Story = { args: { size: 'sm' }, render: (args) => input(args) };
export const Medium: Story = { args: { size: 'md' }, render: (args) => input(args) };
export const Large: Story = { args: { size: 'lg' }, render: (args) => input(args) };

export const Hover: Story = { args: { forceState: 'hover' }, render: (args) => input(args) };
export const Focus: Story = {
  args: { forceState: 'focus' },
  // Room for the ring: it is drawn outside the control.
  render: (args) => html`<div style="padding: 12px;">${input(args)}</div>`,
};
export const Filled: Story = { args: { value: 'ana@company.com' }, render: (args) => input(args) };
export const Disabled: Story = { args: { disabled: true, value: 'ana@company.com' }, render: (args) => input(args) };
export const ReadOnly: Story = { name: 'Read Only', args: { readonly: true, value: 'ana@company.com' }, render: (args) => input(args) };
export const Error: Story = { args: { invalid: true }, render: (args) => input(args) };

export const WithLeadingIcon: Story = {
  name: 'With Leading Icon',
  args: { leadingIcon: true },
  render: (args) => input(args),
};

const TYPES: ReadonlyArray<{ type: string; label: string; placeholder: string; autocomplete: string }> = [
  { type: 'text', label: 'Full name', placeholder: 'Ana Souza', autocomplete: 'name' },
  { type: 'email', label: 'Email', placeholder: 'ana@company.com', autocomplete: 'email' },
  { type: 'tel', label: 'Phone', placeholder: '+55 11 91234 5678', autocomplete: 'tel' },
  { type: 'url', label: 'Website', placeholder: 'https://company.com', autocomplete: 'url' },
  { type: 'search', label: 'Search', placeholder: 'Search articles', autocomplete: 'off' },
  { type: 'password', label: 'Password', placeholder: 'At least 8 characters', autocomplete: 'new-password' },
  { type: 'number', label: 'Quantity', placeholder: '1', autocomplete: 'off' },
];

/** Each `type` sets the mobile keyboard and what autofill offers; `autocomplete` names the purpose (WCAG 1.3.5). */
export const Types: Story = {
  render: (args) => html`<div style="display: grid; gap: 16px; width: 240px; max-width: 100%;">
    ${TYPES.map((t) => input({ ...args, type: t.type, placeholder: t.placeholder, autocomplete: t.autocomplete }, t.label))}
  </div>`,
};

/** The control as a product uses it: ds-field names it, describes it and owns the error. */
export const InAField: Story = {
  name: 'In A Field',
  render: () => html`<div style="width: 240px; max-width: 100%; display: grid; gap: 24px;">
    <ds-field label="Email" message="We only use it to send the receipt.">
      <ds-input type="email" placeholder="ana@company.com" autocomplete="email"></ds-input>
    </ds-field>
    <ds-field label="Email" required invalid message="Enter an email like ana@company.com.">
      <ds-input type="email" value="ana@company" autocomplete="email"></ds-input>
    </ds-field>
  </div>`,
};

const V = { value: 'ana@company.com' };
/** The Figma matrix: every state with and without a value (Has value), read-only only with one: 11 cells a size, 33 in all. */
const STATES: ReadonlyArray<{ name: string; args: Partial<Args> }> = [
  { name: 'default', args: {} },
  { name: 'default · has value', args: V },
  { name: 'hover', args: { forceState: 'hover' } },
  { name: 'hover · has value', args: { forceState: 'hover', ...V } },
  { name: 'focus', args: { forceState: 'focus' } },
  { name: 'focus · has value', args: { forceState: 'focus', ...V } },
  { name: 'error', args: { invalid: true } },
  { name: 'error · has value', args: { invalid: true, ...V } },
  { name: 'disabled', args: { disabled: true } },
  { name: 'disabled · has value', args: { disabled: true, ...V } },
  { name: 'read-only', args: { readonly: true, ...V } },
];
const caption = 'font: 12px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-subtle);';

/** Every size × state × has-value cell of the Figma matrix in the active theme, each captioned. */
export const Overview: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 32px;">
      ${(['sm', 'md', 'lg'] as const).map(
        (size) => html`
          <section>
            <div style="${caption} margin-bottom: 12px;">${size}</div>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 24px; align-items: start; padding: 12px;">
              ${STATES.map(
                (s) => html`<figure style="margin: 0; min-width: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; align-content: start;">
                  ${input({ size, placeholder: 'Placeholder', ...s.args }, `Email, ${size} ${s.name}`)}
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
