#!/usr/bin/env node
// Real-browser battery for <ds-checkbox> and the ds-field group mode against the built Storybook (storybook-static, served
// on STORYBOOK_URL). Same reason as verify-input-browser.mjs: the unit suite runs in happy-dom, which has no layout engine, no
// `:hover` / `:focus-visible` / `@media`, no real keys and no accessibility tree.
//
// Covers (checkbox.ac.md and field.ac.md, the criteria the unit suite cannot see): computed colours = component tokens for
// the box, the label and the description in unchecked, checked, mixed, disabled and error, in both modes, real hover, the box
// and row geometry from tokens at both sizes, the F13a ring on keyboard focus and none on a mouse click, real keys (Space
// toggles, Enter does not, the event count and detail), a mixed box checking on activation, disabled keeping focus and
// ignoring keys (R8), form participation (name=value, reset, required blocks the submit), the hit area (a click on the label,
// the 44 extender below 1280 px and not above), 24 by 24 for a label-less box, a ds-field group (fieldset named by its legend,
// one message described on the fieldset, at least one for required, the error and focus after a failed submit, cleared by
// checking one), the full accessibility tree (one named checkbox per box, no second node), reduced motion, 320 px reflow of
// every story, and axe with real contrast on every Checkbox story in both themes.
//
// Story ids come from storybook-static/index.json, so a new Checkbox story is covered without editing this file.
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
  .filter((e) => e.type === 'story' && e.id.startsWith('atoms-checkbox--'))
  .map((e) => e.id.slice('atoms-checkbox--'.length));
if (STORIES.length === 0) {
  console.error('verify-checkbox-browser: no atoms-checkbox--* stories in storybook-static/index.json — was Storybook built?');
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
  await page.waitForSelector('ds-checkbox');
  await page.evaluate(async (t) => {
    document.documentElement.setAttribute('data-theme', t);
    await Promise.all([...document.querySelectorAll('ds-checkbox')].map((s) => s.updateComplete));
  }, theme);
};
const upd = () => page.evaluate(() => Promise.all([...document.querySelectorAll('ds-checkbox,ds-field')].map((s) => s.updateComplete)));
/** A blank page in the theme with one fixture set up by `html`, ready for measuring. */
const fixture = async (html, theme = 'light', width = 1400, boxWidth = 320) => {
  await page.setViewportSize({ width, height: 900 });
  await open('atoms-checkbox--playground', theme);
  await page.evaluate(([html, boxWidth]) => {
    document.body.innerHTML = `<div id="fx" style="padding: 24px; width: ${boxWidth}px;"><button id="before">before</button>${html}</div>`;
  }, [html, boxWidth]);
  await upd();
};

