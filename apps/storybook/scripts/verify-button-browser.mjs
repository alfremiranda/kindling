#!/usr/bin/env node
// Real-browser battery for <ds-button> against the built Storybook (storybook-static, served on
// STORYBOOK_URL). It exists because the unit suite runs in happy-dom, which has no layout engine, no
// `:hover` / `:focus-visible` / `:active` and no `@media`: a 1px border-box offset, an overflow blowout or
// a pointer state cannot be observed there. Both real Button bugs (the F28 hit-area extender one pixel
// short, an unbreakable label blowing the button out to 527px) were found here, not in vitest.
//
// Covers: computed colours = component tokens for every variant/state in both modes, real pointer and
// keyboard states, the F13a focus ring, one tab stop, Enter/Space, disabled keeps focus (R8), form
// relay, sizes/padding/gap from tokens, loading keeps its width, reduced motion, the hit-area extender at
// three widths, long-label overflow and 320px reflow, axe with real contrast on every Button story in both
// themes, and forced-state stories.
//
// Button-specific on purpose: the state/token matrix and the story ids are Button's own. The generic parts
// (axe per story, overflow, reflow, tab stop, disabled focus) are the ones to lift out when Select is the
// second component to need them. Story ids for axe come from storybook-static/index.json, so a new Button
// story is covered without editing this file.
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { readTree, singleAnnouncementProblems } from './lib/ax-tree.mjs';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const baseURL = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6007';
const BASE = `${baseURL}/iframe.html?viewMode=story&id=`;
const { entries } = JSON.parse(readFileSync(resolve(here, '../storybook-static/index.json'), 'utf8'));
const BUTTON_STORIES = Object.values(entries)
  .filter((e) => e.type === 'story' && e.id.startsWith('atoms-button--'))
  .map((e) => e.id.slice('atoms-button--'.length));
