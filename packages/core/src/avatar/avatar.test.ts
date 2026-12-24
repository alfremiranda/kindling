/**
 * avatar.test.ts — avatar.ac.md turned into tests, one `describe` per testable criterion id (AC2).
 *
 * happy-dom renders shadow DOM and computes attributes, events and slots, but has no layout or paint engine and no accessibility tree.
 * So the styling criteria are asserted against the real wiring (the token references baked into `static styles`, cross-checked against
 * packages/tokens/dist/tokens.css and avatar.spec.json); what the avatar derives and says is tested here for real; the computed colours,
 * the box sizes, the overlap and the accessibility tree are the browser's job: apps/storybook/scripts/verify-avatar-browser.mjs checks them in Chromium.
 */
import { describe, it, expect, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { CSSResult } from 'lit';
import axe from 'axe-core';

type Internals = { role: string | null; ariaLabel: string | null; ariaHidden: string | null };
const internalsOf = new WeakMap<HTMLElement, Internals>();
(HTMLElement.prototype as unknown as { attachInternals: () => unknown }).attachInternals = function (this: HTMLElement) {
  const record: Internals = { role: null, ariaLabel: null, ariaHidden: null };
  internalsOf.set(this, record);
  return record;
};

import { DsAvatar, deriveInitials } from './ds-avatar.js';
import { DsAvatarGroup } from './ds-avatar-group.js';

const tokensCss = readFileSync(resolve(process.cwd(), '../tokens/dist/tokens.css'), 'utf8');
const spec = JSON.parse(readFileSync(resolve(process.cwd(), 'src/avatar/avatar.spec.json'), 'utf8'));
const flat = (styles: unknown): CSSResult[] => [styles].flat(Infinity) as CSSResult[];
const css = flat(DsAvatar.styles).map((s) => s.cssText).join('\n');
const groupCss = flat(DsAvatarGroup.styles).map((s) => s.cssText).join('\n');
const rule = (source: string, selector: string): string => {
  const start = source.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`no rule for ${selector}`);
  return source.slice(source.indexOf('{', start) + 1, source.indexOf('}', start));
};

async function mount(attrs: Record<string, string> = {}, props: Partial<DsAvatar> = {}): Promise<DsAvatar> {
  const el = document.createElement('ds-avatar') as DsAvatar;
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  Object.assign(el, props);
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}
const q = (el: Element, sel: string) => el.shadowRoot!.querySelector(sel) as HTMLElement | null;
const info = (el: DsAvatar) => internalsOf.get(el)!;

afterEach(() => {
  document.body.innerHTML = '';
});

describe('avatar-qa-9 · a shape per status at md and lg', () => {
  const md = ":host(:not([size='xs']):not([size='sm']):not([size='lg'])) .status";
  const lg = ":host([size='lg']) .status";
  it('away, busy and offline each draw a shape; online stays a plain dot', () => {
    for (const status of ['away', 'busy', 'offline']) for (const sel of [md, lg]) expect(rule(css, `${sel}[data-status='${status}']::after`)).toContain("content: ''");
    expect(css).not.toContain("data-status='online']::after");
  });
  it('the shape is off at xs and sm, where the dot is 6 and 8 px', () => {
    expect(rule(css, '.status::after')).toContain('content: none');
    expect(css).toContain(":not([size='xs']):not([size='sm'])");
    expect(css).not.toContain(":host(:not([size='xs']):not([size='sm'])) .status");
  });
});

