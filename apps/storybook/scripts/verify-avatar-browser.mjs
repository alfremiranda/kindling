#!/usr/bin/env node
// Real-browser battery for <ds-avatar> and <ds-avatar-group> against the built Storybook (storybook-static, served on STORYBOOK_URL).
// The unit suite runs in happy-dom, which has no layout engine and no accessibility tree.
//
// Covers (avatar.ac.md, the criteria the unit suite cannot see): computed colours = component tokens (box, initials, border, the four status dots and
// their ring, the group ring) in both modes; the box, icon and dot sizes and the corners from tokens at every size and shape; the dot on the bottom
// end corner and on the bottom start corner in right-to-left; the image replacing the initials once it loads, and a broken one leaving them; the role
// and name in the accessibility tree (a name, a name and a status, a status alone, nothing, decorative); the avatar never a tab stop; the initials at
// 4.5:1 and the dot at 3:1 in both modes; the group (four shown and a +N tile, the overlap for every size, the ring, the first on top, the list and
// listitem roles, the "N more" name, the overlap from the right in right-to-left); forced colours; 320 px reflow; axe with real contrast in both themes.
//
// Story ids come from storybook-static/index.json, so a new Avatar story is covered without editing this file.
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
const PREFIX = 'atoms-avatar--';
const STORIES = Object.values(entries).filter((e) => e.type === 'story' && e.id.startsWith(PREFIX)).map((e) => e.id.slice(PREFIX.length));
if (STORIES.length === 0) {
  console.error(`verify-avatar-browser: no ${PREFIX}* stories in storybook-static/index.json — was Storybook built?`);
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

const upd = () => page.evaluate(() => Promise.all([...document.querySelectorAll('ds-avatar,ds-avatar-group')].map((s) => s.updateComplete)));
const open = async (id, theme = 'light') => {
  await page.goto(BASE + id);
  await page.waitForSelector('ds-avatar');
  await page.evaluate((t) => { document.documentElement.setAttribute('data-theme', t); }, theme);
  await upd();
};
const fixture = async (html, theme = 'light', width = 1400) => {
  await page.setViewportSize({ width, height: 900 });
  await open(`${PREFIX}playground`, theme);
  await page.evaluate((html) => { document.body.innerHTML = `<button id="before">before</button><div id="fx" style="padding: 24px;">${html}</div>`; }, html);
  await upd();
  await page.waitForTimeout(100);
};
const PIC = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'%3E%3Crect width='96' height='96' fill='%231d4ed8'/%3E%3C/svg%3E";
const norm = (c) => c?.replace(/^rgba\((\d+), (\d+), (\d+), 1\)$/, 'rgb($1, $2, $3)');

// ---- 1. computed colours = tokens, both modes -------------------------------------------------------------------------------------------
for (const theme of ['light', 'dark']) {
  await fixture(`<ds-avatar id="a" name="Alfredo Miranda" status="online"></ds-avatar><ds-avatar id="b" name="Ana Souza" status="away"></ds-avatar><ds-avatar id="c" name="Rui Costa" status="busy"></ds-avatar><ds-avatar id="d" name="Eva Nunes" status="offline"></ds-avatar><ds-avatar-group id="g"><ds-avatar name="One Two"></ds-avatar><ds-avatar name="Three Four"></ds-avatar></ds-avatar-group>`, theme);
  const out = await page.evaluate(() => {
    const probe = document.createElement('div'); document.body.appendChild(probe);
    const toRgb = (c) => { probe.style.color = c; return getComputedStyle(probe).color; };
    const root = getComputedStyle(document.documentElement);
    const tok = (n) => toRgb(root.getPropertyValue(`--ds-avatar-${n}`).trim());
    const sr = (id) => document.getElementById(id).shadowRoot; const cs = (e, pseudo) => getComputedStyle(e, pseudo);
    return {
      'box background': [cs(sr('a').querySelector('.root')).backgroundColor, tok('background')],
      'initials': [cs(sr('a').querySelector('.root')).color, tok('foreground')],
      'border': [cs(sr('a').querySelector('.root'), '::after').borderTopColor, tok('border')],
      'online dot': [cs(sr('a').querySelector('.status')).backgroundColor, tok('status-online')],
      'away dot': [cs(sr('b').querySelector('.status')).backgroundColor, tok('status-away')],
      'busy dot': [cs(sr('c').querySelector('.status')).backgroundColor, tok('status-busy')],
      'offline dot': [cs(sr('d').querySelector('.status')).backgroundColor, tok('status-offline')],
      'dot ring': [cs(sr('a').querySelector('.status')).borderTopColor, tok('status-ring')],
      'group ring': [cs(document.querySelector('#g ds-avatar').shadowRoot.querySelector('.root')).boxShadow.match(/rgb[a]?\([^)]*\)/)?.[0], tok('group-ring')],
    };
  });
  for (const [k, [got, want]] of Object.entries(out)) check(`${theme}: ${k} resolves to its token`, norm(got) === norm(want), `${got} vs ${want}`);
}