// ---- 1. computed colours = tokens, every state, both modes -----------------------------------------------------------
for (const theme of ['light', 'dark']) {
  await fixture(
    `<ds-checkbox id="u" label="Unchecked" description="Note"></ds-checkbox>
     <ds-checkbox id="c" label="Checked" description="Note" checked></ds-checkbox>
     <ds-checkbox id="m" label="Mixed" indeterminate></ds-checkbox>
     <ds-checkbox id="e" label="Error" invalid></ds-checkbox>
     <ds-checkbox id="ec" label="Error checked" invalid checked></ds-checkbox>
     <ds-checkbox id="d" label="Disabled" description="Note" disabled></ds-checkbox>
     <ds-checkbox id="dc" label="Disabled checked" disabled checked></ds-checkbox>`,
    theme,
  );
  const out = await page.evaluate(() => {
    const probe = document.createElement('div');
    document.body.appendChild(probe);
    const toRgb = (c) => { probe.style.color = c; return getComputedStyle(probe).color; };
    const root = getComputedStyle(document.documentElement);
    const tok = (n) => toRgb(root.getPropertyValue(`--ds-checkbox-${n}`).trim());
    const box = (id) => getComputedStyle(document.getElementById(id).shadowRoot.querySelector('.box'));
    const part = (id, sel) => getComputedStyle(document.getElementById(id).shadowRoot.querySelector(sel));
    const mark = (id) => getComputedStyle(document.getElementById(id).shadowRoot.querySelector('.mark')).getPropertyValue('--ds-icon-foreground-default');
    return {
      uBg: [box('u').backgroundColor, tok('background-unchecked')], uBd: [box('u').borderTopColor, tok('border-default')],
      uLabel: [part('u', '.label').color, tok('label-foreground')], uDesc: [part('u', '.description').color, tok('description-foreground')],
      cBg: [box('c').backgroundColor, tok('background-checked')], cBd: [box('c').borderTopColor, tok('border-checked')],
      mBg: [box('m').backgroundColor, tok('background-checked')], mBd: [box('m').borderTopColor, tok('border-checked')],
      eBd: [box('e').borderTopColor, tok('border-error')], eBg: [box('e').backgroundColor, tok('background-unchecked')],
      ecBg: [box('ec').backgroundColor, tok('background-checked')], ecBd: [box('ec').borderTopColor, tok('border-checked')],
      dBg: [box('d').backgroundColor, tok('background-disabled')], dBd: [box('d').borderTopColor, tok('border-disabled')],
      dLabel: [part('d', '.label').color, tok('label-disabled')], dDesc: [part('d', '.description').color, tok('label-disabled')],
      dcBg: [box('dc').backgroundColor, tok('background-checked-disabled')], dcBd: [box('dc').borderTopColor, tok('border-disabled')],
      cMark: [toRgb(mark('c')), tok('mark-default')], dcMark: [toRgb(mark('dc')), tok('mark-disabled')],
    };
  });
  for (const [k, [got, want]] of Object.entries(out)) check(`${theme}: ${k} resolves to its token`, got === want, `${got} vs ${want}`);
}

// ---- 2. real hover ---------------------------------------------------------------------------------------------------------
await fixture('<ds-checkbox id="u" label="Unchecked"></ds-checkbox><ds-checkbox id="c" label="Checked" checked></ds-checkbox>');
const boxStyle = (id) => page.evaluate((id) => { const b = getComputedStyle(document.getElementById(id).shadowRoot.querySelector('.box')); return [b.backgroundColor, b.borderTopColor]; }, id);
const tokenColour = (name) => page.evaluate((name) => { const probe = document.createElement('div'); document.body.appendChild(probe); probe.style.color = getComputedStyle(document.documentElement).getPropertyValue(`--ds-checkbox-${name}`).trim(); return getComputedStyle(probe).color; }, name);
await page.hover('#u >> .label');
let [, hoverBd] = await boxStyle('u');
await page.waitForTimeout(250);
[, hoverBd] = await boxStyle('u');
check('hovering the label of an unchecked box darkens its border to checkbox/border/hover: the whole row is the hover target', hoverBd === (await tokenColour('border-hover')), hoverBd);
await page.hover('#c >> .label');
await page.waitForTimeout(250);
const [hoverBg, hoverBd2] = await boxStyle('c');
check('hovering a checked box moves its fill and border to the checked-hover tokens', hoverBg === (await tokenColour('background-checked-hover')) && hoverBd2 === (await tokenColour('border-checked-hover')), `${hoverBg} ${hoverBd2}`);

await fixture('<ds-checkbox id="e" label="Error" invalid></ds-checkbox>');
await page.hover('#e >> .label');
await page.waitForTimeout(250);
const [, errHoverBd] = await boxStyle('e');
check('hovering an invalid unchecked box keeps checkbox/border/error (checkbox-qa-1)', errHoverBd === (await tokenColour('border-error')), errHoverBd);

