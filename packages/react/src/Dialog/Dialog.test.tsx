/**
 * The React Dialog is controlled (like Alert and Toast): it always cancels ds-close, calls onDsClose, and closes only when `open` goes false.
 * These run the real wrapper with real React 19 in happy-dom.
 */
import { describe, it, expect, afterEach, vi } from 'vitest';
import * as React from 'react';
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Dialog } from './Dialog.js';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | undefined;
let host: HTMLElement | undefined;

async function render(node: React.ReactNode): Promise<HTMLElement & { open: boolean; updateComplete: Promise<boolean> }> {
  host = document.createElement('div');
  document.body.appendChild(host);
  root = createRoot(host);
  await act(async () => root!.render(node));
  await customElements.whenDefined('ds-dialog');
  const dialog = host.querySelector('ds-dialog') as HTMLElement & { open: boolean; updateComplete: Promise<boolean> };
  await dialog.updateComplete;
  return dialog;
}
const closeButton = (dialog: HTMLElement) => dialog.shadowRoot!.querySelector<HTMLButtonElement>('.close')!;

afterEach(async () => {
  await act(async () => root?.unmount());
  host?.remove();
  document.body.innerHTML = '';
  vi.restoreAllMocks();
});

describe('dialog-cmp-3 · the React Dialog is controlled', () => {
  it('cancels ds-close and calls onDsClose, so the dialog stays open until the open prop goes false', async () => {
    const seen: Array<{ prevented: boolean; reason: string }> = [];
    function App() {
      const [open, setOpen] = React.useState(true);
      return (
        <Dialog open={open} onDsClose={(e) => { seen.push({ prevented: e.defaultPrevented, reason: (e as CustomEvent).detail.reason }); setOpen(false); }}>
          <span slot="title">Title</span>
          <p>Text</p>
        </Dialog>
      );
    }
    const dialog = await render(<App />);
    expect(dialog.open).toBe(true);
    await act(async () => closeButton(dialog).click());
    await dialog.updateComplete;
    expect(seen).toEqual([{ prevented: true, reason: 'close-button' }]);
    expect(dialog.open).toBe(false);
  });
  it('without a state change the dialog stays open, and the close can be asked again', async () => {
    const calls = vi.fn();
    const dialog = await render(<Dialog open onDsClose={calls}><span slot="title">T</span><p>x</p></Dialog>);
    await act(async () => closeButton(dialog).click());
    await dialog.updateComplete;
    expect(dialog.open).toBe(true);
    await act(async () => closeButton(dialog).click());
    expect(calls).toHaveBeenCalledTimes(2);
  });
  it('warns in development when an open dialog has no onDsClose', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await render(<Dialog open><span slot="title">T</span><p>x</p></Dialog>);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('onDsClose'));
  });
  it('dialog-qa-6: a nested dialog\'s ds-close is not the outer onDsClose\'s', async () => {
    const calls = vi.fn();
    const dialog = await render(
      <Dialog open onDsClose={calls}>
        <span slot="title">Outer</span>
        <Dialog open onDsClose={() => {}}>
          <span slot="title">Inner</span>
        </Dialog>
      </Dialog>,
    );
    const inner = dialog.querySelector('ds-dialog') as HTMLElement & { updateComplete: Promise<boolean> };
    await inner.updateComplete;
    await act(async () => closeButton(inner).click());
    expect(calls).not.toHaveBeenCalled();
  });
});
