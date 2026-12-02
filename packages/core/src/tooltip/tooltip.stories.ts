import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, type TemplateResult } from 'lit';
import '@kindling-ds/core';

/**
 * Story order and naming come from tooltip.spec.json storyPlan (03 §3, N10–N13): Docs (auto), Playground first, the four placements,
 * no arrow, an icon-only button the tooltip names, a trigger near the viewport edge, Overview last. A tooltip opens on hover (after
 * 500 ms) and on keyboard focus; `open` shows it from code. One tooltip is open at a time, so no story shows two at once.
 */
type Args = {
  placement: 'top' | 'bottom' | 'start' | 'end';
  arrow: boolean;
  open: boolean;
  purpose: 'description' | 'label';
  label: string;
};

/** Ids are unique across the Docs page, where every story shares one document. */
let serial = 0;
const uid = (): string => `tt-${++serial}`;

const tip = (id: string, args: Partial<Args>, text = args.label ?? 'Copy link'): TemplateResult =>
  html`<ds-tooltip for=${id} placement=${args.placement ?? 'top'} arrow=${String(args.arrow ?? true)} ?open=${args.open} purpose=${args.purpose ?? 'description'}>${text}</ds-tooltip>`;

const meta: Meta<Args> = {
  // Storybook title = atomic layer + component (03 §3): tooltip.spec.json layer = "atom".
  title: 'Atoms/Tooltip',
  component: 'ds-tooltip',
  argTypes: {
    placement: { control: 'inline-radio', options: ['top', 'bottom', 'start', 'end'], description: 'The preferred side. It flips to the opposite side when there is no room, goes above or below when there is none on either side of its own axis, then shifts along the edge. `start` and `end` follow the writing direction.' },
    arrow: { control: 'boolean', description: 'Shows the arrow.' },
    open: { control: 'boolean', description: 'Shows the tooltip from code, whatever hover and focus do (Escape still dismisses it).' },
    purpose: { control: 'inline-radio', options: ['description', 'label'], description: '`description` describes the trigger; `label` names an icon-only trigger.' },
    label: { control: 'text', description: 'The text: a few words, plain text only.' },
  },
  args: { placement: 'top', arrow: true, open: false, purpose: 'description', label: 'Copy link' },
  parameters: {
    docs: {
      description: {
        component:
          'A short, plain-text hint for a trigger, shown on hover and keyboard focus, hoverable and dismissible with Escape. ' +
          'Generated from tooltip.spec.json (0.3.0) · Figma 378:7284.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {
  render: (args) => {
    const id = uid();
    return html`<div style="padding: 56px 16px; display: flex; justify-content: center;">
      <ds-button id=${id} variant="outline">Share</ds-button>${tip(id, args)}
    </div>`;
  },
};

/** The four preferred sides. Hover or Tab to each button; the arrow's tip is `tooltip/offset` (8 px) from the button (the bubble 5 px further), so a focus ring is never covered. */
export const Placement: Story = {
  render: (args) => {
    const sides = ['top', 'bottom', 'start', 'end'] as const;
    return html`<div style="padding: 64px 16px; display: flex; gap: 32px; flex-wrap: wrap; justify-content: center;">
      ${sides.map((placement) => {
        const id = uid();
        return html`<ds-button id=${id} variant="outline">${placement}</ds-button>${tip(id, { ...args, placement }, `Placed ${placement}`)}`;
      })}
    </div>`;
  },
};

/** Without the arrow the bubble just sits next to the trigger. */
export const WithoutArrow: Story = {
  name: 'Without Arrow',
  args: { arrow: false },
  render: (args) => {
    const id = uid();
    return html`<div style="padding: 56px 16px; display: flex; justify-content: center;">
      <ds-button id=${id} variant="outline">Share</ds-button>${tip(id, args)}
    </div>`;
  },
};

/** An icon-only button has no visible name, so the tooltip is the name: `purpose="label"` (aria-labelledby). A description would be read after a name. */
export const IconButton: Story = {
  name: 'Icon Button',
  args: { purpose: 'label', label: 'Copy link' },
  render: (args) => {
    const id = uid();
    return html`<div style="padding: 56px 16px; display: flex; justify-content: center;">
      <ds-button id=${id} variant="outline" leading-icon><ds-icon slot="leading" name="copy"></ds-icon></ds-button>${tip(id, args)}
    </div>`;
  },
};

/** Triggers in the corners of a frame: the bubble flips to the side with room (above or below when neither side fits), then shifts along the edge, and never leaves the viewport. */
export const NearTheEdge: Story = {
  name: 'Near The Edge',
  parameters: { layout: 'fullscreen' },
  render: (args) => {
    const corner = (position: string, text: string, placement: Args['placement']) => {
      const id = uid();
      return html`<ds-button id=${id} size="sm" variant="outline" style="position: absolute; ${position}">${text}</ds-button>${tip(id, { ...args, placement }, `${text}: no room on its own side, so it flips`)}`;
    };
    return html`<div style="position: relative; height: 260px; overflow: hidden; border: 1px dashed var(--ds-color-border-muted, #c9ccd1);">
      ${corner('inset-block-start: 4px; inset-inline-start: 4px;', 'Top start', 'top')} ${corner('inset-block-start: 4px; inset-inline-end: 4px;', 'Top end', 'top')}
      ${corner('inset-block-end: 4px; inset-inline-start: 4px;', 'Bottom start', 'bottom')} ${corner('inset-block-end: 4px; inset-inline-end: 4px;', 'Bottom end', 'bottom')}
      ${corner('inset-block-start: 110px; inset-inline-start: 4px;', 'Left', 'start')} ${corner('inset-block-start: 110px; inset-inline-end: 4px;', 'Right', 'end')}
    </div>`;
  },
};

const caption = 'font: 12px/16px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-muted);';

/** Every control a tooltip can describe or name: icon-only buttons the tooltip names, then a button, a link, a checkbox, a radio, a switch, a field with a text input, a textarea and a select. Every `ds-*` control forwards the relationship to its native element, next to the description it already gives itself (a field's helper text stays). */
export const Overview: Story = {
  parameters: { layout: 'padded' },
  // The first tooltip is open, so the matrix shows a bubble; hover or Tab to the others.
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement & { open: boolean }>('ds-tooltip')?.setAttribute('open', '');
  },
  render: () => {
    const icon = (name: string, text: string) => {
      const id = uid();
      return html`<ds-button id=${id} variant="ghost" leading-icon><ds-icon slot="leading" name=${name}></ds-icon></ds-button>${tip(id, { purpose: 'label', placement: 'bottom' }, text)}`;
    };
    const described = (markup: (id: string) => TemplateResult, text: string, placement: Args['placement'] = 'top') => {
      const id = uid();
      return html`${markup(id)}${tip(id, { placement }, text)}`;
    };
    return html`<div style="display: grid; gap: 28px; padding: 24px 8px 40px; max-width: 520px; box-sizing: border-box; min-width: 0;">
      <section style="padding-bottom: 36px;">
        <div style="${caption} margin-bottom: 8px;">icon-only buttons: the tooltip is the name</div>
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">${icon('copy', 'Copy link')}${icon('trash', 'Delete draft')}${icon('search', 'Search')}${icon('more-horizontal', 'More actions')}</div>
      </section>
      <section>
        <div style="${caption} margin-bottom: 8px;">As a description</div>
        <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
          ${described((id) => html`<ds-button id=${id}>Publish</ds-button>`, 'Publishing makes the page public')}
          ${described((id) => html`<ds-link id=${id} variant="standalone" href="#plans" @click=${(e: Event) => e.preventDefault()}>Compare plans</ds-link>`, 'Opens the pricing page')}
        </div>
        <div style="display: flex; gap: 24px; align-items: center; flex-wrap: wrap; margin-top: 20px;">
          ${described((id) => html`<ds-checkbox id=${id}>Remember me</ds-checkbox>`, 'Keeps you signed in for 30 days')}
          ${described((id) => html`<ds-radio id=${id} name="plan" value="team">Team plan</ds-radio>`, 'Up to ten people')}
          ${described((id) => html`<ds-switch id=${id}>Dark mode</ds-switch>`, 'Applies on this device only')}
        </div>
      </section>
      <section>
        <div style="${caption} margin-bottom: 8px;">fields: the helper text stays, the tooltip comes after it</div>
        <div style="display: grid; gap: 56px; max-width: 320px;">
          <ds-field label="Project name" message="Shown on invoices.">${described((id) => html`<ds-input id=${id}></ds-input>`, 'You can rename it later', 'bottom')}</ds-field>
          <ds-field label="Notes" message="Only your team sees these.">${described((id) => html`<ds-textarea id=${id}></ds-textarea>`, 'Markdown works here', 'bottom')}</ds-field>
          <ds-field label="Plan" message="Billed monthly.">${described((id) => html`<ds-select id=${id}><option>Team</option><option>Business</option></ds-select>`, 'Business adds single sign-on', 'bottom')}</ds-field>
        </div>
      </section>
    </div>`;
  },
};
