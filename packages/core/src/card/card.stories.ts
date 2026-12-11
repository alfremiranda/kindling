import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing, type TemplateResult } from 'lit';
import '@kindling-ds/core';

/**
 * Story order and naming come from card.spec.json storyPlan (03 §3, N10–N13): Docs (auto), Playground first, one story per
 * variant, then the compositions (a clickable card, a card in a list), the responsive Long Content, Overview last.
 * The media is a drawn picture, so the stories need no network.
 */
type Args = {
  variant: 'outlined' | 'elevated';
  media: boolean;
  title: string;
  description: string;
  body: string;
  footer: number;
};

const picture = (a: string, b: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="640" height="360" fill="url(#g)"/><circle cx="470" cy="110" r="46" fill="#ffffff" fill-opacity=".55"/><path d="M0 360 L190 190 L320 290 L430 210 L640 360Z" fill="#ffffff" fill-opacity=".4"/></svg>`)}`;
const PICTURE = picture('#d97706', '#7c3aed');

/** The CSS a clickable card needs: the link in the title is stretched over the card (the card is the positioning context). */
const STRETCH = html`<style>
  .stretch [slot='title'] a::after { content: ''; position: absolute; inset: 0; }
  .stretch [slot='title'] a { color: inherit; text-decoration: none; }
  .stretch [slot='title'] a:focus-visible { outline: none; }
</style>`;

const card = (args: Partial<Args>): TemplateResult => html`<ds-card variant=${args.variant ?? 'outlined'}>
  ${args.media ? html`<img slot="media" src=${PICTURE} alt="" />` : nothing}
  ${args.title ? html`<h3 slot="title">${args.title}</h3>` : nothing}
  ${args.description ? html`<p slot="description">${args.description}</p>` : nothing}
  ${args.body ? html`<p style="margin: 0;">${args.body}</p>` : nothing}
  ${args.footer ? html`<ds-button slot="footer" size="sm" variant="primary">Upgrade</ds-button>` : nothing}
  ${args.footer === 2 ? html`<ds-button slot="footer" size="sm" variant="ghost">Compare plans</ds-button>` : nothing}
</ds-card>`;

const wrap = (inner: TemplateResult): TemplateResult => html`<div style="max-width: 360px;">${inner}</div>`;

const meta: Meta<Args> = {
  // Storybook title = atomic layer + component (03 §3): card.spec.json layer = "molecule".
  title: 'Molecules/Card',
  component: 'ds-card',
  argTypes: {
    variant: { control: 'inline-radio', options: ['outlined', 'elevated'], description: 'Outlined has a hairline border; elevated has a shadow and no border.' },
    media: { control: 'boolean', description: 'The `media` slot: one `img`, `picture` or `video`, shown 16:9.' },
    title: { control: 'text', description: 'The `title` slot: a heading element at the page\'s level.' },
    description: { control: 'text', description: 'The `description` slot: one useful fact.' },
    body: { control: 'text', description: 'The default slot: anything.' },
    footer: { control: { type: 'inline-radio' }, options: [0, 1, 2], description: 'The `footer` slot: how many `ds-button size="sm"` actions (0, 1 or 2).' },
  },
  args: {
    variant: 'outlined',
    media: true,
    title: 'Kindling Pro',
    description: 'Every component, the theme engine and Figma sync for your team.',
    body: '',
    footer: 2,
  },
  parameters: {
    docs: {
      description: {
        component:
          'A grouping surface for related content: optional 16:9 media, a title and a description, a body and one or two footer actions, outlined ' +
          'or elevated. Not interactive by itself. Generated from card.spec.json (0.2.0) · Figma 366:6223.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = { render: (args) => wrap(card(args)) };

export const Outlined: Story = { args: { variant: 'outlined' }, render: (args) => wrap(card(args)) };
export const Elevated: Story = { args: { variant: 'elevated' }, render: (args) => wrap(card(args)) };

export const WithoutMedia: Story = {
  name: 'Without Media',
  args: { media: false, body: 'Your plan renews on 1 December. You can change or cancel it at any time.' },
  render: (args) => wrap(card(args)),
};

export const OneAction: Story = { name: 'One Action', args: { footer: 1 }, render: (args) => wrap(card(args)) };

/**
 * A clickable card is one link stretched over it: the `a` sits inside the title, and two lines of CSS (the `::after` here) cover the card. Both variants are shown: hover each one (the Outlined border steps to the stronger one, the Elevated shadow steps up and gains a thin ring in the same colour, so it reads in dark).
 * The footer sits above the link, so its button stays clickable. The card draws a ring around itself while the link has keyboard focus.
 */
export const Clickable: Story = {
  render: () => html`${STRETCH}<div class="stretch" style="display: flex; gap: 24px; flex-wrap: wrap; align-items: flex-start;">
    ${(['outlined', 'elevated'] as const).map(
      (variant) => html`<div style="flex: 1 1 280px; max-width: 360px;">
        <ds-card variant=${variant}>
          <img slot="media" src=${PICTURE} alt="" />
          <h3 slot="title"><a href="#kindling-${variant}" @click=${(e: Event) => e.preventDefault()}>${variant === 'outlined' ? 'Kindling Pro' : 'Kindling Team'}</a></h3>
          <p slot="description">Every component, the theme engine and Figma sync for your team.</p>
          <ds-button slot="footer" size="sm" variant="secondary" @click=${(e: Event) => e.preventDefault()}>Compare plans</ds-button>
        </ds-card>
      </div>`,
    )}
  </div>`,
};

/** Inside a list item the card has no role of its own, so the list keeps its structure. */
export const InAList: Story = {
  name: 'In A List',
  render: () => html`<ul style="list-style: none; margin: 0; padding: 0; display: grid; gap: 16px; max-width: 360px;">
    ${['Starter', 'Team'].map((name) => html`<li>${card({ variant: 'outlined', title: name, description: `The ${name} plan.`, footer: 1 })}</li>`)}
  </ul>`,
};

/** A long title, an unbroken string and two actions in a narrow column: the title wraps, the media keeps 16:9, nothing scrolls sideways. */
export const LongContent: Story = {
  name: 'Long Content',
  render: () =>
    html`<div style="max-width: 280px;">
      ${card({
        media: true,
        title: 'A subscription with a very long name that has to wrap onto several lines',
        description: 'Reference ERR_CARD_DECLINED_INSUFFICIENT_FUNDS_0000123456789 for the invoice.',
        footer: 2,
      })}
    </div>`,
};

const caption = 'font: 12px/16px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-muted);';

/** Both variants, with and without media. */
export const Overview: Story = {
  render: () => html`
    <div style="display: grid; gap: 32px; max-width: 960px;">
      ${(['with media', 'without media'] as const).map(
        (kind) => html`
          <section>
            <div style="${caption} margin-bottom: 12px;">${kind}</div>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 360px)); gap: 24px; align-items: start;">
              ${(['outlined', 'elevated'] as const).map(
                (variant) => html`<figure style="margin: 0; min-width: 0; display: grid; gap: 8px;">
                  ${card({ variant, media: kind === 'with media', title: 'Kindling Pro', description: 'Every component, the theme engine and Figma sync for your team.', body: kind === 'with media' ? '' : 'Renews on 1 December.', footer: 2 })}
                  <figcaption style="${caption}">${variant}</figcaption>
                </figure>`,
              )}
            </div>
          </section>
        `,
      )}
    </div>
  `,
};
