// TEMPORARY (removed before the pull request): the Combobox without its Safari announcements, to hear whether Safari reads the options by itself.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { ref } from 'lit/directives/ref.js';
import '@kindling-ds/core';

export default { title: 'Probe/Combobox' } satisfies Meta;
export const NativeOnly: StoryObj = {
  name: 'Native Only',
  render: () => html`<div style="min-block-size:300px;max-inline-size:320px"><ds-combobox label="Fruit" placeholder="Choose a fruit" ${ref((el) => { if (el) (el as unknown as { announce: () => void }).announce = () => undefined; })}>
    <ds-listbox-option value="apple">Apple</ds-listbox-option><ds-listbox-option value="banana">Banana</ds-listbox-option><ds-listbox-option value="date">Date</ds-listbox-option></ds-combobox></div>`,
};
