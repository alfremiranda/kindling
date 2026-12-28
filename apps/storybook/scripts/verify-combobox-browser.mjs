#!/usr/bin/env node
// Real-browser battery for <ds-combobox>, <ds-listbox> and <ds-listbox-option> against the built Storybook (storybook-static, served on STORYBOOK_URL).
// The unit suite runs in happy-dom, which has no top layer, no layout and no accessibility tree.
//
// Covers (combobox.ac.md, listbox.ac.md, listbox-option.ac.md, the criteria the unit suite cannot see): the popup opens in the top layer just below the
// trigger with CSS anchor positioning and with the script fallback; flips above near the bottom edge; aligns to the start edge in RTL; the accessibility
// tree has one combobox and one listbox with option nodes; DOM focus stays on the combobox while aria-activedescendant moves; the keyboard map (open,
// arrows, Home, End, type-ahead, Enter, Escape, Tab, outside click); a disabled option is reachable but not selectable; forced colours; reduced motion;
// 320 px reflow; axe with real contrast in both themes on every Combobox story.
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
const STORIES = Object.values(entries).filter((e) => e.type === 'story' && e.id.startsWith('molecules-combobox--')).map((e) => e.id);
if (STORIES.length === 0) {
  console.error('verify-combobox-browser: no molecules-combobox--* stories in storybook-static/index.json — was Storybook built?');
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
  await page.waitForSelector('ds-combobox');
  await page.evaluate(async ([t, a]) => {
    document.documentElement.setAttribute('data-theme', t);
    const C = customElements.get('ds-combobox');
    if (C) C.anchorPositioning = a;
    await Promise.all([...document.querySelectorAll('ds-combobox, ds-listbox-option')].map((d) => d.updateComplete));
  }, [theme, anchored]);
};
// Measure the settled popup: wait for fonts, for a forced-open popup to show, and for every animation to finish. The rule itself is untouched.
const settle = () => page.evaluate(async () => {
  await document.fonts.ready;
  const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  await frame();
  for (let i = 0; i < 60; i++) {
    const waiting = [...document.querySelectorAll('ds-combobox[open]')].some((m) => !m.shadowRoot?.querySelector('.popup')?.matches(':popover-open'));
    if (!waiting) break;
    await frame();
  }
  await frame();
  for (let i = 0; i < 40; i++) {
    const running = document.getAnimations().filter((a) => a.playState === 'running' || a.playState === 'pending');
    if (running.length === 0) return 0;
    await Promise.allSettled(running.map((a) => a.finished));
  }
  return 0;
});
const analyze = async (include) => {
  for (let attempt = 1; ; attempt++) {
    try { await settle(); return await new AxeBuilder({ page }).include(include).analyze(); }
    catch (e) { if (attempt > 8) throw e; await page.waitForTimeout(250 * attempt); }
  }
};
const state = () => page.evaluate(() => {
  const c = document.querySelector('ds-combobox');
  const t = c.shadowRoot.querySelector('.trigger');
  const a = document.activeElement;
  const ad = t.ariaActiveDescendantElement;
  return { open: c.open, value: c.value, focusIsHost: a === c, active: (ad?.textContent ?? '').trim(), expanded: t.getAttribute('aria-expanded') };
});
const press = async (k) => { await page.keyboard.press(k); await page.waitForTimeout(60); };

// Axe on every story, both themes.
for (const theme of ['light', 'dark']) {
  const bad = [];
  for (const id of STORIES) {
    await open(id, theme);
    const res = await analyze('#storybook-root');
    for (const v of res.violations) bad.push(`${id}: ${v.id} (${v.nodes.length})`);
  }
  check(`axe: zero violations on every Combobox story (${STORIES.length}) · ${theme}`, bad.length === 0, bad.slice(0, 4).join(' | '));

  // The list with group labels opened, so axe measures them on the popup (listbox-a11y-2).
  await open('molecules-combobox--groups', theme);
  await page.locator('ds-combobox').first().click();
  const groups = await analyze('#storybook-root');
  const measured = groups.passes.filter((p) => p.id === 'color-contrast').flatMap((p) => p.nodes).filter((n) => JSON.stringify(n.target).includes('ds-listbox-group')).length;
  check(`axe: open list with group labels, labels measured · ${theme}`, groups.violations.length === 0 && measured > 0, `violations ${groups.violations.map((v) => v.id).join(',') || 'none'}, labels ${measured}`);
}

