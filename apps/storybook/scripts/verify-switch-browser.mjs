#!/usr/bin/env node
// Real-browser battery for <ds-switch> against the built Storybook (storybook-static, served on STORYBOOK_URL). Same reason as
// verify-checkbox-browser.mjs: the unit suite runs in happy-dom, which has no layout engine, no `:hover` / `:focus-visible` /
// `@media`, no real keys and no accessibility tree.
//
// Covers (switch.ac.md, the criteria the unit suite cannot see): computed colours = component tokens for the track, the
// thumb and the label in off, on and disabled, in both modes, real hover, the track and thumb geometry from tokens (40 by 24
// with a 20 thumb and 32 by 20 with a 16 thumb, round, the thumb 2 inside and sliding to the far end), the label at the start
// filling its row with the switch at the far end, right-to-left mirroring the thumb, real keys (Space and Enter both toggle,
// Enter never submits a form from here, the event count and detail), disabled keeping focus and ignoring keys (R8), the F13a
// ring on keyboard focus and none on a click, form participation (name=value, reset), the hit area and the 44 extender, the
// transition and reduced motion, forced colours, the accessibility tree (role switch, named by the label alone), 320 px reflow
// of every story, and axe with real contrast on every Switch story in both themes.
//
// Story ids come from storybook-static/index.json, so a new Switch story is covered without editing this file.
import { chromium } from 'playwright';
import { readTree, singleAnnouncementProblems, summarise } from './lib/ax-tree.mjs';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const baseURL = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6007';
const BASE = `${baseURL}/iframe.html?viewMode=story&id=`;
const { entries } = JSON.parse(readFileSync(resolve(here, '../storybook-static/index.json'), 'utf8'));
const STORIES = Object.values(entries)
  .filter((e) => e.type === 'story' && e.id.startsWith('atoms-switch--'))
  .map((e) => e.id.slice('atoms-switch--'.length));