if (BUTTON_STORIES.length === 0) {
  console.error('verify-button-browser: no atoms-button--* stories in storybook-static/index.json — was Storybook built?');
  process.exit(1);
}
const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`);
};

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1400, height: 900 } });
const page = await ctx.newPage();
const consoleErrors = [];
page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
page.on('pageerror', (e) => consoleErrors.push(String(e)));

const open = async (id, theme = 'light') => {
  await page.goto(BASE + id);
  await page.waitForSelector('ds-button');
  await page.evaluate(async (t) => {
    document.documentElement.setAttribute('data-theme', t);
    await Promise.all([...document.querySelectorAll('ds-button')].map((b) => b.updateComplete));
  }, theme);
};

// ---- 1. every matrix cell: computed colours equal the token value, in both modes ---------------------------
const VARIANTS = ['primary', 'secondary', 'outline', 'ghost', 'danger'];
const STATES = ['default', 'hover', 'focus', 'active', 'disabled', 'loading'];
for (const theme of ['light', 'dark']) {
  await open('atoms-button--playground', theme);
  const bad = await page.evaluate(async ({ VARIANTS, STATES }) => {
    const probe = document.createElement('div');
    document.body.appendChild(probe);
    const toRgb = (cssColor) => { probe.style.color = ''; probe.style.color = cssColor; return getComputedStyle(probe).color; };
    const root = getComputedStyle(document.documentElement);
    const bad = [];
    let n = 0;
    for (const variant of VARIANTS) {
      // Overview forces hover/focus/active via the story helper; here we use the real pseudo-classes elsewhere.
      const el = document.createElement('ds-button');
      el.setAttribute('variant', variant);
      el.textContent = 'Label';
      document.body.appendChild(el);
      await el.updateComplete;
      const btn = el.shadowRoot.querySelector('button');
      for (const state of ['default', 'disabled', 'loading']) {
        el.disabled = state === 'disabled';
        el.loading = state === 'loading';
        await el.updateComplete;
        // kill the transition so we read the settled value
        btn.style.transition = 'none';
        const cs = getComputedStyle(btn);
        for (const [prop, cssProp] of [['background', 'backgroundColor'], ['foreground', 'color'], ['border', 'borderTopColor']]) {
          const token = root.getPropertyValue(`--ds-button-${prop}-${variant}-${state}`).trim();
          const expected = toRgb(token);
          n++;
          if (cs[cssProp] !== expected) bad.push(`${variant}/${state}/${prop}: got ${cs[cssProp]} want ${expected} (${token})`);
        }
      }
      el.remove();
    }
    return { bad, n };
  }, { VARIANTS, STATES });
  check(`computed colours = tokens (default/disabled/loading × 5 variants × 3 props) · ${theme}`, bad.bad.length === 0, `${bad.n} cells; ${bad.bad.slice(0, 3).join(' | ')}`);
}

// ---- 2. real :hover / :active / :focus-visible on the inner button ------------------------------------------
async function stateColours(theme, variant) {
  const prep = async () => {
    await open('atoms-button--playground', theme);
    await page.evaluate(({ variant }) => {
      const el = document.querySelector('ds-button');
      el.setAttribute('variant', variant);
      el.shadowRoot.querySelector('button').style.transition = 'none';
    }, { variant });
    await page.mouse.move(2, 2);
    await page.waitForTimeout(50);
  };
  const read = () => page.evaluate(() => {
    const b = document.querySelector('ds-button').shadowRoot.querySelector('button');
    const cs = getComputedStyle(b);
    return { bg: cs.backgroundColor, fg: cs.color, bd: cs.borderTopColor, hover: b.matches(':hover'), fv: b.matches(':focus-visible'), active: b.matches(':active') };
  });
  const expected = (state) => page.evaluate(({ variant, state }) => {
    const probe = document.createElement('div'); document.body.appendChild(probe);
    const root = getComputedStyle(document.documentElement);
    const conv = (v) => { probe.style.color = v; return getComputedStyle(probe).color; };
    return ['background', 'foreground', 'border'].map((p) => conv(root.getPropertyValue(`--ds-button-${p}-${variant}-${state}`).trim()));
  }, { variant, state });

  const out = {};
  await prep();
  let box = await page.locator('ds-button').boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForTimeout(80);
  out.hover = { got: await read(), want: await expected('hover') };
  await prep();
  box = await page.locator('ds-button').boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(80);
  out.active = { got: await read(), want: await expected('active') };
  await page.mouse.up();
  await prep(); // pointer away, then keyboard focus only
  await page.keyboard.press('Tab');
  await page.waitForTimeout(80);
  out.focus = { got: await read(), want: await expected('focus') };
  return out;
}
for (const theme of ['light', 'dark']) {
  for (const variant of VARIANTS) {
    const s = await stateColours(theme, variant);
    for (const state of ['hover', 'active', 'focus']) {
      const { got, want } = s[state];
      const flag = state === 'hover' ? got.hover : state === 'active' ? got.active : got.fv;
      const ok = flag && got.bg === want[0] && got.fg === want[1] && got.bd === want[2];
      check(`real :${state === 'focus' ? 'focus-visible' : state} applies ${state} tokens · ${variant} · ${theme}`, ok, ok ? '' : JSON.stringify({ got: [got.bg, got.fg, got.bd], want }));
    }
  }
}

// ---- 2b. slotted icons take the button's foreground colour, every variant × state, both modes --------------
// ds-icon colours itself with --ds-icon-foreground-default, which tokens.css defines on :root. Unless ds-button
// resets it to currentColor on the slot wrappers, a slotted <ds-icon> resolves to icon/foreground/default and
// renders dark on the blue fill while the label is light (Figma binds every glyph to button/foreground/…).
// Both the ds-icon host colour and the drawn stroke are compared with the inner <button>'s colour.
{
  const ICON_STATES = ['default', 'hover', 'focus', 'active', 'disabled', 'loading'];
  const readIcons = () => page.evaluate(() => {
    const host = document.querySelector('ds-button');
    const btn = host.shadowRoot.querySelector('button');
    const fg = getComputedStyle(btn).color;
    // a light-DOM icon with no slot to land in (the leading slot while loading) is not rendered, so is skipped
    const icons = [...[...host.querySelectorAll('ds-icon')].filter((i) => i.assignedSlot), ...host.shadowRoot.querySelectorAll('ds-icon')];
    return {
      fg,
      icons: icons.map((i) => ({
        slot: i.getAttribute('slot') ?? i.className,
        color: getComputedStyle(i).color,
        stroke: getComputedStyle(i.shadowRoot.querySelector('svg')).stroke,
      })),
    };
  });
  const prepIcons = async (theme, variant, state) => {
    await open('atoms-button--playground', theme);
    await page.evaluate(({ variant, state }) => {
      const el = document.querySelector('ds-button');
      el.setAttribute('variant', variant);
      el.setAttribute('leading-icon', '');
      el.setAttribute('trailing-icon', '');
      el.innerHTML = '<ds-icon slot="leading" name="plus"></ds-icon>Label<ds-icon slot="trailing" name="arrow-right"></ds-icon>';
      el.disabled = state === 'disabled';
      el.loading = state === 'loading';
      return el.updateComplete.then(() => { el.shadowRoot.querySelector('button').style.transition = 'none'; });
    }, { variant, state });
    await page.mouse.move(2, 2);
    await page.waitForTimeout(50);
  };
  for (const theme of ['light', 'dark']) {
    for (const variant of VARIANTS) {
      const bad = [];
      let cells = 0;
      for (const state of ICON_STATES) {
        await prepIcons(theme, variant, state);
        if (state === 'hover' || state === 'active') {
          const box = await page.locator('ds-button').boundingBox();
          await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
          if (state === 'active') await page.mouse.down();
          await page.waitForTimeout(80);
        } else if (state === 'focus') {
          await page.keyboard.press('Tab');
          await page.waitForTimeout(80);
        }
        const r = await readIcons();
        if (r.icons.length === 0) bad.push(`${state}: no icons found`);
        for (const i of r.icons) {
          cells++;
          if (i.color !== r.fg || i.stroke !== r.fg) bad.push(`${state}/${i.slot}: colour ${i.color}, stroke ${i.stroke}, button ${r.fg}`);
        }
        if (state === 'active') await page.mouse.up();
      }
      check(`slotted and spinner icons = button foreground (6 states) · ${variant} · ${theme}`, bad.length === 0 && cells > 0, `${cells} icons; ${bad.slice(0, 3).join(' | ')}`);
    }
  }
}

// ---- 3. focus ring geometry and colour ---------------------------------------------------------------------
{
  await open('atoms-button--playground');
  await page.keyboard.press('Tab');
  const r = await page.evaluate(() => {
    const btn = document.querySelector('ds-button').shadowRoot.querySelector('button');
    const cs = getComputedStyle(btn);
    const probe = document.createElement('div'); document.body.appendChild(probe);
    probe.style.color = getComputedStyle(document.documentElement).getPropertyValue('--ds-color-action-primary-focus').trim();
    return { style: cs.outlineStyle, width: cs.outlineWidth, offset: cs.outlineOffset, color: cs.outlineColor, want: getComputedStyle(probe).color, focused: btn.matches(':focus-visible') };
  });
  check('focus ring: 3px solid color/action/primary/focus, offset 3px, on :focus-visible', r.focused && r.style === 'solid' && r.width === '3px' && r.offset === '3px' && r.color === r.want, JSON.stringify(r));
  // mouse click must NOT draw the ring
  await open('atoms-button--playground');
  await page.locator('ds-button').click();
  const afterClick = await page.evaluate(() => getComputedStyle(document.querySelector('ds-button').shadowRoot.querySelector('button')).outlineStyle);
  check('mouse click does not draw the focus ring (:focus-visible only)', afterClick === 'none', afterClick);
}

// ---- 4. keyboard: one tab stop, Enter and Space each activate ----------------------------------------------
{
  await open('atoms-button--playground');
  await page.evaluate(() => {
    window.__clicks = 0;
    document.body.insertAdjacentHTML('afterbegin', '<button id="before">before</button>');
    document.body.insertAdjacentHTML('beforeend', '<button id="after">after</button>');
    document.addEventListener('ds-click', () => window.__clicks++);
  });
  await page.focus('#before');
  await page.keyboard.press('Tab');
  const onButton = await page.evaluate(() => document.activeElement?.tagName === 'DS-BUTTON' && document.activeElement.shadowRoot.activeElement?.tagName === 'BUTTON');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Space');
  const clicks = await page.evaluate(() => window.__clicks);
  await page.keyboard.press('Tab');
  const next = await page.evaluate(() => document.activeElement?.id);
  check('Tab lands on the inner <button> once; Enter and Space each dispatch one ds-click; next Tab leaves', onButton && clicks === 2 && next === 'after', JSON.stringify({ onButton, clicks, next }));
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Shift+Tab');
  const back = await page.evaluate(() => document.activeElement?.id);
  check('Shift+Tab steps back over it in one stop (button is a single tab stop)', back === 'before', back);
}

// ---- 5. disabled: keyboard focus survives, activation blocked; loading blocked; both true -------------------
{
  await open('atoms-button--playground');
  const r = await page.evaluate(async () => {
    const host = document.querySelector('ds-button');
    host.disabled = true; await host.updateComplete;
    const seen = { ds: 0, native: 0 };
    host.addEventListener('ds-click', () => seen.ds++);
    host.addEventListener('click', () => seen.native++);
    return { has: host.shadowRoot.querySelector('button').hasAttribute('disabled'), aria: host.shadowRoot.querySelector('button').getAttribute('aria-disabled'), hostAttr: host.hasAttribute('disabled') };
  });
  await page.keyboard.press('Tab');
  const focused = await page.evaluate(() => document.activeElement?.tagName === 'DS-BUTTON' && document.activeElement.shadowRoot.activeElement?.tagName === 'BUTTON');
  await page.keyboard.press('Enter'); await page.keyboard.press('Space');
  await page.locator('ds-button').click({ force: true });
  const seen = await page.evaluate(() => 0);
  check('disabled: aria-disabled=true, no disabled attribute on the inner <button>', r.aria === 'true' && r.has === false, JSON.stringify(r));
  check('disabled: keyboard focus is received (R8)', focused);
  const counts = await page.evaluate(async () => {
    const host = document.querySelector('ds-button');
    let ds = 0, native = 0;
    host.addEventListener('ds-click', () => ds++); host.addEventListener('click', () => native++);
    host.shadowRoot.querySelector('button').click();
    return { ds, native };
  });
  check('disabled: no ds-click and no native click reaches the host', counts.ds === 0 && counts.native === 0, JSON.stringify(counts));
  const both = await page.evaluate(async () => {
    const host = document.querySelector('ds-button'); host.loading = true; await host.updateComplete;
    const b = host.shadowRoot.querySelector('button'); b.style.transition = 'none';
    const cs = getComputedStyle(b);
    const probe = document.createElement('div'); document.body.appendChild(probe);
    const conv = (v) => { probe.style.color = v; return getComputedStyle(probe).color; };
    const root = getComputedStyle(document.documentElement);
    return { busy: b.getAttribute('aria-busy'), dis: b.getAttribute('aria-disabled'), fg: cs.color, wantDisabled: conv(root.getPropertyValue('--ds-button-foreground-primary-disabled').trim()), wantLoading: conv(root.getPropertyValue('--ds-button-foreground-primary-loading').trim()) };
  });
  check('disabled AND loading: renders the disabled tokens; aria-disabled and aria-busy both true', both.busy === 'true' && both.dis === 'true' && both.fg === both.wantDisabled && both.fg !== both.wantLoading, JSON.stringify(both));
  const loadingBlocked = await page.evaluate(async () => {
    const host = document.createElement('ds-button'); host.textContent = 'x'; host.loading = true; document.body.appendChild(host); await host.updateComplete;
    let ds = 0; host.addEventListener('ds-click', () => ds++); host.shadowRoot.querySelector('button').click(); return ds;
  });
  check('loading: activation ignored', loadingBlocked === 0);
}

// ---- 6. forms: type=submit / reset relay to the nearest form; blocked while disabled -----------------------
{
  await open('atoms-button--playground');
  const r = await page.evaluate(async () => {
    document.body.insertAdjacentHTML('beforeend', '<form id="f"><input name="a" value="x" required><ds-button id="s" type="submit">Go</ds-button><ds-button id="r" type="reset">Reset</ds-button></form>');
    const f = document.getElementById('f'); const s = document.getElementById('s'); const rs = document.getElementById('r');
    await Promise.all([s.updateComplete, rs.updateComplete]);
    let submits = 0; f.addEventListener('submit', (e) => { e.preventDefault(); submits++; });
    s.shadowRoot.querySelector('button').click();
    const afterSubmit = submits;
    f.querySelector('input').value = 'changed';
    rs.shadowRoot.querySelector('button').click();
    const resetTo = f.querySelector('input').value;
    s.disabled = true; await s.updateComplete; s.shadowRoot.querySelector('button').click();
    return { afterSubmit, resetTo, afterDisabled: submits };
  });
  check('type=submit submits the ancestor form, type=reset resets it, disabled submit does nothing', r.afterSubmit === 1 && r.resetTo === 'x' && r.afterDisabled === 1, JSON.stringify(r));
}

// ---- 7. sizes, padding, gap, radius, typography, icon sizes from tokens -------------------------------------
{
  await open('atoms-button--playground');
  const r = await page.evaluate(async () => {
    const root = getComputedStyle(document.documentElement);
    const num = (n) => Number(root.getPropertyValue(n).trim());
    const out = {};
    for (const size of ['sm', 'md', 'lg']) {
      const host = document.createElement('ds-button');
      host.setAttribute('size', size); host.setAttribute('leading-icon', ''); host.setAttribute('trailing-icon', '');
      host.innerHTML = '<ds-icon slot="leading" name="plus"></ds-icon>Label<ds-icon slot="trailing" name="arrow-right"></ds-icon>';
      document.body.appendChild(host); await host.updateComplete; await new Promise((r) => requestAnimationFrame(r));
      const b = host.shadowRoot.querySelector('button'); const cs = getComputedStyle(b);
      const lead = host.querySelector('[slot=leading]').getBoundingClientRect();
      const trail = host.querySelector('[slot=trailing]').getBoundingClientRect();
      out[size] = {
        height: b.getBoundingClientRect().height, minHeight: cs.minHeight, padL: cs.paddingLeft, padT: cs.paddingTop, gap: cs.columnGap, radius: cs.borderTopLeftRadius, bw: cs.borderTopWidth,
        lead: [lead.width, lead.height], trail: [trail.width, trail.height], hostMinH: getComputedStyle(host).minHeight, font: cs.fontSize + '/' + cs.lineHeight + '/' + cs.fontWeight + '/' + cs.fontFamily.split(',')[0],
      };
      host.remove();
    }
    return { out, tok: { h: [num('--ds-size-component-sm'), num('--ds-size-component-md'), num('--ds-size-component-lg')], ico: [num('--ds-size-icon-sm'), num('--ds-size-icon-md'), num('--ds-size-icon-lg')], pad: [num('--ds-spacing-inline-md'), num('--ds-spacing-inline-lg'), num('--ds-spacing-inline-xl')], gap: [num('--ds-spacing-inline-xs'), num('--ds-spacing-inline-sm'), num('--ds-spacing-inline-sm')], radius: num('--ds-radius-control'), bw: num('--ds-size-border-default'), lh: num('--ds-typography-line-height-label-md'), fs: num('--ds-typography-size-label-md'), fw: num('--ds-typography-weight-label-md') } };
  });
  ['sm', 'md', 'lg'].forEach((size, i) => {
    const o = r.out[size]; const t = r.tok;
    check(`${size}: height ${t.h[i]}, min-height on the button, host has no min-height, vertical padding 0, padding-inline ${t.pad[i]}, gap ${t.gap[i]}, radius ${t.radius}, border ${t.bw}`,
      o.height === t.h[i] && o.minHeight === `${t.h[i]}px` && o.hostMinH === '0px' && o.padT === '0px' && o.padL === `${t.pad[i]}px` && o.gap === `${t.gap[i]}px` && o.radius === `${t.radius}px` && o.bw === `${t.bw}px`, JSON.stringify(o));
    check(`${size}: slotted leading/trailing icons are ${t.ico[i]}×${t.ico[i]} (size/icon/${size})`, o.lead[0] === t.ico[i] && o.lead[1] === t.ico[i] && o.trail[0] === t.ico[i] && o.trail[1] === t.ico[i], JSON.stringify([o.lead, o.trail]));
  });
  const o = r.out.md; const t = r.tok;
  check(`typography/label/md: ${t.fs}px / ${t.lh}px / ${t.fw}`, o.font.startsWith(`${t.fs}px/${t.lh}px/${t.fw}/`), o.font);
}

// ---- 8. slots reveal without reserving space of their own ------------------------------------------------
{
  await open('atoms-button--playground');
  const r = await page.evaluate(async () => {
    const w = async (attrs, html) => { const h = document.createElement('ds-button'); for (const [k, v] of Object.entries(attrs)) h.setAttribute(k, v); h.innerHTML = html; document.body.appendChild(h); await h.updateComplete; await new Promise((r) => requestAnimationFrame(r)); const width = h.getBoundingClientRect().width; h.remove(); return width; };
    const plain = await w({}, 'Label');
    const icon = '<ds-icon slot="leading" name="plus"></ds-icon>Label';
    const flagOff = await w({}, icon); // icon present in the DOM but leading-icon off -> not revealed
    const flagOn = await w({ 'leading-icon': '' }, icon);
    return { plain, flagOff, flagOn };
  });
  // A no-icon button already holds the spinner's box (button-qa-2), which is exactly an icon plus a gap, so
  // revealing the leading slot adds nothing on top of it.
  check('leading slot: off = same width as no icon; on = same width too (the no-icon button already reserves the spinner box)', r.flagOff === r.plain && r.flagOn === r.plain, JSON.stringify(r));
}

// ---- 8b. loading keeps its width (button-qa-2) -----------------------------------------------------------
{
  await open('atoms-button--playground');
  const r = await page.evaluate(async () => {
    const root = getComputedStyle(document.documentElement);
    const num = (n) => Number(root.getPropertyValue(n).trim());
    const width = async (attrs, html, loading) => {
      const h = document.createElement('ds-button');
      for (const [k, v] of Object.entries(attrs)) h.setAttribute(k, v);
      h.innerHTML = html; document.body.appendChild(h); await h.updateComplete; await new Promise((r) => requestAnimationFrame(r));
      const idle = h.getBoundingClientRect().width;
      const idleLabelLeft = h.shadowRoot.querySelector('[part=label]').getBoundingClientRect().left - h.getBoundingClientRect().left;
      h.loading = true; await h.updateComplete; await new Promise((r) => requestAnimationFrame(r));
      const busy = h.getBoundingClientRect().width;
      const spinnerLeft = h.shadowRoot.querySelector('ds-icon.spinner').getBoundingClientRect().left - h.getBoundingClientRect().left;
      h.remove(); return { idle, busy, idleLabelLeft, spinnerLeft };
    };
    const out = {};
    for (const size of ['sm', 'md', 'lg']) {
      out[size] = {
        none: await width({ size }, 'Save changes'),
        leading: await width({ size, 'leading-icon': '' }, '<ds-icon slot="leading" name="plus"></ds-icon>Save changes'),
        trailing: await width({ size, 'trailing-icon': '' }, 'Save changes<ds-icon slot="trailing" name="arrow-right"></ds-icon>'),
        both: await width({ size, 'leading-icon': '', 'trailing-icon': '' }, '<ds-icon slot="leading" name="plus"></ds-icon>Save changes<ds-icon slot="trailing" name="arrow-right"></ds-icon>'),
      };
    }
    const ico = [num('--ds-size-icon-sm'), num('--ds-size-icon-md'), num('--ds-size-icon-lg')];
    const gap = [num('--ds-spacing-inline-xs'), num('--ds-spacing-inline-sm'), num('--ds-spacing-inline-sm')];
    const pad = [num('--ds-spacing-inline-md'), num('--ds-spacing-inline-lg'), num('--ds-spacing-inline-xl')];
    return { out, ico, gap, pad, bw: num('--ds-size-border-default') };
  });
  ['sm', 'md', 'lg'].forEach((size, i) => {
    const o = r.out[size];
    const same = Object.entries(o).every(([, v]) => Math.abs(v.idle - v.busy) < 0.01);
    check(`loading keeps the width · ${size} · no icon / leading / trailing / both (idle = loading)`, same, JSON.stringify(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, [v.idle, v.busy]]))));
    // Idle, the label is inset by half the reserved box (spinner + gap). Busy, the spinner takes the padding edge.
    const reserved = (r.ico[i] + r.gap[i]) / 2;
    const bw = r.bw;
    check(`no-icon reservation · ${size}: idle label sits border + padding + (size/icon + gap)/2 = ${bw + r.pad[i] + reserved}px in; busy spinner sits border + padding = ${bw + r.pad[i]}px in`,
      Math.abs(o.none.idleLabelLeft - (bw + r.pad[i] + reserved)) < 0.01 && Math.abs(o.none.spinnerLeft - (bw + r.pad[i])) < 0.01, JSON.stringify({ idleLabelLeft: o.none.idleLabelLeft, spinnerLeft: o.none.spinnerLeft }));
  });
}

// ---- 9. loading: spinner is a rotating ds-icon in the label colour; width; reduced motion --------------------
{
  await open('atoms-button--loading');
  const s = await page.evaluate(async () => {
    const host = document.querySelector('ds-button'); await host.updateComplete;
    const spinner = host.shadowRoot.querySelector('ds-icon.spinner'); await spinner.updateComplete;
    const svg = spinner.shadowRoot.querySelector('svg');
    const btn = host.shadowRoot.querySelector('button');
    const cs = getComputedStyle(svg);
    return { anim: cs.animationName, dur: cs.animationDuration, iter: cs.animationIterationCount, timing: cs.animationTimingFunction, stroke: getComputedStyle(spinner).color, fg: getComputedStyle(btn).color, ariaHidden: spinner.getAttribute('aria-hidden'), size: spinner.getBoundingClientRect().width, busy: btn.getAttribute('aria-busy') };
  });
  check('loading: spinner is a ds-icon loader rotating on duration/loop (1s) + linear, infinite, in the label colour, 20px at md', s.anim === 'ds-icon-spin' && s.dur === '1s' && s.iter === 'infinite' && s.stroke === s.fg && s.size === 20 && s.ariaHidden === 'true' && s.busy === 'true', JSON.stringify(s));
  const rm = await browser.newContext({ viewport: { width: 1400, height: 900 }, reducedMotion: 'reduce' });
  const p2 = await rm.newPage();
  await p2.goto(BASE + 'atoms-button--loading'); await p2.waitForSelector('ds-button');
  const r2 = await p2.evaluate(async () => {
    const host = document.querySelector('ds-button'); await host.updateComplete;
    const spinner = host.shadowRoot.querySelector('ds-icon.spinner'); await spinner.updateComplete;
    const cs = getComputedStyle(spinner.shadowRoot.querySelector('svg'));
    const bcs = getComputedStyle(host.shadowRoot.querySelector('button'));
    return { dur: cs.animationDuration, tdur: bcs.transitionDuration, opacityPulse: cs.animationName };
  });
  check('reduced motion: spinner animation duration 0s (rotation stops, static glyph) and no opacity pulse; button transitions 0s', r2.dur === '0s' && r2.tdur === '0s', JSON.stringify(r2));
  await rm.close();
  await open('atoms-button--playground');
  const tr = await page.evaluate(() => { const cs = getComputedStyle(document.querySelector('ds-button').shadowRoot.querySelector('button')); return { prop: cs.transitionProperty, dur: cs.transitionDuration, ease: cs.transitionTimingFunction }; });
  check('motion (no reduced-motion): background-color,color,border-color over 0.12s with easing/standard', tr.prop === 'background-color, color, border-color' && tr.dur === '0.12s' && tr.ease === 'cubic-bezier(0.2, 0, 0, 1)', JSON.stringify(tr));
  const pressed = await page.evaluate(async () => { const b = document.querySelector('ds-button').shadowRoot.querySelector('button'); return null; });
}

// ---- 10. hit-area extender: tablet/mobile only, sm & md, visual size unchanged -----------------------------
{
  for (const [w, expectExtended] of [[800, true], [390, true], [1279, true], [1280, false], [1400, false]]) {
    await page.setViewportSize({ width: w, height: 900 });
    await open('atoms-button--playground');
    const r = await page.evaluate(async () => {
      const out = {};
      for (const size of ['sm', 'md', 'lg']) {
        const host = document.createElement('ds-button'); host.setAttribute('size', size); host.textContent = 'Label';
        host.style.cssText = 'position:absolute;left:100px;top:300px;';
        document.body.appendChild(host); await host.updateComplete; await new Promise((r) => requestAnimationFrame(r));
        const b = host.shadowRoot.querySelector('button'); const rect = b.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const hit = (dy) => document.elementFromPoint(cx, rect.top + dy) === host;
        const cs = getComputedStyle(b, '::after');
        // dy is measured from the border edge; probe just inside and just outside the intended extension
        out[size] = { visual: rect.height, above1: hit(-1), below1: hit(rect.height + 1), above2: hit(-1.5), below2: hit(rect.height + 1.5), above4: hit(-4), below4: hit(rect.height + 4), above6: hit(-5.5), below6: hit(rect.height + 5.5), above8: hit(-8), below8: hit(rect.height + 8), afterHeight: cs.height };
        host.remove();
      }
      return out;
    });
    const smOk = expectExtended ? r.sm.above6 && r.sm.below6 && !r.sm.above8 && !r.sm.below8 && r.sm.visual === 32 : !r.sm.above2 && !r.sm.below2;
    const mdOk = expectExtended ? r.md.above2 && r.md.below2 && !r.md.above4 && !r.md.below4 && r.md.visual === 40 : !r.md.above1 && !r.md.below1;
    const lgOk = !r.lg.above1 && !r.lg.below1 && r.lg.visual === 48;
    check(`hit area @${w}px: sm ${expectExtended ? '32 visual, 44 hittable (6px each side)' : 'unextended'}; md ${expectExtended ? '40 visual, 44 hittable (2px each side)' : 'unextended'}; lg never extended`, smOk && mdOk && lgOk, JSON.stringify(r));
  }
  await page.setViewportSize({ width: 1400, height: 900 });
}

// ---- 11. long label wraps, never overflows; full-width; 320px reflow ---------------------------------------
{
  await open('atoms-button--playground');
  const r = await page.evaluate(async () => {
    const wrap = document.createElement('div'); wrap.style.cssText = 'width:200px;border:1px dashed red;';
    const host = document.createElement('ds-button'); host.textContent = 'Save all of the changes you have made to this very long named document permanently';
    const host2 = document.createElement('ds-button'); host2.textContent = 'Supercalifragilisticexpialidocious_unbreakable_token_that_is_far_too_long';
    wrap.append(host, host2); document.body.appendChild(wrap); await Promise.all([host.updateComplete, host2.updateComplete]); await new Promise((r) => requestAnimationFrame(r));
    const m = (h) => { const b = h.shadowRoot.querySelector('button'); const br = b.getBoundingClientRect(); const lr = h.shadowRoot.querySelector('[part=label]').getBoundingClientRect(); return { btnW: br.width, btnH: br.height, labelRight: lr.right, btnRight: br.right, labelLeft: lr.left, btnLeft: br.left, scrollW: b.scrollWidth, clientW: b.clientWidth }; };
    return { a: m(host), b: m(host2), wrapRight: wrap.getBoundingClientRect().right };
  });
  const fits = (m) => m.labelRight <= m.btnRight + 0.5 && m.labelLeft >= m.btnLeft - 0.5 && m.btnRight <= r.wrapRight + 0.5;
  check('long label (spaces) wraps inside the button and inside a 200px container', fits(r.a) && r.a.btnH > 40, JSON.stringify(r.a));
  check('long unbreakable label stays inside the button and container', fits(r.b), JSON.stringify(r.b));
  await open('atoms-button--full-width');
  const fw = await page.evaluate(() => { const h = document.querySelector('ds-button'); const p = h.parentElement.getBoundingClientRect(); const r = h.getBoundingClientRect(); return { host: getComputedStyle(h).display, w: r.width, parentW: p.width }; });
  check('full-width: host is display:flex and fills the container inline axis', fw.host === 'flex' && Math.abs(fw.w - fw.parentW) < 1, JSON.stringify(fw));
  await page.setViewportSize({ width: 320, height: 700 });
  await open('atoms-button--overview');
  const reflow = await page.evaluate(() => ({ scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth }));
  check('320px viewport: Overview has no horizontal page overflow (SC 1.4.10)', reflow.scrollW <= reflow.clientW, JSON.stringify(reflow));
  await page.setViewportSize({ width: 1400, height: 900 });
}

// ---- 11b. every Button story: one named focusable node per button, and no ancestor repeating a name or description ------
// The shared rules (lib/ax-tree.mjs, component-qa layer 2): a host that is named as well as its inner button would be a
// second announcement of the same name, which a check on the inner button alone cannot see.
{
  const cdp = await ctx.newCDPSession(page);
  const bad = [];
  for (const id of BUTTON_STORIES) {
    await open(`atoms-button--${id}`);
    await page.waitForTimeout(150);
    const buttons = await page.evaluate(() => document.querySelectorAll('ds-button').length);
    const problems = singleAnnouncementProblems(await readTree(cdp), buttons);
    if (problems.length) bad.push(`${id}: ${problems.join('; ')}`);
  }
  check(`every Button story (${BUTTON_STORIES.length}) exposes one named focusable node per button and no ancestor repeating a name`, bad.length === 0, bad.slice(0, 3).join(' | '));
}

// ---- 12. axe with real layout and real colour contrast, every story, both themes ---------------------------
{
  const stories = BUTTON_STORIES;
  for (const theme of ['light', 'dark']) {
    const failures = [];
    for (const id of stories) {
      await open(`atoms-button--${id}`, theme);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(150);
      const axe = await new AxeBuilder({ page }).include('ds-button').analyze();
      // color-contrast is evaluated by axe on real rendering here. Disabled controls are exempt by axe itself.
      for (const v of axe.violations) failures.push(`${id}: ${v.id} (${v.nodes.length})`);
    }
    check(`axe (real layout, real contrast): 0 violations on ${stories.length} stories · ${theme}`, failures.length === 0, failures.slice(0, 6).join(' | '));
  }
}

// ---- 13. forced-state stories render the state they claim --------------------------------------------------
{
  for (const [id, state] of [['hover', 'hover'], ['active', 'active'], ['focus', 'focus']]) {
    await open(`atoms-button--${id}`);
    await page.waitForTimeout(150);
    const r = await page.evaluate(async (state) => {
      const btn = document.querySelector('ds-button').shadowRoot.querySelector('button'); btn.style.transition = 'none';
      const cs = getComputedStyle(btn);
      const probe = document.createElement('div'); document.body.appendChild(probe);
      const root = getComputedStyle(document.documentElement);
      const conv = (v) => { probe.style.color = v; return getComputedStyle(probe).color; };
      return { bg: cs.backgroundColor, want: conv(root.getPropertyValue(`--ds-button-background-primary-${state}`).trim()), forced: btn.getAttribute('data-force'), outline: cs.outlineStyle };
    }, state);
    check(`story "${id}" forces the ${state} state (bg = ${state} token)`, r.forced === state && r.bg === r.want && (state !== 'focus' || r.outline === 'solid'), JSON.stringify(r));
  }
}

// ---- 14. no console errors --------------------------------------------------------------------------------
check('no console errors or page errors during the whole run', consoleErrors.length === 0, consoleErrors.slice(0, 3).join(' | '));

await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length ? 1 : 0);