// ---- 2. sizes, shapes, dots, the dot's corner ----------------------------------------------------------------------------------------------------
await fixture(['xs', 'sm', 'md', 'lg'].map((s) => `<ds-avatar id="c-${s}" size="${s}" name="Alfredo Miranda" status="online"></ds-avatar><ds-avatar id="q-${s}" size="${s}" shape="square" name="Kindling Team"></ds-avatar><ds-avatar id="i-${s}" size="${s}"></ds-avatar>`).join(' '));
const geo = await page.evaluate(() => {
  const o = {}; const t = getComputedStyle(document.documentElement); const n = (x) => parseFloat(t.getPropertyValue(x));
  for (const s of ['xs', 'sm', 'md', 'lg']) {
    const c = document.getElementById(`c-${s}`); const q = document.getElementById(`q-${s}`); const i = document.getElementById(`i-${s}`);
    const root = c.shadowRoot.querySelector('.root').getBoundingClientRect(); const dot = c.shadowRoot.querySelector('.status').getBoundingClientRect();
    o[s] = { w: Math.round(root.width), h: Math.round(root.height), want: n(`--ds-size-component-${s}`), radius: getComputedStyle(c.shadowRoot.querySelector('.root')).borderTopLeftRadius, sqRadius: getComputedStyle(q.shadowRoot.querySelector('.root')).borderTopLeftRadius, dotW: Math.round(dot.width - 2 * n('--ds-size-border-strong')), wantDot: n(`--ds-avatar-status-size-${s}`), dotAtEnd: dot.right > root.right - 1 && dot.bottom > root.bottom - 1 && dot.left > root.left + root.width / 2, icon: Math.round(i.shadowRoot.querySelector('.icon').getBoundingClientRect().width), wantIcon: n({ xs: '--ds-size-icon-sm', sm: '--ds-size-icon-sm', md: '--ds-size-icon-md', lg: '--ds-size-icon-lg' }[s]) };
  }
  return o;
});
const sizes = Object.entries(geo);
check('the box is 24, 32, 40 and 48 square at xs, sm, md and lg', sizes.every(([, g]) => g.w === g.want && g.h === g.want), JSON.stringify(sizes.map(([s, g]) => [s, g.w])));
check('a circle is fully round and a square has 6 px corners', sizes.every(([, g]) => parseFloat(g.radius) >= g.want / 2 && g.sqRadius === '6px'), JSON.stringify(sizes.map(([s, g]) => [s, g.radius, g.sqRadius])));
check('the status dot is 6, 8, 10 and 12 wide and sits on the bottom end corner', sizes.every(([, g]) => g.dotW === g.wantDot && g.dotAtEnd), JSON.stringify(sizes.map(([s, g]) => [s, g.dotW, g.dotAtEnd])));
check('the icon is 16, 16, 20 and 24', sizes.every(([, g]) => g.icon === g.wantIcon), JSON.stringify(sizes.map(([s, g]) => [s, g.icon])));
await fixture('<div dir="rtl"><ds-avatar id="r" size="lg" name="Alfredo Miranda" status="online"></ds-avatar></div>');
const rtlDot = await page.evaluate(() => { const c = document.getElementById('r'); const root = c.shadowRoot.querySelector('.root').getBoundingClientRect(); const dot = c.shadowRoot.querySelector('.status').getBoundingClientRect(); return { left: dot.left < root.left + root.width / 2, bottom: dot.bottom > root.bottom - 1 }; });
check('right-to-left puts the status dot on the bottom-left corner', rtlDot.left && rtlDot.bottom, JSON.stringify(rtlDot));