// checkbox-qa-5: forced colours keep the states visible.
await fixture('<ds-checkbox id="u" label="Unchecked"></ds-checkbox><ds-checkbox id="c" label="Checked" checked></ds-checkbox><ds-checkbox id="d" label="Disabled" disabled></ds-checkbox>');
await page.emulateMedia({ forcedColors: 'active' });
await page.waitForTimeout(100);
const forcedBox = await page.evaluate(() => { const get = (id) => { const b = getComputedStyle(document.getElementById(id).shadowRoot.querySelector('.box')); return { bg: b.backgroundColor, border: b.borderTopColor }; }; return { u: get('u'), c: get('c'), d: get('d') }; });
await page.emulateMedia({ forcedColors: 'none' });
check('in forced colours a checked box differs from an unchecked one and disabled differs from enabled (checkbox-qa-5)', forcedBox.c.bg !== forcedBox.u.bg && forcedBox.d.border !== forcedBox.u.border, JSON.stringify(forcedBox));

// ---- 3. geometry from tokens -------------------------------------------------------------------------------------------------
await fixture('<ds-checkbox id="md" label="Medium" description="Note"></ds-checkbox><ds-checkbox id="sm" size="sm" label="Small" description="Note"></ds-checkbox><ds-checkbox id="n" ariaLabel="x" hide-label></ds-checkbox>');
const geo = await page.evaluate(() => {
  const read = (id) => {
    const sr = document.getElementById(id).shadowRoot;
    const b = sr.querySelector('.box'); const bs = getComputedStyle(b); const br = b.getBoundingClientRect();
    const root = sr.querySelector('.root').getBoundingClientRect();
    const text = sr.querySelector('.text'); const tr = text.getBoundingClientRect();
    const label = getComputedStyle(sr.querySelector('.label')); const desc = getComputedStyle(sr.querySelector('.description'));
    return { w: Math.round(br.width), h: Math.round(br.height), radius: bs.borderTopLeftRadius, border: bs.borderTopWidth, gap: Math.round(tr.left - br.right), labelPx: label.fontSize, labelLh: label.lineHeight, descPx: desc.fontSize, rootH: Math.round(root.height) };
  };
  const rootStyle = getComputedStyle(document.documentElement);
  const n = document.getElementById('n').shadowRoot.querySelector('.root').getBoundingClientRect();
  return { md: read('md'), sm: read('sm'), radius: rootStyle.getPropertyValue('--ds-radius-indicator').trim(), noLabel: [Math.round(n.width), Math.round(n.height)] };
});
check('md: a 20 square box with radius/indicator, a 1 px border, 12 from the text, label 16/24', geo.md.w === 20 && geo.md.h === 20 && geo.md.radius === `${geo.radius}px` && geo.md.border === '1px' && geo.md.gap === 12 && geo.md.labelPx === '16px' && geo.md.labelLh === '24px', JSON.stringify(geo.md));
await fixture('<ds-checkbox id="gx" label="Label" description="Note"></ds-checkbox>');
const textGap = await page.evaluate(() => { const sr = document.getElementById('gx').shadowRoot; const l = sr.querySelector('.label').getBoundingClientRect(); const d = sr.querySelector('.description').getBoundingClientRect(); return Math.round((d.top - l.bottom) * 10) / 10; });
check('checkbox: the label and its description are 2 px apart (spacing/stack/2xs)', textGap === 2, String(textGap));
check('sm: a 16 square box, 12 from the text, label 14/20, and the description is 14/20 at both sizes', geo.sm.w === 16 && geo.sm.h === 16 && geo.sm.gap === 12 && geo.sm.labelPx === '14px' && geo.sm.labelLh === '20px' && geo.sm.descPx === '14px' && geo.md.descPx === '14px', JSON.stringify(geo.sm));
check('a label-less checkbox keeps a 24 by 24 target (SC 2.5.8)', geo.noLabel[0] >= 24 && geo.noLabel[1] >= 24, geo.noLabel.join('x'));

