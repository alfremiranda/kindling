import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, type CSSResult, type TemplateResult } from 'lit';
import { ref } from 'lit/directives/ref.js';
import '@kindling-ds/core';
import type { DsRadio } from '@kindling-ds/core';

/**
 * Story order and naming come from radio.spec.json storyPlan (03 §3, N10–N13): Docs (auto), Playground first, one story per
 * size, one per state, compositions, Overview last.
 *
 * Hover and Focus cannot be reached by a static render, so `forceState` clones the component's own `:hover` /
 * `:focus-visible` rules onto a `[data-force]` attribute (on the row for hover, on the native input for focus). It reads the
 * shipped stylesheet rather than restating any token, so a story can never drift from the component. Nothing is added to the
 * component for this (radio.spec.json: State is documentation, not a prop).
 */
const PSEUDO = { hover: ':hover', focus: ':focus-visible' } as const;
type ForcedState = keyof typeof PSEUDO;

const forcedSheets = new Map<ForcedState, CSSStyleSheet>();

function forcedSheet(state: ForcedState, ctor: typeof DsRadio): CSSStyleSheet {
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
  const radio = el as DsRadio;
  await radio.updateComplete;
  const root = radio.shadowRoot;
  if (!root) return;
  const sheet = forcedSheet(state, radio.constructor as typeof DsRadio);
  if (!root.adoptedStyleSheets.includes(sheet)) root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
  // Hover is a state of the row; focus is a state of the native input.
  root.querySelector(state === 'hover' ? 'label.root' : 'input')?.setAttribute('data-force', state);
}

type Args = {
  size: string;
  label: string;
  description: string;
  checked: boolean;
  disabled: boolean;
  invalid: boolean;
  name: string;
  value: string;
  forceState?: ForcedState;
};

const LABEL = 'Standard · 5–7 days';
const DESCRIPTION = 'Free on orders over $50.';

/** One radio as the matrix draws it. */
const radio = (args: Partial<Args>): TemplateResult => html`<ds-radio
  size=${args.size ?? 'md'}
  label=${args.label ?? LABEL}
  description=${args.description ?? ''}
  name=${args.name ?? ''}
  value=${args.value ?? ''}
  .checked=${args.checked ?? false}
  ?disabled=${args.disabled}
  ?invalid=${args.invalid}
  ${ref((el) => void applyForcedState(el, args.forceState))}
></ds-radio>`;