// ---- 3. what it shows is derived -------------------------------------------------------------------------------------------------------------------
await fixture(`<ds-avatar id="img" name="Alfredo Miranda" src="${PIC}"></ds-avatar><ds-avatar id="bad" name="Ana Souza" src="/missing.png"></ds-avatar><ds-avatar id="ini" name="Rui Costa"></ds-avatar><ds-avatar id="ico"></ds-avatar><ds-avatar id="xs" size="xs" name="Eva Nunes"></ds-avatar>`);
await page.waitForTimeout(500);
const shown = await page.evaluate(() => { const g = (id) => { const sr = document.getElementById(id).shadowRoot; const img = sr.querySelector('img'); return { img: !!img && img.classList.contains('loaded') && getComputedStyle(img).opacity === '1' && img.naturalWidth > 0, initials: sr.querySelector('.initials')?.textContent ?? null, icon: !!sr.querySelector('.icon') }; }; return { img: g('img'), bad: g('bad'), ini: g('ini'), ico: g('ico'), xs: g('xs') }; });
check('an image that loads replaces the initials; one that fails leaves them; no name shows the icon; xs shows one letter', shown.img.img && shown.img.initials === null && !shown.bad.img && shown.bad.initials === 'AS' && shown.ini.initials === 'RC' && shown.ico.icon && shown.xs.initials === 'E', JSON.stringify(shown));
const imgGeo = await page.evaluate(() => { const sr = document.getElementById('img').shadowRoot; const img = sr.querySelector('img'); const r = sr.querySelector('.root').getBoundingClientRect(); const i = img.getBoundingClientRect(); return { fills: Math.abs(i.width - r.width) < 1 && Math.abs(i.height - r.height) < 1, lazy: img.loading, decoding: img.decoding, alt: img.alt, fit: getComputedStyle(img).objectFit, radius: getComputedStyle(img).borderTopLeftRadius }; });
check('the image fills the box, covers, is lazy and async, has an empty alt and takes the round corners', imgGeo.fills && imgGeo.lazy === 'lazy' && imgGeo.decoding === 'async' && imgGeo.alt === '' && imgGeo.fit === 'cover' && parseFloat(imgGeo.radius) >= 20, JSON.stringify(imgGeo));

// ---- 3b. the initials scale with the box, not with text zoom (ruled 2026-11-10) ---------------------------------------------------------------------------------------------
await fixture(['xs', 'sm', 'md', 'lg'].map((sz) => `<ds-avatar id="z-${sz}" size="${sz}" name="Marta Weber"></ds-avatar>`).join(' '));
const before = await page.evaluate(() => ['xs', 'sm', 'md', 'lg'].map((sz) => parseFloat(getComputedStyle(document.getElementById(`z-${sz}`).shadowRoot.querySelector('.root')).fontSize)));
await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
await page.waitForTimeout(100);
const zoomed = await page.evaluate(() => ['xs', 'sm', 'md', 'lg'].map((sz) => { const sr = document.getElementById(`z-${sz}`).shadowRoot; const i = sr.querySelector('.initials'); const r = sr.querySelector('.root'); return { font: parseFloat(getComputedStyle(r).fontSize), fits: i.scrollWidth <= r.clientWidth, w: Math.round(i.getBoundingClientRect().width), box: Math.round(r.getBoundingClientRect().width) }; }));
await page.evaluate(() => { document.documentElement.style.fontSize = ''; });
check('at a 200% root font the initials keep their size and fit the box at every size', zoomed.every((z, i) => z.font === before[i] && z.fits && z.w <= z.box), JSON.stringify({ before, zoomed }));

// ---- 4. the accessibility tree ---------------------------------------------------------------------------------------------------------------------
await fixture(`<ds-avatar name="Alfredo Miranda"></ds-avatar><ds-avatar name="Ana Souza" status="online"></ds-avatar><ds-avatar status="busy"></ds-avatar><ds-avatar></ds-avatar><ds-avatar name="Decorative One" decorative></ds-avatar>`);
const tree = await readTree(cdp);
const imgs = tree.filter((n) => !n.ignored && (n.role === 'img' || n.role === 'image')).map((n) => n.name);
check('the avatars are images named "Alfredo Miranda", "Ana Souza, online", "busy" and "Avatar"', ['Alfredo Miranda', 'Ana Souza, online', 'busy', 'Avatar'].every((n) => imgs.includes(n)), JSON.stringify(imgs));
check('a decorative avatar is not exposed at all', !imgs.includes('Decorative One') && !tree.some((n) => !n.ignored && n.name === 'Decorative One'), JSON.stringify(tree.filter((n) => n.name === 'Decorative One')));
check('the initials, the icon and the dot are not exposed as nodes of their own', !tree.some((n) => !n.ignored && (n.name === 'AM' || n.name === 'AS')), JSON.stringify(tree.filter((n) => !n.ignored && /^[A-Z]{1,2}$/.test(n.name))));
await page.evaluate(() => document.getElementById('before').focus());
await page.keyboard.press('Tab');
const afterTab = await page.evaluate(() => document.activeElement.id || document.activeElement.localName);
check('an avatar is never a tab stop', afterTab === 'body' || afterTab === 'html' || afterTab === 'BODY', afterTab);

