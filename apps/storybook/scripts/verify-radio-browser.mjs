#!/usr/bin/env node
// Real-browser battery for <ds-radio> and its grouping against the built Storybook (storybook-static, served on
// STORYBOOK_URL). Same reason as verify-checkbox-browser.mjs: the unit suite runs in happy-dom, which has no layout engine, no
// `:hover` / `:focus-visible` / `@media`, no real keys and no accessibility tree.
//
// Covers (radio.ac.md, the criteria the unit suite cannot see): computed colours = component tokens for the circle, the dot
// and the label in unchecked, checked, error and disabled, in both modes, real hover, the circle and dot geometry from tokens
// (20 / 10 and 16 / 8, round), the F13a ring on keyboard focus and none on a click, the grouping a browser does not do across
// shadow roots (one checked at a time, one tab stop, ArrowDown/Right and ArrowUp/Left move and select, wrap, skip disabled,
// mirrored in right-to-left, Space selects, a checked radio cannot be unchecked), the hit area and the 44 extender, forms
// (name=value, reset, required through a ds-field group: blocked, no popup, Error with the browser's own text, focus on the
// first enabled radio, cleared by selecting one), the accessibility tree (a group named by its legend, one named radio per
// option, no second node), reduced motion, 320 px reflow of every story, and axe with real contrast on every Radio story in
// both themes.
//
// Story ids come from storybook-static/index.json, so a new Radio story is covered without editing this file.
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
  .filter((e) => e.type === 'story' && e.id.startsWith('atoms-radio--'))
  .map((e) => e.id.slice('atoms-radio--'.length));
if (STORIES.length === 0) {
  console.error('verify-radio-browser: no atoms-radio--* stories in storybook-static/index.json — was Storybook built?');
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
  await page.waitForSelector('ds-radio');
  await page.evaluate(async (t) => {
    document.documentElement.setAttribute('data-theme', t);
    await Promise.all([...document.querySelectorAll('ds-radio')].map((s) => s.updateComplete));
  }, theme);
};
const upd = () => page.evaluate(() => Promise.all([...document.querySelectorAll('ds-radio,ds-field')].map((s) => s.updateComplete)));
/** A blank page in the theme with one fixture set up by `html`, ready for measuring. */
const fixture = async (html, theme = 'light', width = 1400, boxWidth = 320) => {
  await page.setViewportSize({ width, height: 900 });
  await open('atoms-radio--playground', theme);
  await page.evaluate(([html, boxWidth]) => {
    document.body.innerHTML = `<div id="fx" style="padding: 24px; width: ${boxWidth}px;"><button id="before">before</button>${html}</div>`;
  }, [html, boxWidth]);
  await upd();
};


// ---- 1. computed colours = tokens, every state, both modes -----------------------------------------------------------
for (const theme of ['light', 'dark']) {
  await fixture(
    `<ds-radio id="u" label="Unchecked" description="Note"></ds-radio>
     <ds-radio id="c" label="Checked" description="Note" checked></ds-radio>
     <ds-radio id="e" label="Error" invalid></ds-radio>
     <ds-radio id="ec" label="Error checked" invalid checked></ds-radio>
     <ds-radio id="d" label="Disabled" description="Note" disabled></ds-radio>
     <ds-radio id="dc" label="Disabled checked" disabled checked></ds-radio>`,
    theme,
  );
  const out = await page.evaluate(() => {
    const probe = document.createElement('div');
    document.body.appendChild(probe);
    const toRgb = (c) => { probe.style.color = c; return getComputedStyle(probe).color; };
    const root = getComputedStyle(document.documentElement);
    const tok = (n) => toRgb(root.getPropertyValue(`--ds-radio-${n}`).trim());
    const circle = (id) => getComputedStyle(document.getElementById(id).shadowRoot.querySelector('.circle'));
    const part = (id, sel) => getComputedStyle(document.getElementById(id).shadowRoot.querySelector(sel));
    return {
      uBg: [circle('u').backgroundColor, tok('background-unchecked')], uBd: [circle('u').borderTopColor, tok('border-default')],
      uLabel: [part('u', '.label').color, tok('label-foreground')], uDesc: [part('u', '.description').color, tok('description-foreground')],
      cBg: [circle('c').backgroundColor, tok('background-checked')], cBd: [circle('c').borderTopColor, tok('border-checked')], cDot: [part('c', '.dot').backgroundColor, tok('dot-default')],
      eBd: [circle('e').borderTopColor, tok('border-error')], eBg: [circle('e').backgroundColor, tok('background-unchecked')],
      ecBg: [circle('ec').backgroundColor, tok('background-checked')], ecBd: [circle('ec').borderTopColor, tok('border-checked')],
      dBg: [circle('d').backgroundColor, tok('background-disabled')], dBd: [circle('d').borderTopColor, tok('border-disabled')],
      dLabel: [part('d', '.label').color, tok('label-disabled')], dDesc: [part('d', '.description').color, tok('label-disabled')],
      dcBg: [circle('dc').backgroundColor, tok('background-checked-disabled')], dcBd: [circle('dc').borderTopColor, tok('border-disabled')], dcDot: [part('dc', '.dot').backgroundColor, tok('dot-disabled')],
    };
  });
  for (const [k, [got, want]] of Object.entries(out)) check(`${theme}: ${k} resolves to its token`, got === want, `${got} vs ${want}`);
}