const meta: Meta<Args> = {
  // Storybook title = atomic layer + component (03 §3): radio.spec.json layer = "atom".
  title: 'Atoms/Radio',
  component: 'ds-radio',
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    label: { control: 'text', description: 'The visible label, when no text is slotted. Parallel to the other options and short.' },
    description: { control: 'text', description: "Secondary text, wired as the control's accessible description." },
    checked: { control: 'boolean' },
    disabled: { control: 'boolean', description: 'Renders `aria-disabled`, never the `disabled` attribute on the control; skipped by the arrow keys (R8).' },
    invalid: { control: 'boolean', description: 'Draws the error border while unchecked and sets `aria-invalid`. Set on every radio of the set by ds-field.' },
    name: { control: 'text', description: 'Shared by the set. ds-field group mode gives one to a set that has none.' },
    value: { control: 'text', description: 'What a checked radio submits under `name`.' },
    forceState: { table: { disable: true } },
  },
  args: { size: 'md', label: LABEL, description: '', checked: false, disabled: false, invalid: false, name: '', value: 'on' },
  parameters: {
    docs: {
      description: {
        component:
          'One option of a set: a native radio under a drawn circle, inside a label whose whole row is the hit area. The component ' +
          'groups radios of one name itself. Generated from radio.spec.json (0.2.0) · Figma 327:3663.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = { render: (args) => radio(args) };

export const Small: Story = { args: { size: 'sm' }, render: (args) => radio(args) };
export const Medium: Story = { args: { size: 'md' }, render: (args) => radio(args) };

export const Checked: Story = { args: { checked: true }, render: (args) => radio(args) };
export const Hover: Story = { args: { forceState: 'hover' }, render: (args) => html`<div style="padding: 12px;">${radio(args)}</div>` };
export const Focus: Story = {
  args: { forceState: 'focus' },
  // Room for the ring: it is drawn outside the circle.
  render: (args) => html`<div style="padding: 12px;">${radio(args)}</div>`,
};
export const Disabled: Story = { args: { disabled: true, checked: true }, render: (args) => radio(args) };
export const Error: Story = { args: { invalid: true }, render: (args) => radio(args) };

export const WithDescription: Story = { name: 'With Description', args: { description: DESCRIPTION }, render: (args) => radio(args) };

/** A long label wraps beside the circle; the circle stays on line one. */
export const LongLabel: Story = {
  name: 'Long Label',
  render: () => html`<div style="width: 280px; max-width: 100%; display: grid; gap: 16px;">
    ${radio({ label: 'Standard delivery to the address on the order, between five and seven working days, left with a neighbour if nobody is in', description: DESCRIPTION })}
    ${radio({ size: 'sm', label: 'Thisisaverylongunbrokenwordthatmustwrapinsteadofpushingthepagesideways' })}
  </div>`,
};

/** A set is a ds-field with `group`: a fieldset with the field's label as its legend, one message, one shared name, one tab stop. */
export const InAGroup: Story = {
  name: 'In A Group',
  render: () => html`<div style="width: 320px; max-width: 100%; display: grid; gap: 32px;">
    <ds-field group label="Delivery speed" message="You can change this until it ships.">
      <ds-radio label="Standard · 5–7 days" value="standard" description="Free on orders over $50." checked></ds-radio>
      <ds-radio label="Express · 2 days" value="express"></ds-radio>
      <ds-radio label="Pickup · today" value="pickup" disabled></ds-radio>
    </ds-field>
    <ds-field group required invalid label="Delivery speed" message="Choose one.">
      <ds-radio label="Standard · 5–7 days" value="standard"></ds-radio>
      <ds-radio label="Express · 2 days" value="express"></ds-radio>
    </ds-field>
    <ds-field group size="sm" label="Gift wrap" message="Small options follow the field.">
      <ds-radio label="None" value="none" checked></ds-radio>
      <ds-radio label="Paper" value="paper"></ds-radio>
    </ds-field>
  </div>`,
};

/** In a form: the checked radio submits name=value, an unchecked or disabled one nothing; reset goes back to the attributes. */
export const InAForm: Story = {
  name: 'In A Form',
  render: () => html`<form style="display: grid; gap: 12px; width: 320px; max-width: 100%;" @submit=${(e: Event) => e.preventDefault()}>
    <ds-field group required label="Delivery speed" message="Choose one.">
      <ds-radio name="speed" value="standard" label="Standard · 5–7 days"></ds-radio>
      <ds-radio name="speed" value="express" label="Express · 2 days"></ds-radio>
    </ds-field>
    <div style="display: flex; gap: 8px;">
      <ds-button type="submit" size="sm">Save</ds-button>
      <ds-button type="reset" size="sm" variant="ghost">Reset</ds-button>
    </div>
  </form>`,
};

const STATES: ReadonlyArray<{ name: string; args: Partial<Args> }> = [
  { name: 'default', args: {} },
  { name: 'hover', args: { forceState: 'hover' } },
  { name: 'focus', args: { forceState: 'focus' } },
  { name: 'disabled', args: { disabled: true } },
  { name: 'error', args: { invalid: true } },
];
const CHECKED: ReadonlyArray<{ name: string; args: Partial<Args> }> = [
  { name: 'unchecked', args: {} },
  { name: 'checked', args: { checked: true } },
];
const caption = 'font: 12px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-subtle);';

/** Every size × checked × state cell of the Figma matrix in the active theme (10 a size, 20 in all), each captioned. */
export const Overview: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 32px;">
      ${(['sm', 'md'] as const).map(
        (size) => html`
          <section>
            <div style="${caption} margin-bottom: 12px;">${size}</div>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 24px; align-items: stretch; padding: 12px;">
              ${CHECKED.flatMap((c) =>
                STATES.map(
                  (s) => html`<figure style="margin: 0; min-width: 0; display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: 1fr auto; gap: 8px;">
                    <div>${radio({ size, ...c.args, ...s.args })}</div>
                    <figcaption style="${caption}">${c.name} · ${s.name}</figcaption>
                  </figure>`,
                ),
              )}
            </div>
          </section>
        `,
      )}
    </div>
  `,
};
