/**
 * The React Tabs passes on only its own ds-change: a tablist nested in a panel bubbles its own (tabs-qa-7). These run the real wrapper with real React 19 in happy-dom.
 */
import { describe, it, expect, afterEach, vi } from 'vitest';
import * as React from 'react';
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Tabs, Tab, TabPanel } from './Tabs.js';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | undefined;
let host: HTMLElement | undefined;

async function render(node: React.ReactNode): Promise<HTMLElement> {
  host = document.createElement('div');
  document.body.appendChild(host);
  root = createRoot(host);
  await act(async () => root!.render(node));
  await customElements.whenDefined('ds-tabs');
  return host;
}

afterEach(async () => {
  await act(async () => root?.unmount());
  host?.remove();
  document.body.innerHTML = '';
});

describe('tabs-cmp-1 · the React Tabs is controlled', () => {
  it('cancels ds-change and calls onDsChange: the selected tab is the value prop, and a handler that ignores it changes nothing', async () => {
    const calls: Array<{ prevented: boolean; value: string }> = [];
    const h = await render(
      <Tabs value="a" onDsChange={(e) => calls.push({ prevented: e.defaultPrevented, value: (e as CustomEvent).detail.value })}>
        <Tab value="a">A</Tab>
        <Tab value="b">B</Tab>
        <TabPanel value="a">a</TabPanel>
        <TabPanel value="b">b</TabPanel>
      </Tabs>,
    );
    const el = h.querySelector('ds-tabs') as HTMLElement & { value: string };
    await act(async () => (h.querySelector('ds-tab[value="b"]') as HTMLElement).click());
    expect(calls).toEqual([{ prevented: true, value: 'b' }]);
    expect(el.value).toBe('a');
  });
  it('warns in development without an onDsChange', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await render(<Tabs value="a"><Tab value="a">A</Tab><TabPanel value="a">a</TabPanel></Tabs>);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('onDsChange'));
  });
  it('tabs-qa-34: warns in development when value is undefined', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await render(<Tabs onDsChange={() => {}}><Tab value="a">A</Tab><TabPanel value="a">a</TabPanel></Tabs>);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('pass value'));
    await new Promise((r) => setTimeout(r, 30)); // the core's own naming check runs a frame later
    warn.mockClear();
    await act(async () => root!.unmount());
    await render(<Tabs label="x" value="a" onDsChange={() => {}}><Tab value="a">A</Tab><TabPanel value="a">a</TabPanel></Tabs>);
    await new Promise((r) => setTimeout(r, 30));
    expect(warn).not.toHaveBeenCalled();
  });
  it('onDsChange carries the value of a user selection, and a nested tablist\'s change is not the outer\'s', async () => {
    const outer = vi.fn();
    const inner = vi.fn();
    const h = await render(
      <Tabs value="a" onDsChange={(e) => outer((e as CustomEvent).detail.value)}>
        <Tab value="a">A</Tab>
        <Tab value="b">B</Tab>
        <TabPanel value="a">
          <Tabs value="x" onDsChange={(e) => inner((e as CustomEvent).detail.value)}>
            <Tab value="x">X</Tab>
            <Tab value="y">Y</Tab>
            <TabPanel value="x">x</TabPanel>
            <TabPanel value="y">y</TabPanel>
          </Tabs>
        </TabPanel>
        <TabPanel value="b">b</TabPanel>
      </Tabs>,
    );
    const [outerEl, innerEl] = Array.from(h.querySelectorAll('ds-tabs')) as HTMLElement[];
    await act(async () => (innerEl!.querySelector('ds-tab[value="y"]') as HTMLElement).click());
    expect(inner).toHaveBeenCalledWith('y');
    expect(outer).not.toHaveBeenCalled();
    await act(async () => (outerEl!.querySelector(':scope > ds-tab[value="b"]') as HTMLElement).click());
    expect(outer).toHaveBeenCalledWith('b');
  });
});