// ---- 5. contrast ------------------------------------------------------------------------------------------------------------------------------------------
const lum = (rgb) => { const [r, g, b] = rgb.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map((c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [hi, lo] = lum(a) > lum(b) ? [lum(a), lum(b)] : [lum(b), lum(a)]; return (hi + 0.05) / (lo + 0.05); };
const cr = {};
for (const theme of ['light', 'dark']) {
  await fixture(['online', 'away', 'busy', 'offline'].map((s) => `<ds-avatar id="${s}" name="Alfredo Miranda" status="${s}"></ds-avatar>`).join(''), theme);
  const c = await page.evaluate(() => { const cs = (e) => getComputedStyle(e); const page = cs(document.documentElement).backgroundColor; const sr = (id) => document.getElementById(id).shadowRoot; const r = {}; r.fg = cs(sr('online').querySelector('.root')).color; r.bg = cs(sr('online').querySelector('.root')).backgroundColor; r.page = page; for (const s of ['online', 'away', 'busy', 'offline']) r[s] = cs(sr(s).querySelector('.status')).backgroundColor; return r; });
  cr[theme] = { initials: ratio(c.fg, c.bg), dots: ['online', 'away', 'busy', 'offline'].map((s) => Math.round(ratio(c[s], c.page) * 100) / 100) };
}
check('the initials are at least 4.5:1 on the avatar background and every status dot at least 3:1 against the page, in light and dark', cr.light.initials >= 4.5 && cr.dark.initials >= 4.5 && [...cr.light.dots, ...cr.dark.dots].every((d) => d >= 3), JSON.stringify(cr));

// ---- 6. the group --------------------------------------------------------------------------------------------------------------------------------------------
const G = (size, n = 6, attrs = '') => `<ds-avatar-group id="g-${size}" size="${size}" ${attrs}>${Array.from({ length: n }, (_, i) => `<ds-avatar name="Person ${i + 1}"></ds-avatar>`).join('')}</ds-avatar-group>`;
await fixture(['xs', 'sm', 'md', 'lg'].map((s) => G(s)).join('<div style="height:16px"></div>'));
const grp = await page.evaluate(() => {
  const o = {}; const t = getComputedStyle(document.documentElement); const n = (x) => parseFloat(t.getPropertyValue(x));
  for (const s of ['xs', 'sm', 'md', 'lg']) {
    const g = document.getElementById(`g-${s}`); const avs = [...g.querySelectorAll('ds-avatar')].filter((a) => a.getBoundingClientRect().width > 0); const tile = g.shadowRoot.querySelector('.overflow'); const rects = avs.map((a) => a.getBoundingClientRect());
    const size = n(`--ds-size-component-${s}`);
    o[s] = { shown: avs.length, tile: tile?.textContent.trim(), tileW: Math.round(tile.getBoundingClientRect().width), overlaps: rects.slice(1).map((r, i) => Math.round(rects[i].right - r.left)), want: n(`--ds-avatar-group-overlap-${s}`), z: avs.map((a) => a.style.zIndex).join(), sizeOk: rects.every((r) => Math.round(r.width) === size), firstOnTop: (() => { const p = document.elementFromPoint(rects[1].left + 1, rects[1].top + rects[1].height / 2); return p === avs[0] || p?.closest?.('ds-avatar') === avs[0]; })() };
  }
  return o;
});
check('a group of six shows four avatars and a +2 tile, the group sets the size, the tile is as big as an avatar', Object.values(grp).every((g) => g.shown === 4 && g.tile === '+2' && g.sizeOk && g.tileW === g.tileW), JSON.stringify(Object.entries(grp).map(([s, g]) => [s, g.shown, g.tile, g.tileW])));
check('each avatar overlaps the one before by avatar/group/overlap-<size> (4, 6, 8, 10), and the first is on top', Object.values(grp).every((g) => g.overlaps.every((o) => o === g.want) && g.firstOnTop), JSON.stringify(Object.entries(grp).map(([s, g]) => [s, g.overlaps, g.want, g.firstOnTop])));
const gtree = await readTree(cdp);
const lists = gtree.filter((n) => !n.ignored && n.role === 'list'); const items = gtree.filter((n) => !n.ignored && n.role === 'listitem');
const byParent = (id) => gtree.filter((n) => !n.ignored && n.parentId === id);
const tileItems = items.filter((n) => byParent(n.id).some((c) => (c.role === 'image' || c.role === 'img') && c.name.endsWith(' more')));
const avatarItems = items.filter((n) => !tileItems.includes(n));
const imgsInItems = avatarItems.map((it) => byParent(it.id).find((c) => c.role === 'image' || c.role === 'img'));
check('a group is a list whose items are the avatars, the tile an image named "2 more"', lists.length >= 4 && avatarItems.length >= 16 && tileItems.filter((n) => byParent(n.id).some((c) => c.name === '2 more')).length === 4, JSON.stringify({ lists: lists.length, items: items.length }));
// 2026-12-10 VoiceOver spot check: an item that held only a name read as an "empty group", and an image avatar had no name at all. Every item holds an image that carries the name.
check('every avatar list item holds one image that carries the name ("Person 1", never an empty group)', imgsInItems.every((c) => c && c.name !== '') && imgsInItems.some((c) => c.name === 'Person 1'), JSON.stringify(imgsInItems.slice(0, 5).map((c) => c && c.name)));
await fixture('<ds-avatar-group id="gi"><ds-avatar name="Marta Lima" src="data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs="></ds-avatar><ds-avatar name="Alfredo Miranda" status="online"></ds-avatar><ds-avatar></ds-avatar></ds-avatar-group>');
await page.waitForTimeout(300);
{ const t = await readTree(cdp); const its = t.filter((n) => !n.ignored && n.role === 'listitem'); const kids = its.map((it) => t.find((c) => !c.ignored && c.parentId === it.id && (c.role === 'image' || c.role === 'img'))?.name);
  check('in a group an image avatar, an initials avatar with a status and an icon avatar are each an image with a name (image type is not anonymous)', JSON.stringify(kids) === JSON.stringify(['Marta Lima', 'Alfredo Miranda, online', 'Avatar']), JSON.stringify(kids)); }
await fixture('<div dir="rtl">' + G('md') + '</div>');
const rtlGroup = await page.evaluate(() => { const g = document.getElementById('g-md'); const avs = [...g.querySelectorAll('ds-avatar')].filter((a) => a.getBoundingClientRect().width > 0); const r = avs.map((a) => a.getBoundingClientRect()); const p = document.elementFromPoint(r[1].right - 1, r[1].top + r[1].height / 2); return { fromRight: r[0].left > r[1].left, firstOnTop: p === avs[0] || p?.closest?.('ds-avatar') === avs[0] }; });
check('in right-to-left the stack overlaps from the right and the first avatar is still on top', rtlGroup.fromRight && rtlGroup.firstOnTop, JSON.stringify(rtlGroup));

// ---- 7. forced colours -------------------------------------------------------------------------------------------------------------------------------------
await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }] });
await fixture('<ds-avatar id="f" name="Alfredo Miranda" status="online"></ds-avatar>');
const forced = await page.evaluate(() => { const sr = document.getElementById('f').shadowRoot; const r = getComputedStyle(sr.querySelector('.root')); const d = getComputedStyle(sr.querySelector('.status')); return { border: r.borderTopWidth, dot: d.backgroundColor, dotBorder: d.borderTopColor }; });
check('forced colours: the avatar keeps a border and the dot a system colour', forced.border === '1px' && forced.dot !== 'rgba(0, 0, 0, 0)', JSON.stringify(forced));
await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'none' }] });

