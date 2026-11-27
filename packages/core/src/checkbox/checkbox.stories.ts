import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, type CSSResult, type TemplateResult } from 'lit';
import { ref } from 'lit/directives/ref.js';
import '@kindling-ds/core';
import type { DsCheckbox } from '@kindling-ds/core';

/**
 * Story order and naming come from checkbox.spec.json storyPlan (03 §3, N10–N13): Docs (auto), Playground first, one
 * story per size, one per state, compositions, Overview last.
 *
 * Hover and Focus cannot be reached by a static render, so `forceState` clones the component's own `:hover` /
 * `:focus-visible` rules onto a `[data-force]` attribute (on the row for hover, on the native input for focus). It reads
 * the shipped stylesheet rather than restating any token, so a story can never drift from the component. Nothing is added
 * to the component for this (checkbox.spec.json: State is documentation, not a prop).
 */
const PSEUDO = { hover: ':hover', focus: ':focus-visible' } as const;
type ForcedState = keyof typeof PSEUDO;

const forcedSheets = new Map<ForcedState, CSSStyleSheet>();

function forcedSheet(state: ForcedState, ctor: typeof DsCheckbox): CSSStyleSheet {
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
  const checkbox = el as DsCheckbox;
  await checkbox.updateComplete;
  const root = checkbox.shadowRoot;
  if (!root) return;
  const sheet = forcedSheet(state, checkbox.constructor as typeof DsCheckbox);
  if (!root.adoptedStyleSheets.includes(sheet)) root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
  // Hover is a state of the row; focus is a state of the native input.
  root.querySelector(state === 'hover' ? 'label.root' : 'input')?.setAttribute('data-force', state);
}

type Args = {
  size: string;
  label: string;
  description: string;
  checked: boolean;
  indeterminate: boolean;
  disabled: boolean;
  invalid: boolean;
  required: boolean;
  hideLabel: boolean;
  name: string;
  value: string;
  forceState?: ForcedState;
};

const LABEL = 'Email me about orders';
const DESCRIPTION = 'Shipping updates and receipts only.';

/** One checkbox as the matrix draws it. A hidden label is named through `aria-label`, as the component requires. */
const checkbox = (args: Partial<Args>, name = LABEL): TemplateResult => html`<ds-checkbox
  size=${args.size ?? 'md'}
  label=${args.label ?? LABEL}
  description=${args.description ?? ''}
  name=${args.name ?? ''}
  value=${args.value ?? 'on'}
  .checked=${args.checked ?? false}
  .indeterminate=${args.indeterminate ?? false}
  ?disabled=${args.disabled}
  ?invalid=${args.invalid}
  ?required=${args.required}
  ?hide-label=${args.hideLabel}
  .ariaLabel=${args.hideLabel ? name : null}
  ${ref((el) => void applyForcedState(el, args.forceState))}
></ds-checkbox>`;