// The behaviour battery, in both positioning modes.
for (const anchored of [true, false]) {
  const mode = anchored ? 'anchored' : 'script';
  await open('molecules-combobox--playground', 'light', anchored);
  await page.locator('ds-combobox .trigger').focus();
  let s = await state();
  check(`${mode}: starts closed, aria-expanded=false`, !s.open && s.expanded === 'false', JSON.stringify(s));
  await press('Enter');
  s = await state();
  check(`${mode}: Enter opens with nothing selected and no option active, focus still on the combobox`, s.open && s.active === '' && s.focusIsHost, JSON.stringify(s));
  const geo = await page.evaluate(() => {
    const c = document.querySelector('ds-combobox');
    const pop = c.shadowRoot.querySelector('.popup');
    const r = pop.getBoundingClientRect();
    const t = c.shadowRoot.querySelector('.trigger').getBoundingClientRect();
    return { top: pop.matches(':popover-open'), below: Math.abs(r.top - t.bottom) <= 12, left: Math.abs(r.left - t.left) <= 2, wide: r.width >= t.width - 1 };
  });
  check(`${mode}: popup is in the top layer just below the trigger, start-aligned and at least as wide`, geo.top && geo.below && geo.left && geo.wide, JSON.stringify(geo));
  const tree = (await readTree(cdp)).filter((n) => !n.ignored);
  check(`${mode}: one combobox, one listbox and option nodes`, tree.filter((n) => n.role === 'combobox').length === 1 && tree.filter((n) => n.role === 'listbox').length === 1 && tree.filter((n) => n.role === 'option').length >= 4, JSON.stringify(tree.filter((n) => ['combobox', 'listbox'].includes(n.role)).map((n) => [n.role, n.name])));
  await press('Enter'); s = await state();
  check(`${mode}: Enter with no option active does nothing`, s.open && s.value === '', JSON.stringify(s));
  await press('ArrowDown'); s = await state();
  check(`${mode}: the first ArrowDown enters at the first option`, s.active === 'Apple' && s.focusIsHost, JSON.stringify(s));
  await press('ArrowDown'); await press('ArrowDown');
  s = await state();
  check(`${mode}: arrows reach the disabled option and keep focus on the combobox`, s.active === 'Cherry' && s.focusIsHost, JSON.stringify(s));
  await press('Enter');
  s = await state();
  check(`${mode}: Enter on a disabled option does nothing`, s.open && s.value === '', JSON.stringify(s));
  await press('End'); s = await state();
  check(`${mode}: End goes to the last option`, s.active === 'Elderberry', JSON.stringify(s));
  await press('ArrowDown'); s = await state();
  check(`${mode}: ArrowDown clamps at the last option`, s.active === 'Elderberry');
  await press('Home');
  await page.keyboard.type('d'); await page.waitForTimeout(60); s = await state();
  check(`${mode}: type-ahead jumps to Date`, s.active === 'Date', JSON.stringify(s));
  await press('Enter'); s = await state();
  check(`${mode}: Enter selects, closes and keeps focus on the combobox`, !s.open && s.value === 'date' && s.focusIsHost, JSON.stringify(s));
  await press('ArrowDown'); await press('Escape'); s = await state();
  check(`${mode}: Escape closes without changing the value`, !s.open && s.value === 'date', JSON.stringify(s));
  await press('Space'); s = await state();
  check(`${mode}: Space opens on the selected option`, s.open && s.active === 'Date', JSON.stringify(s));
  await press('Tab'); s = await state();
  check(`${mode}: Tab closes`, !s.open);
  await page.locator('ds-combobox').click(); await page.waitForTimeout(80);
  await page.mouse.click(1100, 700); s = await state();
  check(`${mode}: a click outside closes`, !s.open);
  await page.locator('ds-combobox').click(); await page.waitForTimeout(80);
  await page.locator('ds-listbox-option', { hasText: 'Banana' }).click(); s = await state();
  check(`${mode}: clicking an option selects it and closes`, !s.open && s.value === 'banana', JSON.stringify(s));
}

// combobox-qa-1: in a Field the host must not repeat the name or description around the combobox node.
await open('molecules-combobox--in-a-field');
const fieldTree = (await readTree(cdp)).filter((n) => !n.ignored);
const named = fieldTree.filter((n) => /favourite fruit/i.test(n.name ?? '') && !['StaticText', 'InlineTextBox', 'LabelText'].includes(n.role));
check('in a Field: exactly one node carries the name, and it is the combobox', named.length === 1 && named[0].role === 'combobox', JSON.stringify(named.map((n) => [n.role, n.name])));
// combobox-qa-4: opening and moving keys the main run does not use.
await open('molecules-combobox--preselected');
await page.locator('ds-combobox .trigger').focus();
await press('ArrowUp'); let k = await state();
check('ArrowUp on the closed combobox opens on the selected option', k.open && k.active === 'Banana', JSON.stringify(k));
await press('End'); await press('PageUp'); k = await state();
check('PageUp moves toward the first option, clamped', k.active === 'Apple', JSON.stringify(k));
await press('ArrowDown'); await press('Tab'); k = await state();
check('Tab commits the active option and closes', !k.open && k.value === 'banana', JSON.stringify(k));
await page.locator('ds-combobox .trigger').focus(); await press('Home'); k = await state();
check('Home on the closed combobox opens on the first option', k.open && k.active === 'Apple', JSON.stringify(k));