// ---- 2. real hover ---------------------------------------------------------------------------------------------------------
await fixture('<ds-radio id="u" label="Unchecked"></ds-radio><ds-radio id="c" label="Checked" checked></ds-radio><ds-radio id="e" label="Error" invalid></ds-radio>');
const circleStyle = (id) => page.evaluate((id) => { const b = getComputedStyle(document.getElementById(id).shadowRoot.querySelector('.circle')); return [b.backgroundColor, b.borderTopColor]; }, id);
const tokenColour = (name) => page.evaluate((name) => { const probe = document.createElement('div'); document.body.appendChild(probe); probe.style.color = getComputedStyle(document.documentElement).getPropertyValue(`--ds-radio-${name}`).trim(); return getComputedStyle(probe).color; }, name);
await page.hover('#u >> .label');
await page.waitForTimeout(250);
const [, hoverBd] = await circleStyle('u');
check('hovering the label of an unchecked radio darkens its border to radio/border/hover: the whole row is the hover target', hoverBd === (await tokenColour('border-hover')), hoverBd);
await page.hover('#c >> .label');
await page.waitForTimeout(250);
const [hoverBg, hoverBd2] = await circleStyle('c');
check('hovering a checked radio moves its fill and border to the checked-hover tokens', hoverBg === (await tokenColour('background-checked-hover')) && hoverBd2 === (await tokenColour('border-checked-hover')), `${hoverBg} ${hoverBd2}`);
await page.hover('#e >> .label');
await page.waitForTimeout(250);
const [, errHoverBd] = await circleStyle('e');
check('hovering an invalid unchecked radio keeps radio/border/error', errHoverBd === (await tokenColour('border-error')), errHoverBd);

