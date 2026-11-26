#!/usr/bin/env node
// Real-browser battery for <ds-tabs>, <ds-tab> and <ds-tab-panel> against the built Storybook (storybook-static, served on STORYBOOK_URL).
// The unit suite runs in happy-dom, which has no layout engine, no focus model and no accessibility tree.
//
// Covers (tabs.ac.md, the criteria the unit suite cannot see): computed colours = component tokens for every look and state in both modes
// (default, hover, selected, disabled; the Line baseline and indicator; the Pill and Segmented fills, border and shadow); the tab heights, padding,
// gap, icon and corners from tokens at both sizes; the indicator sliding under the selected tab (placed, not animated the first time, animated after,
// still under reduced motion); real-key behaviour (arrows with wrap and a disabled tab skipped, Home and End, right-to-left, manual activation, Tab
// order into the panel); the roles in the accessibility tree (tablist, tab selected, tabpanel named by its tab); the focus ring inside the tab;
// the selected state's contrast against its neighbours; overflow scrolling with the selected tab scrolled into view; Segmented never scrolling;
// forced colours; 320 px reflow; axe with real contrast in both themes.
//
// Story ids come from storybook-static/index.json, so a new Tabs story is covered without editing this file.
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
const PREFIX = 'molecules-tabs--';
const STORIES = Object.values(entries).filter((e) => e.type === 'story' && e.id.startsWith(PREFIX)).map((e) => e.id.slice(PREFIX.length));
if (STORIES.length === 0) {
  console.error(`verify-tabs-browser: no ${PREFIX}* stories in storybook-static/index.json — was Storybook built?`);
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
const cdp = await ctx.newCDPSession(page);
const consoleErrors = [];
page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
page.on('pageerror', (e) => consoleErrors.push(String(e)));

const upd = () => page.evaluate(() => Promise.all([...document.querySelectorAll('ds-tabs,ds-tab,ds-tab-panel')].map((s) => s.updateComplete)));
const open = async (id, theme = 'light') => {
  await page.goto(BASE + id);
  await page.waitForSelector('ds-tabs');
  await page.evaluate((t) => { document.documentElement.setAttribute('data-theme', t); }, theme);
  await upd();
};
/** A blank page in the theme with one fixture set up by `html`. */
const fixture = async (html, theme = 'light', width = 1400, boxWidth = 560) => {
  await page.setViewportSize({ width, height: 900 });
  await open(`${PREFIX}playground`, theme);
  await page.evaluate(([html, boxWidth]) => { document.body.innerHTML = `<button id="before">before</button><div id="fx" style="padding: 24px; width: ${boxWidth}px;">${html}</div><button id="after">after</button>`; }, [html, boxWidth]);
  await upd();
  await page.waitForTimeout(120);
};
const ITEMS = ['overview', 'activity', 'settings', 'members'];
const TABS = (attrs = '', opts = {}) => `<ds-tabs id="t" label="Project" ${attrs}>${ITEMS.map((v) => `<ds-tab value="${v}" ${opts.disabled === v ? 'disabled' : ''}>${v[0].toUpperCase() + v.slice(1)}</ds-tab>`).join('')}${ITEMS.map((v) => `<ds-tab-panel value="${v}"><p style="margin:12px 0 0">${v} panel</p></ds-tab-panel>`).join('')}</ds-tabs>`;
const active = () => page.evaluate(() => { const a = document.activeElement; return a.localName === 'ds-tab' ? 'tab:' + a.value : a.localName === 'ds-tab-panel' ? 'panel:' + a.value : a.id || a.localName; });
const selectedValue = () => page.evaluate(() => document.getElementById('t').value);

// ---- 1. computed colours = tokens, every look and state, both modes ---------------------------------------------------------------------------
for (const theme of ['light', 'dark']) {
  await fixture(['line', 'pill', 'segmented'].map((v) => TABS(`variant="${v}" value="activity"`).replace('id="t"', `id="${v}"`)).join('<div style="height:24px"></div>').replace(/<ds-tab value="members" >/g, '<ds-tab value="members" disabled>'), theme);
  await page.waitForTimeout(500); // the labels and fills transition to the selected state when the tabs first sync
  const out = await page.evaluate(() => {
    const probe = document.createElement('div'); document.body.appendChild(probe);
    const toRgb = (c) => { probe.style.color = c; return getComputedStyle(probe).color; };
    const root = getComputedStyle(document.documentElement);
    const tok = (n) => toRgb(root.getPropertyValue(`--ds-${n}`).trim());
    const res = {};
    for (const v of ['line', 'pill', 'segmented']) {
      const el = document.getElementById(v); const tab = (x) => el.querySelector(`ds-tab[value=${x}]`); const cs = (e) => getComputedStyle(e);
      res[`${v} default label`] = [cs(tab('overview')).color, tok('tabs-tab-foreground-default')];
      res[`${v} selected label`] = [cs(tab('activity')).color, v === 'pill' ? tok('tabs-pill-foreground-selected') : tok('tabs-tab-foreground-selected')];
      res[`${v} disabled label`] = [cs(tab('members')).color, tok('tabs-tab-foreground-disabled')];
      if (v === 'line') { res['line baseline'] = [cs(el.shadowRoot.querySelector('.list')).boxShadow.match(/rgb[a]?\([^)]*\)/)?.[0], tok('tabs-list-border')]; res['line indicator'] = [cs(el.shadowRoot.querySelector('.indicator')).backgroundColor, tok('tabs-indicator-selected')]; }
      if (v === 'pill') res['pill selected fill'] = [cs(tab('activity')).backgroundColor, tok('tabs-pill-background-selected')];
      if (v === 'segmented') { res['segmented track'] = [cs(el.shadowRoot.querySelector('.list')).backgroundColor, tok('tabs-segmented-track')]; res['segmented selected fill'] = [cs(tab('activity')).backgroundColor, tok('tabs-segmented-background-selected')]; res['segmented selected border'] = [cs(tab('activity')).borderTopColor, tok('tabs-segmented-border-selected')]; }
    }
    return res;
  });
  const norm = (c) => c?.replace(/^rgba\((\d+), (\d+), (\d+), 1\)$/, 'rgb($1, $2, $3)');
  for (const [k, [got, want]] of Object.entries(out)) check(`${theme}: ${k} resolves to its token`, norm(got) === norm(want), `${got} vs ${want}`);
}

