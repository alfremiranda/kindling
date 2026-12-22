import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, type TemplateResult } from 'lit';
import '@kindling-ds/core';

/**
 * Story order and naming come from combobox.spec.json storyPlan (03 §3, N10–N13): Docs (auto), Playground first, the size, groups, a preselected
 * value, a disabled option, disabled, invalid, the forced-open state, a long list, RTL, a composition, Overview last. The combobox is the select-only
 * pattern: you cannot type to filter, only jump with type-ahead.
 */
type Args = { size: string; value: string; placeholder: string; label: string; disabled: boolean; invalid: boolean; open: boolean };

const fruit = html`<ds-listbox-option value="apple">Apple</ds-listbox-option>
  <ds-listbox-option value="banana">Banana</ds-listbox-option>
  <ds-listbox-option value="cherry" disabled>Cherry</ds-listbox-option>
  <ds-listbox-option value="date">Date</ds-listbox-option>
  <ds-listbox-option value="elder">Elderberry</ds-listbox-option>`;

const caption = 'font: 12px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-subtle);';
const room = (inner: TemplateResult, height = 300): TemplateResult => html`<div style="min-block-size:${height}px;max-inline-size:320px">${inner}</div>`;

const box = (a: Partial<Args> = {}, options: TemplateResult = fruit): TemplateResult =>
  html`<ds-combobox
    size=${a.size ?? 'md'}
    value=${a.value ?? ''}
    placeholder=${a.placeholder ?? 'Choose a fruit'}
    label=${a.label ?? 'Fruit'}
    ?disabled=${a.disabled ?? false}
    ?invalid=${a.invalid ?? false}
    ?open=${a.open ?? false}
    >${options}</ds-combobox
  >`;

const meta: Meta<Args> = {
  // Storybook title = atomic layer + component (03 §3): combobox.spec.json layer = "molecule".
  title: 'Molecules/Combobox',
  component: 'ds-combobox',
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'sm'], description: 'Trigger and row height.' },
    value: { control: 'text', description: "The selected option's value. Empty shows the placeholder." },
    placeholder: { control: 'text', description: 'Text shown until an option is chosen.' },
    label: { control: 'text', description: 'Accessible name when no ds-field label is wired.' },
    disabled: { control: 'boolean', description: 'aria-disabled; stays focusable and does not open.' },
    invalid: { control: 'boolean', description: 'Error state; pair it with a message in ds-field.' },
    open: { control: 'boolean', description: 'Shows the popup from code.' },
  },
  args: { size: 'md', value: '', placeholder: 'Choose a fruit', label: 'Fruit', disabled: false, invalid: false, open: false },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A select-only combobox (WAI-ARIA APG): a trigger that opens a listbox of options to choose one value. DOM focus stays on the combobox; the active option is exposed with aria-activedescendant. You cannot type to filter. Generated from combobox.spec.json (0.1.0) · Figma 647:11741.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = { render: (a) => room(box(a)) };

export const Small: Story = { render: () => room(box({ size: 'sm' }), 240) };

export const Groups: Story = {
  render: () =>
    room(
      box(
        { placeholder: 'Choose a food' },
        html`<ds-listbox-group label="Fruit"><ds-listbox-option>Apple</ds-listbox-option><ds-listbox-option>Banana</ds-listbox-option></ds-listbox-group>
          <ds-listbox-group label="Vegetables"><ds-listbox-option>Carrot</ds-listbox-option><ds-listbox-option>Leek</ds-listbox-option></ds-listbox-group>`,
      ),
      320,
    ),
};

export const Preselected: Story = { render: () => room(box({ value: 'banana' })) };

export const DisabledOption: Story = { name: 'Disabled Option', render: () => room(box({ value: 'apple' })) };

export const Disabled: Story = { render: () => room(box({ disabled: true, value: 'apple' }), 80) };

export const Invalid: Story = { render: () => room(box({ invalid: true }), 80) };

export const Open: Story = { args: { open: true }, render: (a) => room(box(a)) };

export const LongList: Story = {
  name: 'Long List',
  render: () =>
    room(
      box(
        { placeholder: 'Choose a number' },
        html`${Array.from({ length: 30 }, (_, i) => html`<ds-listbox-option>Option ${i + 1}</ds-listbox-option>`)}`,
      ),
      420,
    ),
};

export const RightToLeft: Story = {
  name: 'Right To Left',
  render: () =>
    html`<div dir="rtl">${room(box({ placeholder: 'اختر', label: 'فاكهة' }, html`<ds-listbox-option>تفاح</ds-listbox-option><ds-listbox-option>موز</ds-listbox-option><ds-listbox-option>تمر</ds-listbox-option>`))}</div>`,
};

export const NearTheEdge: Story = {
  name: 'Near The Edge',
  render: () =>
    html`<div style="display:flex;align-items:flex-end;min-block-size:calc(100vh - 80px);max-inline-size:320px">${box({ placeholder: 'Bottom of the page' })}</div>
      <p style=${caption}>Open it: the popup flips above the trigger when there is no room below.</p>`,
};

const strip = (colours: string[]): TemplateResult =>
  html`<span slot="preview" style="display:flex;inline-size:100%;block-size:100%;border-radius:2px;overflow:hidden">${colours.map((c) => html`<i style="flex:1;background:${c}"></i>`)}</span>`;

/** The optional preview area: decorative content before the label, mirrored into the trigger. The space is kept when nothing is selected. */
export const Preview: Story = {
  render: () =>
    room(
      html`<ds-combobox preview label="Neutral" placeholder="Choose a neutral" value="slate">
        <ds-listbox-option value="kindling">${strip(['var(--ds-color-gray-100)', 'var(--ds-color-gray-300)', 'var(--ds-color-gray-600)', 'var(--ds-color-gray-900)'])}Kindling</ds-listbox-option>
        <ds-listbox-option value="slate">${strip(['#e2e8f0', '#94a3b8', '#475569', '#0f172a'])}Slate</ds-listbox-option>
        <ds-listbox-option value="stone" disabled>${strip(['#e7e5e4', '#a8a29e', '#57534e', '#1c1917'])}Stone</ds-listbox-option>
        <ds-listbox-option value="plain">No preview</ds-listbox-option>
      </ds-combobox>`,
      300,
    ),
};

export const InAField: Story = {
  name: 'In A Field',
  render: () =>
    html`<div style="max-inline-size:320px;min-block-size:300px"><ds-field label="Favourite fruit" helper="Pick one.">${box({ label: '' })}</ds-field></div>`,
};

export const Overview: Story = {
  // Each forced-open popup is 240px wide and about 200px tall, so every cell gets a 300px column and a 280px row; narrow viewports wrap into rows.
  render: () => html`<div class="overview" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:24px;align-items:start">
    <div style="min-block-size:280px">${box({ open: true, value: 'banana', label: 'Fruit, open' })}</div>
    <div style="min-block-size:240px">${box({ open: true, size: 'sm', value: 'apple', label: 'Fruit, small' })}</div>
    <div style="min-block-size:80px">${box({ invalid: true, label: 'Fruit, invalid' })}</div>
    <div style="min-block-size:80px">${box({ disabled: true, label: 'Fruit, disabled' })}</div>
  </div>`,
};
