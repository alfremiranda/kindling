import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, type TemplateResult } from 'lit';
import '@kindling-ds/core';

/**
 * Story order and naming come from avatar.spec.json storyPlan (03 §3, N10–N13): Docs (auto), Playground first, the three derived types, the sizes,
 * the shapes, the status, a decorative avatar, a group, Overview last. The pictures are drawn, so the stories need no network.
 */
type Args = {
  name: string;
  initials: string;
  size: 'xs' | 'sm' | 'md' | 'lg';
  shape: 'circle' | 'square';
  status: 'none' | 'online' | 'away' | 'busy' | 'offline';
  decorative: boolean;
  image: boolean;
};

const picture = (a: string, b: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="96" height="96" fill="url(#g)"/><circle cx="48" cy="38" r="16" fill="#fff" fill-opacity=".7"/><path d="M16 96c0-20 14-32 32-32s32 12 32 32z" fill="#fff" fill-opacity=".7"/></svg>`)}`;
const PICS = [picture('#0ea5a4', '#1d4ed8'), picture('#f59e0b', '#be123c'), picture('#22c55e', '#0f766e'), picture('#a78bfa', '#4338ca')];

const avatar = (args: Partial<Args>, extra: { src?: string } = {}): TemplateResult => html`<ds-avatar
  name=${args.name ?? 'Alfredo Miranda'}
  initials=${args.initials ?? ''}
  size=${args.size ?? 'md'}
  shape=${args.shape ?? 'circle'}
  status=${args.status ?? 'none'}
  ?decorative=${args.decorative}
  src=${extra.src ?? (args.image ? PICS[0]! : '')}
></ds-avatar>`;

const meta: Meta<Args> = {
  // Storybook title = atomic layer + component (03 §3): avatar.spec.json layer = "atom".
  title: 'Atoms/Avatar',
  component: 'ds-avatar',
  argTypes: {
    name: { control: 'text', description: 'The person or team: the accessible name, the alt and the source of the initials. Empty shows the user icon.' },
    initials: { control: 'text', description: 'Overrides the initials derived from `name`.' },
    size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg'], description: '24, 32, 40 or 48 px.' },
    shape: { control: 'inline-radio', options: ['circle', 'square'], description: 'Circle for people, square for teams and products.' },
    status: { control: 'select', options: ['none', 'online', 'away', 'busy', 'offline'], description: 'A dot at the bottom end; it is also in the accessible name.' },
    decorative: { control: 'boolean', description: 'The name is already next to the avatar: hide it from assistive technology.' },
    image: { control: 'boolean', description: 'Shows a picture (the `src`); the initials show until it has loaded.' },
  },
  args: { name: 'Alfredo Miranda', initials: '', size: 'md', shape: 'circle', status: 'none', decorative: false, image: false },
  parameters: {
    docs: {
      description: {
        component:
          'A picture, the initials or an icon that stands for a person or a team, in four sizes, as a circle or a square, with an optional status dot. ' +
          'What it shows is derived. Generated from avatar.spec.json (0.2.0) · Figma 396:8344.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = { render: (args) => avatar(args) };

/** The type is derived: the picture once it has loaded, else the initials, else the user icon. */
export const Types: Story = {
  render: (args) => html`<div style="display: flex; gap: 16px; align-items: center;">
    ${avatar(args, { src: PICS[0]! })}${avatar(args)}${avatar({ ...args, name: '' })}
    <ds-avatar name="Broken picture" src="data:image/png;base64,AAAA" size=${args.size ?? 'md'}></ds-avatar>
  </div>`,
};

export const Sizes: Story = {
  render: (args) => html`<div style="display: flex; gap: 16px; align-items: center;">${(['xs', 'sm', 'md', 'lg'] as const).map((size) => avatar({ ...args, size }))}</div>`,
};

export const Shapes: Story = {
  render: (args) => html`<div style="display: flex; gap: 16px; align-items: center;">${(['circle', 'square'] as const).map((shape) => avatar({ ...args, shape, name: shape === 'circle' ? 'Alfredo Miranda' : 'Kindling Team' }))}</div>`,
};

/** The status is in the accessible name ("Alfredo Miranda, online"): the dot is never the only cue. */
export const Status: Story = {
  render: (args) => html`<div style="display: flex; gap: 16px; align-items: center;">${(['online', 'away', 'busy', 'offline'] as const).map((status) => avatar({ ...args, status }))}</div>`,
};

/** When the name is already next to the avatar, it is hidden from assistive technology. */
export const Decorative: Story = {
  render: (args) => html`<div style="display: flex; gap: 12px; align-items: center;">${avatar({ ...args, decorative: true })}<span>Alfredo Miranda</span></div>`,
};

const PEOPLE = ['Alfredo Miranda', 'Ana Souza', 'Marta Lima', 'Joao Pires', 'Rui Costa', 'Eva Nunes'];

/** A stack of avatars: the ones past `max` fold into a "+N" tile. The group sets the size. */
export const Group: Story = {
  render: (args) => html`<div style="display: grid; gap: 24px;">
    ${(['xs', 'sm', 'md', 'lg'] as const).map(
      (size) => html`<ds-avatar-group size=${size}>
        ${PEOPLE.map((name, i) => html`<ds-avatar name=${name} src=${i % 2 === 0 ? '' : PICS[i % PICS.length]!}></ds-avatar>`)}
      </ds-avatar-group>`,
    )}
    <ds-avatar-group size=${args.size ?? 'md'} max="2">${PEOPLE.slice(0, 3).map((name) => html`<ds-avatar name=${name}></ds-avatar>`)}</ds-avatar-group>
  </div>`,
};

const caption = 'font: 12px/16px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-muted);';

/** Every type at every size, as a circle and a square; the four statuses at every size; and the group at every size. */
export const Overview: Story = {
  render: () => html`
    <div style="display: grid; gap: 24px;">
      ${(['circle', 'square'] as const).map(
        (shape) => html`<section>
          <div style="${caption} margin-bottom: 8px;">${shape}</div>
          <div style="display: grid; gap: 12px;">
            ${(['image', 'initials', 'icon'] as const).map(
              (type) => html`<div style="display: flex; gap: 16px; align-items: center;">
                <span style="${caption} width: 56px;">${type}</span>
                ${(['xs', 'sm', 'md', 'lg'] as const).map((size) =>
                  avatar({ size, shape, name: type === 'icon' ? '' : 'Alfredo Miranda', status: size === 'md' || size === 'lg' ? 'online' : 'none' }, { src: type === 'image' ? PICS[0]! : '' }),
                )}
              </div>`,
            )}
          </div>
        </section>`,
      )}
      <section>
        <div style="${caption} margin-bottom: 8px;">status, at every size: the name carries it, the dot only shows it</div>
        <div style="display: grid; gap: 12px;">
          ${(['online', 'away', 'busy', 'offline'] as const).map(
            (status) => html`<div style="display: flex; gap: 16px; align-items: center;">
              <span style="${caption} width: 56px;">${status}</span>
              ${(['xs', 'sm', 'md', 'lg'] as const).map((size) => avatar({ size, shape: 'circle', name: 'Alfredo Miranda', status }))}
            </div>`,
          )}
        </div>
      </section>
      <section>
        <div style="${caption} margin-bottom: 8px;">group, at every size</div>
        <div style="display: grid; gap: 12px;">
          ${(['xs', 'sm', 'md', 'lg'] as const).map(
            (size) => html`<div style="display: flex; gap: 16px; align-items: center;">
              <span style="${caption} width: 56px;">${size}</span>
              <ds-avatar-group size=${size} max="4">${PEOPLE.map((name, i) => html`<ds-avatar name=${name} src=${i % 2 === 0 ? '' : PICS[i % PICS.length]!}></ds-avatar>`)}</ds-avatar-group>
            </div>`,
          )}
        </div>
      </section>
    </div>
  `,
};
