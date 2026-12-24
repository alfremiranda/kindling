// TEMPORARY (removed before the pull request): why Safari reads one Menu and not another. The page reports what happens to the server's log.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, type TemplateResult } from 'lit';
import { ref } from 'lit/directives/ref.js';
import '@kindling-ds/core';

const watch = (id: string) => ref((el) => {
  if (!el || (el as { w?: boolean }).w) return;
  (el as { w?: boolean }).w = true;
  let n = 0;
  const name = (t: EventTarget | null) => (t instanceof Element ? `${t.localName}:${(t.textContent ?? '').trim().slice(0, 12)}` : String(t));
  const say = (what: string) => void fetch(`/probe-beacon?s=${id}&n=${++n}&t=${Math.round(performance.now())}&e=${encodeURIComponent(what)}&active=${encodeURIComponent(name(document.activeElement))}&pageFocus=${document.hasFocus()}`).catch(() => undefined);
  for (const type of ['focusin', 'keydown', 'click', 'ds-open', 'ds-close', 'ds-activate']) document.addEventListener(type, (e) => say(`${type}${e instanceof KeyboardEvent ? `[${e.key}]` : ''}${type === 'ds-close' ? `[${(e as CustomEvent).detail.reason}]` : ''} on ${name(e.target)}`), true);
  addEventListener('blur', () => say('window blur'));
  addEventListener('focus', () => say('window focus'));
  say('ready');
});
const plain = (labels: string[]) => labels.map((l) => html`<ds-menu-item>${l}</ds-menu-item>`);
const FOUR = ['Edit', 'Duplicate', 'Move', 'Delete'];
const menu = (id: string, label: string, rows: TemplateResult | TemplateResult[]) => html`<div style="min-block-size:320px"><ds-menu ${watch(id)}><button slot="trigger">${label}</button>${rows}</ds-menu></div>`;
export default { title: 'Probe/Menu' } satisfies Meta;
export const ActionsPlain: StoryObj = { name: 'Actions Plain', render: () => menu('actions-plain', 'Actions', plain(FOUR)) };
export const ViewPlain: StoryObj = { name: 'View Plain', render: () => menu('view-plain', 'View', plain(FOUR)) };
export const ActionsCheckable: StoryObj = { name: 'Actions Checkable', render: () => menu('actions-checkable', 'Actions', [...plain(FOUR), html`<ds-menu-item type="checkbox" checked>Show grid</ds-menu-item>`]) };
export const ViewEight: StoryObj = { name: 'View Eight', render: () => menu('view-eight', 'View', plain([...FOUR, 'Copy', 'Paste', 'Print', 'Share'])) };
