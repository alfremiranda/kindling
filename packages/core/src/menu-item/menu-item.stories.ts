import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, type TemplateResult } from 'lit';
import '@kindling-ds/core';

/**
 * Story order and naming come from menu-item.spec.json storyPlan (03 §3, N10–N13): Docs (auto), Playground first, one story per axis,
 * a state story, two compositions, Overview last. A row only means something inside a menu, so every story puts rows in a plain
 * `role="menu"` surface made with the menu tokens; the real popup is in the Menu stories.
 */
type Args = {
  type: string;
  size: string;
  checked: boolean;
  disabled: boolean;
  label: string;
  shortcut: string;
  showShortcut: boolean;
};

const surface = 'display:flex;flex-direction:column;gap:calc(var(--ds-menu-gap,2)*1px);box-sizing:border-box;inline-size:calc(var(--ds-menu-min-width,240)*1px);padding:calc(var(--ds-menu-padding,4)*1px);border:1px solid var(--ds-menu-border);border-radius:calc(var(--ds-menu-radius,12)*1px);background:var(--ds-menu-background);';
const caption = 'font: 12px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-subtle);';

const row = (a: Partial<Args> & { reserve?: boolean }): TemplateResult =>
  html`<ds-menu-item
    type=${a.type ?? 'action'}
    size=${a.size ?? 'md'}
    ?checked=${a.checked ?? false}
    ?disabled=${a.disabled ?? false}
    ?show-shortcut=${a.showShortcut ?? false}
    ?reserve-indicator-space=${a.reserve ?? false}
    shortcut=${a.shortcut ?? ''}
    >${a.label ?? 'Menu item'}</ds-menu-item
  >`;
const menuSurface = (rows: TemplateResult[]): TemplateResult => html`<div role="menu" aria-label="Preview" style=${surface}>${rows}</div>`;

const meta: Meta<Args> = {
  // Storybook title = atomic layer + component (03 §3): menu-item.spec.json layer = "molecule".
  title: 'Molecules/Menu Item',
  component: 'ds-menu-item',
  argTypes: {
    type: { control: 'inline-radio', options: ['action', 'danger', 'checkbox', 'radio'], description: 'Sets the role: menuitem, menuitem, menuitemcheckbox, menuitemradio.' },
    size: { control: 'inline-radio', options: ['md', 'sm'], description: 'Row height. The menu sets it on its rows.' },
    checked: { control: 'boolean', description: 'Checkbox and radio only.' },
    disabled: { control: 'boolean', description: '`aria-disabled`; stays focusable and blocks activation.' },
    label: { control: 'text', description: 'The default slot.' },
    shortcut: { control: 'text', description: 'A visual hint such as ⌘D.' },
    showShortcut: { control: 'boolean', description: 'Shows the shortcut hint.' },
  },
  args: { type: 'action', size: 'md', checked: false, disabled: false, label: 'Menu item', shortcut: '⌘K', showShortcut: false },
  parameters: {
    docs: {
      description: {
        component:
          'One row of a Menu: action, danger, checkbox or radio, in two sizes. Focus is the hover fill plus an inset stroke. Generated from menu-item.spec.json (0.1.0) · Figma 597:792.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = { render: (a) => menuSurface([row(a)]) };

export const Types: Story = {
  render: () =>
    menuSurface([
      row({ label: 'Edit' }),
      row({ label: 'Duplicate', showShortcut: true, shortcut: '⌘D' }),
      row({ type: 'danger', label: 'Delete' }),
      row({ type: 'checkbox', label: 'Show grid', checked: true }),
      row({ type: 'checkbox', label: 'Show rulers' }),
      row({ type: 'radio', label: 'Compact', checked: true }),
      row({ type: 'radio', label: 'Comfortable' }),
    ]),
};

export const Sizes: Story = {
  render: () => html`<div style="display:flex;gap:24px;flex-wrap:wrap">
    ${menuSurface([row({ label: 'Medium (32)', size: 'md' }), row({ type: 'checkbox', checked: true, label: 'Medium (32)', size: 'md' })])}
    ${menuSurface([row({ label: 'Small (24)', size: 'sm' }), row({ type: 'checkbox', checked: true, label: 'Small (24)', size: 'sm' })])}
  </div>`,
};

/** Hover and pressed come from the pointer; focus from the keyboard: Tab to the first row to see the inset stroke. */
export const States: Story = {
  render: () =>
    html`<div style="display:flex;gap:24px;flex-wrap:wrap">
      ${menuSurface([row({ label: 'Default' }), row({ label: 'Disabled', disabled: true }), row({ type: 'checkbox', label: 'Disabled and checked', checked: true, disabled: true })])}
      <p style=${caption}>Press Tab, then hover a row: the fill is shared, the stroke is the focus.</p>
    </div>`,
  play: async ({ canvasElement }) => {
    const first = canvasElement.querySelector<HTMLElement>('ds-menu-item');
    first?.setAttribute('tabindex', '0');
  },
};

export const WithCheckableRows: Story = {
  name: 'With Checkable Rows',
  render: () =>
    html`<div style="display:flex;gap:24px;flex-wrap:wrap">
      <div>${menuSurface([row({ label: 'Edit' }), row({ type: 'checkbox', label: 'Show grid', checked: true })])}<p style=${caption}>Without the gutter the labels stagger.</p></div>
      <div>${menuSurface([row({ label: 'Edit', reserve: true }), row({ type: 'checkbox', label: 'Show grid', checked: true })])}<p style=${caption}>reserve-indicator-space lines them up.</p></div>
    </div>`,
};

export const LongLabel: Story = {
  name: 'Long Label',
  render: () => menuSurface([row({ label: 'A label that is much longer than the menu is wide, so it ends in an ellipsis', showShortcut: true, shortcut: '⌘⇧L' })]),
};

export const Overview: Story = {
  render: () =>
    html`<div style="display:flex;gap:24px;flex-wrap:wrap;align-items:flex-start">
      ${['md', 'sm'].map(
        (size) =>
          menuSurface([
            row({ size, label: 'Edit' }),
            row({ size, label: 'Duplicate', showShortcut: true, shortcut: '⌘D' }),
            row({ size, label: 'Archive', disabled: true }),
            row({ size, type: 'checkbox', label: 'Show grid', checked: true }),
            row({ size, type: 'radio', label: 'Compact', checked: true }),
            row({ size, type: 'danger', label: 'Delete' }),
          ]),
      )}
    </div>`,
};