// ---- 3. geometry from tokens -------------------------------------------------------------------------------------------------
await fixture('<ds-radio id="md" label="Medium" description="Note" checked></ds-radio><ds-radio id="sm" size="sm" label="Small" description="Note" checked></ds-radio><ds-radio id="n" ariaLabel="x"></ds-radio>');
const geo = await page.evaluate(() => {
  const read = (id) => {
    const sr = document.getElementById(id).shadowRoot;
    const c = sr.querySelector('.circle'); const cs = getComputedStyle(c); const cr = c.getBoundingClientRect();
    const d = sr.querySelector('.dot'); const dr = d.getBoundingClientRect();
    const text = sr.querySelector('.text').getBoundingClientRect();
    const label = getComputedStyle(sr.querySelector('.label')); const desc = getComputedStyle(sr.querySelector('.description'));
    return { w: Math.round(cr.width), h: Math.round(cr.height), round: parseFloat(cs.borderTopLeftRadius) >= cr.width / 2, border: cs.borderTopWidth, dot: Math.round(dr.width), dotCentred: Math.abs((dr.left + dr.width / 2) - (cr.left + cr.width / 2)) < 1 && Math.abs((dr.top + dr.height / 2) - (cr.top + cr.height / 2)) < 1, gap: Math.round(text.left - cr.right), labelPx: label.fontSize, labelLh: label.lineHeight, descPx: desc.fontSize };
  };
  const n = document.getElementById('n').shadowRoot.querySelector('.root').getBoundingClientRect();
  return { md: read('md'), sm: read('sm'), noLabel: [Math.round(n.width), Math.round(n.height)] };
});
check('md: a 20 round circle with a 10 centred dot, a 1 px border, 12 from the text, label 16/24', geo.md.w === 20 && geo.md.h === 20 && geo.md.round && geo.md.dot === 10 && geo.md.dotCentred && geo.md.border === '1px' && geo.md.gap === 12 && geo.md.labelPx === '16px' && geo.md.labelLh === '24px', JSON.stringify(geo.md));
await fixture('<ds-radio id="gx" label="Label" description="Note"></ds-radio>');
const textGap = await page.evaluate(() => { const sr = document.getElementById('gx').shadowRoot; const l = sr.querySelector('.label').getBoundingClientRect(); const d = sr.querySelector('.description').getBoundingClientRect(); return Math.round((d.top - l.bottom) * 10) / 10; });
check('radio: the label and its description are 2 px apart (spacing/stack/2xs)', textGap === 2, String(textGap));
check('sm: a 16 round circle with an 8 centred dot, label 14/20, description 14', geo.sm.w === 16 && geo.sm.round && geo.sm.dot === 8 && geo.sm.dotCentred && geo.sm.labelPx === '14px' && geo.sm.labelLh === '20px' && geo.sm.descPx === '14px', JSON.stringify(geo.sm));
check('a label-less radio keeps a 24 by 24 target (SC 2.5.8)', geo.noLabel[0] >= 24 && geo.noLabel[1] >= 24, geo.noLabel.join('x'));

// ---- 4. the hit area ----------------------------------------------------------------------------------------------------------------
await fixture('<ds-radio id="a" label="Standard" value="s"></ds-radio>');
await page.click('#a >> .label');
check('a click on the label text selects the radio', await page.evaluate(() => document.getElementById('a').checked), '');
for (const [width, want] of [[800, true], [1400, false]]) {
  await fixture('<ds-radio id="a" label="Standard"></ds-radio>', 'light', width);
  const hit = await page.evaluate(() => {
    const r = document.getElementById('a').shadowRoot.querySelector('.root').getBoundingClientRect();
    const el = document.elementFromPoint(r.left + 4, r.top - 8);
    return { hitHost: el?.id === 'a', rowH: Math.round(r.height) };
  });
  check(`${width < 1280 ? 'below' : 'at'} 1280 px the row ${want ? 'is' : 'is not'} extended to 44 (a click 8 px above it ${want ? 'lands' : 'does not land'} on the radio)`, hit.hitHost === want && hit.rowH === 24, JSON.stringify(hit));
}