// The preview area: 36 by 12 at inline-start, reserved with no selection, mirrored into the trigger, aria-hidden, no height change.
await open('molecules-combobox--preview');
await page.evaluate(() => document.querySelector('ds-combobox').show('first'));
await page.waitForTimeout(250);
const pv = await page.evaluate(async () => {
  const c = document.querySelector('ds-combobox');
  const box = c.shadowRoot.querySelector('.preview');
  const r = box.getBoundingClientRect();
  const tr = c.shadowRoot.querySelector('.trigger').getBoundingClientRect();
  const val = c.shadowRoot.querySelector('.value').getBoundingClientRect();
  const opt = [...c.querySelectorAll('ds-listbox-option')];
  const area = opt[0].shadowRoot.querySelector('.preview').getBoundingClientRect();
  const noPv = opt[3].shadowRoot.querySelector('.preview').getBoundingClientRect();
  const label = opt[0].shadowRoot.querySelector('.label').getBoundingClientRect().left - opt[3].shadowRoot.querySelector('.label').getBoundingClientRect().left;
  const disabledPv = getComputedStyle(opt[2].querySelector('[slot=preview]')).opacity;
  const copy = box.children.length, ids = box.querySelectorAll('[id]').length;
  c.value = '';
  await c.updateComplete; await new Promise((r) => setTimeout(r, 50));
  const empty = c.shadowRoot.querySelector('.preview').getBoundingClientRect();
  return { w: Math.round(r.width), h: Math.round(r.height), copy, hidden: box.getAttribute('aria-hidden'), ids, trH: Math.round(tr.height), startGap: Math.round(val.left - r.right), optArea: [Math.round(area.width), Math.round(area.height)], emptyKept: [Math.round(empty.width), Math.round(empty.height)], reservedAligned: Math.abs(label) < 1, noPvBox: Math.round(noPv.width), disabledPv };
});
check('preview: 36 by 12, mirrored into the trigger, aria-hidden, no ids, 40 px tall', pv.w === 36 && pv.h === 12 && pv.copy === 1 && pv.hidden === 'true' && pv.ids === 0 && pv.trH === 40, JSON.stringify(pv));
const shown = await page.evaluate(() => { const c = document.querySelector('ds-combobox'); return { trigger: c.shadowRoot.querySelector('.value').textContent.trim(), labels: [...c.querySelectorAll('ds-listbox-option')].map((o) => o.label) }; });
check('preview: the trigger text and every option label are plain text (no framework comment markers)', !/lit\$/.test(JSON.stringify(shown)) && shown.labels[0] === 'Kindling', JSON.stringify(shown));
const axName = (await readTree(cdp)).filter((n) => !n.ignored && n.role === 'combobox');
check('preview: the combobox value in the accessibility tree has no marker text', !axName.some((n) => /lit\$/.test(JSON.stringify(n))), JSON.stringify(axName.map((n) => n.value ?? n.name)));
check('preview: options reserve the area even without content, so labels line up', pv.optArea[0] === 36 && pv.noPvBox === 36 && pv.reservedAligned, JSON.stringify(pv));
check('preview: the area stays reserved with no selection; a disabled option keeps full colour', pv.emptyKept[0] === 36 && pv.emptyKept[1] === 12 && pv.disabledPv === '1', JSON.stringify(pv));
const pvTree = (await readTree(cdp)).filter((n) => !n.ignored);
check('preview: the combobox is still one node named by its label; nothing from the preview is exposed', pvTree.filter((n) => n.role === 'combobox').length === 1 && !pvTree.some((n) => /strip|bar/i.test(n.name ?? '')), JSON.stringify(pvTree.filter((n) => n.role === 'combobox').map((n) => n.name)));

// Disabled combobox does not open.
await open('molecules-combobox--disabled');
await page.locator('ds-combobox .trigger').focus(); await press('Enter');
const dis = await state();
check('a disabled combobox stays closed', !dis.open, JSON.stringify(dis));