// ---- 4. the hit area: a click on the label toggles, the 44 extender below 1280 px ------------------------------------------
await fixture('<ds-checkbox id="a" label="Email me about orders"></ds-checkbox>');
await page.click('#a >> .label');
check('a click on the label text toggles the box', await page.evaluate(() => document.getElementById('a').checked), '');
await page.click('#a >> .box', { position: { x: 3, y: 3 } });
check('a click on the box toggles it back', !(await page.evaluate(() => document.getElementById('a').checked)), '');
for (const [width, want] of [[800, true], [1400, false]]) {
  await fixture('<ds-checkbox id="a" label="Email me about orders"></ds-checkbox>', 'light', width);
  const hit = await page.evaluate(() => {
    const r = document.getElementById('a').shadowRoot.querySelector('.root').getBoundingClientRect();
    const y = r.top - 8; // 8 px above a 24 px row: inside the 44 px target only when the extender exists
    const x = r.left + 4;
    const el = document.elementFromPoint(x, y);
    return { hitHost: el?.id === 'a', rowH: Math.round(r.height) };
  });
  check(`${width < 1280 ? 'below' : 'at'} 1280 px the row ${want ? 'is' : 'is not'} extended to 44 (a click 8 px above it ${want ? 'lands' : 'does not land'} on the checkbox)`, hit.hitHost === want && hit.rowH === 24, JSON.stringify(hit));
}

// ---- 5. real keys ---------------------------------------------------------------------------------------------------------------
await fixture('<ds-checkbox id="a" label="Email me about orders" value="yes"></ds-checkbox>');
await page.evaluate(() => { window.__log = []; document.getElementById('a').addEventListener('ds-change', (e) => window.__log.push(JSON.stringify(e.detail))); });
await page.focus('#before');
await page.keyboard.press('Tab');
check('Tab from the previous control lands on the checkbox', await page.evaluate(() => document.getElementById('a').shadowRoot.activeElement?.localName === 'input'), '');
await page.keyboard.press('Enter');
let state = await page.evaluate(() => ({ checked: document.getElementById('a').checked, log: window.__log }));
check('Enter does nothing', !state.checked && state.log.length === 0, JSON.stringify(state));
await page.keyboard.press('Space');
state = await page.evaluate(() => ({ checked: document.getElementById('a').checked, log: window.__log }));
check('Space toggles it and fires ds-change once with { checked, indeterminate, value }', state.checked && state.log.length === 1 && state.log[0] === '{"checked":true,"indeterminate":false,"value":"yes"}', JSON.stringify(state));
await page.keyboard.press('Space');
state = await page.evaluate(() => ({ checked: document.getElementById('a').checked, log: window.__log.length }));
check('Space again unchecks it', !state.checked && state.log === 2, JSON.stringify(state));

// ---- 6. the focus ring: keyboard only -----------------------------------------------------------------------------------------
const ring = () => page.evaluate(() => { const s = getComputedStyle(document.getElementById('a').shadowRoot.querySelector('.box')); const root = getComputedStyle(document.documentElement); return { w: s.outlineWidth, off: s.outlineOffset, style: s.outlineStyle, colour: s.outlineColor, want: root.getPropertyValue('--ds-color-action-primary-focus').trim() }; });
const ringOn = await ring();
check('keyboard focus draws a 3 px solid ring offset by 3 px around the box', ringOn.w === '3px' && ringOn.off === '3px' && ringOn.style === 'solid', JSON.stringify(ringOn));
await page.mouse.click(5, 5);
await page.click('#a >> .label');
const ringMouse = await ring();
check('a mouse click draws no ring', ringMouse.style === 'none' || ringMouse.w === '0px', JSON.stringify(ringMouse));

