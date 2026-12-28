#!/usr/bin/env node
// Real-browser battery for <ds-menu> and <ds-menu-item> against the built Storybook (storybook-static, served on STORYBOOK_URL).
// The unit suite runs in happy-dom, which has no top layer, no layout and no accessibility tree.
//
// Covers (menu.ac.md, menu-item.ac.md, the criteria the unit suite cannot see): the popup opens in the top layer beside the trigger with CSS
// anchor positioning and with the script fallback; flips above near the bottom edge; opens toward the start edge near the end edge and in RTL;
// the accessibility tree has one menu named by its trigger, rows with menuitem / menuitemcheckbox / menuitemradio roles and a group per label;
// the keyboard map (open with Enter, Space, ArrowDown, ArrowUp; arrows wrap; Home, End; typeahead; Escape and Tab return focus to the trigger;
// a click outside closes); checkable rows keep the menu open and action rows close it; disabled rows are focusable and do nothing; forced colours;
// reduced motion; 320 px reflow; axe with real contrast in both themes on every Menu and Menu Item story.
//
// Story ids come from storybook-static/index.json, so a new story is covered without editing this file.
import { chromium } from 'playwright';
import { readTree } from './lib/ax-tree.mjs';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const baseURL = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6007';
const BASE = `${baseURL}/iframe.html?viewMode=story&id=`;
const { entries } = JSON.parse(readFileSync(resolve(here, '../' + (process.env.STORYBOOK_DIR ?? 'storybook-static') + '/index.json'), 'utf8'));
const ids = (prefix) => Object.values(entries).filter((e) => e.type === 'story' && e.id.startsWith(prefix)).map((e) => e.id);
const MENU = ids('molecules-menu--');
const ITEM = ids('molecules-menu-item--');
if (MENU.length === 0 || ITEM.length === 0) {
  console.error('verify-menu-browser: no molecules-menu--* / molecules-menu-item--* stories in storybook-static/index.json — was Storybook built?');
  process.exit(1);
}
const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`);
};

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1200, height: 800 } });
const page = await ctx.newPage();
const cdp = await ctx.newCDPSession(page);
const consoleErrors = [];
page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
page.on('pageerror', (e) => consoleErrors.push(String(e)));

const open = async (id, theme = 'light', anchored = true) => {
  await page.goto(BASE + id);
  await page.waitForSelector('ds-menu, ds-menu-item');
  await page.evaluate(async ([t, a]) => {
    document.documentElement.setAttribute('data-theme', t);
    const M = customElements.get('ds-menu');
    if (M) M.anchorPositioning = a;
    await Promise.all([...document.querySelectorAll('ds-menu, ds-menu-item')].map((d) => d.updateComplete));
  }, [theme, anchored]);
};
// A popup that is still fading in (ds-menu-in animates opacity from 0) blends its text towards the surface, so axe would measure a contrast the
// settled menu never has (the shortcut text read 4.24:1 mid-fade against 6.54:1 settled). Measure the settled state: wait for fonts and for every
// animation to finish. The rule itself is untouched.
const settle = () => page.evaluate(async () => {
  await document.fonts.ready;
  const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  await frame();
  // A forced-open menu shows its popup a moment after the first render: wait for it, or its fade-in starts after we looked.
  for (let i = 0; i < 60; i++) {
    const waiting = [...document.querySelectorAll('ds-menu[open]')].some((m) => !m.shadowRoot?.querySelector('.menu')?.matches(':popover-open'));
    if (!waiting) break;
    await frame();
  }
  await frame();
  for (let i = 0; i < 40; i++) {
    const running = document.getAnimations().filter((a) => a.playState === 'running' || a.playState === 'pending');
    if (running.length === 0) return 0;
    await Promise.allSettled(running.map((a) => a.finished));
  }
  return document.getAnimations().filter((a) => a.playState === 'running').length;
});
const analyze = async (include, rules) => {
  for (let attempt = 1; ; attempt++) {
    try { await settle(); const b = new AxeBuilder({ page }).include(include); return await (rules ? b.withRules(rules) : b).analyze(); }
    catch (e) { if (attempt > 8) throw e; await page.waitForTimeout(250 * attempt); }
  }
};
const state = () => page.evaluate(() => {
  const m = document.querySelector('ds-menu');
  const a = document.activeElement;
  return { open: m.open, focus: (a?.textContent ?? '').trim(), tag: a?.tagName, id: a?.id ?? '' };
});
const press = async (k) => { await page.keyboard.press(k); await page.waitForTimeout(60); };

// Axe on every story, both themes.
for (const theme of ['light', 'dark']) {
  const bad = [];
  for (const id of [...MENU, ...ITEM]) {
    await open(id, theme);
    const res = await analyze('#storybook-root');
    for (const v of res.violations) bad.push(`${id}: ${v.id} (${v.nodes.length})`);
  }
  check(`axe: zero violations on every Menu and Menu Item story (${MENU.length + ITEM.length}) · ${theme}`, bad.length === 0, bad.slice(0, 4).join(' | '));
}

// Regression: the shortcut text must pass 4.5:1 once the popup has settled, in both themes (it read 4.24:1 only while the fade-in ran).
for (const theme of ['light', 'dark']) {
  await open('molecules-menu--open', theme);
  const res = await analyze('#storybook-root', ['color-contrast']);
  const sc = await page.evaluate(() => {
    const el = document.querySelector('ds-menu-item[show-shortcut]')?.shadowRoot?.querySelector('.shortcut');
    return el ? getComputedStyle(el).color : null;
  });
  check(`settled popup: shortcut and group label meet 4.5:1 · ${theme}`, res.violations.length === 0 && sc !== null, `shortcut colour ${sc}; violations ${res.violations.length}`);
}

// The behaviour battery, in both positioning modes.
for (const anchored of [true, false]) {
  const mode = anchored ? 'anchored' : 'script';
  await open('molecules-menu--playground', 'light', anchored);
  const trigger = page.locator('ds-menu > button[slot=trigger]');
  await trigger.focus();
  check(`${mode}: trigger starts closed with aria-haspopup=menu aria-expanded=false`, (await trigger.getAttribute('aria-haspopup')) === 'menu' && (await trigger.getAttribute('aria-expanded')) === 'false');
  await press('Enter');
  let s = await state();
  check(`${mode}: Enter opens and focuses the first row`, s.open && s.focus === 'Edit', JSON.stringify(s));
  const geo = await page.evaluate(() => {
    const m = document.querySelector('ds-menu');
    const pop = m.shadowRoot.querySelector('.menu');
    const r = pop.getBoundingClientRect();
    const t = document.querySelector('ds-menu > button').getBoundingClientRect();
    return { top: pop.matches(':popover-open'), attr: pop.hasAttribute('data-anchored'), below: Math.abs(r.top - t.bottom) <= 12, left: Math.abs(r.left - t.left) <= 2, expanded: document.querySelector('ds-menu > button').getAttribute('aria-expanded') };
  });
  check(`${mode}: popup is in the top layer just below the trigger, start-aligned; aria-expanded=true`, geo.top && geo.below && geo.left && geo.expanded === 'true' && geo.attr === anchored, JSON.stringify(geo));
  const tree = (await readTree(cdp)).filter((n) => !n.ignored);
  const menus = tree.filter((n) => n.role === 'menu');
  check(`${mode}: one menu named by its trigger; rows are menuitems`, menus.length === 1 && /actions/i.test(menus[0].name) && tree.filter((n) => n.role === 'menuitem').length >= 3, JSON.stringify(menus.map((n) => n.name)));
  await press('ArrowDown');
  await press('ArrowDown');
  s = await state();
  check(`${mode}: ArrowDown reaches the disabled row (focusable)`, s.focus === 'Archive', JSON.stringify(s));
  await press('Enter');
  s = await state();
  check(`${mode}: Enter on a disabled row does nothing`, s.open && s.focus === 'Archive');
  await press('End'); s = await state();
  check(`${mode}: End goes to the last row`, s.focus === 'Delete');
  await press('ArrowDown'); s = await state();
  check(`${mode}: ArrowDown wraps to the first row`, s.focus === 'Edit');
  await press('ArrowUp'); s = await state();
  check(`${mode}: ArrowUp wraps to the last row`, s.focus === 'Delete');
  await press('Home');
  await page.keyboard.type('d'); await page.waitForTimeout(60); s = await state();
  check(`${mode}: typeahead jumps to Duplicate`, s.focus === 'Duplicate', JSON.stringify(s));
  await press('Escape'); s = await state();
  check(`${mode}: Escape closes and returns focus to the trigger`, !s.open && s.tag === 'BUTTON' && s.focus === 'Actions', JSON.stringify(s));
  await press('ArrowUp'); s = await state();
  check(`${mode}: ArrowUp on the trigger opens on the last row`, s.open && s.focus === 'Delete', JSON.stringify(s));
  await press('Enter'); s = await state();
  check(`${mode}: an action row closes the menu and returns focus`, !s.open && s.focus === 'Actions', JSON.stringify(s));
  await press('Space');
  await press('Tab'); s = await state();
  check(`${mode}: Tab closes the menu`, !s.open);
  await trigger.click();
  await page.mouse.click(1100, 700); s = await state();
  check(`${mode}: a click outside closes`, !s.open);
}

// Checkable rows keep the menu open; the group is a group with its label.
await open('molecules-menu--with-checkable-rows');
await page.locator('ds-menu > button').click();
await page.waitForTimeout(100);
await page.locator('ds-menu-item', { hasText: 'Show rulers' }).click();
let st = await page.evaluate(() => ({ open: document.querySelector('ds-menu').open, checked: document.querySelector('ds-menu-item[type=checkbox]:not([checked])') === null }));
check('checkbox row toggles and keeps the menu open', st.open && st.checked, JSON.stringify(st));
await page.locator('ds-menu-item', { hasText: 'Comfortable' }).click();
st = await page.evaluate(() => ({ open: document.querySelector('ds-menu').open, radios: [...document.querySelectorAll('ds-menu-item[type=radio]')].map((r) => r.checked) }));
check('radio row selects one and keeps the menu open', st.open && st.radios.join() === 'false,true', JSON.stringify(st));
const tree = (await readTree(cdp)).filter((n) => !n.ignored);
check('rows expose menuitemcheckbox and menuitemradio; Density is a named group',
  tree.some((n) => n.role === 'menuitemcheckbox') && tree.some((n) => n.role === 'menuitemradio') && tree.some((n) => n.role === 'group' && /density/i.test(n.name)));

// Near the edge: flips above; RTL: opens toward the start edge.
await open('molecules-menu--near-the-edge');
const flip = await page.evaluate(async () => {
  const m = document.querySelectorAll('ds-menu')[0];
  const b = m.querySelector('button');
  b.scrollIntoView({ block: 'end' });
  m.show('first');
  await new Promise((r) => setTimeout(r, 200));
  const r = m.shadowRoot.querySelector('.menu').getBoundingClientRect();
  return { above: r.bottom <= b.getBoundingClientRect().top + 12, inView: r.top >= 0 && r.bottom <= innerHeight };
});
check('near the bottom edge the menu flips above the trigger and stays in view', flip.above && flip.inView, JSON.stringify(flip));
await open('molecules-menu--right-to-left');
const rtl = await page.evaluate(async () => {
  const m = document.querySelector('ds-menu');
  const b = m.querySelector('button');
  m.show('first');
  await new Promise((r) => setTimeout(r, 200));
  const r = m.shadowRoot.querySelector('.menu').getBoundingClientRect();
  return { endAligned: Math.abs(r.right - b.getBoundingClientRect().right) <= 2 };
});
check('RTL: the menu aligns to the trigger’s start (right) edge', rtl.endAligned, JSON.stringify(rtl));

// Forced colours, reduced motion, 320 px.
await ctx.newPage().then((p) => p.close());
await page.emulateMedia({ forcedColors: 'active' });
await open('molecules-menu--open');
const fc = await page.evaluate(() => { const r = document.querySelector('ds-menu').shadowRoot.querySelector('.menu'); const cs = getComputedStyle(r); return { border: cs.borderTopColor, w: cs.borderTopWidth }; });
check('forced colours: the popup keeps a visible system-colour border', fc.w !== '0px' && fc.border !== 'rgba(0, 0, 0, 0)', JSON.stringify(fc));
// menu-item-qa-1: in forced colours a disabled checked row draws its check in GrayText, like its label.
await open('molecules-menu-item--states');
const fcItem = await page.evaluate(() => {
  const row = [...document.querySelectorAll('ds-menu-item')].find((r) => r.hasAttribute('disabled') && r.getAttribute('type') === 'checkbox' && r.hasAttribute('checked'));
  if (!row) return null;
  return { label: getComputedStyle(row).color, check: getComputedStyle(row.shadowRoot.querySelector('.indicator')).color };
});
check('menu-item-qa-1: forced colours: a disabled checked row draws its check in the label colour (GrayText)', !!fcItem && fcItem.check === fcItem.label, JSON.stringify(fcItem));
await page.emulateMedia({ forcedColors: 'none', reducedMotion: 'reduce' });
await open('molecules-menu--open');
const rm = await page.evaluate(() => { const cs = getComputedStyle(document.querySelector('ds-menu').shadowRoot.querySelector('.menu')); return `${cs.animationName}/${cs.transitionDuration}`; });
check('reduced motion: no animation or transition', /^none\/0s$/.test(rm), rm);
await page.emulateMedia({ reducedMotion: 'no-preference' });
await page.setViewportSize({ width: 320, height: 700 });
await open('molecules-menu--open');
const reflow = await page.evaluate(() => { const r = document.querySelector('ds-menu').shadowRoot.querySelector('.menu').getBoundingClientRect(); return { fits: r.left >= 0 && r.right <= innerWidth, scroll: document.documentElement.scrollWidth <= innerWidth + 1 }; });
check('320 px: the menu stays inside the viewport', reflow.fits, JSON.stringify(reflow));

// menu-qa-1: a stretching flex parent must not move the popup away from the trigger. menu-qa-2: a forced-open story must not take focus.
await page.setViewportSize({ width: 1024, height: 800 });
await open('molecules-menu--open');
const noSteal = await page.evaluate(() => ({ tag: document.activeElement?.tagName, inMenu: !!document.activeElement?.closest?.('ds-menu') }));
check('menu-qa-2: a story with the menu forced open does not move focus into it', !noSteal.inMenu, JSON.stringify(noSteal));
const stretched = await page.evaluate(async () => {
  const wrap = document.createElement('div');
  wrap.style.cssText = 'display:flex;gap:48px;min-block-size:420px';
  wrap.innerHTML = '<ds-menu><button slot="trigger">Stretched</button><ds-menu-item>One</ds-menu-item><ds-menu-item>Two</ds-menu-item></ds-menu>';
  document.body.appendChild(wrap);
  const m = wrap.querySelector('ds-menu');
  await new Promise((r) => setTimeout(r, 100));
  m.open = true;
  await new Promise((r) => setTimeout(r, 250));
  const b = m.querySelector('button').getBoundingClientRect();
  const p = m.shadowRoot.querySelector('.menu').getBoundingClientRect();
  return { hostH: Math.round(m.getBoundingClientRect().height), triggerH: Math.round(b.height), gap: Math.round(p.top - b.bottom) };
});
check('menu-qa-1: in a stretching flex parent the host still hugs the trigger and the popup opens right below it', stretched.hostH <= stretched.triggerH + 2 && stretched.gap >= 0 && stretched.gap <= 12, JSON.stringify(stretched));

// menu-qa-3: the two forced-open popups in Overview must not overlap, on desktop, tablet and mobile widths.
for (const [label, w, h] of [['desktop', 1200, 800], ['tablet', 768, 1024], ['mobile', 390, 844]]) {
  await page.setViewportSize({ width: w, height: h });
  await open('molecules-menu--overview');
  await page.waitForTimeout(250);
  const rects = await page.evaluate(() => [...document.querySelectorAll('ds-menu')].map((m) => { const r = m.shadowRoot.querySelector('.menu').getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; }));
  const [a, b] = rects;
  const overlap = rects.length === 2 && a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;
  check(`menu-qa-3: Overview popups do not overlap · ${label} ${w}px`, rects.length === 2 && !overlap, JSON.stringify(rects.map((r) => ({ l: Math.round(r.l), t: Math.round(r.t), r: Math.round(r.r), b: Math.round(r.b) }))));
}

// menu-item-qa-3 (ruled 2026-12-22): a keyboard-focused disabled row keeps the focus fill and inset stroke; the pointer fills stay absent.
await page.setViewportSize({ width: 1200, height: 800 });
await open('molecules-menu-item--states');
const dis = await page.evaluate(() => {
  const row = [...document.querySelectorAll('ds-menu-item')].find((r) => r.hasAttribute('disabled'));
  row.setAttribute('tabindex', '0');
  return { ok: !!row };
});
await page.keyboard.press('Tab');
await page.evaluate(() => [...document.querySelectorAll('ds-menu-item')].find((r) => r.hasAttribute('disabled')).focus());
const focusedDisabled = await page.evaluate(() => {
  const row = document.activeElement;
  const cs = getComputedStyle(row);
  return { disabled: row.hasAttribute('disabled'), bg: cs.backgroundColor, shadow: cs.boxShadow };
});
check('menu-item-qa-3: a focused disabled row keeps the hover fill and the inset focus stroke', dis.ok && focusedDisabled.disabled && focusedDisabled.bg !== 'rgba(0, 0, 0, 0)' && /inset/.test(focusedDisabled.shadow), JSON.stringify(focusedDisabled));

// menu-int-10: a menu that is moved in the page keeps working, closed or open.
{
  await page.setViewportSize({ width: 1200, height: 800 });
  await open('molecules-menu--playground');
  const move = () => page.evaluate(() => { const d = document.createElement('div'); document.body.append(d); d.append(document.querySelector('ds-menu')); });
  const state = async () => { await page.waitForTimeout(200); return page.evaluate(() => { const m = document.querySelector('ds-menu'); const b = m.querySelector('[slot=trigger]'); return [m.open, m.shadowRoot.querySelector('.menu').matches(':popover-open'), b.getAttribute('aria-haspopup'), b.getAttribute('aria-expanded'), document.activeElement.textContent.trim()].join('/'); }); };
  await page.evaluate(() => { window.said = []; for (const t of ['ds-open', 'ds-close']) document.addEventListener(t, () => window.said.push(t)); });
  const log = [];
  await move();
  for (const act of [() => page.click('ds-menu button'), () => page.keyboard.press('ArrowDown'), move, () => page.keyboard.press('Escape'), () => page.keyboard.press('Enter')]) { await act(); log.push(await state()); }
  const said = await page.evaluate(() => window.said.join());
  const want = ['true/true/menu/true/Edit', 'true/true/menu/true/Duplicate', 'true/true/menu/true/Duplicate', 'false/false/menu/false/Actions', 'true/true/menu/true/Edit'];
  check('menu-int-10: moved closed and moved open, the trigger, the popup and the focus still work', JSON.stringify(log) === JSON.stringify(want) && said === 'ds-open,ds-close,ds-open', `${JSON.stringify(log)} ${said}`);
}

// menu-qa-6 and menu-qa-7: put back while a field is in use, the menu leaves focus there; moved by its own row, focus goes to the trigger.
{
  await open('molecules-menu--playground');
  await page.click('ds-menu button');
  await page.evaluate(() => { window.m = document.querySelector('ds-menu'); m.remove(); const f = document.createElement('input'); f.id = 'field'; document.body.append(f); });
  await page.click('#field');
  await page.keyboard.type('re');
  await page.evaluate(() => { document.body.append(window.m); });
  await page.waitForTimeout(200);
  await page.keyboard.type('del');
  const field = await page.evaluate(() => [document.querySelector('#field').value, document.activeElement.id, window.m.open].join('/'));
  check('menu-qa-6: a menu put back while open leaves focus in the field being typed in', field === 'redel/field/true', field);
  await open('molecules-menu--playground');
  await page.evaluate(() => document.addEventListener('ds-activate', () => document.body.append(document.querySelector('ds-menu')), true));
  await page.focus('ds-menu button');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(150);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(150);
  const after = await page.evaluate(() => [document.activeElement.textContent.trim(), document.querySelector('ds-menu').open].join('/'));
  check('menu-qa-7: a row that moves the menu closes it with focus on the trigger', after === 'Actions/false', after);
}

// menu-qa-9 and menu-qa-11: moved by a ds-open handler, focus is on the first row; moved after a mouse click on a checkbox row, on that row.
{
  await open('molecules-menu--with-checkable-rows');
  await page.evaluate(() => { const m = document.querySelector('ds-menu'); m.addEventListener('ds-open', () => document.body.append(m), { once: true }); });
  await page.focus('ds-menu button');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(200);
  const at = () => page.evaluate(() => document.activeElement.textContent.trim());
  const first = await at();
  await page.click('ds-menu-item[type=checkbox] >> nth=1');
  await page.evaluate(() => { const d = document.createElement('div'); document.body.append(d); d.append(document.querySelector('ds-menu')); });
  await page.waitForTimeout(200);
  const clicked = await at();
  check('menu-qa-9: a menu moved by its ds-open handler has focus on its first row', first === 'Zoom in', first);
  check('menu-qa-11: a checkbox row clicked with the mouse gets focus back after a move', clicked === 'Show rulers', clicked);
}

// menu-qa-12: a menu opened from code, then Arrow Down on its trigger.
{
  await open('molecules-menu--playground');
  await page.evaluate(() => { document.querySelector('ds-menu').open = true; });
  await page.waitForTimeout(150);
  await page.focus('ds-menu button');
  await page.keyboard.press('ArrowDown');
  const on = [await page.evaluate(() => document.activeElement.textContent.trim())];
  await page.keyboard.press('ArrowDown');
  on.push(await page.evaluate(() => document.activeElement.textContent.trim()));
  check('menu-qa-12: opened from code, Arrow Down on the trigger goes into the menu', on.join() === 'Edit,Duplicate', on.join());
}

// menu-a11y-3: with a Safari user agent the popup is put into the page again on each open; name, rows, place and keyboard stay the same.
{
  const seen = {};
  for (const [name, userAgent] of [['Safari', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0 Safari/605.1.15'], ['Chrome', undefined]]) {
    const uaCtx = await browser.newContext({ viewport: { width: 1200, height: 800 }, ...(userAgent ? { userAgent } : {}) });
    const p = await uaCtx.newPage();
    p.on('pageerror', (e) => consoleErrors.push(e.message));
    await p.goto(`${new URL(page.url()).origin}/iframe.html?viewMode=story&id=molecules-menu--with-checkable-rows`);
    await p.waitForSelector('ds-menu button');
    await p.evaluate(() => {
      window.puts = 0;
      new MutationObserver((l) => { for (const m of l) for (const n of m.addedNodes) if (n.classList?.contains('menu')) window.puts++; }).observe(document.querySelector('ds-menu').shadowRoot, { childList: true });
    });
    const log = [];
    const snap = async () => {
      await p.waitForTimeout(200);
      log.push(await p.evaluate(() => {
        const m = document.querySelector('ds-menu');
        const popup = m.shadowRoot.querySelector('.menu');
        const r = popup.getBoundingClientRect();
        return [document.activeElement.textContent.trim(), popup.matches(':popover-open'), Math.round(r.left), Math.round(r.top), popup.ariaLabelledByElements?.[0]?.textContent.trim()].join('/');
      }));
    };
    await p.focus('ds-menu button');
    for (const key of ['Enter', 'ArrowDown', 'Escape', 'ArrowUp', 'ArrowDown', 'Escape']) { await p.keyboard.press(key); await snap(); }
    seen[name] = { log: JSON.stringify(log), puts: await p.evaluate(() => window.puts) };
    await uaCtx.close();
  }
  check('menu-a11y-3: Safari puts the popup in again on each open, other browsers never', seen.Safari.puts === 2 && seen.Chrome.puts === 0, `Safari ${seen.Safari.puts}, Chrome ${seen.Chrome.puts}`);
  check('menu-a11y-3: focus, place, name and closing are the same in both', seen.Safari.log === seen.Chrome.log && /Zoom in\/true/.test(seen.Safari.log) && /View\/false/.test(seen.Safari.log), seen.Safari.log);
}

check('no console errors', consoleErrors.length === 0, consoleErrors.slice(0, 2).join(' | '));
await browser.close();
const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