// Near the edge: flips above; RTL: aligns to the start (right) edge.
await open('molecules-combobox--near-the-edge');
const flip = await page.evaluate(async () => {
  const c = document.querySelector('ds-combobox');
  c.scrollIntoView({ block: 'end' });
  c.show('first');
  await new Promise((r) => setTimeout(r, 200));
  const r = c.shadowRoot.querySelector('.popup').getBoundingClientRect();
  return { inView: r.top >= 0 && r.bottom <= innerHeight };
});
check('near the bottom edge the popup stays in view', flip.inView, JSON.stringify(flip));
await open('molecules-combobox--right-to-left');
const rtl = await page.evaluate(async () => {
  const c = document.querySelector('ds-combobox');
  c.show('first');
  await new Promise((r) => setTimeout(r, 200));
  const r = c.shadowRoot.querySelector('.popup').getBoundingClientRect();
  const t = c.shadowRoot.querySelector('.trigger').getBoundingClientRect();
  return { endAligned: Math.abs(r.right - t.right) <= 2 };
});
check('RTL: the popup aligns to the trigger’s start (right) edge', rtl.endAligned, JSON.stringify(rtl));

// Forced colours, reduced motion, 320 px.
await page.emulateMedia({ forcedColors: 'active' });
await open('molecules-combobox--open');
const fc = await page.evaluate(() => { const cs = getComputedStyle(document.querySelector('ds-combobox').shadowRoot.querySelector('.popup')); return { w: cs.borderTopWidth, c: cs.borderTopColor }; });
check('forced colours: the popup keeps a visible system-colour border', fc.w !== '0px' && fc.c !== 'rgba(0, 0, 0, 0)', JSON.stringify(fc));
await page.emulateMedia({ forcedColors: 'none', reducedMotion: 'reduce' });
await open('molecules-combobox--open');
const rm = await page.evaluate(() => { const cs = getComputedStyle(document.querySelector('ds-combobox').shadowRoot.querySelector('.popup')); return `${cs.animationName}/${cs.transitionDuration}`; });
check('reduced motion: no animation or transition on the popup', /^none\/0s$/.test(rm), rm);
await page.emulateMedia({ reducedMotion: 'no-preference' });
await page.setViewportSize({ width: 320, height: 700 });
await open('molecules-combobox--open');
const reflow = await page.evaluate(() => { const r = document.querySelector('ds-combobox').shadowRoot.querySelector('.popup').getBoundingClientRect(); return { fits: r.left >= 0 && r.right <= innerWidth }; });
check('320 px: the popup stays inside the viewport', reflow.fits, JSON.stringify(reflow));

// Safari says the active option itself (combobox-a11y-7): the same page under a Safari user agent, then under Chrome's own.
const SAFARI = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0 Safari/605.1.15';
for (const [name, userAgent] of [['Safari', SAFARI], ['Chrome', undefined]]) {
  const uaCtx = await browser.newContext({ viewport: { width: 1200, height: 800 }, ...(userAgent ? { userAgent } : {}) });
  const p = await uaCtx.newPage();
  await p.goto(BASE + 'molecules-combobox--playground');
  await p.waitForSelector('ds-combobox .trigger');
  const said = () => p.evaluate(() => [...document.querySelector('ds-combobox').shadowRoot.querySelectorAll('.announce')].map((r) => [...r.children].map((e) => e.textContent).join('|')).join('/'));
  const log = [await said()];
  await p.locator('ds-combobox .trigger').focus();
  for (const key of ['ArrowDown', 'ArrowDown', 'ArrowDown', 'End', 'End']) { await p.keyboard.press(key); await p.waitForTimeout(80); log.push(await said()); }
  await p.locator('ds-listbox-option', { hasText: 'Banana' }).hover(); await p.waitForTimeout(80);
  log.push(await said(), await p.evaluate(() => document.querySelector('ds-combobox').shadowRoot.querySelector('.trigger').ariaActiveDescendantElement?.textContent.trim()));
  await p.keyboard.press('Escape'); await p.waitForTimeout(80); log.push(await said());
  const want = userAgent ? ['/', '/', '/Apple', '/Banana', '/Elderberry', '/Elderberry', '/Elderberry', 'Banana', '/'] : ['/', '/', '/', '/', '/', '/', '/', 'Banana', '/'];
  check(`${name}: ${userAgent ? 'says the option on each key, not on hover, and is empty after Escape' : 'nothing is written, the browser speaks the option itself'}`, JSON.stringify(log) === JSON.stringify(want), JSON.stringify(log));
  await uaCtx.close();
}

check('no console errors', consoleErrors.length === 0, consoleErrors.slice(0, 2).join(' | '));
await browser.close();
const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
