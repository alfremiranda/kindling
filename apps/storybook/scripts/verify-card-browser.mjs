#!/usr/bin/env node
// Real-browser battery for <ds-card> against the built Storybook (storybook-static, served on STORYBOOK_URL).
// The unit suite runs in happy-dom, which has no layout engine, no focus model and no accessibility tree.
//
// Covers (card.ac.md, the criteria the unit suite cannot see): computed colours = component tokens in both variants and both modes;
// the radius, the padding, the gaps, the border and the shadow from tokens; the 16:9 media, clipped to the corners, for an img, a
// picture and a video; rows that take no room when empty; the stretched-link pattern (a press anywhere follows the link, the footer
// buttons stay clickable, the card is not a tab stop, Tab order); the ring around the card while the link has keyboard focus and not
// for a footer button; the article role named by the title and no role inside a list item; a name the page gives; forced colours;
// the title style whatever the heading level; 320 px reflow of every story; axe with real contrast in both themes.
//
// Story ids come from storybook-static/index.json, so a new Card story is covered without editing this file.
import { chromium } from 'playwright';
import { readTree } from './lib/ax-tree.mjs';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const baseURL = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6007';
const BASE = `${baseURL}/iframe.html?viewMode=story&id=`;
const { entries } = JSON.parse(readFileSync(resolve(here, '../storybook-static/index.json'), 'utf8'));
const PREFIX = 'molecules-card--';
const STORIES = Object.values(entries).filter((e) => e.type === 'story' && e.id.startsWith(PREFIX)).map((e) => e.id.slice(PREFIX.length));
if (STORIES.length === 0) {
  console.error(`verify-card-browser: no ${PREFIX}* stories in storybook-static/index.json — was Storybook built?`);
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

const upd = () => page.evaluate(() => Promise.all([...document.querySelectorAll('ds-card,ds-button')].map((s) => s.updateComplete)));
const open = async (id, theme = 'light') => {
  await page.goto(BASE + id);
  await page.waitForSelector('ds-card');
  await page.evaluate((t) => { document.documentElement.setAttribute('data-theme', t); }, theme);
  await upd();
};
/** A blank page in the theme with one fixture set up by `html`, ready for measuring. */
const fixture = async (html, theme = 'light', width = 1400, boxWidth = 360) => {
  await page.setViewportSize({ width, height: 900 });
  await open(`${PREFIX}playground`, theme);
  await page.evaluate(([html, boxWidth]) => {
    document.body.innerHTML = `<button id="before">before</button><div id="fx" style="padding: 24px; width: ${boxWidth}px;">${html}</div><button id="after">after</button>`;
  }, [html, boxWidth]);
  await upd();
  await page.waitForTimeout(50);
};
const norm = (c) => c?.replace(/^rgba\((\d+), (\d+), (\d+), 1\)$/, 'rgb($1, $2, $3)');
const SVG = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='480'%3E%3Crect width='640' height='480' fill='%23888'/%3E%3C/svg%3E";
const FULL = (attrs = '', extra = '') => `<ds-card id="c" ${attrs}><img slot="media" src="${SVG}" alt=""><h3 slot="title">Kindling Pro</h3><p slot="description">Every component, the theme engine and Figma sync for your team.</p><p style="margin:0">Body</p><ds-button id="b1" slot="footer" size="sm">Upgrade</ds-button><ds-button id="b2" slot="footer" size="sm" variant="ghost">Compare plans</ds-button>${extra}</ds-card>`;

// ---- 1. computed colours = tokens, both variants, both modes -----------------------------------------------------------------------
for (const theme of ['light', 'dark']) {
  await fixture(FULL('variant="outlined"').replace('id="c"', 'id="o"') + FULL('variant="elevated"').replace('id="c"', 'id="e"'), theme);
  const out = await page.evaluate(() => {
    const probe = document.createElement('div'); document.body.appendChild(probe);
    const toRgb = (c) => { probe.style.color = c; return getComputedStyle(probe).color; };
    const root = getComputedStyle(document.documentElement);
    const tok = (n) => toRgb(root.getPropertyValue(`--ds-card-${n}`).trim());
    const res = {};
    for (const id of ['o', 'e']) {
      const sr = document.getElementById(id).shadowRoot;
      const r = getComputedStyle(sr.querySelector('.root'));
      res[`${id} background`] = [r.backgroundColor, tok('background')];
      if (id === 'o') res['o border'] = [r.borderTopColor, tok('border')];
      res[`${id} media`] = [getComputedStyle(sr.querySelector('.media')).backgroundColor, tok('media-background')];
      res[`${id} title`] = [getComputedStyle(sr.querySelector('.title')).color, tok('title-foreground')];
      res[`${id} description`] = [getComputedStyle(sr.querySelector('.description')).color, tok('description-foreground')];
    }
    return res;
  });
  for (const [k, [got, want]] of Object.entries(out)) check(`${theme}: ${k} resolves to its token`, got === want, `${got} vs ${want}`);
}

// ---- 2. geometry from tokens -------------------------------------------------------------------------------------------------------
await fixture(FULL('variant="outlined"').replace('id="c"', 'id="o"') + '<div style="height:24px"></div>' + FULL('variant="elevated"').replace('id="c"', 'id="e"'));
const geo = await page.evaluate(() => {
  const g = (id) => {
    const card = document.getElementById(id); const sr = card.shadowRoot; const R = (el) => el.getBoundingClientRect(); const cs = (el) => getComputedStyle(el);
    const root = sr.querySelector('.root'); const rs = cs(root); const content = sr.querySelector('.content'); const media = sr.querySelector('.media');
    const tokens = getComputedStyle(document.documentElement);
    const n = (name) => parseFloat(tokens.getPropertyValue(name));
    return {
      w: Math.round(R(root).width), radius: rs.borderTopLeftRadius, wantRadius: n('--ds-radius-surface') + 'px', border: rs.borderTopWidth, shadow: rs.boxShadow !== 'none',
      pad: cs(content).paddingLeft, wantPad: n('--ds-spacing-inset-md') + 'px', gap: cs(content).rowGap, wantGap: n('--ds-spacing-stack-sm') + 'px',
      headerGap: cs(sr.querySelector('.header')).rowGap, footerGap: cs(sr.querySelector('.footer')).columnGap,
      mediaW: Math.round(R(media).width), mediaH: Math.round(R(media).height), mediaLeft: Math.round(R(media).left - R(root).left), rootBorder: parseFloat(rs.borderTopWidth),
      mediaOverflow: cs(media).overflow, imgFit: cs(card.querySelector('img')).objectFit,
    };
  };
  return { o: g('o'), e: g('e') };
});
check('outlined: 16 px corners from radius/surface, a 1 px border, no shadow; elevated: the same corners, no border, a shadow', geo.o.radius === geo.o.wantRadius && geo.o.border === '1px' && !geo.o.shadow && geo.e.radius === geo.e.wantRadius && geo.e.border === '0px' && geo.e.shadow, JSON.stringify([geo.o.radius, geo.o.wantRadius, geo.o.border, geo.o.shadow, geo.e.border, geo.e.shadow]));
check('the content is padded spacing/inset/md on every side and its rows are spacing/stack/sm apart; the title and description 4 apart, the footer buttons 8 apart', geo.o.pad === geo.o.wantPad && geo.o.gap === geo.o.wantGap && geo.o.headerGap === '4px' && geo.o.footerGap === '8px', JSON.stringify(geo.o));
check('the media is 16:9 and runs edge to edge inside the border, clipped to the corners, and covers whatever the file\'s ratio', Math.abs(geo.o.mediaW / geo.o.mediaH - 16 / 9) < 0.02 && geo.o.mediaLeft === geo.o.rootBorder && geo.o.mediaOverflow === 'hidden' && geo.o.imgFit === 'cover' && geo.e.mediaLeft === 0, JSON.stringify([geo.o.mediaW, geo.o.mediaH, geo.o.mediaLeft, geo.o.imgFit]));

// ---- 3. media: an img, a picture and a video all fill the 16:9 box -------------------------------------------------------------------------------
await fixture(`<ds-card id="p"><picture slot="media"><img src="${SVG}" alt="" style="width:100%;height:100%;object-fit:cover"></picture><h3 slot="title">Picture</h3></ds-card><div style="height:16px"></div><ds-card id="v"><video slot="media" muted></video><h3 slot="title">Video</h3></ds-card>`);
const med = await page.evaluate(() => { const g = (id) => { const sr = document.getElementById(id).shadowRoot; const m = sr.querySelector('.media').getBoundingClientRect(); const c = document.getElementById(id).querySelector('[slot=media]').getBoundingClientRect(); return { ratio: m.width / m.height, fills: Math.abs(c.width - m.width) < 1 && Math.abs(c.height - m.height) < 1 }; }; return { p: g('p'), v: g('v') }; });
check('a picture and a video fill the 16:9 media box', Math.abs(med.p.ratio - 16 / 9) < 0.02 && med.p.fills && Math.abs(med.v.ratio - 16 / 9) < 0.02 && med.v.fills, JSON.stringify(med));

// ---- 4. rows take no room when empty; the title style follows any heading level ------------------------------------------------------------------------
await fixture('<ds-card id="a"><h2 slot="title">Only a title</h2></ds-card><div style="height:16px"></div><ds-card id="b"><h4 slot="title">Level four</h4><p slot="description">Text</p></ds-card>');
const rows = await page.evaluate(() => { const g = (id) => { const sr = document.getElementById(id).shadowRoot; const d = (s) => getComputedStyle(sr.querySelector(s)).display; const t = getComputedStyle(document.getElementById(id).querySelector('[slot=title]')); return { media: d('.media'), description: d('.description'), body: d('.body'), footer: d('.footer'), size: t.fontSize, weight: t.fontWeight, margin: t.marginTop }; }; return { a: g('a'), b: g('b'), want: { size: getComputedStyle(document.getElementById('a').shadowRoot.querySelector('.title')).fontSize, weight: getComputedStyle(document.getElementById('a').shadowRoot.querySelector('.title')).fontWeight } }; });
check('with only a title the media, description, body and footer rows are display:none', rows.a.media === 'none' && rows.a.description === 'none' && rows.a.body === 'none' && rows.a.footer === 'none', JSON.stringify(rows.a));
check('an h2 and an h4 in the title slot take the same title style and no margin', rows.a.size === rows.want.size && rows.b.size === rows.want.size && rows.a.weight === rows.want.weight && rows.a.margin === '0px' && rows.b.margin === '0px', JSON.stringify(rows));

// ---- 5. the stretched link ------------------------------------------------------------------------------------------------------------------------------
const STRETCH = '<style>.stretch [slot=title] a::after{content:"";position:absolute;inset:0}.stretch [slot=title] a{color:inherit;text-decoration:none}.stretch [slot=title] a:focus-visible{outline:none}</style>';
const CLICKABLE = `${STRETCH}<div class="stretch"><ds-card id="c"><img slot="media" src="${SVG}" alt=""><h3 slot="title"><a id="lnk" href="#followed">Kindling Pro</a></h3><p slot="description">Text</p><ds-button id="b1" slot="footer" size="sm">Compare</ds-button></ds-card></div>`;
await fixture(CLICKABLE);
await page.evaluate(() => { document.getElementById('b1').addEventListener('click', (e) => { e.preventDefault(); window.__footer = (window.__footer ?? 0) + 1; }); location.hash = ''; });
const box = await page.evaluate(() => { const r = document.getElementById('c').getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
await page.mouse.click(box.x + box.w / 2, box.y + 20); // on the media
const afterMedia = await page.evaluate(() => location.hash);
await page.evaluate(() => { location.hash = ''; });
await page.mouse.click(box.x + box.w - 10, box.y + box.h - 40); // the empty part of the content, to the right of the footer button
const afterContent = await page.evaluate(() => location.hash);
const btn = await page.evaluate(() => { const r = document.getElementById('b1').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
await page.evaluate(() => { location.hash = ''; });
await page.mouse.click(btn.x, btn.y);
const footerResult = await page.evaluate(() => ({ hash: location.hash, clicks: window.__footer ?? 0 }));
await page.evaluate(() => { location.hash = ''; });
const footerRow = await page.evaluate(() => { const r = document.getElementById('c').shadowRoot.querySelector('.footer').getBoundingClientRect(); const b = document.getElementById('b1').getBoundingClientRect(); return { x: b.right + (r.right - b.right) / 2, y: r.top + r.height / 2 }; });
await page.mouse.click(footerRow.x, footerRow.y); // the empty part of the footer row, beside the button
const afterFooterRow = await page.evaluate(() => location.hash);
check('a press on the empty part of the footer row, beside a button, follows the stretched link (card-qa-1)', afterFooterRow === '#followed', afterFooterRow);
check('a press on the media or anywhere on the card follows the stretched link', afterMedia === '#followed' && afterContent === '#followed', JSON.stringify([afterMedia, afterContent]));
check('a footer button sits above the stretched link: it is clicked, the link is not followed', footerResult.clicks === 1 && footerResult.hash === '', JSON.stringify(footerResult));

// ---- 5b. a clickable card answers the pointer (ruled 2026-11-10): the Outlined border steps up, the Elevated shadow steps up, no pressed state --------------------------
for (const variant of ['outlined', 'elevated']) {
  await fixture(CLICKABLE.replace('<ds-card id="c">', `<ds-card id="c" variant="${variant}">`));
  const rest = await page.evaluate(() => { const c = getComputedStyle(document.getElementById('c').shadowRoot.querySelector('.root')); return { border: c.borderTopColor, shadow: c.boxShadow, box: JSON.stringify(document.getElementById('c').shadowRoot.querySelector('.root').getBoundingClientRect().toJSON()) }; });
  const b2 = await page.evaluate(() => { const r = document.getElementById('c').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + 20 }; });
  await page.mouse.move(b2.x, b2.y);
  await page.waitForTimeout(300);
  const hovered = await page.evaluate(() => { const c = getComputedStyle(document.getElementById('c').shadowRoot.querySelector('.root')); const probe = document.createElement('div'); document.body.appendChild(probe); const toRgb = (v) => { probe.style.color = v; return getComputedStyle(probe).color; }; const t = getComputedStyle(document.documentElement); return { border: c.borderTopColor, shadow: c.boxShadow, box: JSON.stringify(document.getElementById('c').shadowRoot.querySelector('.root').getBoundingClientRect().toJSON()), hoverToken: toRgb(t.getPropertyValue('--ds-card-border-hover').trim()) }; });
  await page.mouse.down();
  await page.waitForTimeout(300);
  const pressed = await page.evaluate(() => { const c = getComputedStyle(document.getElementById('c').shadowRoot.querySelector('.root')); return { border: c.borderTopColor, shadow: c.boxShadow }; });
  await page.mouse.up();
  await page.mouse.move(2, 2);
  if (variant === 'outlined') check('hovering a clickable Outlined card steps its border to card/border/hover (and a press adds nothing)', norm(hovered.border) === norm(hovered.hoverToken) && hovered.border !== rest.border && pressed.border === hovered.border, JSON.stringify({ rest, hovered, pressed }));
  else check('hovering a clickable Elevated card steps its shadow up (elevation/3), adds a 1px card/border/hover ring painted first (so the shadow does not tint it), grows nothing (and a press adds nothing)', hovered.shadow !== rest.shadow && hovered.shadow.includes('0px 0px 0px 1px') && hovered.shadow.startsWith(hovered.hoverToken) && hovered.box === rest.box && pressed.shadow === hovered.shadow, JSON.stringify({ rest, hovered, pressed }));
}
await page.evaluate(() => { location.hash = ''; });
await fixture(`<ds-card id="plain"><h3 slot="title">No link</h3></ds-card>`);
const plainBox = await page.evaluate(() => { const r = document.getElementById('plain').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + 20 }; });
await page.mouse.move(plainBox.x, plainBox.y);
await page.waitForTimeout(300);
const plainHover = await page.evaluate(() => { const probe = document.createElement('div'); document.body.appendChild(probe); probe.style.color = getComputedStyle(document.documentElement).getPropertyValue('--ds-card-border').trim(); return { border: getComputedStyle(document.getElementById('plain').shadowRoot.querySelector('.root')).borderTopColor, want: getComputedStyle(probe).color }; });
check('a card with no stretched link does not react to the pointer', norm(plainHover.border) === norm(plainHover.want), JSON.stringify(plainHover));
await page.mouse.move(2, 2);
await fixture(CLICKABLE);

// ---- 6. keyboard: the card is not a tab stop; the ring is around the card for the link only ----------------------------------------------------------------
await page.evaluate(() => { document.getElementById('before').focus(); });
const walk = [];
for (let i = 0; i < 3; i++) {
  await page.keyboard.press('Tab');
  walk.push(await page.evaluate(() => { const a = document.activeElement; return a.id || a.localName; }));
}
check('Tab goes from before the card to its link, then its footer button, then past it; the card takes none', walk.join() === 'lnk,b1,after', walk.join());
await page.evaluate(() => { document.getElementById('before').focus(); });
await page.keyboard.press('Tab');
await page.waitForTimeout(80);
const ring = await page.evaluate(() => { const r = getComputedStyle(document.getElementById('c').shadowRoot.querySelector('.root')); return { style: r.outlineStyle, width: r.outlineWidth, color: r.outlineColor }; });
await page.keyboard.press('Tab');
await page.waitForTimeout(80);
const noRing = await page.evaluate(() => getComputedStyle(document.getElementById('c').shadowRoot.querySelector('.root')).outlineStyle);
check('a keyboard-focused link draws the double ring around the whole card; a footer button does not', ring.style === 'solid' && ring.width === '3px' && noRing === 'none', JSON.stringify([ring, noRing]));
await page.mouse.click(box.x + 5, box.y + 5);
await page.evaluate(() => { location.hash = ''; });
const afterMouse = await page.evaluate(() => getComputedStyle(document.getElementById('c').shadowRoot.querySelector('.root')).outlineStyle);
check('a press on the card draws no ring (focus-visible is for the keyboard)', afterMouse === 'none', afterMouse);

// ---- 7. roles and names in the accessibility tree --------------------------------------------------------------------------------------------------------------
await fixture(FULL().replace('id="c"', 'id="alone"') + '<ul id="list" style="list-style:none;padding:0"><li>' + FULL().replace('id="c"', 'id="inlist"') + '</li></ul><ds-card id="named" aria-label="The Pro plan"><h3 slot="title">Ignored</h3></ds-card>');
const tree = await readTree(cdp);
const articles = tree.filter((n) => !n.ignored && n.role === 'article');
const kind = (name) => articles.some((n) => n.name === name);
check('a card standing alone is an article named by its title', kind('Kindling Pro'), JSON.stringify(articles.map((n) => n.name)));
check('a card inside a list item is not an article, and the list keeps its item', articles.filter((n) => n.name === 'Kindling Pro').length === 1 && tree.some((n) => n.role === 'listitem' && !n.ignored), JSON.stringify(articles.map((n) => n.name)));
check('a name the page gives wins over the title', kind('The Pro plan') && !kind('Ignored'), JSON.stringify(articles.map((n) => n.name)));
const nameDup = tree.filter((n) => !n.ignored && n.role === 'heading' && n.name === 'Kindling Pro').length;
check('the title heading is one node (the card does not announce it twice)', nameDup === 2, String(nameDup));

// ---- 8. forced colours ----------------------------------------------------------------------------------------------------------------------------------------------------------------
await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }] });
await fixture(FULL('variant="outlined"').replace('id="c"', 'id="o"') + '<div style="height:16px"></div>' + FULL('variant="elevated"').replace('id="c"', 'id="e"'));
const forced = await page.evaluate(() => { const g = (id) => { const r = getComputedStyle(document.getElementById(id).shadowRoot.querySelector('.root')); return { w: r.borderTopWidth, style: r.borderTopStyle }; }; return { o: g('o'), e: g('e') }; });
check('forced colours: both variants keep a 1 px border, so the shape survives the loss of fills and shadows', forced.o.w === '1px' && forced.e.w === '1px' && forced.o.style === 'solid' && forced.e.style === 'solid', JSON.stringify(forced));
await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'none' }] });