const meta: Meta<Args> = {
  // Storybook title = atomic layer + component (03 §3): checkbox.spec.json layer = "atom".
  title: 'Atoms/Checkbox',
  component: 'ds-checkbox',
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    label: { control: 'text', description: 'The visible label, when no text is slotted. States what happens when checked, positively.' },
    description: { control: 'text', description: "Secondary text, wired as the control's accessible description." },
    checked: { control: 'boolean' },
    indeterminate: { control: 'boolean', description: 'Mixed. The next activation checks the box and clears this.' },
    disabled: { control: 'boolean', description: 'Renders `aria-disabled`, never the `disabled` attribute on the control; keeps keyboard focus (R8).' },
    invalid: { control: 'boolean', description: 'Draws the error border while unchecked and sets `aria-invalid`. Set by ds-field.' },
    required: { control: 'boolean', description: 'The form is invalid until the box is checked.' },
    hideLabel: { control: 'boolean', description: 'Removes the visible label; an `aria-label` must name the control then.' },
    name: { control: 'text', description: 'Form field name.' },
    value: { control: 'text', description: 'What a checked box submits under `name`.' },
    forceState: { table: { disable: true } },
  },
  args: { size: 'md', label: LABEL, description: '', checked: false, indeterminate: false, disabled: false, invalid: false, required: false, hideLabel: false, name: '', value: 'on' },
  parameters: {
    docs: {
      description: {
        component:
          'A native checkbox under a drawn box, inside a label whose whole row is the hit area. Checked, mixed, disabled and ' +
          'error states. Generated from checkbox.spec.json (0.2.0) · Figma 320:3003.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = { render: (args) => checkbox(args) };

export const Small: Story = { args: { size: 'sm' }, render: (args) => checkbox(args) };
export const Medium: Story = { args: { size: 'md' }, render: (args) => checkbox(args) };

export const Checked: Story = { args: { checked: true }, render: (args) => checkbox(args) };
export const Indeterminate: Story = { args: { indeterminate: true }, render: (args) => checkbox(args) };
export const Hover: Story = { args: { forceState: 'hover' }, render: (args) => html`<div style="padding: 12px;">${checkbox(args)}</div>` };
export const Focus: Story = {
  args: { forceState: 'focus' },
  // Room for the ring: it is drawn outside the box.
  render: (args) => html`<div style="padding: 12px;">${checkbox(args)}</div>`,
};
export const Disabled: Story = { args: { disabled: true, checked: true }, render: (args) => checkbox(args) };
export const Error: Story = { args: { invalid: true }, render: (args) => checkbox(args) };

export const WithDescription: Story = { name: 'With Description', args: { description: DESCRIPTION }, render: (args) => checkbox(args) };

/** A checkbox with no visible label (a table row selector): it keeps a 24 by 24 target and is named through `aria-label`. */
export const HiddenLabel: Story = {
  name: 'Hidden Label',
  args: { hideLabel: true },
  render: (args) => html`<div style="display: grid; gap: 4px;">${checkbox(args, 'Select row 3')}</div>`,
};

/** A long label wraps beside the box; the box stays on line one. */
export const LongLabel: Story = {
  name: 'Long Label',
  render: () => html`<div style="width: 280px; max-width: 100%; display: grid; gap: 16px;">
    ${checkbox({ label: 'I have read and agree to the terms of service and the privacy notice, and I understand that my order data is kept for seven years', description: DESCRIPTION })}
    ${checkbox({ size: 'sm', label: 'Thisisaverylongunbrokenwordthatmustwrapinsteadofpushingthepagesideways' })}
  </div>`,
};

/** In a form: a checked box submits name=value and an unchecked one submits nothing; reset goes back to the attributes. */
export const InAForm: Story = {
  name: 'In A Form',
  render: () => html`<form style="display: grid; gap: 12px; width: 320px; max-width: 100%;" @submit=${(e: Event) => e.preventDefault()}>
    <ds-checkbox name="news" value="yes" label="Email me about orders" checked></ds-checkbox>
    <ds-checkbox name="terms" value="agreed" label="I agree to the terms" required></ds-checkbox>
    <div style="display: flex; gap: 8px;">
      <ds-button type="submit" size="sm">Save</ds-button>
      <ds-button type="reset" size="sm" variant="ghost">Reset</ds-button>
    </div>
  </form>`,
};

/** A group is a ds-field with `group`: a fieldset with the field's label as its legend, one message, required means at least one. */
export const InAGroup: Story = {
  name: 'In A Group',
  render: () => html`<div style="width: 320px; max-width: 100%; display: grid; gap: 32px;">
    <ds-field group label="Notify me about" message="Pick at least one.">
      <ds-checkbox name="topics" value="orders" label="Orders"></ds-checkbox>
      <ds-checkbox name="topics" value="offers" label="Offers" checked></ds-checkbox>
      <ds-checkbox name="topics" value="news" label="Product news"></ds-checkbox>
    </ds-field>
    <ds-field group required invalid label="Notify me about" message="Choose at least one.">
      <ds-checkbox name="topics2" value="orders" label="Orders"></ds-checkbox>
      <ds-checkbox name="topics2" value="offers" label="Offers"></ds-checkbox>
    </ds-field>
  </div>`,
};

/** A parent that follows its children: mixed while some are checked, and one activation checks (or clears) them all. */
export const SelectAll: Story = {
  name: 'Select All',
  render: () => {
    const wire = (host: Element | undefined): void => {
      if (!host || (host as HTMLElement & { _wired?: boolean })._wired) return;
      (host as HTMLElement & { _wired?: boolean })._wired = true;
      const parent = host.querySelector<DsCheckbox>('[data-parent]')!;
      const children = Array.from(host.querySelectorAll<DsCheckbox>('[data-child]'));
      const sync = (): void => {
        const on = children.filter((c) => c.checked).length;
        parent.checked = on === children.length;
        parent.indeterminate = on > 0 && on < children.length;
      };
      host.addEventListener('ds-change', (event) => {
        const target = event.target as DsCheckbox;
        if (target === parent) for (const c of children) c.checked = parent.checked;
        sync();
      });
      sync();
    };
    return html`<div ${ref((el) => wire(el))} style="display: grid; gap: 8px; width: 320px; max-width: 100%;">
      <ds-checkbox data-parent label="Notify me about everything"></ds-checkbox>
      <div style="display: grid; gap: 8px; padding-inline-start: 28px;">
        <ds-checkbox data-child label="Orders" checked></ds-checkbox>
        <ds-checkbox data-child label="Offers"></ds-checkbox>
        <ds-checkbox data-child label="Product news"></ds-checkbox>
      </div>
    </div>`;
  },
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
  { name: 'mixed', args: { indeterminate: true } },
];
const caption = 'font: 12px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-subtle);';

/** Every size × checked × state cell of the Figma matrix in the active theme (15 a size, 30 in all), each captioned. */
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
                    <div>${checkbox({ size, ...c.args, ...s.args })}</div>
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