// ---- 7. mixed checks on activation, disabled ignores keys ----------------------------------------------------------------------
await fixture('<ds-checkbox id="m" label="All" indeterminate></ds-checkbox><ds-checkbox id="d" label="Off" disabled></ds-checkbox>');
await page.evaluate(() => { window.__log = []; for (const id of ['m', 'd']) document.getElementById(id).addEventListener('ds-change', (e) => window.__log.push(id)); });
await page.click('#m >> .label');
state = await page.evaluate(() => { const m = document.getElementById('m'); return { checked: m.checked, indeterminate: m.indeterminate, inner: m.shadowRoot.querySelector('input').indeterminate, icon: m.shadowRoot.querySelector('.mark').getAttribute('name'), log: window.__log.length }; });
check('activating a mixed box checks it, clears indeterminate and shows the check', state.checked && !state.indeterminate && !state.inner && state.icon === 'check' && state.log === 1, JSON.stringify(state));
await page.focus('#before');
await page.keyboard.press('Tab');
await page.keyboard.press('Tab');
const onDisabled = await page.evaluate(() => document.getElementById('d').shadowRoot.activeElement?.localName === 'input');
await page.keyboard.press('Space');
await page.click('#d >> .label', { force: true });
state = await page.evaluate(() => ({ checked: document.getElementById('d').checked, aria: document.getElementById('d').shadowRoot.querySelector('input').getAttribute('aria-disabled'), native: document.getElementById('d').shadowRoot.querySelector('input').disabled, log: window.__log.length }));
check('a disabled box keeps keyboard focus, ignores Space and a click, fires no event and is aria-disabled (not native disabled) (R8)', onDisabled && !state.checked && state.aria === 'true' && !state.native && state.log === 1, JSON.stringify({ onDisabled, ...state }));

// ---- 8. forms ---------------------------------------------------------------------------------------------------------------------
await fixture(
  `<form id="f"><ds-checkbox id="n" name="news" value="yes" label="News" checked></ds-checkbox><ds-checkbox id="o" name="offers" value="yes" label="Offers"></ds-checkbox>
   <ds-checkbox id="t" name="terms" value="agreed" label="Terms" required></ds-checkbox><ds-checkbox id="x" name="off" label="Off" checked disabled></ds-checkbox>
   <button type="submit" id="go">go</button><button type="reset" id="rs">reset</button></form>`,
);
const data = () => page.evaluate(() => [...new FormData(document.getElementById('f')).entries()].map(([k, v]) => `${k}=${v}`).join('&'));
check('a checked box submits name=value; an unchecked and a disabled one submit nothing', (await data()) === 'news=yes', await data());
const invalidAtStart = await page.evaluate(() => { const t = document.getElementById('t'); return { valid: t.checkValidity(), missing: t.validity.valueMissing, msg: t.validationMessage }; });
check('a required unchecked box is value-missing with the browser message and blocks the form', !invalidAtStart.valid && invalidAtStart.missing && invalidAtStart.msg !== '' && (await page.evaluate(() => !document.getElementById('f').checkValidity())), JSON.stringify(invalidAtStart));
await page.click('#o >> .label');
await page.click('#t >> .label');
check('after checking the others the form submits all of them', (await data()) === 'news=yes&offers=yes&terms=agreed' && (await page.evaluate(() => document.getElementById('f').checkValidity())), await data());
await page.click('#rs');
await upd();
check('reset goes back to the attributes as written (news checked, the others not)', (await data()) === 'news=yes', await data());

