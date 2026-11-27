import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, type CSSResult, type TemplateResult } from 'lit';
import { ref } from 'lit/directives/ref.js';
import '@kindling-ds/core';
import type { DsTextarea } from '@kindling-ds/core';

/**
 * Story order and naming come from textarea.spec.json storyPlan (03 §3, N10–N13): Docs (auto), Playground first, one
 * story per size, one per state, compositions, Overview last.
 *
 * Hover and Focus cannot be reached by a static render, so `forceState` clones the component's own `:hover` /
 * `:focus-visible` rules onto a `[data-force]` attribute on the native textarea. It reads the shipped stylesheet rather
 * than restating any token, so a story can never drift from the component. Nothing is added to the component for this
 * (textarea.spec.json: State is documentation, not a prop).
 *
 * Every story names its control through the `ariaLabel` property, never an `aria-label` attribute on the host and never
 * a `<label for>`: either one also names the host, which the browser exposes as a second named node beside the native
 * textarea. The placeholder is not an accessible name (a11y.accessibleName), and in a product ds-field supplies the name.
 */
const PSEUDO = { hover: ':hover', focus: ':focus-visible' } as const;
type ForcedState = keyof typeof PSEUDO;

const forcedSheets = new Map<ForcedState, CSSStyleSheet>();

function forcedSheet(state: ForcedState, ctor: typeof DsTextarea): CSSStyleSheet {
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
  const textarea = el as DsTextarea;
  await textarea.updateComplete;
  const root = textarea.shadowRoot;
  if (!root) return;
  const sheet = forcedSheet(state, textarea.constructor as typeof DsTextarea);
  if (!root.adoptedStyleSheets.includes(sheet)) root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
  root.querySelector('textarea')?.setAttribute('data-force', state);
}

type Args = {
  placeholder: string;
  size: string;
  value: string;
  rows: number;
  maxlength: number | undefined;
  minlength: number | undefined;
  disabled: boolean;
  readonly: boolean;
  invalid: boolean;
  required: boolean;
  name: string;
  autocomplete: string;
  forceState?: ForcedState;
};

const NOTE = 'Leave it at the front desk if nobody answers.';

/** The control at the width a form field gives it (`width`, 320 px unless a story sizes its own cell): a textarea fills its container and has no width of its own. */
const textarea = (args: Partial<Args>, name = 'Delivery notes', width = '320px'): TemplateResult => html`<div style="width: ${width}; max-width: 100%;">
  <ds-textarea
    .ariaLabel=${name}
    size=${args.size ?? 'md'}
    placeholder=${args.placeholder ?? 'Leave it at the front desk…'}
    value=${args.value ?? ''}
    name=${args.name ?? ''}
    autocomplete=${args.autocomplete ?? ''}
    .rows=${args.rows ?? 3}
    .maxlength=${args.maxlength ?? null}
    .minlength=${args.minlength ?? null}
    ?disabled=${args.disabled}
    ?readonly=${args.readonly}
    ?invalid=${args.invalid}
    ?required=${args.required}
    ${ref((el) => void applyForcedState(el, args.forceState))}
  ></ds-textarea>
</div>`;

