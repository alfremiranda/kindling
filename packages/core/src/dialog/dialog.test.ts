/**
 * dialog.test.ts — dialog.ac.md turned into tests, one `describe` per testable criterion id (AC2).
 *
 * happy-dom renders shadow DOM and computes attributes, events and slots, but has no layout or paint engine, no top layer, no
 * inertness and no accessibility tree. So the styling criteria are asserted against the real wiring (the token references baked into
 * `static styles`, cross-checked against packages/tokens/dist/tokens.css and dialog.spec.json); the modal behaviour (inert page, focus
 * trap, the toast above the backdrop, the dividers, the computed colours) is the browser's job:
 * apps/storybook/scripts/verify-dialog-browser.mjs checks it in Chromium.
 */
import { describe, it, expect, afterEach, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { CSSResult } from 'lit';
import axe from 'axe-core';
import { DsDialog } from './ds-dialog.js';
import { toast, DsToaster, activeToastHost } from '../toast/ds-toaster.js';

const tokensCss = readFileSync(resolve(process.cwd(), '../tokens/dist/tokens.css'), 'utf8');
const spec = JSON.parse(readFileSync(resolve(process.cwd(), 'src/dialog/dialog.spec.json'), 'utf8'));
const flat = (styles: unknown): CSSResult[] => [styles].flat(Infinity) as CSSResult[];
const css = flat(DsDialog.styles).map((s) => s.cssText).join('\n');
function rule(selector: string): string {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`no rule for ${selector}`);
  return css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start));
}

const BODY = '<p>People you invite can view this project.</p><ds-input id="in"></ds-input>';
const FOOTER = '<ds-button slot="footer" id="cancel" data-ds-close="cancel">Cancel</ds-button><ds-button slot="footer" id="ok" data-ds-close="confirm">Send</ds-button>';
async function mount(attrs: Record<string, string> = {}, content = `<span slot="title">Invite people</span>${BODY}${FOOTER}`): Promise<DsDialog> {
  const el = document.createElement('ds-dialog') as DsDialog;
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.innerHTML = content;
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}
const q = (el: DsDialog, sel: string) => el.shadowRoot!.querySelector(sel) as HTMLElement | null;
const native = (el: DsDialog) => q(el, 'dialog') as HTMLDialogElement;
const open = async (el: DsDialog) => {
  el.open = true;
  await el.updateComplete;
};
const closeEvents = (el: DsDialog) => {
  const seen: Array<{ reason: string; returnValue: string }> = [];
  el.addEventListener('ds-close', (e) => seen.push((e as CustomEvent).detail));
  return seen;
};

afterEach(() => {
  document.body.innerHTML = '';
  document.documentElement.style.overflow = '';
});