// ---- 5. grouping and real keys --------------------------------------------------------------------------------------------------
const SET = `<ds-radio id="r1" name="speed" value="standard" label="Standard"></ds-radio><ds-radio id="r2" name="speed" value="express" label="Express"></ds-radio><ds-radio id="r3" name="speed" value="pickup" label="Pickup" disabled></ds-radio><ds-radio id="r4" name="speed" value="drone" label="Drone"></ds-radio><button id="after">after</button>`;
await fixture(SET);
await page.evaluate(() => { window.__log = []; for (const el of document.querySelectorAll('ds-radio')) el.addEventListener('ds-change', (e) => window.__log.push(`${el.id}:${e.detail.value}`)); });
const checkedIds = () => page.evaluate(() => [...document.querySelectorAll('ds-radio')].filter((r) => r.checked).map((r) => r.id).join(','));
const focusedId = () => page.evaluate(() => document.activeElement?.id);
await page.focus('#before');
await page.keyboard.press('Tab');
check('Tab from the previous control lands on the first enabled radio when none is checked', (await focusedId()) === 'r1', await focusedId());
await page.keyboard.press('Space');
check('Space selects the focused radio and fires ds-change once', (await checkedIds()) === 'r1' && (await page.evaluate(() => window.__log.join())) === 'r1:standard', await checkedIds());
await page.keyboard.press('Space');
check('Space on the checked radio does not uncheck it and fires nothing more', (await checkedIds()) === 'r1' && (await page.evaluate(() => window.__log.length)) === 1, await checkedIds());
await page.keyboard.press('ArrowDown');
check('ArrowDown moves focus to the next radio and selects it', (await focusedId()) === 'r2' && (await checkedIds()) === 'r2', `${await focusedId()} ${await checkedIds()}`);
await page.keyboard.press('ArrowRight');
check('ArrowRight skips the disabled radio', (await focusedId()) === 'r4' && (await checkedIds()) === 'r4', `${await focusedId()} ${await checkedIds()}`);
await page.keyboard.press('ArrowDown');
check('ArrowDown wraps from the last radio to the first', (await focusedId()) === 'r1' && (await checkedIds()) === 'r1', `${await focusedId()} ${await checkedIds()}`);
await page.keyboard.press('ArrowUp');
check('ArrowUp wraps from the first radio to the last, and ArrowLeft goes back', (await focusedId()) === 'r4' && ((await page.keyboard.press('ArrowLeft')), (await focusedId()) === 'r2'), `${await focusedId()}`);
check('exactly one radio is checked after all of that, and the log has one entry per selection', (await checkedIds()) === 'r2' && (await page.evaluate(() => window.__log.length)) === 6, `${await checkedIds()} ${await page.evaluate(() => window.__log.join())}`);
await page.keyboard.press('Tab');
check('Tab leaves the set at once: the set is one tab stop', (await focusedId()) === 'after', await focusedId());
await page.keyboard.press('Shift+Tab');
check('Shift+Tab comes back to the checked radio', (await focusedId()) === 'r2', await focusedId());
const tabindexes = await page.evaluate(() => [...document.querySelectorAll('ds-radio')].map((r) => `${r.id}:${r.shadowRoot.querySelector('input').getAttribute('tabindex')}`).join(' '));
check('only the checked radio has tabindex 0', tabindexes === 'r1:-1 r2:0 r3:-1 r4:-1', tabindexes);
await page.click('#r1 >> .label');
check('a click on another radio selects it and clears the checked one', (await checkedIds()) === 'r1', await checkedIds());
await page.click('#r3 >> .label', { force: true });
await page.focus('#r3 >> input');
check('a disabled radio ignores a click and fires nothing', (await checkedIds()) === 'r1', await checkedIds());

// right-to-left mirrors the horizontal arrows
await fixture(`<div dir="rtl">${SET}</div>`);
await page.evaluate(() => document.getElementById('r2').focus());
await page.evaluate(() => document.getElementById('r1').shadowRoot.querySelector('input').focus());
await page.keyboard.press('ArrowRight');
check('in right-to-left ArrowRight goes to the previous radio (wrapping), ArrowLeft to the next', (await focusedId()) === 'r4' && ((await page.keyboard.press('ArrowLeft')), (await focusedId()) === 'r1'), await focusedId());

// the ring: keyboard only
await fixture('<ds-radio id="a" label="Standard"></ds-radio>');
await page.focus('#before');
await page.keyboard.press('Tab');
const ring = () => page.evaluate(() => { const s = getComputedStyle(document.getElementById('a').shadowRoot.querySelector('.circle')); return { w: s.outlineWidth, off: s.outlineOffset, style: s.outlineStyle }; });
const ringOn = await ring();
check('keyboard focus draws a 3 px solid ring offset by 3 px around the circle', ringOn.w === '3px' && ringOn.off === '3px' && ringOn.style === 'solid', JSON.stringify(ringOn));
await page.mouse.click(5, 5);
await page.click('#a >> .label');
const ringMouse = await ring();
check('a mouse click draws no ring', ringMouse.style === 'none' || ringMouse.w === '0px', JSON.stringify(ringMouse));

// ---- 6. forms ----------------------------------------------------------------------------------------------------------------------
await fixture(`<form id="f"><ds-radio id="a" name="speed" value="standard" label="Standard" checked></ds-radio><ds-radio id="b" name="speed" value="express" label="Express"></ds-radio><ds-radio id="x" name="gift" value="paper" label="Paper" checked disabled></ds-radio><button type="submit" id="go">go</button><button type="reset" id="rs">reset</button></form>`);
const data = () => page.evaluate(() => [...new FormData(document.getElementById('f')).entries()].map(([k, v]) => `${k}=${v}`).join('&'));
check('the checked radio submits name=value; an unchecked and a disabled one submit nothing', (await data()) === 'speed=standard', await data());
await page.click('#b >> .label');
check('selecting another changes what is submitted: one value per name', (await data()) === 'speed=express', await data());
await page.click('#rs');
await upd();
check('reset goes back to the attributes as written', (await data()) === 'speed=standard' && (await page.evaluate(() => !document.getElementById('b').checked)), await data());

