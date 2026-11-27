import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, type CSSResult, type TemplateResult } from 'lit';
import { ref } from 'lit/directives/ref.js';
import '@kindling-ds/core';
import type { DsButton } from '@kindling-ds/core';

/**
 * Story order and naming come from button.spec.json storyPlan (03 §3, N10–N13): Docs (auto),
 * Playground first, one story per variant, one per size, one per state, compositions, Overview last.
 *
 * Hover, Focus and Active cannot be reached by a static render, so `forceState` clones the component's
 * own `:hover` / `:focus-visible` / `:active` rules onto a `[data-force]` attribute of the inner button.
 * It reads the shipped stylesheet rather than restating any token, so a story can never drift from the
 * component. Nothing is added to the component for this (button.spec.json: State is documentation, not a prop).
 */
const PSEUDO = { hover: ':hover', focus: ':focus-visible', active: ':active' } as const;
type ForcedState = keyof typeof PSEUDO;

const forcedSheets = new Map<ForcedState, CSSStyleSheet>();

function forcedSheet(state: ForcedState, ctor: typeof DsButton): CSSStyleSheet {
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
  const button = el as DsButton;
  await button.updateComplete;
  const root = button.shadowRoot;
  const inner = root?.querySelector('button');
  if (!root || !inner) return;
  const sheet = forcedSheet(state, button.constructor as typeof DsButton);
  if (!root.adoptedStyleSheets.includes(sheet)) root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
  inner.setAttribute('data-force', state);
}

type Args = {
  label: string;
  variant: string;
  size: string;
  disabled: boolean;
  loading: boolean;
  'leading-icon': boolean;
  'trailing-icon': boolean;
  'full-width': boolean;
  type: string;
  forceState?: ForcedState;
};

const button = (args: Partial<Args> & { label?: string }): TemplateResult => html`<ds-button
  variant=${args.variant ?? 'primary'}
  size=${args.size ?? 'md'}
  type=${args.type ?? 'button'}
  ?disabled=${args.disabled}
  ?loading=${args.loading}
  ?leading-icon=${args['leading-icon']}
  ?trailing-icon=${args['trailing-icon']}
  ?full-width=${args['full-width']}
  ${ref((el) => void applyForcedState(el, args.forceState))}
  >${args['leading-icon'] ? html`<ds-icon slot="leading" name="plus"></ds-icon>` : ''}${args.label ?? 'Save changes'}${args['trailing-icon']
    ? html`<ds-icon slot="trailing" name="arrow-right"></ds-icon>`
    : ''}</ds-button
>`;

const meta: Meta<Args> = {
  // Storybook title = atomic layer + component (03 §3): button.spec.json layer = "atom".
  title: 'Atoms/Button',
  component: 'ds-button',
  argTypes: {
    label: { control: 'text', description: 'Label text (default slot). A verb in sentence case, ≤ 3 words.' },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'danger'],
      description: 'Visual alternative. One primary per view (01 U1).',
    },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean', description: 'Renders `aria-disabled`, never the `disabled` attribute; keeps keyboard focus (R8).' },
    loading: { control: 'boolean', description: 'Renders `aria-busy` and a spinner; activation is ignored.' },
    'leading-icon': { control: 'boolean', description: 'Reveals the `leading` slot.' },
    'trailing-icon': { control: 'boolean', description: 'Reveals the `trailing` slot.' },
    'full-width': { control: 'boolean', description: 'Fills the container\'s inline axis.' },
    type: { control: 'inline-radio', options: ['button', 'submit', 'reset'], description: 'Forwarded to the button; submit/reset act on the owning form.' },
    forceState: { table: { disable: true } },
  },
  args: {
    label: 'Save changes',
    variant: 'primary',
    size: 'md',
    disabled: false,
    loading: false,
    'leading-icon': false,
    'trailing-icon': false,
    'full-width': false,
    type: 'button',
  },
  parameters: {
    docs: {
      description: {
        component:
          'Triggers an action. One primary per view. A native `<button>` inside the shadow root, with the ' +
          'state, size and variant matrix bound to component tokens. Generated from button.spec.json (0.2.0) · Figma 8:1054.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = { render: (args) => button(args) };

export const Primary: Story = { args: { variant: 'primary' }, render: (args) => button(args) };
export const Secondary: Story = { args: { variant: 'secondary' }, render: (args) => button(args) };
export const Outline: Story = { args: { variant: 'outline' }, render: (args) => button(args) };
export const Ghost: Story = { args: { variant: 'ghost' }, render: (args) => button(args) };
export const Danger: Story = { args: { variant: 'danger', label: 'Delete' }, render: (args) => button(args) };

export const Small: Story = { args: { size: 'sm' }, render: (args) => button(args) };
export const Medium: Story = { args: { size: 'md' }, render: (args) => button(args) };
export const Large: Story = { args: { size: 'lg' }, render: (args) => button(args) };

export const Hover: Story = { args: { forceState: 'hover' }, render: (args) => button(args) };
export const Focus: Story = {
  args: { forceState: 'focus' },
  // Room for the ring: it is drawn outside the button.
  render: (args) => html`<div style="padding: 12px;">${button(args)}</div>`,
};
export const Active: Story = { args: { forceState: 'active' }, render: (args) => button(args) };
export const Disabled: Story = { args: { disabled: true }, render: (args) => button(args) };
export const Loading: Story = { args: { loading: true }, render: (args) => button(args) };
export const DisabledLoading: Story = { name: 'Disabled Loading', args: { disabled: true, loading: true }, render: (args) => button(args) };

export const WithLeadingIcon: Story = { name: 'With Leading Icon', args: { 'leading-icon': true }, render: (args) => button(args) };
export const WithTrailingIcon: Story = { name: 'With Trailing Icon', args: { 'trailing-icon': true }, render: (args) => button(args) };
export const WithBothIcons: Story = {
  name: 'With Both Icons',
  args: { 'leading-icon': true, 'trailing-icon': true },
  render: (args) => button(args),
};
export const FullWidth: Story = {
  name: 'Full Width',
  args: { 'full-width': true },
  render: (args) => html`<div style="width: 320px; max-width: 100%;">${button(args)}</div>`,
};

const VARIANTS = ['primary', 'secondary', 'outline', 'ghost', 'danger'] as const;
const STATES: ReadonlyArray<{ name: string; args: Partial<Args> }> = [
  { name: 'default', args: {} },
  { name: 'hover', args: { forceState: 'hover' } },
  { name: 'focus', args: { forceState: 'focus' } },
  { name: 'active', args: { forceState: 'active' } },
  { name: 'disabled', args: { disabled: true } },
  { name: 'loading', args: { loading: true } },
];
const caption = 'font: 12px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-subtle);';

/** Every variant × state at md, then every size, in the active theme. */
export const Overview: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 20px;">
      ${VARIANTS.map(
        (variant) => html`
          <div>
            <div style="${caption} margin-bottom: 8px;">${variant}</div>
            <div style="display: flex; gap: 20px; flex-wrap: wrap; align-items: center; padding: 4px;">
              ${STATES.map((s) => button({ variant, label: s.name.charAt(0).toUpperCase() + s.name.slice(1), ...s.args }))}
            </div>
          </div>
        `,
      )}
      <div>
        <div style="${caption} margin-bottom: 8px;">sizes</div>
        <div style="display: flex; gap: 20px; flex-wrap: wrap; align-items: center; padding: 4px;">
          ${(['sm', 'md', 'lg'] as const).map((size) => button({ size, label: size }))}
        </div>
      </div>
    </div>
  `,
};
