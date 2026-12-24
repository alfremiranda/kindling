// TEMPORARY (removed before the pull request): versions of "what is read when the list opens", compared in one VoiceOver run.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { ref } from 'lit/directives/ref.js';
import '@kindling-ds/core';

type Patched = HTMLElement & Record<string, any>;
/** Holds the active option (and what Safari is told) back for `ms` after the list opens. `pointAt: false` never points at it until the first key. */
const patch = (ms: number, how: 'polite' | 'assertive', pointAt = true) => ref((el) => {
  const c = el as Patched | undefined;
  if (!c || c.probe) return;
  c.probe = true;
  let hold = false;
  let option: unknown;
  const sync = c.syncActiveDescendant.bind(c);
  const announce = c.announce.bind(c);
  c.syncActiveDescendant = () => { if (!hold) sync(); };
  c.announce = (h: string, o: unknown) => { if (h === 'polite') option = o; else { hold = false; announce(h, o); sync(); } };
  c.addEventListener('ds-open', () => {
    hold = true;
    setTimeout(() => {
      if (!c.open || !hold) return;
      if (pointAt) { hold = false; sync(); }
      if (option) announce(how, option);
    }, ms);
  });
});
const box = (p: ReturnType<typeof patch>) => html`<div style="min-block-size:300px;max-inline-size:320px"><ds-combobox label="Fruit" placeholder="Choose a fruit" ${p}>
  <ds-listbox-option value="apple">Apple</ds-listbox-option><ds-listbox-option value="banana">Banana</ds-listbox-option><ds-listbox-option value="date">Date</ds-listbox-option></ds-combobox></div>`;
export default { title: 'Probe/Combobox' } satisfies Meta;
export const After150: StoryObj = { name: 'After 150', render: () => box(patch(150, 'polite')) };
export const After600: StoryObj = { name: 'After 600', render: () => box(patch(600, 'polite')) };
export const Assertive600: StoryObj = { name: 'Assertive 600', render: () => box(patch(600, 'assertive')) };
export const NotPointed: StoryObj = { name: 'Not Pointed', render: () => box(patch(300, 'polite', false)) };
