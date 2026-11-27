import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, type CSSResult, type TemplateResult } from 'lit';
import { ref } from 'lit/directives/ref.js';
import '@kindling-ds/core';
import type { DsSwitch } from '@kindling-ds/core';

/**
 * Story order and naming come from switch.spec.json storyPlan (03 §3, N10–N13): Docs (auto), Playground first, one story per
 * size, one per state, compositions, Overview last.
 *
 * Hover and Focus cannot be reached by a static render, so `forceState` clones the component's own `:hover` /
 * `:focus-visible` rules onto a `[data-force]` attribute (on the row for hover, on the native input for focus). It reads the
 * shipped stylesheet rather than restating any token, so a story can never drift from the component. Nothing is added to the
 * component for this (switch.spec.json: State is documentation, not a prop).
 */
const PSEUDO = { hover: ':hover', focus: ':focus-visible' } as const;
type ForcedState = keyof typeof PSEUDO;

const forcedSheets = new Map<ForcedState, CSSStyleSheet>();

function forcedSheet(state: ForcedState, ctor: typeof DsSwitch): CSSStyleSheet {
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
  const sw = el as DsSwitch;
  await sw.updateComplete;
  const root = sw.shadowRoot;
  if (!root) return;
  const sheet = forcedSheet(state, sw.constructor as typeof DsSwitch);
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
  hideLabel: boolean;
  labelPosition: string;
  name: string;
  value: string;
  forceState?: ForcedState;
};

const LABEL = 'Dark mode';
const DESCRIPTION = 'Applies to this device only.';

/** One switch as the matrix draws it. A hidden label is named through `aria-label`, as the component requires. */
const sw = (args: Partial<Args>, name = LABEL): TemplateResult => html`<ds-switch
  size=${args.size ?? 'md'}
  label=${args.label ?? LABEL}
  label-position=${args.labelPosition ?? 'end'}
  description=${args.description ?? ''}
  name=${args.name ?? ''}
  value=${args.value ?? 'on'}
  .checked=${args.checked ?? false}
  ?disabled=${args.disabled}
  ?hide-label=${args.hideLabel}
  .ariaLabel=${args.hideLabel ? name : null}
  ${ref((el) => void applyForcedState(el, args.forceState))}
></ds-switch>`;