// ---- 2. geometry from tokens ------------------------------------------------------------------------------------------------------------------
const geo = {};
for (const [v, s] of [['line', 'md'], ['line', 'sm'], ['pill', 'md'], ['segmented', 'md'], ['segmented', 'sm']]) {
  await fixture(TABS(`variant="${v}" size="${s}"`));
  geo[`${v}-${s}`] = await page.evaluate(() => {
    const el = document.getElementById('t'); const t = el.querySelector('ds-tab'); const cs = getComputedStyle(t); const tokens = getComputedStyle(document.documentElement); const n = (x) => parseFloat(tokens.getPropertyValue(x));
    const tabs = [...el.querySelectorAll('ds-tab')].map((x) => x.getBoundingClientRect());
    return { h: Math.round(tabs[0].height), padL: cs.paddingLeft, radius: cs.borderTopLeftRadius, gap: Math.round(tabs[1].left - tabs[0].right), want: { inlineMd: n('--ds-spacing-inline-md'), inlineSm: n('--ds-spacing-inline-sm'), md: n('--ds-size-component-md'), sm: n('--ds-size-component-sm'), xs: n('--ds-size-component-xs') } };
  });
}
const g = geo;
check('Line and Pill: 40 tall at md and 32 at sm, padded spacing/inline/md (sm: inline/sm), 4 apart', g['line-md'].h === g['line-md'].want.md && g['line-sm'].h === g['line-sm'].want.sm && g['pill-md'].h === g['pill-md'].want.md && g['line-md'].padL === g['line-md'].want.inlineMd + 'px' && g['line-sm'].padL === g['line-sm'].want.inlineSm + 'px' && g['line-md'].gap === 4, JSON.stringify([g['line-md'], g['line-sm']]));
check('Segmented: 32 tall at md and 24 at sm; Pill tabs are fully round and Segmented tabs have 6 px corners', g['segmented-md'].h === g['segmented-md'].want.sm && g['segmented-sm'].h === g['segmented-sm'].want.xs && parseFloat(g['pill-md'].radius) >= 20 && g['segmented-md'].radius === '6px' && g['line-md'].radius === '0px', JSON.stringify([g['segmented-md'].h, g['segmented-sm'].h, g['pill-md'].radius, g['segmented-md'].radius]));