describe('dialog-bld-1', () => {
  it('the surface, the border, the text, the close button, the dividers and the backdrop come from dialog/<property> tokens', () => {
    expect(rule('dialog')).toContain('border: var(--_bw) solid var(--ds-dialog-border)');
    expect(rule('dialog')).toContain('background: var(--ds-dialog-background)');
    expect(rule('.title')).toContain('color: var(--ds-dialog-title-foreground)');
    expect(rule('.body')).toContain('color: var(--ds-dialog-body-foreground)');
    expect(rule('.close')).toContain('color: var(--ds-dialog-close-foreground)');
    expect(rule('.divider')).toContain('background: var(--ds-dialog-divider)');
    expect(rule('dialog::backdrop')).toContain('background: var(--ds-dialog-scrim)');
  });
  it('every component token in the spec exists in tokens.css, as the CSS variable the styles use', () => {
    const own = (spec.tokens as Array<{ path: string; tier: string }>).filter((t) => t.tier === 'component' && t.path.startsWith('dialog/'));
    expect(own.length).toBe(10);
    for (const t of own) {
      const name = `--ds-${t.path.replaceAll('/', '-')}`;
      expect(tokensCss, t.path).toContain(`${name}:`);
      expect(css, t.path).toContain(name);
    }
  });
  it('R2/R1: no colour literal, no raw px, no primitive token anywhere in the styles', () => {
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b/i);
    expect(css).not.toMatch(/\brgba?\(|\bhsla?\(/i);
    expect(css).not.toContain('--ds-color-primitive');
    expect(css).not.toContain('--ds-primitive');
    expect(css.replace(/\*\s*1px/g, '')).not.toMatch(/\d+(\.\d+)?px/);
  });
});

describe('dialog-bld-2', () => {
  it('the widths are dialog/width/sm, md and lg, clamped to the viewport less the gutter', () => {
    expect(css).toContain('--_w: calc(var(--ds-dialog-width-md, 560) * 1px)');
    expect(rule(":host([size='sm'])")).toContain('--ds-dialog-width-sm');
    expect(rule(":host([size='lg'])")).toContain('--ds-dialog-width-lg');
    expect(rule('dialog')).toContain('inline-size: min(var(--_w), calc(100vw - 2 * var(--_gutter)))');
    expect(rule('dialog')).toContain('max-block-size: calc(100dvh - 2 * var(--_gutter))');
    expect(css).toContain('--_gutter: calc(var(--ds-spacing-inline-lg, 16) * 1px)');
  });
  it('the corners, border, shadow, padding, gaps and close button come from tokens', async () => {
    expect(css).toContain('--_rad: calc(var(--ds-radius-surface, 16) * 1px)');
    expect(css).toContain('--_bw: calc(var(--ds-size-border-default, 1) * 1px)');
    expect(rule('dialog')).toContain('box-shadow: var(--ds-elevation-5)');
    expect(css).toContain('--_pad: calc(var(--ds-spacing-inset-md, 16) * 1px)');
    expect(css).toContain('--_gap-h: calc(var(--ds-spacing-inline-md, 12) * 1px)');
    expect(css).toContain('--_gap-f: calc(var(--ds-spacing-inline-sm, 8) * 1px)');
    expect(css).toContain('--_close: calc(var(--ds-size-component-sm, 32) * 1px)');
    expect(css).toContain('--_rad-c: calc(var(--ds-radius-control, 6) * 1px)');
    expect(rule('.footer')).toContain('justify-content: flex-end');
    expect(q(await mount(), '.close ds-icon')?.getAttribute('size')).toBe('md');
  });
});

describe('dialog-bld-3', () => {
  it('the title is an h2 in typography/heading/sm and the body is typography/body/md', async () => {
    const el = await mount();
    expect(q(el, 'h2.title')).not.toBeNull();
    expect(rule('.title')).toContain('--ds-typography-size-heading-sm');
    expect(rule('.title')).toContain('--ds-typography-line-height-heading-sm');
    expect(rule('.body')).toContain('--ds-typography-size-body-md');
    expect(rule('.body')).toContain('--ds-typography-line-height-body-md');
  });
});

describe('dialog-bld-4', () => {
  it('defaults: closed, md, default intent, a close button; no footer room until one is slotted', async () => {
    const el = await mount({}, '<span slot="title">Plan</span><p>Text</p>');
    expect(el.open).toBe(false);
    expect(el.size).toBe('md');
    expect(el.intent).toBe('default');
    expect(el.closable).toBe(true);
    expect(native(el).open).toBe(false);
    expect(q(el, '.close')).not.toBeNull();
    expect(q(el, '.footer')!.hidden).toBe(true);
    const button = document.createElement('ds-button');
    button.slot = 'footer';
    el.appendChild(button);
    q(el, 'slot[name="footer"]')!.dispatchEvent(new Event('slotchange'));
    await el.updateComplete;
    expect(q(el, '.footer')!.hidden).toBe(false);
  });
});

describe('dialog-bld-5', () => {
  it('closable="false" removes the close button, and Escape still closes', async () => {
    const el = await mount({ closable: 'false' });
    expect(q(el, '.close')).toBeNull();
    await open(el);
    native(el).dispatchEvent(new Event('cancel', { cancelable: true }));
    await el.updateComplete;
    expect(el.open).toBe(false);
  });
});

describe('dialog-bld-6', () => {
  it('size and intent reflect', async () => {
    const el = await mount({ size: 'lg', intent: 'destructive' });
    expect(el.getAttribute('size')).toBe('lg');
    expect(el.getAttribute('intent')).toBe('destructive');
  });
});

describe('dialog-int-1', () => {
  it('open opens the native dialog with showModal, clearing it closes it, and the attribute follows', async () => {
    const el = await mount();
    const dialog = native(el);
    const showModal = vi.spyOn(dialog, 'showModal');
    await open(el);
    expect(showModal).toHaveBeenCalledTimes(1);
    expect(dialog.open).toBe(true);
    expect(el.hasAttribute('open')).toBe(true);
    el.open = false;
    await el.updateComplete;
    expect(dialog.open).toBe(false);
    expect(el.hasAttribute('open')).toBe(false);
  });
  it('the attribute opens it too, from the first render', async () => {
    const el = await mount({ open: '' });
    expect(native(el).open).toBe(true);
  });
});

describe('dialog-int-2', () => {
  it('Escape fires ds-close with reason escape and closes; a listener can cancel it', async () => {
    const el = await mount();
    const seen = closeEvents(el);
    await open(el);
    const escape = new Event('cancel', { cancelable: true });
    native(el).dispatchEvent(escape);
    expect(escape.defaultPrevented).toBe(true);
    await el.updateComplete;
    expect(seen).toEqual([{ reason: 'escape', returnValue: '' }]);
    expect(el.open).toBe(false);
    const stay = await mount();
    stay.addEventListener('ds-close', (e) => e.preventDefault());
    await open(stay);
    native(stay).dispatchEvent(new Event('cancel', { cancelable: true }));
    await stay.updateComplete;
    expect(stay.open).toBe(true);
    expect(native(stay).open).toBe(true);
  });
});

describe('dialog-int-3', () => {
  it('the close button fires ds-close with reason close-button and closes', async () => {
    const el = await mount();
    const seen = closeEvents(el);
    await open(el);
    q(el, '.close')!.click();
    await el.updateComplete;
    expect(seen).toEqual([{ reason: 'close-button', returnValue: '' }]);
    expect(el.open).toBe(false);
    expect(q(el, '.close')!.getAttribute('aria-label')).toBe('Close');
  });
});

describe('dialog-int-4', () => {
  const pressBackdrop = (el: DsDialog) => {
    const dialog = native(el);
    vi.spyOn(dialog, 'getBoundingClientRect').mockReturnValue({ left: 100, right: 500, top: 100, bottom: 400, width: 400, height: 300, x: 100, y: 100, toJSON: () => ({}) });
    dialog.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 10, clientY: 10 }));
  };
  it('a default dialog closes on the backdrop; a press inside its box does not', async () => {
    const el = await mount();
    const seen = closeEvents(el);
    await open(el);
    const dialog = native(el);
    vi.spyOn(dialog, 'getBoundingClientRect').mockReturnValue({ left: 100, right: 500, top: 100, bottom: 400, width: 400, height: 300, x: 100, y: 100, toJSON: () => ({}) });
    dialog.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 200, clientY: 200 }));
    expect(el.open).toBe(true);
    pressBackdrop(el);
    await el.updateComplete;
    expect(seen).toEqual([{ reason: 'backdrop', returnValue: '' }]);
    expect(el.open).toBe(false);
  });
  it('a destructive dialog ignores the backdrop', async () => {
    const el = await mount({ intent: 'destructive' });
    await open(el);
    pressBackdrop(el);
    await el.updateComplete;
    expect(el.open).toBe(true);
  });
});