// ---- 9. a group in a ds-field --------------------------------------------------------------------------------------------------
const GROUP = `<form id="f"><ds-field id="g" group required label="Notify me about" message="Pick at least one."><ds-checkbox name="topics" value="orders" label="Orders"></ds-checkbox><ds-checkbox name="topics" value="offers" label="Offers"></ds-checkbox><ds-checkbox name="topics" value="news" label="Product news"></ds-checkbox></ds-field><button type="submit" id="go">go</button></form>`;
await fixture(GROUP);
await page.evaluate(() => document.getElementById('f').addEventListener('submit', (e) => { e.preventDefault(); window.__submitted = true; }));
const grp = await page.evaluate(() => {
  const sr = document.getElementById('g').shadowRoot; const fs = sr.querySelector('fieldset'); const legend = fs.querySelector('legend');
  const boxes = [...document.querySelectorAll('ds-checkbox')];
  return { tag: fs.tagName, legend: legend.textContent.replace(/\s+/g, ' ').trim(), describedBy: sr.getElementById(fs.getAttribute('aria-describedby'))?.textContent.trim(), border: getComputedStyle(fs).borderTopWidth, padding: getComputedStyle(fs).paddingTop, stacked: boxes.map((b) => Math.round(b.getBoundingClientRect().top)), noAria: boxes.every((b) => !b.ariaLabel && !b.ariaDescription), inField: boxes.every((b) => b.hasAttribute('in-field')) };
});
check('a group is a fieldset named by its legend, with one message described on the fieldset, no browser box, and no option named from the field', grp.tag === 'FIELDSET' && grp.legend.startsWith('Notify me about') && grp.describedBy === 'Pick at least one.' && grp.border === '0px' && grp.padding === '0px' && grp.noAria && grp.inField, JSON.stringify(grp));
check('the options stack one under the other', grp.stacked[0] < grp.stacked[1] && grp.stacked[1] < grp.stacked[2], grp.stacked.join(','));
let tree = await readTree(cdp);
const problems = singleAnnouncementProblems(tree, 5); // the three boxes and the two buttons of the fixture
const groupNode = tree.find((n) => n.role === 'group' && n.name.startsWith('Notify me about'));
check('the accessibility tree: a group named by the legend, described by the message, three named checkboxes, no second node', !!groupNode && groupNode.desc.includes('Pick at least one.') && problems.length === 0, `${problems.join('; ')} ${summarise(tree)}`);
await page.click('#go');
await page.waitForTimeout(300);
const failed = await page.evaluate(() => { const sr = document.getElementById('g').shadowRoot; const boxes = [...document.querySelectorAll('ds-checkbox')]; return { submitted: !!window.__submitted, invalid: document.getElementById('g').invalid, message: sr.querySelector('.message-text')?.textContent, icon: !!sr.querySelector('.message ds-icon'), marked: boxes.every((b) => b.hasAttribute('invalid')), focused: document.activeElement === boxes[0], popup: false }; });
check('a failed submit blocks, puts the group into Error with "Choose at least one", marks every option, and focuses the first', !failed.submitted && failed.invalid && failed.message === 'Choose at least one' && failed.icon && failed.marked && failed.focused, JSON.stringify(failed));
await page.click('ds-checkbox:nth-of-type(2) >> .label');
await page.waitForTimeout(100);
const cleared = await page.evaluate(() => ({ invalid: document.getElementById('g').invalid, message: document.getElementById('g').shadowRoot.querySelector('.message-text')?.textContent, valid: document.getElementById('f').checkValidity() }));
check('checking one clears the error and the message goes back to the helper text', !cleared.invalid && cleared.message === 'Pick at least one.' && cleared.valid, JSON.stringify(cleared));
await page.click('#go');
await page.waitForTimeout(100);
check('with one checked the form submits', await page.evaluate(() => !!window.__submitted), '');

// field-qa-29: a required group whose first checkbox is disabled must still block an empty submit.
await fixture(`<form id="f"><ds-field id="g" group required label="Notify me about" message="Pick at least one."><ds-checkbox name="t" value="a" label="Orders" disabled></ds-checkbox><ds-checkbox name="t" value="b" label="Offers"></ds-checkbox></ds-field><button type="submit" id="go">go</button></form>`);
await page.evaluate(() => document.getElementById('f').addEventListener('submit', (e) => { e.preventDefault(); window.__submitted = true; }));
await page.click('#go');
await page.waitForTimeout(300);
const disabledFirst = await page.evaluate(() => ({ submitted: !!window.__submitted, invalid: document.getElementById('g').invalid, message: document.getElementById('g').shadowRoot.querySelector('.message-text')?.textContent }));
check('a required group whose first checkbox is disabled still blocks an empty submit and shows "Choose at least one" (field-qa-29)', !disabledFirst.submitted && disabledFirst.invalid && disabledFirst.message === 'Choose at least one', JSON.stringify(disabledFirst));