describe('avatar-bld-1', () => {
  it('the box, the initials, the border, the dot and the ring come from avatar/<property> tokens', () => {
    expect(rule(css, '.root')).toContain('background: var(--ds-avatar-background)');
    expect(rule(css, '.root')).toContain('color: var(--ds-avatar-foreground)');
    expect(rule(css, '.root::after')).toContain('var(--ds-avatar-border)');
    expect(css).toContain('--_dot-c: var(--ds-avatar-status-online)');
    expect(rule(css, ".status[data-status='away']")).toContain('--ds-avatar-status-away');
    expect(rule(css, ".status[data-status='busy']")).toContain('--ds-avatar-status-busy');
    expect(rule(css, ".status[data-status='offline']")).toContain('--ds-avatar-status-offline');
    expect(rule(css, '.status')).toContain('var(--ds-avatar-status-ring)');
    expect(rule(css, '.status::after')).toContain('var(--ds-avatar-status-glyph)');
    expect(rule(css, ":host([grouped]) .root")).toContain('var(--ds-avatar-group-ring)');
  });
  it('every component token in the spec exists in tokens.css, as the CSS variable the styles use', () => {
    const own = (spec.tokens as Array<{ path: string; tier: string }>).filter((t) => t.tier === 'component' && t.path.startsWith('avatar/'));
    expect(own.length).toBe(18);
    for (const t of own) {
      const name = `--ds-${t.path.replaceAll('/', '-')}`;
      expect(tokensCss, t.path).toContain(`${name}:`);
      expect(css + groupCss, t.path).toContain(name);
    }
  });
  it('R2/R1: no colour literal, no raw px, no primitive token anywhere in the styles', () => {
    for (const source of [css, groupCss]) {
      expect(source).not.toMatch(/#[0-9a-f]{3,8}\b/i);
      expect(source).not.toMatch(/\brgba?\(|\bhsla?\(/i);
      expect(source).not.toContain('--ds-color-primitive');
      expect(source).not.toContain('--ds-primitive');
      expect(source.replace(/\*\s*1px/g, '')).not.toMatch(/\d+(\.\d+)?px/);
    }
  });
});

describe('avatar-bld-2', () => {
  it('the box, the icon and the dot come from tokens at each size, and the corners from the shape', () => {
    expect(css).toContain('--_s: calc(var(--ds-size-component-md, 40) * 1px)');
    expect(rule(css, ":host([size='xs'])")).toContain('--ds-size-component-xs');
    expect(rule(css, ":host([size='sm'])")).toContain('--ds-size-component-sm');
    expect(rule(css, ":host([size='lg'])")).toContain('--ds-size-component-lg');
    expect(rule(css, ":host([size='xs'])")).toContain('--ds-avatar-status-size-xs');
    expect(rule(css, ":host([size='sm'])")).toContain('--ds-avatar-status-size-sm');
    expect(css).toContain('--ds-avatar-status-size-md');
    expect(rule(css, ":host([size='lg'])")).toContain('--ds-avatar-status-size-lg');
    expect(rule(css, ":host([size='lg'])")).toContain('--ds-size-icon-lg');
    expect(css).toContain('--_rad: calc(var(--ds-radius-full, 9999) * 1px)');
    expect(rule(css, ":host([shape='square'])")).toContain('--ds-radius-control');
    expect(rule(css, '.status')).toContain('inset-inline-end');
  });
});

describe('avatar-bld-3', () => {
  it('the initials are label/sm at xs and sm, label/md at md and heading/sm at lg', () => {
    expect(rule(css, '.root')).toContain('--ds-typography-size-label-md');
    expect(rule(css, ":host([size='xs']) .root,\n    :host([size='sm']) .root")).toContain('--ds-typography-size-label-sm');
    expect(rule(css, ":host([size='lg']) .root")).toContain('--ds-typography-size-heading-sm');
  });
});

describe('avatar-bld-4', () => {
  it('deriveInitials takes the first letters of the first and last word, in capitals; one letter at xs', () => {
    expect(deriveInitials('alfredo miranda')).toBe('AM');
    expect(deriveInitials('Ana Maria de Souza')).toBe('AS');
    expect(deriveInitials('Cher')).toBe('C');
    expect(deriveInitials('  ')).toBe('');
    expect(deriveInitials('Alfredo Miranda', 'xs')).toBe('A');
    expect(deriveInitials('Émile Zola')).toBe('ÉZ');
    expect(deriveInitials('李 小龍')).toBe('李小');
  });
  it('the icon with no name, the initials with a name, initials overriding it', async () => {
    const none = await mount();
    expect(none.type).toBe('icon');
    expect(q(none, '.icon ds-icon')!.getAttribute('name')).toBe('user');
    const named = await mount({ name: 'Alfredo Miranda' });
    expect(named.type).toBe('initials');
    expect(q(named, '.initials')!.textContent).toBe('AM');
    const override = await mount({ name: 'Alfredo Miranda', initials: 'QA' });
    expect(q(override, '.initials')!.textContent).toBe('QA');
    const xs = await mount({ name: 'Alfredo Miranda', size: 'xs' });
    expect(q(xs, '.initials')!.textContent).toBe('A');
  });
  it('the initials stay until the image has loaded, and when it fails; then the image shows and they go', async () => {
    const el = await mount({ name: 'Alfredo Miranda', src: 'x.png' });
    const img = q(el, 'img')!;
    expect(img.classList.contains('loaded')).toBe(false);
    expect(q(el, '.initials')).not.toBeNull();
    img.dispatchEvent(new Event('error'));
    await el.updateComplete;
    expect(el.type).toBe('initials');
    img.dispatchEvent(new Event('load'));
    await el.updateComplete;
    expect(el.type).toBe('image');
    expect(q(el, 'img')!.classList.contains('loaded')).toBe(true);
    expect(q(el, '.initials')).toBeNull();
    el.src = 'y.png';
    await el.updateComplete;
    expect(el.type).toBe('initials'); // the new picture has not loaded yet
  });
  it('a src with no name loads over the icon', async () => {
    const el = await mount({ src: 'x.png' });
    expect(el.type).toBe('icon');
    q(el, 'img')!.dispatchEvent(new Event('load'));
    await el.updateComplete;
    expect(el.type).toBe('image');
  });
});

describe('avatar-bld-5', () => {
  it('the image is lazy, async, empty-alt, covers and is clipped', async () => {
    const el = await mount({ name: 'A B', src: 'x.png' });
    const img = q(el, 'img')!;
    expect(img.getAttribute('loading')).toBe('lazy');
    expect(img.getAttribute('decoding')).toBe('async');
    expect(img.getAttribute('alt')).toBe('');
    expect(rule(css, '.image')).toContain('object-fit: cover');
    expect(rule(css, '.image')).toContain('border-radius: inherit');
  });
});

describe('avatar-bld-6', () => {
  it('a status draws a dot, none draws nothing', async () => {
    const none = await mount({ name: 'A B' });
    expect(q(none, '.status')).toBeNull();
    for (const status of ['online', 'away', 'busy', 'offline']) {
      const el = await mount({ name: 'A B', status });
      expect(q(el, '.status')!.getAttribute('aria-hidden')).toBe('true');
      expect(el.getAttribute('status')).toBe(status);
    }
  });
});

describe('avatar-a11y-1', () => {
  it('an img named by the name, then the status after a comma; a status alone; nothing', async () => {
    const named = await mount({ name: 'Alfredo Miranda' });
    expect(info(named).role).toBe('img');
    expect(info(named).ariaLabel).toBe('Alfredo Miranda');
    const status = await mount({ name: 'Alfredo Miranda', status: 'online' });
    expect(info(status).ariaLabel).toBe('Alfredo Miranda, online');
    const only = await mount({ status: 'away' });
    expect(info(only).ariaLabel).toBe('away');
    const nothing = await mount();
    expect(info(nothing).ariaLabel).toBe('Avatar');
    status.name = 'Ana Souza';
    status.status = 'busy';
    await status.updateComplete;
    expect(info(status).ariaLabel).toBe('Ana Souza, busy');
  });
  it('the initials, the icon and the dot are hidden from assistive technology', async () => {
    const el = await mount({ name: 'Alfredo Miranda', status: 'online' });
    expect(q(el, '.initials')!.getAttribute('aria-hidden')).toBe('true');
    expect(q(el, '.status')!.getAttribute('aria-hidden')).toBe('true');
    const icon = await mount();
    expect(q(icon, '.icon')!.getAttribute('aria-hidden')).toBe('true');
  });
});

describe('avatar-a11y-2', () => {
  it('decorative has no role or name and is hidden', async () => {
    const el = await mount({ name: 'Alfredo Miranda', decorative: '' });
    expect(info(el).role).toBe('none');
    expect(info(el).ariaHidden).toBe('true');
    expect(info(el).ariaLabel).toBeNull();
    el.decorative = false;
    await el.updateComplete;
    expect(info(el).role).toBe('img');
    expect(info(el).ariaHidden).toBeNull();
  });
});

describe('avatar-a11y-3', () => {
  it('it is never focusable', async () => {
    const el = await mount({ name: 'Alfredo Miranda' });
    expect(el.hasAttribute('tabindex')).toBe(false);
    expect(el.shadowRoot!.querySelector('a, button, [tabindex]')).toBeNull();
  });
});

describe('avatar-a11y-5', () => {
  it('axe finds no violations; forced colours keep a border and the dot a system colour', async () => {
    const el = await mount({ name: 'Alfredo Miranda', status: 'online', src: 'x.png' });
    const result = await axe.run(el, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations.map((v) => v.id)).toEqual([]);
    const forced = css.slice(css.indexOf('@media (forced-colors: active)'));
    expect(forced).toContain('CanvasText');
    expect(forced).toContain('.status');
  });
});

describe('avatar-rsp-1', () => {
  it('it does not shrink', () => {
    expect(rule(css, ':host')).toContain('flex: none');
  });
});

describe('avatar-cmp-1 (group)', () => {
  const group = async (count: number, attrs: Record<string, string> = {}) => {
    const el = document.createElement('ds-avatar-group') as DsAvatarGroup;
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    el.innerHTML = Array.from({ length: count }, (_, i) => `<ds-avatar name="Person ${i + 1}"></ds-avatar>`).join('');
    document.body.appendChild(el);
    await el.updateComplete;
    await Promise.all(el.avatars.map((a) => a.updateComplete));
    return el;
  };
  it('the first four show, the rest fold into a +N tile; the group sets the size and rings each avatar; the first is on top', async () => {
    const el = await group(6, { size: 'sm' });
    expect(el.avatars.map((a) => a.folded)).toEqual([false, false, false, false, true, true]);
    expect(q(el, '.overflow')!.textContent!.trim()).toBe('+2');
    expect(el.avatars.every((a) => a.size === 'sm' && a.hasAttribute('grouped'))).toBe(true);
    expect(el.avatars.map((a) => Number(a.style.getPropertyValue('--ds-avatar-z')))).toEqual([6, 5, 4, 3, 2, 1]);
  });
  it('avatar-cmp-4: direct children only: an avatar wrapped in a link is not grouped, not counted by max and has no ring (documented)', async () => {
    const el = document.createElement('ds-avatar-group') as DsAvatarGroup;
    el.setAttribute('max', '2');
    el.innerHTML = '<ds-avatar name="A One"></ds-avatar><a href="#x"><ds-avatar id="wrapped" name="B Two"></ds-avatar></a><ds-avatar name="C Three"></ds-avatar><ds-avatar name="D Four"></ds-avatar>';
    document.body.appendChild(el);
    await el.updateComplete;
    await Promise.all(el.avatars.map((a) => a.updateComplete));
    const wrapped = el.querySelector('#wrapped') as DsAvatar;
    expect(el.avatars).toHaveLength(3);
    expect(el.avatars.includes(wrapped)).toBe(false);
    expect(wrapped.hasAttribute('grouped')).toBe(false);
    expect(q(el, '.overflow')!.textContent!.trim()).toBe('+1');
  });
  it('max changes how many show, and no tile appears when everyone fits', async () => {
    const el = await group(3, { max: '2' });
    expect(q(el, '.overflow')!.textContent!.trim()).toBe('+1');
    el.max = 5;
    await el.updateComplete;
    expect(q(el, '.overflow')).toBeNull();
    expect(el.avatars.every((a) => !a.folded)).toBe(true);
  });
  it('the overlap is avatar/group/overlap-<size> as a negative inline-start margin, and the ring is avatar/group/ring', () => {
    expect(groupCss).toContain('--_overlap: calc(var(--ds-avatar-group-overlap-md, 8) * 1px)');
    expect(rule(groupCss, ":host([size='xs'])")).toContain('--ds-avatar-group-overlap-xs');
    expect(rule(groupCss, ":host([size='sm'])")).toContain('--ds-avatar-group-overlap-sm');
    expect(rule(groupCss, ":host([size='lg'])")).toContain('--ds-avatar-group-overlap-lg');
    expect(rule(groupCss, '::slotted(ds-avatar:not(:first-child)),\n    .overflow')).toContain('margin-inline-start: calc(-1 * var(--_overlap))');
    expect(groupCss).toContain('box-shadow: 0 0 0 var(--_ring) var(--ds-avatar-group-ring)');
  });
});

describe('avatar-cmp-2 (a group as a list)', () => {
  it('the group is a list; each avatar a listitem holding a named image; the tile is a listitem holding an image named "N more"', async () => {
    const el = document.createElement('ds-avatar-group') as DsAvatarGroup;
    el.setAttribute('max', '1');
    el.innerHTML = '<ds-avatar name="Ana Souza"></ds-avatar><ds-avatar name="Rui Costa"></ds-avatar><ds-avatar name="Eva Nunes"></ds-avatar>';
    document.body.appendChild(el);
    await el.updateComplete;
    await Promise.all(el.avatars.map((a) => a.updateComplete));
    expect(internalsOf.get(el)!.role).toBe('list');
    expect(info(el.avatars[0]!).role).toBe('listitem');
    // the name is on the image inside the list item, not on the item (an item with a name and no image read as an empty group)
    expect(info(el.avatars[0]!).ariaLabel).toBeFalsy();
    const inner = q(el.avatars[0]!, '.root')!;
    expect(inner.getAttribute('role')).toBe('img');
    expect(inner.getAttribute('aria-label')).toBe('Ana Souza');
    const tile = q(el, '.overflow')!;
    expect(tile.getAttribute('role')).toBe('listitem');
    expect(tile.hasAttribute('aria-label')).toBe(false);
    const tileImg = tile.querySelector('[role="img"]')!;
    expect(tileImg.getAttribute('aria-label')).toBe('2 more');
  });
});

describe('avatar-cmp-3 (right-to-left)', () => {
  it('the overlap and the dot are logical, so right-to-left reverses them', () => {
    expect(groupCss).toContain('margin-inline-start');
    expect(groupCss).not.toMatch(/margin-left|margin-right/);
    expect(css).not.toMatch(/\bleft:|\bright:/);
  });
});

describe('avatar-qa fixes (run 1)', () => {
  it('avatar-qa-1: an undefined or null name or initials is empty, not a crash', async () => {
    const el = await mount({ name: 'Ana Souza' });
    (el as unknown as { name: unknown }).name = undefined;
    (el as unknown as { initials: unknown }).initials = null;
    await el.updateComplete;
    expect(el.type).toBe('icon');
    expect(info(el).ariaLabel).toBe('Avatar');
    expect(deriveInitials(undefined)).toBe('');
    expect(deriveInitials(null)).toBe('');
  });
  it('avatar-qa-2: an unknown or missing status is none: no dot, nothing in the name', async () => {
    const el = await mount({ name: 'Ana Souza' });
    for (const bogus of [undefined, null, 'bogus', '42']) {
      (el as unknown as { status: unknown }).status = bogus;
      await el.updateComplete;
      expect(q(el, '.status')).toBeNull();
      expect(info(el).ariaLabel).toBe('Ana Souza');
    }
    el.status = 'busy';
    await el.updateComplete;
    expect(q(el, '.status')!.getAttribute('data-status')).toBe('busy');
  });
  it('avatar-qa-4: an avatar moved into a group becomes a list item; taken out it stands alone again', async () => {
    const lone = await mount({ name: 'Ana Souza' });
    expect(info(lone).role).toBe('img');
    const el = document.createElement('ds-avatar-group') as DsAvatarGroup;
    document.body.appendChild(el);
    el.appendChild(lone);
    await el.updateComplete;
    await lone.updateComplete;
    expect(info(lone).role).toBe('listitem');
    expect(q(lone, '.root')!.getAttribute('role')).toBe('img');
    document.body.appendChild(lone);
    await new Promise((r) => setTimeout(r, 0));
    await lone.updateComplete;
    expect(lone.grouped).toBe(false);
    expect(info(lone).role).toBe('img');
    expect(q(lone, '.root')!.hasAttribute('role')).toBe(false);
    expect(lone.style.getPropertyValue('--ds-avatar-z')).toBe('');
  });
  it('avatar-qa-5: the group is its own stacking context and a hidden avatar stays hidden', async () => {
    expect(rule(groupCss, ':host')).toContain('isolation: isolate');
    const el = document.createElement('ds-avatar-group') as DsAvatarGroup;
    el.innerHTML = '<ds-avatar name="A B" hidden></ds-avatar><ds-avatar name="C D"></ds-avatar>';
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.avatars[0]!.hidden).toBe(true);
    expect(rule(css, ':host([hidden]),\n    :host([folded])')).toContain('display: none');
  });
  it('avatar-qa-8: max of 0, a negative number or nothing shows at least one avatar', async () => {
    const el = document.createElement('ds-avatar-group') as DsAvatarGroup;
    el.innerHTML = '<ds-avatar name="A B"></ds-avatar><ds-avatar name="C D"></ds-avatar><ds-avatar name="E F"></ds-avatar>';
    document.body.appendChild(el);
    for (const max of [0, -3, Number.NaN]) {
      el.max = max;
      await el.updateComplete;
      expect(el.avatars.filter((a) => !a.folded).length, String(max)).toBe(max === 0 || max === -3 ? 1 : 3);
    }
  });
  it('avatar-qa-11: the initials are whole characters: an accent, a family emoji, a flag', () => {
    expect(deriveInitials('Émile Zola')).toBe('ÉZ');
    expect(deriveInitials('👨‍👩‍👧 Smith')).toBe('👨‍👩‍👧S');
    expect(deriveInitials('🇵🇹 Equipa')).toBe('🇵🇹E');
  });
  it('avatar-qa-11: punctuation is skipped, and an explicit initials string is capped', async () => {
    expect(deriveInitials('(Acme) Team')).toBe('AT');
    expect(deriveInitials('@alfredo')).toBe('A');
    const el = await mount({ initials: 'ABCDEFG' });
    expect(q(el, '.initials')!.textContent).toBe('AB');
  });
  it('avatar-qa-10: an image already complete in the cache shows at once', async () => {
    const complete = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'complete');
    const width = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'naturalWidth');
    Object.defineProperty(HTMLImageElement.prototype, 'complete', { configurable: true, get: () => true });
    Object.defineProperty(HTMLImageElement.prototype, 'naturalWidth', { configurable: true, get: () => 10 });
    try {
      const el = await mount({ name: 'Alfredo Miranda', src: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=' });
      await el.updateComplete;
      expect(el.type).toBe('image');
    } finally {
      if (complete) Object.defineProperty(HTMLImageElement.prototype, 'complete', complete); else delete (HTMLImageElement.prototype as unknown as Record<string, unknown>).complete;
      if (width) Object.defineProperty(HTMLImageElement.prototype, 'naturalWidth', width); else delete (HTMLImageElement.prototype as unknown as Record<string, unknown>).naturalWidth;
    }
  });
});