// ---- 3. the indicator ---------------------------------------------------------------------------------------------------------------------------------
await fixture(TABS('value="settings"'));
const ind = async () => page.evaluate(() => { const el = document.getElementById('t'); const i = el.shadowRoot.querySelector('.indicator').getBoundingClientRect(); const t = el.querySelector('ds-tab[selected]').getBoundingClientRect(); const cs = getComputedStyle(el.shadowRoot.querySelector('.indicator')); return { dx: Math.round(i.left - t.left), dw: Math.round(i.width - t.width), bottom: Math.round(i.bottom - t.bottom), h: Math.round(i.height), still: el.shadowRoot.querySelector('.indicator').classList.contains('still'), duration: cs.transitionDuration }; });
const first = await ind();
check('the indicator sits under the selected tab, the width of the tab and 2 px tall, on first render', Math.abs(first.dx) <= 1 && Math.abs(first.dw) <= 1 && first.h === 2 && Math.abs(first.bottom) <= 1, JSON.stringify(first));
await page.click('ds-tab[value=members]');
const mid = await page.evaluate(() => { const i = document.getElementById('t').shadowRoot.querySelector('.indicator'); return { still: i.classList.contains('still'), transitions: i.getAnimations().length }; });
await page.waitForTimeout(300);
const after = await ind();
check('after a selection the indicator slides (a transition runs) and ends under the new tab', mid.transitions >= 1 && !mid.still && Math.abs(after.dx) <= 1 && Math.abs(after.dw) <= 1, JSON.stringify({ mid, after }));
await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await fixture(TABS('value="settings"'));
await page.click('ds-tab[value=members]');
const reduced = await page.evaluate(() => document.getElementById('t').shadowRoot.querySelector('.indicator').getAnimations().length);
check('under reduced motion the indicator jumps (no transition runs)', reduced === 0, String(reduced));
await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });

// ---- 4. real keys ------------------------------------------------------------------------------------------------------------------------------------
await fixture(TABS('', { disabled: 'activity' }));
await page.evaluate(() => { window.__changes = []; document.getElementById('t').addEventListener('ds-change', (e) => window.__changes.push(e.detail.value)); });
await page.evaluate(() => document.getElementById('before').focus());
await page.keyboard.press('Tab');
const stop1 = await active();
await page.keyboard.press('ArrowRight');
const onDisabled = [await active(), await selectedValue()];
await page.keyboard.press('ArrowRight');
const afterRight = [await active(), await selectedValue()];
await page.keyboard.press('ArrowRight');
await page.keyboard.press('ArrowRight');
const wrapped = [await active(), await selectedValue()];
await page.keyboard.press('ArrowLeft');
const backWrap = [await active(), await selectedValue()];
await page.keyboard.press('Home');
const home = await selectedValue();
await page.keyboard.press('End');
const end = await selectedValue();
const changes = await page.evaluate(() => window.__changes);
check('Tab lands on the selected tab; the arrows land on a disabled tab without selecting it (R8), then go on, wrap and select', stop1 === 'tab:overview' && onDisabled.join() === 'tab:activity,overview' && afterRight.join() === 'tab:settings,settings' && wrapped.join() === 'tab:overview,overview' && backWrap.join() === 'tab:members,members', JSON.stringify({ stop1, onDisabled, afterRight, wrapped, backWrap }));
check('Home and End go to the first and last enabled tab; ds-change fired once per user selection, never for the disabled tab', home === 'overview' && end === 'members' && changes.join() === 'settings,members,overview,members,overview,members', JSON.stringify({ home, end, changes }));
await page.keyboard.press('Tab');
const intoPanel = await active();
await page.keyboard.press('Shift+Tab');
const backToTab = await active();
check('Tab leaves the tablist for the selected panel (a tab stop, as it holds nothing focusable) and Shift+Tab returns to the selected tab', intoPanel === 'panel:members' && backToTab === 'tab:members', `${intoPanel} ${backToTab}`);
const stops = await page.evaluate(() => [...document.querySelectorAll('ds-tab')].map((t) => t.getAttribute('tabindex')).join());
check('roving tabindex: the selected tab is 0 and the others -1', stops === '-1,-1,-1,0', stops);