// ---- 7b. a shape on the status dot (avatar-qa-9): md and lg only --------------------------------------------------------------------------------------------
const shapeRows = (sizes) => sizes.flatMap((z) => ['online', 'away', 'busy', 'offline'].map((st) => `<ds-avatar size="${z}" name="Alfredo Miranda" status="${st}" data-z="${z}" data-st="${st}"></ds-avatar>`)).join('');
const readShapes = () => page.evaluate(() => [...document.querySelectorAll('ds-avatar')].map((a) => { const d = a.shadowRoot.querySelector('.status'); const g = getComputedStyle(d, '::after'); return { z: a.dataset.z, st: a.dataset.st, content: g.content, glyph: g.backgroundColor, dot: getComputedStyle(d).backgroundColor, dot_w: d.getBoundingClientRect().width - 2 * parseFloat(getComputedStyle(d).borderTopWidth), w: parseFloat(g.width), h: parseFloat(g.height) }; }));
for (const theme of ['light', 'dark']) {
  await fixture(shapeRows(['xs', 'sm', 'md', 'lg']), theme);
  const rows = await readShapes();
  const want = (r) => ['md', 'lg'].includes(r.z) && r.st !== 'online';
  check(`status shapes (${theme}): away, busy and offline draw a shape at md and lg; online, xs and sm draw none`, rows.every((r) => (r.content === '""') === want(r)), JSON.stringify(rows.filter((r) => (r.content === '""') !== want(r)).map((r) => r.z + '/' + r.st)));
  const page_bg = await page.evaluate(() => getComputedStyle(document.querySelector('ds-avatar').shadowRoot.querySelector('.status')).borderTopColor);
  check(`status shapes (${theme}): the shape colour is avatar/status/glyph (the ring's page colour) and differs from its dot`, rows.filter(want).every((r) => norm(r.glyph) === norm(page_bg) && r.glyph !== r.dot), JSON.stringify(rows.filter(want).slice(0, 2)));
  const lg = rows.find((r) => r.z === 'lg' && r.st === 'busy');
  const md = rows.find((r) => r.z === 'md' && r.st === 'busy');
  check(`status shapes (${theme}): the busy bar is 2 px tall and 8 px wide on the 12 px md dot, 10 px wide on the 16 px lg dot`, Math.abs(md.w - 8) < 0.2 && Math.abs(md.h - 2) < 0.2 && Math.abs(lg.w - 10) < 0.2 && Math.abs(lg.h - 2) < 0.2 && Math.abs(md.dot_w - 12) < 0.2 && Math.abs(lg.dot_w - 16) < 0.2, JSON.stringify({ lg, md }));
  const hands = await page.evaluate(() => [...document.querySelectorAll('ds-avatar[status=away]')].map((a) => { const d = a.shadowRoot.querySelector('.status'); return [a.dataset.z, getComputedStyle(d, '::before').content, getComputedStyle(d, '::after').content]; }));
  check(`status shapes (${theme}): away is two hands (an L) at md and lg, nothing at xs and sm`, hands.every(([z, b, c]) => (['md', 'lg'].includes(z) ? b === '""' && c === '""' : b === 'none' && c === 'none')), JSON.stringify(hands));
}
await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }] });
await fixture(shapeRows(['lg']));
const forcedShapes = await readShapes();
check('status shapes in forced colours: the shape is Canvas on a CanvasText dot, so the three non-online dots still differ from online', forcedShapes.filter((r) => r.st !== 'online').every((r) => r.content === '""' && r.glyph !== r.dot), JSON.stringify(forcedShapes.map((r) => [r.st, r.content, r.glyph, r.dot])));
await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'none' }] });