if (STORIES.length === 0) {
  console.error('verify-switch-browser: no atoms-switch--* stories in storybook-static/index.json — was Storybook built?');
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

const open = async (id, theme = 'light') => {
  await page.goto(BASE + id);
  await page.waitForSelector('ds-switch');
  await page.evaluate(async (t) => {
    document.documentElement.setAttribute('data-theme', t);
    await Promise.all([...document.querySelectorAll('ds-switch')].map((s) => s.updateComplete));
  }, theme);
};
const upd = () => page.evaluate(() => Promise.all([...document.querySelectorAll('ds-switch,ds-field')].map((s) => s.updateComplete)));
/** A blank page in the theme with one fixture set up by `html`, ready for measuring. */
const fixture = async (html, theme = 'light', width = 1400, boxWidth = 320) => {
  await page.setViewportSize({ width, height: 900 });
  await open('atoms-switch--playground', theme);
  await page.evaluate(([html, boxWidth]) => {
    document.body.innerHTML = `<div id="fx" style="padding: 24px; width: ${boxWidth}px;"><button id="before">before</button>${html}</div>`;
  }, [html, boxWidth]);
  await upd();
};


const tokenColour = (name) => page.evaluate((name) => { const probe = document.createElement('div'); document.body.appendChild(probe); probe.style.color = getComputedStyle(document.documentElement).getPropertyValue(`--ds-switch-${name}`).trim(); return getComputedStyle(probe).color; }, name);
const trackStyle = (id) => page.evaluate((id) => { const sr = document.getElementById(id).shadowRoot; return [getComputedStyle(sr.querySelector('.track')).backgroundColor, getComputedStyle(sr.querySelector('.thumb')).backgroundColor]; }, id);

// ---- 1. computed colours = tokens, every state, both modes -----------------------------------------------------------
for (const theme of ['light', 'dark']) {
  await fixture(
    `<ds-switch id="u" label="Off" description="Note"></ds-switch>
     <ds-switch id="c" label="On" description="Note" checked></ds-switch>
     <ds-switch id="d" label="Disabled" description="Note" disabled></ds-switch>
     <ds-switch id="dc" label="Disabled on" disabled checked></ds-switch>`,
    theme,
  );
  const out = await page.evaluate(() => {
    const probe = document.createElement('div');
    document.body.appendChild(probe);
    const toRgb = (c) => { probe.style.color = c; return getComputedStyle(probe).color; };
    const root = getComputedStyle(document.documentElement);
    const tok = (n) => toRgb(root.getPropertyValue(`--ds-switch-${n}`).trim());
    const el = (id, sel) => getComputedStyle(document.getElementById(id).shadowRoot.querySelector(sel));
    return {
      uTrack: [el('u', '.track').backgroundColor, tok('track-off')], uThumb: [el('u', '.thumb').backgroundColor, tok('thumb-default')],
      uLabel: [el('u', '.label').color, tok('label-foreground')], uDesc: [el('u', '.description').color, tok('description-foreground')],
      cTrack: [el('c', '.track').backgroundColor, tok('track-on')], cThumb: [el('c', '.thumb').backgroundColor, tok('thumb-default')],
      dTrack: [el('d', '.track').backgroundColor, tok('track-disabled')], dThumb: [el('d', '.thumb').backgroundColor, tok('thumb-disabled')],
      dLabel: [el('d', '.label').color, tok('label-disabled')], dDesc: [el('d', '.description').color, tok('label-disabled')],
      dcTrack: [el('dc', '.track').backgroundColor, tok('track-on-disabled')], dcThumb: [el('dc', '.thumb').backgroundColor, tok('thumb-disabled')],
    };
  });
  for (const [k, [got, want]] of Object.entries(out)) check(`${theme}: ${k} resolves to its token`, got === want, `${got} vs ${want}`);
}

// ---- 2. real hover ---------------------------------------------------------------------------------------------------------
await fixture('<ds-switch id="u" label="Off"></ds-switch><ds-switch id="c" label="On" checked></ds-switch>');
await page.hover('#u >> .label');
await page.waitForTimeout(250);
check('hovering the label of an off switch moves its track to switch/track/off-hover: the whole row is the hover target', (await trackStyle('u'))[0] === (await tokenColour('track-off-hover')), (await trackStyle('u'))[0]);
await page.hover('#c >> .label');
await page.waitForTimeout(250);
check('hovering an on switch moves its track to switch/track/on-hover', (await trackStyle('c'))[0] === (await tokenColour('track-on-hover')), (await trackStyle('c'))[0]);

// ---- 3. geometry from tokens -------------------------------------------------------------------------------------------------
await fixture('<ds-switch id="md" label="Medium" description="Note"></ds-switch><ds-switch id="mdo" label="Medium on" checked></ds-switch><ds-switch id="sm" size="sm" label="Small"></ds-switch><ds-switch id="smo" size="sm" label="Small on" checked></ds-switch><ds-switch id="n" hide-label ariaLabel="x"></ds-switch>');
await page.waitForTimeout(300);
const geo = await page.evaluate(() => {
  const read = (id) => {
    const sr = document.getElementById(id).shadowRoot;
    const t = sr.querySelector('.track'); const tr = t.getBoundingClientRect(); const th = sr.querySelector('.thumb').getBoundingClientRect();
    const label = sr.querySelector('.label'); const ls = getComputedStyle(label);
    return { w: Math.round(tr.width), h: Math.round(tr.height), round: parseFloat(getComputedStyle(t).borderTopLeftRadius) >= tr.height / 2, thumb: Math.round(th.width), startGap: Math.round(th.left - tr.left), endGap: Math.round(tr.right - th.right), vCentred: Math.abs((th.top + th.height / 2) - (tr.top + tr.height / 2)) < 1, labelPx: ls.fontSize, labelLh: ls.lineHeight, gap: label.hidden ? null : Math.round(label.getBoundingClientRect().left - tr.right) };
  };
  return { md: read('md'), mdo: read('mdo'), sm: read('sm'), smo: read('smo') };
});
check('md off: a 40 by 24 round track with a 20 thumb 2 from the start, label 16/24, 12 from the track', geo.md.w === 40 && geo.md.h === 24 && geo.md.round && geo.md.thumb === 20 && geo.md.startGap === 2 && geo.md.vCentred && geo.md.labelPx === '16px' && geo.md.labelLh === '24px' && geo.md.gap === 12, JSON.stringify(geo.md));
check('md on: the thumb is 2 from the far end', geo.mdo.startGap === 18 && geo.mdo.endGap === 2, JSON.stringify(geo.mdo));
check('sm: a 32 by 20 round track with a 16 thumb, 2 from the start off and 2 from the end on, label 14/20', geo.sm.w === 32 && geo.sm.h === 20 && geo.sm.thumb === 16 && geo.sm.startGap === 2 && geo.smo.endGap === 2 && geo.smo.startGap === 14 && geo.sm.labelPx === '14px' && geo.sm.labelLh === '20px', JSON.stringify({ sm: geo.sm, smo: geo.smo }));
const noLabel = await page.evaluate(() => { const r = document.getElementById('n').shadowRoot.querySelector('.root').getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; });
check('a label-less switch is its track: 40 by 24, above the 24 by 24 target (SC 2.5.8)', noLabel[0] === 40 && noLabel[1] >= 24, noLabel.join('x'));

// label at the start: the row fills its container, the switch sits at the far end
await fixture('<ds-switch id="s" label-position="start" label="Dark mode" description="Applies to this device only."></ds-switch><ds-switch id="e" label="Dark mode"></ds-switch>', 'light', 1400, 360);
const pos = await page.evaluate(() => {
  const host = document.getElementById('s'); const sr = host.shadowRoot; const hr = host.getBoundingClientRect(); const fx = document.getElementById('fx').getBoundingClientRect();
  const t = sr.querySelector('.track').getBoundingClientRect(); const l = sr.querySelector('.label').getBoundingClientRect();
  const e = document.getElementById('e').getBoundingClientRect();
  return { hostFills: Math.abs(hr.width - (fx.width - 48)) <= 1, trackAtEnd: Math.abs(t.right - hr.right) <= 1, labelFirst: l.left < t.left, endHugs: e.width < 200 };
});
check('label-position start: the label first, the track at the far end, the row as wide as its container; the default row hugs its content', pos.hostFills && pos.trackAtEnd && pos.labelFirst && pos.endHugs, JSON.stringify(pos));

// ---- 4. right-to-left mirrors the thumb -----------------------------------------------------------------------------------------
await fixture('<div dir="rtl"><ds-switch id="off" label="Off"></ds-switch><ds-switch id="on" label="On" checked></ds-switch></div>');
await page.waitForTimeout(300);
const rtl = await page.evaluate(() => { const g = (id) => { const sr = document.getElementById(id).shadowRoot; const t = sr.querySelector('.track').getBoundingClientRect(); const th = sr.querySelector('.thumb').getBoundingClientRect(); return { fromRight: Math.round(t.right - th.right), fromLeft: Math.round(th.left - t.left) }; }; return { off: g('off'), on: g('on') }; });
check('in right-to-left off is at the right end of the track and on at the left', rtl.off.fromRight === 2 && rtl.on.fromLeft === 2, JSON.stringify(rtl));

// ---- 5. the hit area ----------------------------------------------------------------------------------------------------------
await fixture('<ds-switch id="a" label="Dark mode"></ds-switch>');
await page.click('#a >> .label');
check('a click on the label text toggles the switch', await page.evaluate(() => document.getElementById('a').checked), '');
await page.click('#a >> .track', { position: { x: 4, y: 4 } });
check('a click on the track toggles it back', !(await page.evaluate(() => document.getElementById('a').checked)), '');
for (const [width, want] of [[800, true], [1400, false]]) {
  await fixture('<ds-switch id="a" label="Dark mode"></ds-switch>', 'light', width);
  const hit = await page.evaluate(() => {
    const r = document.getElementById('a').shadowRoot.querySelector('.root').getBoundingClientRect();
    const el = document.elementFromPoint(r.left + 4, r.top - 8);
    return { hitHost: el?.id === 'a', rowH: Math.round(r.height) };
  });
  check(`${width < 1280 ? 'below' : 'at'} 1280 px the row ${want ? 'is' : 'is not'} extended to 44 (a click 8 px above it ${want ? 'lands' : 'does not land'} on the switch)`, hit.hitHost === want && hit.rowH === 24, JSON.stringify(hit));
}

// ---- 6. real keys, inside a form -----------------------------------------------------------------------------------------------
await fixture('<form id="f"><ds-switch id="a" label="Dark mode" name="dark" value="yes"></ds-switch><button type="submit" id="go">go</button></form>');
await page.evaluate(() => { window.__log = []; window.__submits = 0; const a = document.getElementById('a'); a.addEventListener('ds-change', (e) => window.__log.push(JSON.stringify(e.detail))); document.getElementById('f').addEventListener('submit', (e) => { e.preventDefault(); window.__submits++; }); });
await page.focus('#before');
await page.keyboard.press('Tab');
check('Tab from the previous control lands on the switch', await page.evaluate(() => document.getElementById('a').shadowRoot.activeElement?.localName === 'input'), '');
await page.keyboard.press('Space');
let state = await page.evaluate(() => ({ checked: document.getElementById('a').checked, log: window.__log, submits: window.__submits }));
check('Space toggles it and fires ds-change once with { checked }', state.checked && state.log.length === 1 && state.log[0] === '{"checked":true}', JSON.stringify(state));
await page.keyboard.press('Enter');
state = await page.evaluate(() => ({ checked: document.getElementById('a').checked, log: window.__log.length, submits: window.__submits }));
check('Enter toggles it too, and does not submit the form', !state.checked && state.log === 2 && state.submits === 0, JSON.stringify(state));
const data = () => page.evaluate(() => [...new FormData(document.getElementById('f')).entries()].map(([k, v]) => `${k}=${v}`).join('&'));
await page.keyboard.press('Space');
check('an on switch submits name=value; an off one nothing', (await data()) === 'dark=yes', await data());
await page.keyboard.press('Space');
check('off again submits nothing', (await data()) === '', await data());

// ---- 7. the focus ring: keyboard only --------------------------------------------------------------------------------------------
await fixture('<ds-switch id="a" label="Dark mode"></ds-switch>');
await page.focus('#before');
await page.keyboard.press('Tab');
const ring = () => page.evaluate(() => { const s = getComputedStyle(document.getElementById('a').shadowRoot.querySelector('.track')); return { w: s.outlineWidth, off: s.outlineOffset, style: s.outlineStyle }; });
const ringOn = await ring();
check('keyboard focus draws a 3 px solid ring offset by 3 px around the track', ringOn.w === '3px' && ringOn.off === '3px' && ringOn.style === 'solid', JSON.stringify(ringOn));
await page.mouse.click(5, 5);
await page.click('#a >> .label');
const ringMouse = await ring();
check('a mouse click draws no ring', ringMouse.style === 'none' || ringMouse.w === '0px', JSON.stringify(ringMouse));

// ---- 8. disabled keeps focus and ignores keys ------------------------------------------------------------------------------------
await fixture('<ds-switch id="d" label="Off" disabled></ds-switch>');
await page.evaluate(() => { window.__log = []; document.getElementById('d').addEventListener('ds-change', () => window.__log.push(1)); });
await page.focus('#before');
await page.keyboard.press('Tab');
const onDisabled = await page.evaluate(() => document.getElementById('d').shadowRoot.activeElement?.localName === 'input');
await page.keyboard.press('Space');
await page.keyboard.press('Enter');
await page.click('#d >> .label', { force: true });
state = await page.evaluate(() => ({ checked: document.getElementById('d').checked, aria: document.getElementById('d').shadowRoot.querySelector('input').getAttribute('aria-disabled'), native: document.getElementById('d').shadowRoot.querySelector('input').disabled, log: window.__log.length }));
check('a disabled switch keeps keyboard focus, ignores Space, Enter and a click, fires no event and is aria-disabled (not native disabled) (R8)', onDisabled && !state.checked && state.aria === 'true' && !state.native && state.log === 0, JSON.stringify({ onDisabled, ...state }));

// ---- 9. the form reset ---------------------------------------------------------------------------------------------------------------
await fixture('<form id="f"><ds-switch id="a" name="a" label="A" checked></ds-switch><ds-switch id="b" name="b" label="B"></ds-switch><button type="reset" id="rs">reset</button></form>');
await page.click('#a >> .label');
await page.click('#b >> .label');
await page.click('#rs');
await upd();
check('reset goes back to the attributes as written (A on, B off)', await page.evaluate(() => document.getElementById('a').checked && !document.getElementById('b').checked), '');

// ---- 10. the accessibility tree ---------------------------------------------------------------------------------------------------------
for (const [label, html, expectedName, setup] of [
  ['labelled', '<ds-switch label="Dark mode" description="Applies to this device only."></ds-switch>', 'Dark mode', null],
  ['hidden label', '<ds-switch hide-label id="h"></ds-switch>', 'Dark mode', () => { document.getElementById('h').ariaLabel = 'Dark mode'; }],
  ['label start', '<ds-switch label-position="start" label="Dark mode" checked></ds-switch>', 'Dark mode', null],
]) {
  await fixture(html);
  if (setup) await page.evaluate(setup);
  await upd();
  const tree = await readTree(cdp);
  const sw = tree.find((n) => n.role === 'switch');
  const pr = singleAnnouncementProblems(tree, 2);
  check(`tree · ${label}: one switch named "${expectedName}" and nothing else named like it`, !!sw && sw.name === expectedName && pr.filter((p) => !/focusable named nodes/.test(p)).length === 0, `${sw?.name} ${summarise(tree)}`);
}
await fixture('<ds-switch label="Dark mode" description="Applies to this device only."></ds-switch>');
const described = (await readTree(cdp)).find((n) => n.role === 'switch');
check('tree · the description is the switch\'s description, not part of its name', described?.desc === 'Applies to this device only.' && described?.name === 'Dark mode', `${described?.name} | ${described?.desc}`);

// switch-qa-1: aria-label given as an attribute (the documented form, and the one React uses) leaves no named host node.
await fixture('<ds-switch hide-label aria-label="Sound effects" aria-description="Plays on every tap"></ds-switch>');
const attrTree = await readTree(cdp);
const attrProblems = singleAnnouncementProblems(attrTree, 2);
const attrSwitch = attrTree.find((n) => n.role === 'switch');
check('aria-label and aria-description as attributes name the switch once: no named generic node above it (switch-qa-1)', attrProblems.filter((p) => !/focusable named nodes/.test(p)).length === 0 && attrSwitch?.name === 'Sound effects' && attrSwitch?.desc === 'Plays on every tap' && (await page.evaluate(() => !document.querySelector('ds-switch').hasAttribute('aria-label'))), `${attrProblems.join('; ')} ${summarise(attrTree)}`);

// ---- 11. motion: the thumb slides, and not under reduced motion --------------------------------------------------------------------------
await fixture('<ds-switch id="a" label="Dark mode"></ds-switch>');
const dur = () => page.evaluate(() => { const sr = document.getElementById('a').shadowRoot; return [getComputedStyle(sr.querySelector('.thumb')).transitionDuration, getComputedStyle(sr.querySelector('.track')).transitionDuration]; });
const normal = await dur();
await page.evaluate(() => { document.getElementById('a').checked = true; });
await page.waitForTimeout(40);
const mid = await page.evaluate(() => { const sr = document.getElementById('a').shadowRoot; const t = sr.querySelector('.track').getBoundingClientRect(); const th = sr.querySelector('.thumb').getBoundingClientRect(); return Math.round(th.left - t.left); });
await page.waitForTimeout(300);
const end = await page.evaluate(() => { const sr = document.getElementById('a').shadowRoot; return Math.round(sr.querySelector('.thumb').getBoundingClientRect().left - sr.querySelector('.track').getBoundingClientRect().left); });
check('the thumb slides: part way shortly after the toggle, at the far end after the transition, over 0.12 s', normal[0].startsWith('0.12s') && normal[1] === '0.12s' && mid > 2 && mid < 18 && end === 18, `${normal} mid ${mid} end ${end}`);
await page.emulateMedia({ reducedMotion: 'reduce' });
await page.waitForTimeout(50);
const reduced = await dur();
await page.emulateMedia({ reducedMotion: 'no-preference' });
check('under prefers-reduced-motion the thumb and the track change at once', reduced.every((d) => /^0s/.test(d)), reduced.join());

// ---- 12. forced colours keep the states visible -----------------------------------------------------------------------------------------------
await fixture('<ds-switch id="u" label="Off"></ds-switch><ds-switch id="c" label="On" checked></ds-switch><ds-switch id="d" label="Disabled" disabled></ds-switch>');
await page.emulateMedia({ forcedColors: 'active' });
await page.waitForTimeout(100);
const forced = await page.evaluate(() => { const g = (id) => { const sr = document.getElementById(id).shadowRoot; return { track: getComputedStyle(sr.querySelector('.track')).backgroundColor, ring: getComputedStyle(sr.querySelector('.track')).boxShadow, thumb: getComputedStyle(sr.querySelector('.thumb')).backgroundColor }; }; return { u: g('u'), c: g('c'), d: g('d') }; });
await page.emulateMedia({ forcedColors: 'none' });
check('in forced colours an on switch differs from an off one (track and thumb) and disabled differs again', forced.c.track !== forced.u.track && forced.c.thumb !== forced.u.thumb && forced.d.ring !== forced.u.ring, JSON.stringify(forced));

// ---- 13. every story fits 320 px ---------------------------------------------------------------------------------------------------------------
{
  await page.setViewportSize({ width: 320, height: 900 });
  const bad = [];
  for (const id of STORIES) {
    await open(`atoms-switch--${id}`);
    await page.waitForTimeout(100);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over > 0) bad.push(`${id}: ${over}px sideways`);
  }
  check(`every Switch story (${STORIES.length}) fits a 320 px viewport with no sideways scroll`, bad.length === 0, bad.join(' | '));
}
await page.setViewportSize({ width: 1400, height: 900 });

