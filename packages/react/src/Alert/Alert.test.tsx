/**
 * The React Alert is controlled (ruled 2026-11-09, alert-qa-2): it always cancels ds-dismiss, calls onDsDismiss, and leaves only when
 * React unmounts it. These run the real wrapper with real React 19 in happy-dom.
 */
import { describe, it, expect, afterEach, vi } from 'vitest';
import * as React from 'react';
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Alert } from './Alert.js';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | undefined;
let host: HTMLElement | undefined;

async function render(node: React.ReactNode): Promise<HTMLElement> {
  host = document.createElement('div');
  document.body.appendChild(host);
  root = createRoot(host);
  await act(async () => root!.render(node));
  await customElements.whenDefined('ds-alert');
  const alert = host.querySelector('ds-alert') as HTMLElement & { updateComplete: Promise<boolean> };
  await alert.updateComplete;
  return alert;
}
const closeButton = (alert: HTMLElement) => alert.shadowRoot!.querySelector<HTMLButtonElement>('.close')!;

afterEach(async () => {
  await act(async () => root?.unmount());
  host?.remove();
  document.body.innerHTML = '';
  vi.restoreAllMocks();
});

describe('alert-cmp-2 · the React Alert is controlled', () => {
  it('cancels ds-dismiss and calls onDsDismiss, so the alert stays in the DOM until React unmounts it', async () => {
    const seen: boolean[] = [];
    const alert = await render(<Alert dismissible onDsDismiss={(e) => seen.push(e.defaultPrevented)}>Message</Alert>);
    closeButton(alert).click();
    expect(seen).toEqual([true]);
    expect(alert.isConnected).toBe(true);
  });

  it('a state-driven dismissal unmounts cleanly, and unmounting later does not throw', async () => {
    function Controlled() {
      const [shown, setShown] = React.useState(true);
      return shown ? <Alert dismissible onDsDismiss={() => setShown(false)}>Message</Alert> : <p>gone</p>;
    }
    const alert = await render(<Controlled />);
    await act(async () => closeButton(alert).click());
    expect(host!.querySelector('ds-alert')).toBeNull();
    expect(host!.textContent).toBe('gone');
    await expect(act(async () => root!.unmount())).resolves.not.toThrow();
    root = undefined;
  });

  it('without a handler the alert is not removed behind React\'s back, and unmounting it does not throw', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const alert = await render(<Alert dismissible>Message</Alert>);
    closeButton(alert).click();
    expect(alert.isConnected).toBe(true);
    await expect(act(async () => root!.unmount())).resolves.not.toThrow();
    root = undefined;
  });

  it('warns once in development when dismissible has no onDsDismiss, and not otherwise', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await render(<Alert dismissible>Message</Alert>);
    expect(warn).toHaveBeenCalledTimes(1);
    expect(String(warn.mock.calls[0]![0])).toContain('onDsDismiss');
    warn.mockClear();
    await act(async () => root!.unmount());
    root = undefined;
    await render(<Alert dismissible onDsDismiss={() => {}}>Message</Alert>);
    await act(async () => root!.unmount());
    root = undefined;
    await render(<Alert>Message</Alert>);
    expect(warn).not.toHaveBeenCalled();
  });

  it('passes the props through to the element', async () => {
    const alert = await render(<Alert tone="danger" live="polite" dismissible dismissLabel="Fermer" onDsDismiss={() => {}}>Message</Alert>);
    expect([alert.getAttribute('tone'), alert.getAttribute('live'), closeButton(alert).getAttribute('aria-label')]).toEqual(['danger', 'polite', 'Fermer']);
  });
});