// ---- 7. a group in a ds-field ----------------------------------------------------------------------------------------------------------------
const GROUP = `<form id="f"><ds-field id="g" required label="Delivery speed" message="Choose one."><ds-radio value="standard" label="Standard"></ds-radio><ds-radio value="express" label="Express"></ds-radio><ds-radio value="drone" label="Drone"></ds-radio></ds-field><button type="submit" id="go">go</button></form>`;
await fixture(GROUP);
await page.evaluate(() => document.getElementById('f').addEventListener('submit', (e) => { e.preventDefault(); window.__submitted = true; }));
const grp = await page.evaluate(() => {
  const sr = document.getElementById('g').shadowRoot; const fs = sr.querySelector('fieldset');
  const radios = [...document.querySelectorAll('ds-radio')];
  return { tag: fs?.tagName, legend: fs?.querySelector('legend').textContent.replace(/\s+/g, ' ').trim(), describedBy: fs && sr.getElementById(fs.getAttribute('aria-describedby'))?.textContent.trim(), names: [...new Set(radios.map((r) => r.getAttribute('name')))], inField: radios.every((r) => r.hasAttribute('in-field')), noAria: radios.every((r) => !r.ariaLabel && !r.ariaDescription) };
});
check('radios in a ds-field are a fieldset named by its legend, described by the message, with one shared generated name and nothing named from the field', grp.tag === 'FIELDSET' && grp.legend.startsWith('Delivery speed') && grp.describedBy === 'Choose one.' && grp.names.length === 1 && /^ds-group-\d+$/.test(grp.names[0]) && grp.inField && grp.noAria, JSON.stringify(grp));
let tree = await readTree(cdp);
const problems = singleAnnouncementProblems(tree, 5);
const groupNode = tree.find((n) => n.role === 'radiogroup' && n.name.startsWith('Delivery speed'));
const radios = tree.filter((n) => n.role === 'radio').map((n) => n.name);
check('the accessibility tree: a radiogroup named by the legend, described by the message, three named radios, no second node', !!groupNode && groupNode.desc.includes('Choose one.') && radios.join() === 'Standard,Express,Drone' && problems.length === 0, `${problems.join('; ')} ${summarise(tree)}`);
await page.click('#go');
await page.waitForTimeout(300);
const failed = await page.evaluate(() => { const g = document.getElementById('g'); const radios = [...document.querySelectorAll('ds-radio')]; return { submitted: !!window.__submitted, invalid: g.invalid, message: g.shadowRoot.querySelector('.message-text')?.textContent, marked: radios.every((r) => r.hasAttribute('invalid')), focused: document.activeElement === radios[0] }; });
check('a failed submit blocks, puts the set into Error with the browser\'s own text, marks every radio and focuses the first', !failed.submitted && failed.invalid && /select|choose|option/i.test(failed.message ?? '') && failed.message !== 'Choose at least one' && failed.marked && failed.focused, JSON.stringify(failed));
await page.keyboard.press('Space');
await page.waitForTimeout(150);
const cleared = await page.evaluate(() => ({ invalid: document.getElementById('g').invalid, message: document.getElementById('g').shadowRoot.querySelector('.message-text')?.textContent, valid: document.getElementById('f').checkValidity() }));
check('selecting one clears the error and the message goes back to the helper text', !cleared.invalid && cleared.message === 'Choose one.' && cleared.valid, JSON.stringify(cleared));
await page.click('#go');
await page.waitForTimeout(100);
check('with one selected the form submits', await page.evaluate(() => !!window.__submitted), '');

// required group whose first radio is disabled still blocks
await fixture(`<form id="f"><ds-field id="g" required label="Delivery speed" message="Choose one."><ds-radio value="a" label="Standard" disabled></ds-radio><ds-radio value="b" label="Express"></ds-radio></ds-field><button type="submit" id="go">go</button></form>`);
await page.evaluate(() => document.getElementById('f').addEventListener('submit', (e) => { e.preventDefault(); window.__submitted = true; }));
await page.click('#go');
await page.waitForTimeout(300);
check('a required set whose first radio is disabled still blocks an empty submit', await page.evaluate(() => !window.__submitted && document.getElementById('g').invalid), '');