// Storybook's a11y addon runs its own axe pass inside the story iframe shortly after render. axe-core refuses to start
// while another run is in flight ("Axe is already running"): wait for the addon's pass, and retry on the collision.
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

// ---- 14. axe with real contrast on every Switch story, both themes -----------------------------------------------------------------
for (const theme of ['light', 'dark']) {
  const bad = [];
  for (const id of STORIES) {
    await open(`atoms-switch--${id}`, theme);
    const res = await analyze('#storybook-root');
    for (const v of res.violations) bad.push(`${id}: ${v.id} (${v.nodes.length})`);
  }
  check(`axe: zero violations on every Switch story (${STORIES.length}) · ${theme}`, bad.length === 0, bad.slice(0, 4).join(' | '));
}

await fixture('<ds-switch id="gx" label="Label" description="Note"></ds-switch>');
const textGap = await page.evaluate(() => { const sr = document.getElementById('gx').shadowRoot; const l = sr.querySelector('.label').getBoundingClientRect(); const d = sr.querySelector('.description').getBoundingClientRect(); return Math.round((d.top - l.bottom) * 10) / 10; });
check('switch: the label and its description are 2 px apart (spacing/stack/2xs)', textGap === 2, String(textGap));

check('no console or page errors during the whole run', consoleErrors.length === 0, consoleErrors.slice(0, 2).join(' | '));

await browser.close();
const failures = results.filter((r) => !r.ok);
console.log(`\nswitch browser: ${results.length - failures.length}/${results.length} passed`);
if (failures.length) process.exit(1);