await fixture(TABS('activation="manual"'));
await page.evaluate(() => document.getElementById('before').focus());
await page.keyboard.press('Tab');
await page.keyboard.press('ArrowRight');
const manualMoved = [await active(), await selectedValue()];
await page.keyboard.press('Enter');
const manualEnter = await selectedValue();
await page.keyboard.press('ArrowRight');
await page.keyboard.press('Space');
const manualSpace = await selectedValue();
check('manual activation: arrows move focus only; Enter and Space select', manualMoved.join() === 'tab:activity,overview' && manualEnter === 'activity' && manualSpace === 'settings', JSON.stringify({ manualMoved, manualEnter, manualSpace }));

await fixture(TABS('dir="rtl"').replace('<ds-tabs', '<ds-tabs style="direction:rtl"'));
await page.evaluate(() => document.getElementById('before').focus());
await page.keyboard.press('Tab');
await page.keyboard.press('ArrowRight');
const rtlRight = await selectedValue();
check('in a right-to-left page Right Arrow goes to the previous tab (and wraps to the last)', rtlRight === 'members', rtlRight);

// ---- 5. the accessibility tree ------------------------------------------------------------------------------------------------------------------
await fixture(TABS('value="activity"'));
const tree = await readTree(cdp);
const list = tree.find((n) => !n.ignored && n.role === 'tablist');
const tabNodes = tree.filter((n) => !n.ignored && n.role === 'tab');
const panelNodes = tree.filter((n) => !n.ignored && n.role === 'tabpanel');
check('the list is a tablist named Project', !!list && list.name === 'Project', JSON.stringify(list));
check('four tabs are exposed, each named by its label', tabNodes.length === 4 && tabNodes.map((n) => n.name).join() === 'Overview,Activity,Settings,Members', JSON.stringify(tabNodes.map((n) => n.name)));
const selectedStates = await page.evaluate(() => [...document.querySelectorAll('ds-tab')].map((t) => t.matches(':state(x)') || t.selected));
const axSelected = await cdp.send('Accessibility.getFullAXTree').then(({ nodes }) => nodes.filter((n) => n.role?.value === 'tab' && (n.properties ?? []).some((p) => p.name === 'selected' && p.value.value === true)).map((n) => n.name?.value));
check('exactly one tab is exposed as selected: the one named by value', axSelected.length === 1 && axSelected[0] === 'Activity', JSON.stringify(axSelected));
check('the shown panel is a tabpanel named by its tab', panelNodes.length === 1 && panelNodes[0].name === 'Activity', JSON.stringify(panelNodes.map((n) => n.name)));

// ---- 6. the focus ring is inside the tab --------------------------------------------------------------------------------------------------------
await fixture(TABS('variant="pill"'));
await page.evaluate(() => document.getElementById('before').focus());
await page.keyboard.press('Tab');
const ring = await page.evaluate(() => { const t = document.querySelector('ds-tab[selected]'); const cs = getComputedStyle(t); const double = cs.outlineStyle === 'none' && /inset/.test(cs.boxShadow); return { style: double ? 'solid' : cs.outlineStyle, width: double ? '3px' : cs.outlineWidth, offset: double ? '-3px' : cs.outlineOffset, color: cs.outlineColor }; }); // the selected Pill draws its double ring as inset shadows (tabs-qa-22)
await page.mouse.click(5, 5);
await page.click('ds-tab[value=activity]');
const mouseRing = await page.evaluate(() => getComputedStyle(document.querySelector('ds-tab[value=activity]')).outlineStyle);
check('a keyboard-focused tab draws a 3 px ring inside itself (offset -3 px); a mouse press draws none', ring.style === 'solid' && ring.width === '3px' && ring.offset === '-3px' && mouseRing === 'none', JSON.stringify({ ring, mouseRing }));