describe('dialog-int-5', () => {
  it('data-ds-close closes with reason action and its value as the return value', async () => {
    const el = await mount();
    const seen = closeEvents(el);
    await open(el);
    el.querySelector<HTMLElement>('#ok')!.click();
    await el.updateComplete;
    expect(seen).toEqual([{ reason: 'action', returnValue: 'confirm' }]);
    expect(el.returnValue).toBe('confirm');
    expect(el.open).toBe(false);
  });
  it('close() does it from code, and is cancellable', async () => {
    const el = await mount();
    await open(el);
    expect(el.close('done')).toBe(true);
    expect(el.returnValue).toBe('done');
    const stay = await mount();
    stay.addEventListener('ds-close', (e) => e.preventDefault());
    await open(stay);
    expect(stay.close()).toBe(false);
    expect(stay.open).toBe(true);
  });
});

describe('dialog-int-6', () => {
  it('focus goes to the first focusable element of the body', async () => {
    const el = await mount();
    const input = el.querySelector<HTMLElement>('#in')!;
    const spy = vi.spyOn(input, 'focus');
    await open(el);
    expect(spy).toHaveBeenCalled();
  });
  it('a destructive dialog focuses its first action, the cancel', async () => {
    const el = await mount({ intent: 'destructive' });
    const cancel = el.querySelector<HTMLElement>('#cancel')!;
    const input = el.querySelector<HTMLElement>('#in')!;
    const cancelFocus = vi.spyOn(cancel, 'focus');
    const inputFocus = vi.spyOn(input, 'focus');
    await open(el);
    expect(cancelFocus).toHaveBeenCalled();
    expect(inputFocus).not.toHaveBeenCalled();
  });
  it('with nothing else focusable the footer, and then the close button, take it', async () => {
    const withFooter = await mount({}, `<span slot="title">T</span><p>Text</p>${FOOTER}`);
    const cancel = withFooter.querySelector<HTMLElement>('#cancel')!;
    const spy = vi.spyOn(cancel, 'focus');
    await open(withFooter);
    expect(spy).toHaveBeenCalled();
    const bare = await mount({}, '<span slot="title">T</span><p>Text</p>');
    const close = q(bare, '.close')!;
    const closeFocus = vi.spyOn(close, 'focus');
    await open(bare);
    expect(closeFocus).toHaveBeenCalled();
  });
  it('a disabled or hidden control is skipped', async () => {
    const el = await mount({}, `<span slot="title">T</span><button disabled id="a">a</button><button hidden id="b">b</button><button id="c">c</button>`);
    const c = el.querySelector<HTMLElement>('#c')!;
    const spy = vi.spyOn(c, 'focus');
    await open(el);
    expect(spy).toHaveBeenCalled();
  });
});