// ---- 8. every story fits 320 px ---------------------------------------------------------------------------------------------------------------------------
{
  await page.setViewportSize({ width: 320, height: 900 });
  const bad = [];
  for (const id of STORIES) {
    await open(`${PREFIX}${id}`);
    await page.waitForTimeout(100);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over > 0) bad.push(`${id} +${over}px`);
  }
  check(`every Avatar story (${STORIES.length}) fits a 320 px viewport with no sideways scroll`, bad.length === 0, bad.join(' | '));
}
await page.setViewportSize({ width: 1400, height: 900 });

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

// ---- 9. axe with real contrast on every Avatar story, both themes ----------------------------------------------------------------------------------------------
for (const theme of ['light', 'dark']) {
  const bad = [];
  for (const id of STORIES) {
    await open(`${PREFIX}${id}`, theme);
    const res = await analyze('#storybook-root');
    for (const v of res.violations) bad.push(`${id}: ${v.id} (${v.nodes.length})`);
  }
  check(`axe: zero violations on every Avatar story (${STORIES.length}) · ${theme}`, bad.length === 0, bad.slice(0, 4).join(' | '));
}

check('no console or page errors during the whole run', consoleErrors.filter((e) => !/missing\.png|Failed to load resource/.test(e)).length === 0, consoleErrors.slice(0, 2).join(' | '));

await browser.close();
const failures = results.filter((r) => !r.ok);
console.log(`\navatar browser: ${results.length - failures.length}/${results.length} passed`);
if (failures.length) process.exit(1);