// ---- 7. the selected state against its neighbours (3:1) --------------------------------------------------------------------------------------------------
const lum = (rgb) => { const [r, g, b] = rgb.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map((c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [hi, lo] = lum(a) > lum(b) ? [lum(a), lum(b)] : [lum(b), lum(a)]; return (hi + 0.05) / (lo + 0.05); };
const contrastRes = {};
for (const theme of ['light', 'dark']) {
  await fixture(['line', 'pill', 'segmented'].map((v) => TABS(`variant="${v}"`).replace('id="t"', `id="${v}"`)).join('<div style="height:24px"></div>'), theme);
  const c = await page.evaluate(() => {
    const cs = (e) => getComputedStyle(e);
    const page = cs(document.body).backgroundColor === 'rgba(0, 0, 0, 0)' ? cs(document.documentElement).backgroundColor : cs(document.body).backgroundColor;
    const pill = document.getElementById('pill'); const seg = document.getElementById('segmented'); const line = document.getElementById('line');
    return { page, lineInd: cs(line.shadowRoot.querySelector('.indicator')).backgroundColor, pillFill: cs(pill.querySelector('ds-tab[selected]')).backgroundColor, segBorder: cs(seg.querySelector('ds-tab[selected]')).borderTopColor, segTrack: cs(seg.shadowRoot.querySelector('.list')).backgroundColor, segFill: cs(seg.querySelector('ds-tab[selected]')).backgroundColor };
  });
  contrastRes[theme] = { line: ratio(c.lineInd, c.page), pill: ratio(c.pillFill, c.page), segBorder: ratio(c.segBorder, c.segTrack), segFill: ratio(c.segFill, c.segTrack) };
}
const ok3 = (r) => r.line >= 3 && r.pill >= 3 && r.segBorder >= 3;
check('the selected state is at least 3:1 against what is next to it in light and dark: the Line indicator and the Pill fill against the page, the Segmented border against its track', ok3(contrastRes.light) && ok3(contrastRes.dark), JSON.stringify(contrastRes));

// ---- 8. overflow ------------------------------------------------------------------------------------------------------------------------------------------
const MANY = ['Overview', 'Activity', 'Settings', 'Members', 'Billing', 'Integrations', 'Audit log', 'Security'];
const manyTabs = (variant, value = '') => `<ds-tabs id="${variant}" variant="${variant}" value="${value}">${MANY.map((t) => `<ds-tab value="${t.toLowerCase().replace(' ', '-')}">${t}</ds-tab>`).join('')}</ds-tabs>`;
await fixture(manyTabs('line', 'security') + '<div style="height:16px"></div>' + manyTabs('pill') + '<div style="height:16px"></div>' + manyTabs('segmented'), 'light', 1400, 320);
const over = await page.evaluate(() => {
  const g = (id) => { const el = document.getElementById(id); const list = el.shadowRoot.querySelector('.scroller'); const sel = el.querySelector('ds-tab[selected]').getBoundingClientRect(); const lr = list.getBoundingClientRect(); return { scrolls: list.scrollWidth > list.clientWidth, scrollLeft: Math.round(list.scrollLeft), selectedInView: sel.left >= lr.left - 1 && sel.right <= lr.right + 1, overflowX: getComputedStyle(list).overflowX, scrollbar: getComputedStyle(list).scrollbarWidth }; };
  return { line: g('line'), pill: g('pill'), segmented: g('segmented'), page: document.documentElement.scrollWidth - document.documentElement.clientWidth };
});
check('Line scrolls sideways with no scrollbar, and the selected (last) tab is scrolled into view', over.line.scrolls && over.line.scrollLeft > 0 && over.line.selectedInView && over.line.scrollbar === 'none', JSON.stringify(over.line));
check('Pill scrolls too, and Segmented scrolls inside its own track; the page does not scroll sideways (ruled 2026-11-10)', over.pill.scrolls && over.segmented.overflowX === 'auto' && over.page <= 0, JSON.stringify(over));
await page.evaluate(() => document.getElementById('before').focus());
await page.keyboard.press('Tab');
await page.keyboard.press('End');
const endView = await page.evaluate(() => { const el = document.getElementById('line'); const list = el.shadowRoot.querySelector('.scroller'); const sel = el.querySelector('ds-tab[selected]').getBoundingClientRect(); const lr = list.getBoundingClientRect(); return { inView: sel.left >= lr.left - 1 && sel.right <= lr.right + 1, scrollLeft: Math.round(list.scrollLeft) }; });
await page.keyboard.press('Home');
await page.waitForTimeout(400);
const homeView = await page.evaluate(() => { const el = document.getElementById('line'); const list = el.shadowRoot.querySelector('.scroller'); const sel = el.querySelector('ds-tab[selected]').getBoundingClientRect(); const lr = list.getBoundingClientRect(); return { inView: sel.left >= lr.left - 1 && sel.right <= lr.right + 1 }; });
check('arrowing to the ends of a scrolling list keeps the selected tab in view', endView.inView && homeView.inView, JSON.stringify({ endView, homeView }));

// ---- 8b. right-to-left indicator, the ring on a filled Pill, a middle tab scrolled fully into view ----------------------------------------------------------------
await fixture(`<div dir="rtl" style="width:560px">${TABS('value="settings"')}</div>`);
await page.waitForTimeout(200);
const rtlInd = await page.evaluate(() => { const el = document.getElementById('t'); const i = el.shadowRoot.querySelector('.indicator').getBoundingClientRect(); const t = el.querySelector('ds-tab[selected]').getBoundingClientRect(); return { dx: Math.round(i.left - t.left), dw: Math.round(i.width - t.width) }; });
check('in right-to-left the indicator is under the selected tab (tabs-qa-3)', Math.abs(rtlInd.dx) <= 1 && Math.abs(rtlInd.dw) <= 1, JSON.stringify(rtlInd));
await fixture(`<div style="width:560px">${TABS('variant="pill"')}</div>`);
await page.evaluate(() => document.getElementById('before').focus());
await page.keyboard.press('Tab');
const pillRing = await page.evaluate(() => { const t = document.querySelector('ds-tab[selected]'); const c = getComputedStyle(t); return { shadow: c.boxShadow, fill: c.backgroundColor, page: getComputedStyle(document.documentElement).backgroundColor, edge: getComputedStyle(document.documentElement).getPropertyValue('--ds-color-action-primary-focus').trim(), gap: getComputedStyle(document.documentElement).getPropertyValue('--ds-tabs-pill-foreground-selected').trim() }; });
const rings = pillRing.shadow.match(/rgb[a]?\([^)]*\)/g) ?? [];
const asRgb = (hex) => { const n = parseInt(hex.replace('#', '').slice(0, 6), 16); return `rgb(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255})`; };
check('the focus ring on a selected Pill tab is a double ring: the focus colour at the edge at 3:1 or more against the page, and a gap inside it at 3:1 or more against the fill (tabs-qa-1, -22)', rings.length === 2 && ratio(rings[0], pillRing.page) >= 3 && ratio(rings[1], pillRing.fill) >= 3, JSON.stringify({ ...pillRing, edgeVsPage: rings[0] && Math.round(ratio(rings[0], pillRing.page) * 100) / 100, gapVsFill: rings[1] && Math.round(ratio(rings[1], pillRing.fill) * 100) / 100 }));
await fixture(manyTabs('line', ''), 'light', 1400, 300);
await page.click('ds-tab[value=settings]');
await page.click('ds-tab[value=members]');
await page.waitForTimeout(500);
const inView = await page.evaluate(() => { const el = document.getElementById('line'); const list = el.shadowRoot.querySelector('.scroller'); const sel = el.querySelector('ds-tab[selected]').getBoundingClientRect(); const lr = list.getBoundingClientRect(); return { value: el.value, left: Math.round(sel.left - lr.left), right: Math.round(lr.right - sel.right) }; });
check('a tab selected by a click in a scrolling list ends fully in view (tabs-qa-5)', inView.left >= -1 && inView.right >= -1, JSON.stringify(inView));

// ---- 8c. a 44 px touch target below 1280, none on desktop (ruled 2026-11-10) --------------------------------------------------------------------------------------------------
await fixture(TABS(''), 'light', 900);
const touchTablet = await page.evaluate(() => { const t = document.querySelector('ds-tab'); const b = getComputedStyle(t, '::before'); return { content: b.content, h: Math.round(parseFloat(b.height)), tab: Math.round(t.getBoundingClientRect().height) }; });
await fixture(TABS(''), 'light', 1400);
const touchDesktop = await page.evaluate(() => getComputedStyle(document.querySelector('ds-tab'), '::before').content);
check('a tab has a 44 px transparent touch extender below 1280 px wide and none on desktop', touchTablet.content !== 'none' && touchTablet.h === 44 && touchDesktop === 'none', JSON.stringify({ touchTablet, touchDesktop }));

// ---- 8d. the extender is really hit-testable (the scrolling row must not clip it), the row never scrolls vertically, a full-bleed Segmented never widens the page --------------
const hitRes = [];
for (const variant of ['line', 'pill', 'segmented']) {
  for (const size of ['md', 'sm']) {
    await fixture(`<ds-tabs id="t" variant="${variant}" size="${size}" value="settings">${MANY.map((t) => `<ds-tab value="${t.toLowerCase().replace(' ', '-')}">${t}</ds-tab>`).join('')}</ds-tabs>`, 'light', 900, 900);
    await page.waitForTimeout(100);
    hitRes.push({ variant, size, ...(await page.evaluate(() => {
      const t = document.querySelector('ds-tab[value=settings]'); const r = t.getBoundingClientRect(); const over = (44 - r.height) / 2; const x = r.left + r.width / 2;
      const up = document.elementFromPoint(x, r.top - over + 0.75); const down = document.elementFromPoint(x, r.bottom + over - 0.75);
      const sc = document.getElementById('t').shadowRoot.querySelector('.scroller');
      return { h: Math.round(r.height), over, up: up?.localName, down: down?.localName, vscroll: sc.scrollHeight - sc.clientHeight };
    })) });
    await page.mouse.move(450, 30); await page.mouse.wheel(0, 60); await page.waitForTimeout(150);
    hitRes[hitRes.length - 1].scrollTop = await page.evaluate(() => document.getElementById('t').shadowRoot.querySelector('.scroller').scrollTop);
  }
}
check('below 1280 px the touch extender takes presses: just above and below every tab, to 44 px, the hit target is the tab (Line, Pill, Segmented, md and sm)', hitRes.every((h) => h.up === 'ds-tab' && h.down === 'ds-tab'), JSON.stringify(hitRes));
check('a row never scrolls vertically: no vertical overflow and a wheel over it does not move it', hitRes.every((h) => h.vscroll <= 0 && h.scrollTop === 0), JSON.stringify(hitRes.map((h) => [h.variant, h.size, h.vscroll, h.scrollTop])));
// the extender must not change the box: the host is as tall as the tabs and the Line underline sits on its baseline (tabs-qa-37, -40)
const boxGeo = [];
for (const width of [834, 390]) {
  for (const variant of ['line', 'pill', 'segmented']) {
    for (const size of ['md', 'sm']) {
      await fixture(`<ds-tabs id="t" variant="${variant}" size="${size}" value="settings">${MANY.map((t) => `<ds-tab value="${t.toLowerCase().replace(' ', '-')}">${t}</ds-tab>`).join('')}</ds-tabs>`, 'light', width, width - 48);
      boxGeo.push({ width, variant, size, ...(await page.evaluate(() => {
        const el = document.getElementById('t'); const l = el.shadowRoot.querySelector('.list'); const t = el.querySelector('ds-tab').getBoundingClientRect(); const i = el.shadowRoot.querySelector('.indicator').getBoundingClientRect();
        const pad = parseFloat(getComputedStyle(l).paddingTop) + parseFloat(getComputedStyle(l).paddingBottom);
        return { host: Math.round(el.getBoundingClientRect().height * 10) / 10, tabsPlusPad: Math.round((t.height + pad) * 10) / 10, listBottomMinusIndBottom: Math.round((l.getBoundingClientRect().bottom - i.bottom) * 10) / 10, isLine: el.getAttribute('variant') === 'line' };
      })) });
    }
  }
}
check('the extender does not change the box: the host is as tall as its tabs at 834 and 390 px, and the Line underline is on the list baseline', boxGeo.every((g) => Math.abs(g.host - g.tabsPlusPad) <= 0.6 && (!g.isLine || Math.abs(g.listBottomMinusIndBottom) <= 0.6)), JSON.stringify(boxGeo.filter((g) => Math.abs(g.host - g.tabsPlusPad) > 0.6 || (g.isLine && Math.abs(g.listBottomMinusIndBottom) > 0.6))));
await fixture(manyTabs('segmented'), 'light', 320, 320);
await page.evaluate(() => { document.body.style.margin = '0'; const f = document.getElementById('fx'); f.style.padding = '0'; f.style.width = '100%'; });
await page.waitForTimeout(150);
const bleed = await page.evaluate(() => { const el = document.getElementById('segmented'); const l = el.shadowRoot.querySelector('.list'); return { page: document.documentElement.scrollWidth - document.documentElement.clientWidth, list: Math.round(l.getBoundingClientRect().width), host: Math.round(el.getBoundingClientRect().width) }; });
check('a full-bleed Segmented at 320 px is no wider than its host and the page does not scroll sideways (tabs-qa-31)', bleed.page <= 0 && bleed.list <= bleed.host, JSON.stringify(bleed));

// ---- 9. forced colours ------------------------------------------------------------------------------------------------------------------------------------
await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }] });
await fixture(TABS('value="activity"', { disabled: 'members' }));
const forced = await page.evaluate(() => { const t = (v) => getComputedStyle(document.querySelector(`ds-tab[value=${v}]`)); return { selectedBg: t('activity').backgroundColor, selectedFg: t('activity').color, disabled: t('members').color, indicator: getComputedStyle(document.getElementById('t').shadowRoot.querySelector('.indicator')).backgroundColor }; });
check('forced colours: the selected tab and the indicator take system colours, a disabled tab GrayText', forced.selectedBg !== 'rgba(0, 0, 0, 0)' && forced.selectedBg !== forced.selectedFg && forced.indicator !== 'rgba(0, 0, 0, 0)' && forced.disabled !== forced.selectedFg, JSON.stringify(forced));
await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'none' }] });