describe('dialog-int-7', () => {
  it('focus returns to the element that had it before the dialog opened', async () => {
    const opener = document.createElement('button');
    document.body.appendChild(opener);
    opener.focus();
    const el = await mount();
    await open(el);
    const spy = vi.spyOn(opener, 'focus');
    el.open = false;
    await el.updateComplete;
    expect(spy).toHaveBeenCalled();
  });
  it('an opener that left the page is not focused', async () => {
    const opener = document.createElement('button');
    document.body.appendChild(opener);
    opener.focus();
    const el = await mount();
    await open(el);
    opener.remove();
    el.open = false;
    await el.updateComplete;
    expect(document.activeElement === opener).toBe(false);
  });
});

describe('dialog-int-8', () => {
  it('the page does not scroll while a dialog is open, and gets its scroll back', async () => {
    document.documentElement.style.overflow = 'auto';
    const a = await mount();
    await open(a);
    expect(document.documentElement.style.overflow).toBe('hidden');
    a.open = false;
    await a.updateComplete;
    expect(document.documentElement.style.overflow).toBe('auto');
  });
  it('removing an open dialog from the page gives the scroll back', async () => {
    const el = await mount();
    await open(el);
    el.remove();
    expect(document.documentElement.style.overflow).toBe('');
  });
});

describe('dialog-int-9', () => {
  it('the dividers show while there is content above or below, and the header and footer are outside the scrolling body', async () => {
    const el = await mount();
    await open(el);
    const body = q(el, '.body')!;
    const set = (top: number, height: number, client: number) => {
      Object.defineProperty(body, 'scrollTop', { configurable: true, value: top });
      Object.defineProperty(body, 'scrollHeight', { configurable: true, value: height });
      Object.defineProperty(body, 'clientHeight', { configurable: true, value: client });
      body.dispatchEvent(new Event('scroll'));
    };
    const shown = async () => {
      await el.updateComplete;
      return Array.from(el.shadowRoot!.querySelectorAll('.divider')).map((d) => d.classList.contains('show'));
    };
    set(0, 600, 200);
    expect(await shown()).toEqual([false, true]);
    expect(body.getAttribute('tabindex')).toBe('0'); // a body that scrolls takes a tab stop (SC 2.1.1)
    set(100, 600, 200);
    expect(await shown()).toEqual([true, true]);
    set(400, 600, 200);
    expect(await shown()).toEqual([true, false]);
    set(0, 200, 200);
    expect(await shown()).toEqual([false, false]);
    expect(rule('.body')).toContain('overflow-y: auto');
    expect(body.hasAttribute('tabindex')).toBe(false); // nothing to scroll: no tab stop

    expect(rule('.header')).not.toContain('overflow');
    expect(rule('.footer')).not.toContain('overflow');
  });
});

describe('dialog-trn-1', () => {
  it('it fades and scales in over duration/fast, and the backdrop fades', () => {
    expect(css).toContain('animation: enter var(--ds-duration-fast, 120ms) var(--ds-easing-standard, ease) both');
    expect(css).toContain('animation: fade var(--ds-duration-fast, 120ms) var(--ds-easing-standard, ease) both');
    expect(css).toContain('transform: scale(0.98)');
  });
});

describe('dialog-a11y-1', () => {
  it('the native dialog is named by the title and described by the first paragraph', async () => {
    const el = await mount();
    const dialog = native(el) as HTMLDialogElement & { ariaDescribedByElements?: Element[] | null };
    expect(dialog.getAttribute('aria-labelledby')).toBe('title');
    expect(q(el, '#title')!.tagName).toBe('H2');
    const described = dialog.ariaDescribedByElements?.[0]?.textContent ?? dialog.getAttribute('aria-description');
    expect(described).toContain('People you invite');
  });
  it('without a title there is no name attribute, and a first element that is not a paragraph is no description', async () => {
    const el = await mount({}, '<div>not a paragraph</div>');
    expect(native(el).hasAttribute('aria-labelledby')).toBe(false);
    expect(native(el).hasAttribute('aria-description')).toBe(false);
  });
});