// radio-qa-2: a radio set is a radiogroup and a required one is exposed as required before any submit.
await fixture(`<ds-field id="g" required label="Delivery speed" message="Choose one."><ds-radio value="a" label="Standard"></ds-radio><ds-radio value="b" label="Express"></ds-radio></ds-field>`);
tree = await readTree(cdp);
const rg = await page.evaluate(() => { const fs = document.getElementById('g').shadowRoot.querySelector('fieldset'); return { role: fs.getAttribute('role'), required: fs.getAttribute('aria-required') }; });
check('a required radio set is a radiogroup with aria-required, named by its legend (radio-qa-2)', rg.role === 'radiogroup' && rg.required === 'true' && tree.some((n) => n.role === 'radiogroup' && n.name.startsWith('Delivery speed')), JSON.stringify(rg));

// radio-qa-1: forced colours keep the selected state visible.
await fixture('<ds-radio id="u" label="Unchecked"></ds-radio><ds-radio id="c" label="Checked" checked></ds-radio><ds-radio id="d" label="Disabled" disabled checked></ds-radio>');
await page.emulateMedia({ forcedColors: 'active' });
await page.waitForTimeout(100);
const forced = await page.evaluate(() => {
  const get = (id) => { const sr = document.getElementById(id).shadowRoot; const c = getComputedStyle(sr.querySelector('.circle')); const d = sr.querySelector('.dot'); return { border: c.borderTopColor, dot: d ? getComputedStyle(d).backgroundColor : null, canvas: c.backgroundColor }; };
  return { u: get('u'), c: get('c'), d: get('d') };
});
await page.emulateMedia({ forcedColors: 'none' });
check('in forced colours a checked radio differs from an unchecked one (border and a visible dot) and disabled differs again (radio-qa-1)', forced.c.border !== forced.u.border && forced.c.dot !== null && forced.c.dot !== forced.c.canvas && forced.u.dot === null && forced.d.border !== forced.c.border, JSON.stringify(forced));

// ---- 8. the accessibility tree of a single radio -------------------------------------------------------------------------------------------
await fixture('<ds-radio label="Standard · 5–7 days" description="Free on orders over $50."></ds-radio>');
tree = await readTree(cdp);
const one = tree.find((n) => n.role === 'radio');
check('tree · one radio named by its label alone and described by its description', !!one && one.name === 'Standard · 5–7 days' && one.desc === 'Free on orders over $50.', `${one?.name} | ${one?.desc}`);

// switch-qa-1: aria-label given as an attribute leaves no named host node.
await fixture('<ds-radio aria-label="Delivery speed: standard" aria-description="Free over $50"></ds-radio>');
const attrTreeR = await readTree(cdp);
const attrProblemsR = singleAnnouncementProblems(attrTreeR, 2);
const attrRadio = attrTreeR.find((n) => n.role === 'radio');
check('aria-label and aria-description as attributes name the radio once: no named generic node above it', attrProblemsR.filter((p) => !/focusable named nodes/.test(p)).length === 0 && attrRadio?.name === 'Delivery speed: standard' && attrRadio?.desc === 'Free over $50', `${attrProblemsR.join('; ')} ${summarise(attrTreeR)}`);

// ---- 9. reduced motion --------------------------------------------------------------------------------------------------------------------------
await fixture('<ds-radio id="a" label="Standard"></ds-radio>');
const dur = () => page.evaluate(() => getComputedStyle(document.getElementById('a').shadowRoot.querySelector('.circle')).transitionDuration);
const normal = await dur();
await page.emulateMedia({ reducedMotion: 'reduce' });
await page.waitForTimeout(50);
const reduced = await dur();
await page.emulateMedia({ reducedMotion: 'no-preference' });
check('the circle transition is 0.12 s normally and 0 s under prefers-reduced-motion', normal === '0.12s' && /^0s$/.test(reduced), `${normal} → ${reduced}`);