const meta: Meta<Args> = {
  // Storybook title = atomic layer + component (03 §3): switch.spec.json layer = "atom".
  title: 'Atoms/Switch',
  component: 'ds-switch',
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    label: { control: 'text', description: 'The visible label. It names the setting, never the action or the state.' },
    description: { control: 'text', description: "Secondary text, wired as the control's accessible description." },
    checked: { control: 'boolean' },
    disabled: { control: 'boolean', description: 'Renders `aria-disabled`, never the `disabled` attribute on the control; keeps keyboard focus (R8).' },
    hideLabel: { control: 'boolean', description: 'Removes the visible label; an `aria-label` must name the control then.' },
    labelPosition: { control: 'inline-radio', options: ['end', 'start'], description: '`start` puts the label first and the switch at the far end, filling its container.' },
    name: { control: 'text', description: 'Form field name.' },
    value: { control: 'text', description: 'What an on switch submits under `name`.' },
    forceState: { table: { disable: true } },
  },
  args: { size: 'md', label: LABEL, description: '', checked: false, disabled: false, hideLabel: false, labelPosition: 'end', name: '', value: 'on' },
  parameters: {
    docs: {
      description: {
        component:
          'A setting that applies at once: a native switch under a drawn track and thumb, inside a label whose whole row is the hit ' +
          'area. Generated from switch.spec.json (0.2.0) · Figma 333:4257.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = { render: (args) => sw(args) };

export const Small: Story = { args: { size: 'sm' }, render: (args) => sw(args) };
export const Medium: Story = { args: { size: 'md' }, render: (args) => sw(args) };

export const On: Story = { args: { checked: true }, render: (args) => sw(args) };
export const Hover: Story = { args: { forceState: 'hover' }, render: (args) => html`<div style="padding: 12px;">${sw(args)}</div>` };
export const Focus: Story = {
  args: { forceState: 'focus' },
  // Room for the ring: it is drawn outside the track.
  render: (args) => html`<div style="padding: 12px;">${sw(args)}</div>`,
};
export const Disabled: Story = { args: { disabled: true, checked: true }, render: (args) => sw(args) };

export const WithDescription: Story = { name: 'With Description', args: { description: DESCRIPTION }, render: (args) => sw(args) };

/** `label-position="start"`: the label first, the switch at the far end, the row as wide as its container. */
export const LabelStart: Story = {
  name: 'Label Start',
  args: { labelPosition: 'start', description: DESCRIPTION },
  render: (args) => html`<div style="width: 320px; max-width: 100%;">${sw(args)}</div>`,
};

/** A switch with no visible label (a toolbar toggle): it keeps its track as the target and is named through `aria-label`. */
export const HiddenLabel: Story = {
  name: 'Hidden Label',
  args: { hideLabel: true },
  render: (args) => html`<div style="display: grid; gap: 4px;">${sw(args, 'Dark mode')}</div>`,
};

/** A long label wraps beside the track; the track stays on line one. */
export const LongLabel: Story = {
  name: 'Long Label',
  render: () => html`<div style="width: 280px; max-width: 100%; display: grid; gap: 16px;">
    ${sw({ label: 'Send me a weekly summary of everything that changed in the projects I follow, every Monday morning', description: DESCRIPTION })}
    ${sw({ size: 'sm', label: 'Thisisaverylongunbrokenwordthatmustwrapinsteadofpushingthepagesideways' })}
  </div>`,
};

/** A settings list: rows with the label first and the switches lined up at the far end. Each change applies at once. */
export const SettingsList: Story = {
  name: 'Settings List',
  render: () => html`<div style="width: 360px; max-width: 100%; display: grid; gap: 16px;">
    <ds-switch label-position="start" label="Dark mode" description="Applies to this device only." checked></ds-switch>
    <ds-switch label-position="start" label="Email notifications"></ds-switch>
    <ds-switch label-position="start" label="Sounds" disabled></ds-switch>
  </div>`,
};

/** In a form: an on switch submits name=value, an off or disabled one nothing; reset goes back to the attributes. */
export const InAForm: Story = {
  name: 'In A Form',
  render: () => html`<form style="display: grid; gap: 12px; width: 320px; max-width: 100%;" @submit=${(e: Event) => e.preventDefault()}>
    <ds-switch name="dark" value="yes" label="Dark mode" checked></ds-switch>
    <ds-switch name="sounds" value="yes" label="Sounds"></ds-switch>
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
];
const CHECKED: ReadonlyArray<{ name: string; args: Partial<Args> }> = [
  { name: 'off', args: {} },
  { name: 'on', args: { checked: true } },
];
const caption = 'font: 12px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-subtle);';

/** Every label position × size × checked × state cell of the Figma matrix in the active theme (32 in all), each captioned. */
export const Overview: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 32px;">
      ${(['end', 'start'] as const).flatMap((labelPosition) =>
        (['sm', 'md'] as const).map(
          (size) => html`
            <section>
              <div style="${caption} margin-bottom: 12px;">label ${labelPosition} · ${size}</div>
              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 24px; align-items: stretch; padding: 12px;">
                ${CHECKED.flatMap((c) =>
                  STATES.map(
                    (s) => html`<figure style="margin: 0; min-width: 0; display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: 1fr auto; gap: 8px;">
                      <div>${sw({ size, labelPosition, ...c.args, ...s.args })}</div>
                      <figcaption style="${caption}">${c.name} · ${s.name}</figcaption>
                    </figure>`,
                  ),
                )}
              </div>
            </section>
          `,
        ),
      )}
    </div>
  `,
};