describe('dialog-a11y-2', () => {
  it('axe finds no violations in an open dialog', async () => {
    const el = await mount({ open: '' });
    const result = await axe.run(el, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations.map((v) => v.id)).toEqual([]);
  });
});

describe('dialog-a11y-3', () => {
  it('forced colours keep a border and system colours', () => {
    const forced = css.slice(css.indexOf('@media (forced-colors: active)'));
    expect(forced).toContain('solid CanvasText');
    expect(forced).toContain('ButtonText');
    expect(forced).toContain('Highlight');
  });
});

describe('dialog-a11y-4', () => {
  it('the close button is 32 square with the double ring for keyboard focus', () => {
    expect(rule('.close')).toContain('inline-size: var(--_close)');
    expect(rule('.close')).toContain('block-size: var(--_close)');
    expect(rule('.close:focus-visible')).toContain('outline: var(--_bw-focus) solid var(--ds-color-action-primary-focus)');
    expect(rule('.close:focus-visible')).toContain('outline-offset: var(--_bw-focus)');
  });
});

describe('dialog-rsp-1', () => {
  it('the dialog is clamped to the viewport and the body is what scrolls', () => {
    expect(rule('dialog')).toContain('max-block-size: calc(100dvh - 2 * var(--_gutter))');
    expect(rule('dialog')).toContain('overflow: hidden');
    expect(rule('.body')).toContain('min-block-size: 0');
    expect(rule('.title')).toContain('overflow-wrap: anywhere');
  });
});

describe('dialog-cmp-1 (toast host)', () => {
  it('while a dialog is open toast() goes to its own toaster, which is a manual popover; with none open it goes to the page', async () => {
    const page = document.createElement('ds-toaster') as DsToaster;
    document.body.appendChild(page);
    const el = await mount();
    const own = q(el, 'ds-toaster') as DsToaster;
    expect(own.getAttribute('popover')).toBe('manual');
    expect(toast({ title: 'Before', duration: 0 }).element.parentElement).toBe(page);
    await open(el);
    expect(activeToastHost()).toBe(own);
    const inside = toast({ title: 'Inside', duration: 0 });
    expect(inside.element.parentElement).toBe(own);
    expect(inside.element.getRootNode()).toBe(el.shadowRoot);
    el.open = false;
    await el.updateComplete;
    expect(activeToastHost()).toBe(page);
  });
  it('the popover is shown and hidden with the dialog where the browser has popovers', async () => {
    const el = await mount();
    const own = q(el, 'ds-toaster') as DsToaster & { showPopover?: () => void; hidePopover?: () => void };
    own.showPopover = vi.fn();
    own.hidePopover = vi.fn();
    await open(el);
    expect(own.showPopover).toHaveBeenCalledTimes(1);
    el.open = false;
    await el.updateComplete;
    expect(own.hidePopover).toHaveBeenCalledTimes(1);
  });
});

describe('dialog-cmp-2 (toasts follow the dialog out)', () => {
  it('live toasts move to the page toaster when the dialog closes, oldest first so the order holds', async () => {
    const page = document.createElement('ds-toaster') as DsToaster;
    document.body.appendChild(page);
    const el = await mount();
    await open(el);
    const a = toast({ title: 'A', duration: 0 });
    const b = toast({ title: 'B', duration: 0 });
    el.open = false;
    await el.updateComplete;
    expect(a.element.parentElement).toBe(page);
    expect(b.element.parentElement).toBe(page);
    expect(page.toasts.map((t) => t.textContent)).toEqual(['B', 'A']);
  });
  it('they move to a page toaster created for the purpose when there is none, and to the next dialog when one is under', async () => {
    const lower = await mount();
    await open(lower);
    const upper = await mount();
    await open(upper);
    const t = toast({ title: 'T', duration: 0 });
    expect(t.element.getRootNode()).toBe(upper.shadowRoot);
    upper.open = false;
    await upper.updateComplete;
    expect(t.element.getRootNode()).toBe(lower.shadowRoot);
    lower.open = false;
    await lower.updateComplete;
    expect(t.element.isConnected).toBe(true);
    expect(t.element.parentElement!.localName).toBe('ds-toaster');
    expect(document.body.contains(t.element)).toBe(true);
  });
  it('an unregistered host leaves the registry when it leaves the page', async () => {
    const el = await mount();
    await open(el);
    const own = q(el, 'ds-toaster') as DsToaster;
    el.remove();
    expect(activeToastHost()).not.toBe(own);
  });
});