// ---- 8b. a long unbroken string in the body wraps; a card shrinks in a narrow grid cell (card-qa-2) ----------------------------------------------------------
await fixture(`<div id="g" style="display:grid;grid-template-columns:1fr 1fr;gap:16px;width:600px"><ds-card id="a"><h3 slot="title">A</h3><p style="margin:0">https://example.com/a/very/long/unbroken/url/that/does/not/break/anywhere/at/all/0123456789</p></ds-card><ds-card id="b"><h3 slot="title">B</h3></ds-card></div>`, 'light', 1400, 700);
const longBody = await page.evaluate(() => { const a = document.getElementById('a').getBoundingClientRect(); const b = document.getElementById('b').getBoundingClientRect(); const p = document.getElementById('a').querySelector('p').getBoundingClientRect(); return { aw: Math.round(a.width), bw: Math.round(b.width), pInside: p.right <= a.right + 0.5 }; });
check('a long unbroken string in the body wraps inside the card and does not push a neighbouring grid cell', longBody.pInside && longBody.aw === longBody.bw, JSON.stringify(longBody));

// ---- 9. every story fits 320 px ------------------------------------------------------------------------------------------------------------------------------------------------------------
{
  await page.setViewportSize({ width: 320, height: 900 });
  const bad = [];
  for (const id of STORIES) {
    await open(`${PREFIX}${id}`);
    await page.waitForTimeout(80);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over > 0) bad.push(`${id} +${over}px`);
  }
  check(`every Card story (${STORIES.length}) fits a 320 px viewport with no sideways scroll`, bad.length === 0, bad.join(' | '));
  await open(`${PREFIX}long-content`);
  const lc = await page.evaluate(() => { const c = document.querySelector('ds-card'); const m = c.shadowRoot.querySelector('.media').getBoundingClientRect(); const t = c.querySelector('[slot=title]').getBoundingClientRect(); return { ratio: m.width / m.height, titleH: t.height }; });
  check('long content: the title wraps onto several lines and the media keeps 16:9', Math.abs(lc.ratio - 16 / 9) < 0.02 && lc.titleH > 40, JSON.stringify(lc));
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

// ---- 10. axe with real contrast on every Card story, both themes -------------------------------------------------------------------------------------------------------------
for (const theme of ['light', 'dark']) {
  const bad = [];
  for (const id of STORIES) {
    await open(`${PREFIX}${id}`, theme);
    const res = await analyze('#storybook-root');
    for (const v of res.violations) bad.push(`${id}: ${v.id} (${v.nodes.length})`);
  }
  check(`axe: zero violations on every Card story (${STORIES.length}) · ${theme}`, bad.length === 0, bad.slice(0, 4).join(' | '));
}

check('no console or page errors during the whole run', consoleErrors.length === 0, consoleErrors.slice(0, 2).join(' | '));

await browser.close();
const failures = results.filter((r) => !r.ok);
console.log(`\ncard browser: ${results.length - failures.length}/${results.length} passed`);
if (failures.length) process.exit(1);
