// TEMPORARY (removed before the pull request): versions of "what is read when the menu opens", compared in one VoiceOver run.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { ref } from 'lit/directives/ref.js';
import '@kindling-ds/core';

type Patched = HTMLElement & Record<string, any>;
/** Moves focus to the first row `ms` after the menu opens; `popover: false` shows it without the top layer. */
const patch = (ms: number, popover = true) => ref((el) => {
  const m = el as Patched | undefined;
  if (!m || m.probe) return;
  m.probe = true;
  if (!popover) void m.updateComplete.then(() => {
    const p = m.shadowRoot!.querySelector<HTMLElement>('.menu')!;
    p.removeAttribute('popover');
    p.style.display = 'none';
    p.showPopover = () => { p.style.display = 'block'; };
    p.hidePopover = () => { p.style.display = 'none'; };
  });
  if (!ms) return;
  let opening = false;
  const focus = m.focusItem.bind(m);
  m.addEventListener('ds-open', () => { opening = true; });
  m.focusItem = (row: unknown) => { if (opening) { opening = false; setTimeout(() => { if (m.open) focus(row); }, ms); } else focus(row); };
});
const menu = (p: ReturnType<typeof patch>) => html`<div style="min-block-size:300px"><ds-menu ${p}><button slot="trigger">Actions</button>
  <ds-menu-item>Edit</ds-menu-item><ds-menu-item>Duplicate</ds-menu-item><ds-menu-item>Move</ds-menu-item><ds-menu-item>Delete</ds-menu-item></ds-menu></div>`;
export default { title: 'Probe/Menu' } satisfies Meta;
export const AsBuilt: StoryObj = { name: 'As Built', render: () => menu(patch(0)) };
export const After50: StoryObj = { name: 'After 50', render: () => menu(patch(50)) };
export const After300: StoryObj = { name: 'After 300', render: () => menu(patch(300)) };
export const After800: StoryObj = { name: 'After 800', render: () => menu(patch(800)) };
export const NoPopover: StoryObj = { name: 'No Popover', render: () => menu(patch(0, false)) };