// ---- 10. the accessibility tree of a single box -----------------------------------------------------------------------------------
for (const [label, html, expectedName] of [
  ['labelled', '<ds-checkbox label="Email me about orders" description="Shipping updates."></ds-checkbox>', 'Email me about orders'],
  ['hidden label', '<ds-checkbox hide-label id="h"></ds-checkbox>', 'Select row'],
  ['mixed', '<ds-checkbox label="All" indeterminate></ds-checkbox>', 'All'],
]) {
  await fixture(html);
  if (label === 'hidden label') await page.evaluate(() => { document.getElementById('h').ariaLabel = 'Select row'; });
  await upd();
  tree = await readTree(cdp);
  const box = tree.find((n) => n.role === 'checkbox');
  const pr = singleAnnouncementProblems(tree, 2);
  check(`tree · ${label}: one checkbox named "${expectedName}", and nothing else named like it`, !!box && box.name === expectedName && pr.filter((p) => !/focusable named nodes/.test(p)).length === 0, `${box?.name} ${summarise(tree)}`);
}

// switch-qa-1: aria-label given as an attribute leaves no named host node.
await fixture('<ds-checkbox hide-label aria-label="Select row 3" aria-description="Row 3 of 20"></ds-checkbox>');
const attrTreeC = await readTree(cdp);
const attrProblemsC = singleAnnouncementProblems(attrTreeC, 2);
const attrBox = attrTreeC.find((n) => n.role === 'checkbox');
check('aria-label and aria-description as attributes name the checkbox once: no named generic node above it', attrProblemsC.filter((p) => !/focusable named nodes/.test(p)).length === 0 && attrBox?.name === 'Select row 3' && attrBox?.desc === 'Row 3 of 20', `${attrProblemsC.join('; ')} ${summarise(attrTreeC)}`);

// ---- 11. reduced motion ---------------------------------------------------------------------------------------------------------------
await fixture('<ds-checkbox id="a" label="Email me"></ds-checkbox>');
const dur = () => page.evaluate(() => getComputedStyle(document.getElementById('a').shadowRoot.querySelector('.box')).transitionDuration);
const normal = await dur();
await page.emulateMedia({ reducedMotion: 'reduce' });
await page.waitForTimeout(50);
const reduced = await dur();
await page.emulateMedia({ reducedMotion: 'no-preference' });
check('the box transition is 0.12 s normally and 0 s under prefers-reduced-motion', normal === '0.12s' && /^0s$/.test(reduced), `${normal} → ${reduced}`);

// ---- 12. every story fits 320 px ------------------------------------------------------------------------------------------------------
{
  await page.setViewportSize({ width: 320, height: 900 });
  const bad = [];
  for (const id of STORIES) {
    await open(`atoms-checkbox--${id}`);
    await page.waitForTimeout(100);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over > 0) bad.push(`${id}: ${over}px sideways`);
  }
  check(`every Checkbox story (${STORIES.length}) fits a 320 px viewport with no sideways scroll`, bad.length === 0, bad.join(' | '));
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

// ---- 13. axe with real contrast on every Checkbox story, both themes -----------------------------------------------------------------
for (const theme of ['light', 'dark']) {
  const bad = [];
  for (const id of STORIES) {
    await open(`atoms-checkbox--${id}`, theme);
    const res = await analyze('#storybook-root');
    for (const v of res.violations) bad.push(`${id}: ${v.id} (${v.nodes.length})`);
  }
  check(`axe: zero violations on every Checkbox story (${STORIES.length}) · ${theme}`, bad.length === 0, bad.slice(0, 4).join(' | '));
}

check('no console or page errors during the whole run', consoleErrors.length === 0, consoleErrors.slice(0, 2).join(' | '));

await browser.close();
const failures = results.filter((r) => !r.ok);
console.log(`\ncheckbox browser: ${results.length - failures.length}/${results.length} passed`);
if (failures.length) process.exit(1);
