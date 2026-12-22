import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, type TemplateResult } from 'lit';
import '@kindling-ds/core';

/**
 * Story order and naming come from menu.spec.json storyPlan (03 §3, N10–N13): Docs (auto), Playground first, the size, groups, checkable
 * rows, the forced-open state, the edge, RTL, a composition, Overview last. The trigger is a native button in the `trigger` slot.
 */
type Args = { size: string; open: boolean };

const trigger = (label = 'Actions'): TemplateResult => html`<button slot="trigger" style="font:14px var(--ds-typography-family-sans,system-ui);padding:6px 12px">${label}</button>`;
const caption = 'font: 12px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-subtle);';

const basic = (a: Partial<Args> = {}, label?: string): TemplateResult => html`<ds-menu size=${a.size ?? 'md'} ?open=${a.open ?? false}>
  ${trigger(label)}
  <ds-menu-item>Edit</ds-menu-item>
  <ds-menu-item show-shortcut shortcut="⌘D">Duplicate</ds-menu-item>
  <ds-menu-item disabled>Archive</ds-menu-item>
  <ds-divider></ds-divider>
  <ds-menu-item type="danger">Delete</ds-menu-item>
</ds-menu>`;

const meta: Meta<Args> = {
  // Storybook title = atomic layer + component (03 §3): menu.spec.json layer = "molecule".
  title: 'Molecules/Menu',
  component: 'ds-menu',
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'sm'], description: 'Row height for every row.' },
    open: { control: 'boolean', description: 'Shows the menu from code.' },
  },
  args: { size: 'md', open: false },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A popover list of actions opened from a trigger button (the WAI-ARIA Menu Button pattern): roving focus, typeahead, Escape returns focus to the trigger. Generated from menu.spec.json (0.1.0) · Figma 597:11980.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<Args>;

const room = (inner: TemplateResult, height = 380): TemplateResult => html`<div style="min-block-size:${height}px">${inner}</div>`;

export const Playground: Story = { render: (a) => room(basic(a)) };

export const Small: Story = { render: () => room(basic({ size: 'sm' })) };

export const Groups: Story = {
  render: () =>
    room(html`<ds-menu>
      ${trigger('File')}
      <ds-menu-group label="Document"><ds-menu-item>New</ds-menu-item><ds-menu-item>Open</ds-menu-item></ds-menu-group>
      <ds-divider></ds-divider>
      <ds-menu-group label="Export"><ds-menu-item>PDF</ds-menu-item><ds-menu-item>PNG</ds-menu-item></ds-menu-group>
      <ds-divider></ds-divider>
      <ds-menu-item>Print</ds-menu-item>
    </ds-menu>`),
};

export const WithCheckableRows: Story = {
  name: 'With Checkable Rows',
  render: () =>
    room(html`<ds-menu>
      ${trigger('View')}
      <ds-menu-item>Zoom in</ds-menu-item>
      <ds-menu-item>Zoom out</ds-menu-item>
      <ds-divider></ds-divider>
      <ds-menu-item type="checkbox" checked>Show grid</ds-menu-item>
      <ds-menu-item type="checkbox">Show rulers</ds-menu-item>
      <ds-divider></ds-divider>
      <ds-menu-group label="Density">
        <ds-menu-item type="radio" checked>Compact</ds-menu-item>
        <ds-menu-item type="radio">Comfortable</ds-menu-item>
      </ds-menu-group>
    </ds-menu>`),
};

export const Open: Story = { args: { open: true }, render: (a) => room(basic(a)) };

export const NearTheEdge: Story = {
  name: 'Near The Edge',
  render: () =>
    html`<div style="display:flex;justify-content:space-between;align-items:flex-end;min-block-size:calc(100vh - 80px)">
      ${basic({}, 'Bottom start')}
      ${basic({}, 'Bottom end')}
    </div>
    <p style=${caption}>Open the menus: they flip above the trigger, and the one at the end edge opens toward the start.</p>`,
};

export const RightToLeft: Story = {
  name: 'Right To Left',
  render: () => html`<div dir="rtl">${room(basic({}, 'إجراءات'))}</div>`,
};

export const InContext: Story = {
  name: 'In Context',
  render: () =>
    html`<div style="overflow:hidden;border:1px solid var(--ds-color-border-default);border-radius:12px;padding:16px;display:flex;justify-content:space-between;align-items:center;min-block-size:80px">
        <span style="font:600 16px var(--ds-typography-family-sans,system-ui)">Invoice 1042</span>
        ${basic({}, 'More')}
      </div>
      <div style="min-block-size:320px"></div>`,
};

export const Overview: Story = {
  // Each forced-open popup is 240px wide and about 240px tall, so every cell gets a 280px column and a 260px row; narrow viewports wrap into rows.
  render: () => html`<div class="overview" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px;align-items:start">
    <div style="min-block-size:260px">${basic({ open: true })}</div>
    <div style="min-block-size:260px">${basic({ open: true, size: 'sm' }, 'Small')}</div>
  </div>`,
};