const meta: Meta<Args> = {
  // Storybook title = atomic layer + component (03 §3): textarea.spec.json layer = "atom".
  title: 'Atoms/Textarea',
  component: 'ds-textarea',
  argTypes: {
    placeholder: { control: 'text', description: 'Example answer or its shape, shown while the field is empty. Not the accessible name.' },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    value: { control: 'text', description: 'The current text.' },
    rows: { control: { type: 'number', min: 1, max: 12 }, description: 'The resting height in lines. It does not auto-grow.' },
    maxlength: { control: 'number', description: "The limit ds-field's counter reads. Typing past it is allowed; the field then shows an error." },
    minlength: { control: 'number', description: 'The native minimum length.' },
    disabled: { control: 'boolean', description: 'Renders `aria-disabled`, never the `disabled` attribute on the control; keeps keyboard focus (R8).' },
    readonly: { control: 'boolean', description: 'Native `readonly`: focusable, selectable and scrollable, not editable.' },
    invalid: { control: 'boolean', description: 'Draws the error border and sets `aria-invalid`. Set by ds-field.' },
    required: { control: 'boolean' },
    name: { control: 'text', description: 'Form field name.' },
    autocomplete: { control: 'text', description: 'Passed to the native textarea (WCAG 1.3.5).' },
    forceState: { table: { disable: true } },
  },
  args: {
    placeholder: 'Leave it at the front desk…',
    size: 'md',
    value: '',
    rows: 3,
    maxlength: undefined,
    minlength: undefined,
    disabled: false,
    readonly: false,
    invalid: false,
    required: false,
    name: '',
    autocomplete: '',
  },
  parameters: {
    docs: {
      description: {
        component:
          'A styled native multi-line text input. Renders the control only: label, helper text, error message, required ' +
          'marker and character counter belong to ds-field. Generated from textarea.spec.json (0.2.0) · Figma 303:2284.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<Args>;

/** Playground shows a visible caption beside a control named through the same words; in a product ds-field does both. */
export const Playground: Story = {
  render: (args) => html`<div style="width: 320px; max-width: 100%; display: grid; gap: 6px;">
    <span style="font: 14px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-default);">Delivery notes</span>
    <ds-textarea
      .ariaLabel=${'Delivery notes'}
      size=${args.size}
      placeholder=${args.placeholder}
      value=${args.value}
      name=${args.name}
      autocomplete=${args.autocomplete}
      .rows=${args.rows}
      .maxlength=${args.maxlength ?? null}
      .minlength=${args.minlength ?? null}
      ?disabled=${args.disabled}
      ?readonly=${args.readonly}
      ?invalid=${args.invalid}
      ?required=${args.required}
    ></ds-textarea>
  </div>`,
};

export const Small: Story = { args: { size: 'sm' }, render: (args) => textarea(args) };
export const Medium: Story = { args: { size: 'md' }, render: (args) => textarea(args) };
export const Large: Story = { args: { size: 'lg' }, render: (args) => textarea(args) };

export const Hover: Story = { args: { forceState: 'hover' }, render: (args) => textarea(args) };
export const Focus: Story = {
  args: { forceState: 'focus' },
  // Room for the ring: it is drawn outside the control.
  render: (args) => html`<div style="padding: 12px;">${textarea(args)}</div>`,
};
export const Filled: Story = { args: { value: NOTE }, render: (args) => textarea(args) };
export const Disabled: Story = { args: { disabled: true, value: NOTE }, render: (args) => textarea(args) };
export const ReadOnly: Story = { name: 'Read Only', args: { readonly: true, value: NOTE }, render: (args) => textarea(args) };
export const Error: Story = { args: { invalid: true }, render: (args) => textarea(args) };

const ROWS = [2, 3, 5, 8];
/** Height comes from `rows`, not from `size`: the same three lines at every size, and a taller answer for a longer note. */
export const Rows: Story = {
  render: (args) => html`<div style="display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-start;">
    ${ROWS.map(
      (rows) => html`<figure style="margin: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; width: 240px; max-width: 100%;">
        ${textarea({ ...args, rows }, `Delivery notes, ${rows} rows`, '100%')}
        <figcaption style="font: 12px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-subtle);">rows = ${rows}</figcaption>
      </figure>`,
    )}
  </div>`,
};

/** The control as a product uses it: ds-field names it, describes it and owns the error. */
export const InAField: Story = {
  name: 'In A Field',
  render: () => html`<div style="width: 320px; max-width: 100%; display: grid; gap: 24px;">
    <ds-field label="Delivery notes" message="Anything the courier should know.">
      <ds-textarea placeholder="Leave it at the front desk…"></ds-textarea>
    </ds-field>
    <ds-field label="Where to leave it" required invalid message="Tell the courier where to leave it.">
      <ds-textarea placeholder="Leave it at the front desk…"></ds-textarea>
    </ds-field>
  </div>`,
};

const LONG =
  'Leave it at the front desk if nobody answers, ring twice and wait by the side door. Gate code 4521. The dog is friendly.';
/** The field's character counter: it reads the textarea's `maxlength`, and typing past the limit is allowed. */
export const WithCounter: Story = {
  name: 'With Counter',
  render: () => html`<div style="width: 320px; max-width: 100%; display: grid; gap: 24px;">
    <ds-field label="Delivery notes" message="Anything the courier should know." counter>
      <ds-textarea .maxlength=${200} value=${NOTE} placeholder="Leave it at the front desk…"></ds-textarea>
    </ds-field>
    <ds-field label="Gate and directions" message="Anything the courier should know." counter>
      <ds-textarea .maxlength=${60} value=${LONG} placeholder="Leave it at the front desk…"></ds-textarea>
    </ds-field>
  </div>`,
};

const STATES: ReadonlyArray<{ name: string; args: Partial<Args> }> = [
  { name: 'default', args: {} },
  { name: 'default · has value', args: { value: NOTE } },
  { name: 'hover', args: { forceState: 'hover' } },
  { name: 'hover · has value', args: { forceState: 'hover', value: NOTE } },
  { name: 'focus', args: { forceState: 'focus' } },
  { name: 'focus · has value', args: { forceState: 'focus', value: NOTE } },
  { name: 'error', args: { invalid: true } },
  { name: 'error · has value', args: { invalid: true, value: NOTE } },
  { name: 'disabled', args: { disabled: true } },
  { name: 'disabled · has value', args: { disabled: true, value: NOTE } },
  { name: 'read-only', args: { readonly: true, value: NOTE } },
];
const caption = 'font: 12px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-subtle);';

/** Every size × state × has-value cell of the Figma matrix in the active theme (11 a size, 33 in all), each captioned. */
export const Overview: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 32px;">
      ${(['sm', 'md', 'lg'] as const).map(
        (size) => html`
          <section>
            <div style="${caption} margin-bottom: 12px;">${size}</div>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 24px; align-items: stretch; padding: 12px;">
              ${STATES.map(
                (s) => html`<figure style="margin: 0; min-width: 0; display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: 1fr auto; gap: 8px;">
                  <div>${textarea({ size, placeholder: 'Placeholder', ...s.args }, `Delivery notes, ${size} ${s.name}`)}</div>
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
