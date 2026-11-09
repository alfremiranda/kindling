/**
 * The React Toast is controlled (ruled 2026-11-09): it always cancels ds-dismiss, calls onDsDismiss, and leaves only when React
 * unmounts it. These run the real wrapper with real React 19 in happy-dom.
 */
import { describe, it, expect, afterEach, vi } from 'vitest';
import * as React from 'react';
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Toast } from './Toast.js';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | undefined;
let host: HTMLElement | undefined;

async function render(node: React.ReactNode): Promise<HTMLElement> {
  host = document.createElement('div');
  document.body.appendChild(host);
  root = createRoot(host);
  await act(async () => root!.render(node));
  await customElements.whenDefined('ds-toast');
  const el = host.querySelector('ds-toast') as HTMLElement & { updateComplete: Promise<boolean> };
  await el.updateComplete;
  return el;
}
const closeButton = (el: HTMLElement) => el.shadowRoot!.querySelector<HTMLButtonElement>('.close')!;

afterEach(async () => {
  await act(async () => root?.unmount());
  host?.remove();
  document.body.innerHTML = '';
  vi.restoreAllMocks();
});

describe('toast-cmp-4 · the React Toast is controlled', () => {
  it('cancels ds-dismiss and calls onDsDismiss with the reason, so the toast stays until React unmounts it', async () => {
    const seen: Array<[boolean, string]> = [];
    const el = await render(<Toast duration={0} onDsDismiss={(e) => seen.push([e.defaultPrevented, (e as CustomEvent).detail.reason])}>Saved</Toast>);
    closeButton(el).click();
    expect(seen).toEqual([[true, 'close']]);
    expect(el.isConnected).toBe(true);
  });

  it('a state-driven dismissal unmounts cleanly, and unmounting later does not throw', async () => {
    function Controlled() {
      const [shown, setShown] = React.useState(true);
      return shown ? <Toast duration={0} onDsDismiss={() => setShown(false)}>Saved</Toast> : <p>gone</p>;
    }
    const el = await render(<Controlled />);
    await act(async () => closeButton(el).click());
    expect(host!.querySelector('ds-toast')).toBeNull();
    expect(host!.textContent).toBe('gone');
    await expect(act(async () => root!.unmount())).resolves.not.toThrow();
    root = undefined;
  });

  it('a timeout is reported the same way and the toast stays for React to unmount', async () => {
    vi.useFakeTimers();
    const reasons: string[] = [];
    const el = await render(<Toast duration={500} onDsDismiss={(e) => reasons.push((e as CustomEvent).detail.reason)}>Saved</Toast>);
    await vi.advanceTimersByTimeAsync(600);
    vi.useRealTimers();
    expect(reasons).toEqual(['timeout']);
    expect(el.isConnected).toBe(true);
  });

  it('warns in development when there is no onDsDismiss, and not when there is', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await render(<Toast duration={0}>Saved</Toast>);
    expect(warn).toHaveBeenCalledTimes(1);
    expect(String(warn.mock.calls[0]![0])).toContain('onDsDismiss');
    warn.mockClear();
    await act(async () => root!.unmount());
    root = undefined;
    await render(<Toast duration={0} onDsDismiss={() => {}}>Saved</Toast>);
    expect(warn).not.toHaveBeenCalled();
  });
});