// ---- 10. every story fits 320 px -----------------------------------------------------------------------------------------------------------------
{
  await page.setViewportSize({ width: 320, height: 900 });
  const bad = [];
  for (const id of STORIES) {
    await open(`atoms-radio--${id}`);
    await page.waitForTimeout(100);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over > 0) bad.push(`${id}: ${over}px sideways`);
  }
  check(`every Radio story (${STORIES.length}) fits a 320 px viewport with no sideways scroll`, bad.length === 0, bad.join(' | '));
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

// ---- 11. axe with real contrast on every Radio story, both themes -----------------------------------------------------------------
for (const theme of ['light', 'dark']) {
  const bad = [];
  for (const id of STORIES) {
    await open(`atoms-radio--${id}`, theme);
    const res = await analyze('#storybook-root');
    for (const v of res.violations) bad.push(`${id}: ${v.id} (${v.nodes.length})`);
  }
  check(`axe: zero violations on every Radio story (${STORIES.length}) · ${theme}`, bad.length === 0, bad.slice(0, 4).join(' | '));
}

// The one tab stop of an unchecked set (ruled 2026-11-09, radio-qa-17 and -21), walked with real keys: Shift+Tab into it lands on the last
// enabled radio, ONE more Shift+Tab leaves it, and Tab from before returns to the radio that was visited, as a native set does.
await fixture('<ds-radio id="s1" name="sp" label="One" value="1"></ds-radio><ds-radio id="s2" name="sp" label="Two" value="2"></ds-radio><ds-radio id="s3" name="sp" label="Three" value="3"></ds-radio><ds-radio id="s4" name="sp" label="Four" value="4" disabled></ds-radio><button id="after">after</button>');
await page.focus('#before');
await page.keyboard.press('Tab');
const forwards = await focusedId();
await fixture('<ds-radio id="s1" name="sp" label="One" value="1"></ds-radio><ds-radio id="s2" name="sp" label="Two" value="2"></ds-radio><ds-radio id="s3" name="sp" label="Three" value="3"></ds-radio><ds-radio id="s4" name="sp" label="Four" value="4" disabled></ds-radio><button id="after">after</button>');
await page.focus('#after');
await page.keyboard.press('Shift+Tab');
const backwardsIn = await focusedId();
await page.keyboard.press('Shift+Tab');
const backwardsOut = await focusedId();
await page.keyboard.press('Tab');
const tabBack = await focusedId();
check('Tab into an unchecked set lands on the first; Shift+Tab from after it on the last enabled, one more Shift+Tab leaves it, and Tab returns to the visited one', forwards === 's1' && backwardsIn === 's3' && backwardsOut === 'before' && tabBack === 's3', `${forwards} ${backwardsIn} ${backwardsOut} ${tabBack}`);
// a set whose first radio is not rendered is entered at the first rendered one (and at the last rendered one going backwards)
await fixture('<ds-radio id="h1" name="hp" label="One" value="1" style="display: none"></ds-radio><ds-radio id="h2" name="hp" label="Two" value="2"></ds-radio><ds-radio id="h3" name="hp" label="Three" value="3"></ds-radio><button id="after">after</button>');
await page.focus('#before');
await page.keyboard.press('Tab');
const hiddenFirst = await focusedId();
await fixture('<ds-radio id="h1" name="hp" label="One" value="1" style="display: none"></ds-radio><ds-radio id="h2" name="hp" label="Two" value="2"></ds-radio><ds-radio id="h3" name="hp" label="Three" value="3"></ds-radio><button id="after">after</button>');
await page.focus('#after');
await page.keyboard.press('Shift+Tab');
const hiddenBack = await focusedId();
// and a [hidden] radio is not displayed
const hiddenAttr = await page.evaluate(() => { const r = document.getElementById('h3'); r.hidden = true; const d = getComputedStyle(r).display; r.hidden = false; return d; });
check('a set whose first radio is not rendered is entered at the first rendered one, and a hidden attribute hides a radio (radio-qa-21, -24)', hiddenFirst === 'h2' && hiddenBack === 'h3' && hiddenAttr === 'none', `${hiddenFirst} ${hiddenBack} ${hiddenAttr}`);

check('no console or page errors during the whole run', consoleErrors.length === 0, consoleErrors.slice(0, 2).join(' | '));

await browser.close();
const failures = results.filter((r) => !r.ok);
console.log(`\nradio browser: ${results.length - failures.length}/${results.length} passed`);
if (failures.length) process.exit(1);