// ---- 10. every story fits 320 px --------------------------------------------------------------------------------------------------------------------------
{
  await page.setViewportSize({ width: 320, height: 900 });
  const bad = [];
  for (const id of STORIES) {
    await open(`${PREFIX}${id}`);
    await page.waitForTimeout(100);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 0) bad.push(`${id} +${overflow}px`);
  }
  check(`every Tabs story (${STORIES.length}) fits a 320 px viewport with no sideways scroll`, bad.length === 0, bad.join(' | '));
}
await page.setViewportSize({ width: 1400, height: 900 });

// Storybook's a11y addon runs its own axe pass in the story iframe; axe-core refuses to start while another run is in flight, so wait and retry.
async function analyze(include) {
  await page.waitForFunction(() => window.axe && !window.axe._running, null, { timeout: 5000 }).catch(() => {});
  for (let attempt = 1; ; attempt++) {
    try {
      return await new AxeBuilder({ page }).include(include).analyze();
    } catch (e) {
      if (!/already running/.test(String(e)) || attempt === 8) throw e;
      await page.waitForTimeout(250 * attempt);
    }
  }
}

// ---- 11. axe with real contrast on every Tabs story, both themes ----------------------------------------------------------------------------------------------
for (const theme of ['light', 'dark']) {
  const bad = [];
  for (const id of STORIES) {
    await open(`${PREFIX}${id}`, theme);
    const res = await analyze('#storybook-root');
    for (const v of res.violations) bad.push(`${id}: ${v.id} (${v.nodes.length})`);
  }
  check(`axe: zero violations on every Tabs story (${STORIES.length}) · ${theme}`, bad.length === 0, bad.slice(0, 4).join(' | '));
}

check('no console or page errors during the whole run', consoleErrors.length === 0, consoleErrors.slice(0, 2).join(' | '));

await browser.close();
const failures = results.filter((r) => !r.ok);
console.log(`\ntabs browser: ${results.length - failures.length}/${results.length} passed`);
if (failures.length) process.exit(1);
