import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, type CSSResult, type TemplateResult } from 'lit';
import { ref } from 'lit/directives/ref.js';
import '@kindling-ds/core';
import type { DsSelect } from '@kindling-ds/core';

/**
 * Story order and naming come from select.spec.json storyPlan (03 §3, N10–N13): Docs (auto), Playground
 * first, one story per size, one per state, a composition, Overview last.
 *
 * Hover and Focus cannot be reached by a static render, so `forceState` clones the component's own `:hover` /
 * `:focus-visible` rules onto a `[data-force]` attribute of the inner select. It reads the shipped stylesheet
 * rather than restating any token, so a story can never drift from the component. Nothing is added to the
 * component for this (select.spec.json: State is documentation, not a prop).
 *
 * Every story names its control through the `ariaLabel` property, never an `aria-label` attribute on the host and never a
 * `<label for>`: either one also names the host, which the browser exposes as a second named node beside the native
 * select (checked in Chromium). The placeholder is not an accessible name (a11y.accessibleName), and in a product
 * ds-field supplies the name.
 */
const PSEUDO = { hover: ':hover', focus: ':focus-visible' } as const;
type ForcedState = keyof typeof PSEUDO;

const forcedSheets = new Map<ForcedState, CSSStyleSheet>();

function forcedSheet(state: ForcedState, ctor: typeof DsSelect): CSSStyleSheet {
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
  const select = el as DsSelect;
  await select.updateComplete;
  const root = select.shadowRoot;
  const inner = root?.querySelector('select');
  if (!root || !inner) return;
  const sheet = forcedSheet(state, select.constructor as typeof DsSelect);
  if (!root.adoptedStyleSheets.includes(sheet)) root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
  inner.setAttribute('data-force', state);
}

type Args = {
  label: string;
  size: string;
  value: string;
  disabled: boolean;
  invalid: boolean;
  required: boolean;
  name: string;
  forceState?: ForcedState;
};

const COUNTRIES = [
  ['ar', 'Argentina'],
  ['br', 'Brazil'],
  ['ca', 'Canada'],
  ['mx', 'Mexico'],
  ['us', 'United States'],
];

/** The control at the width a form field gives it: a select fills its container and has no width of its own. */
const select = (args: Partial<Args>, name = 'Country'): TemplateResult => html`<div style="width: 240px; max-width: 100%;">
  <ds-select
    .ariaLabel=${name}
    size=${args.size ?? 'md'}
    label=${args.label ?? 'Choose a country'}
    value=${args.value ?? ''}
    name=${args.name ?? ''}
    ?disabled=${args.disabled}
    ?invalid=${args.invalid}
    ?required=${args.required}
    ${ref((el) => void applyForcedState(el, args.forceState))}
  >
    ${COUNTRIES.map(([value, text]) => html`<option value=${value}>${text}</option>`)}
  </ds-select>
</div>`;

const meta: Meta<Args> = {
  // Storybook title = atomic layer + component (03 §3): select.spec.json layer = "atom".
  title: 'Atoms/Select',
  component: 'ds-select',
  argTypes: {
    label: { control: 'text', description: 'Placeholder text, shown until a value is chosen. Not the accessible name.' },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    value: { control: 'select', options: ['', ...COUNTRIES.map(([v]) => v)], description: 'The selected option\'s value. Empty shows the placeholder.' },
    disabled: { control: 'boolean', description: 'Renders `aria-disabled`, never the `disabled` attribute on the control; keeps keyboard focus (R8).' },
    invalid: { control: 'boolean', description: 'Draws the error border and sets `aria-invalid`. Set by ds-field.' },
    required: { control: 'boolean' },
    name: { control: 'text', description: 'Form field name.' },
    forceState: { table: { disable: true } },
  },
  args: {
    label: 'Choose a country',
    size: 'md',
    value: '',
    disabled: false,
    invalid: false,
    required: false,
    name: '',
  },
  parameters: {
    docs: {
      description: {
        component:
          'A styled native select. Renders the control only: label, helper text, error message and required marker ' +
          'belong to ds-field. Generated from select.spec.json (0.2.0) · Figma 214:1255.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<Args>;

/** Playground names its control with a real `<label for>`, the association ds-field will make. */
export const Playground: Story = {
  render: (args) => html`<div style="width: 240px; max-width: 100%; display: grid; gap: 6px;">
    <span style="font: 14px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-default);">Country</span>
    <ds-select
      .ariaLabel=${'Country'}
      size=${args.size}
      label=${args.label}
      value=${args.value}
      name=${args.name}
      ?disabled=${args.disabled}
      ?invalid=${args.invalid}
      ?required=${args.required}
    >
      ${COUNTRIES.map(([value, text]) => html`<option value=${value}>${text}</option>`)}
    </ds-select>
  </div>`,
};

export const Small: Story = { args: { size: 'sm' }, render: (args) => select(args) };
export const Medium: Story = { args: { size: 'md' }, render: (args) => select(args) };
export const Large: Story = { args: { size: 'lg' }, render: (args) => select(args) };

export const Hover: Story = { args: { forceState: 'hover' }, render: (args) => select(args) };
export const Focus: Story = {
  args: { forceState: 'focus' },
  // Room for the ring: it is drawn outside the control.
  render: (args) => html`<div style="padding: 12px;">${select(args)}</div>`,
};
export const Filled: Story = { args: { value: 'br' }, render: (args) => select(args) };
export const Disabled: Story = { args: { disabled: true, value: 'br' }, render: (args) => select(args) };
export const Error: Story = { args: { invalid: true }, render: (args) => select(args) };

export const WithOptionGroups: Story = {
  name: 'With Option Groups',
  render: (args) => html`<div style="width: 240px; max-width: 100%;">
    <ds-select .ariaLabel=${'City'} size=${args.size} label="Choose a city" value=${args.value}>
      <optgroup label="Argentina">
        <option value="bue">Buenos Aires</option>
        <option value="cor">Córdoba</option>
      </optgroup>
      <optgroup label="Brazil">
        <option value="sao">São Paulo</option>
        <option value="rio">Rio de Janeiro</option>
      </optgroup>
    </ds-select>
  </div>`,
};

const V = { value: 'br' };
/** The Figma matrix: every state with and without a chosen value (Has value): 10 cells a size, 30 in all. */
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
                  ${select({ size, ...s.args }, `Country, ${size} ${s.name}`)}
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
