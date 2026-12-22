#!/usr/bin/env node
// Real-browser battery for <ds-alert> against the built Storybook (storybook-static, served on STORYBOOK_URL). Same reason as
// verify-checkbox-browser.mjs: the unit suite runs in happy-dom, which has no layout engine, no focus model and no accessibility tree.
//
// Covers (alert.ac.md, the criteria the unit suite cannot see): computed colours = component tokens for the fill, the border, the
// icon, the title, the message and the close button in every tone, in both modes; the padding, gaps, corners, border, icon and close
// boxes from tokens; the title and actions rows taking no room when empty; the icon centred on the first line; real Tab order (actions,
// then the close button); dismissal by click, Enter and Space with the event, cancelling it, and where focus goes afterwards (next,
// previous, region, left alone, never <body>); that inserting an alert never moves focus and nothing dismisses it by itself; the live
// roles in the accessibility tree; the close button's name, 24 px box, 44 px hit area below 1280 and F13a focus ring; forced colours;
// reduced motion; 320 px wrapping of long content and of the actions; 320 px reflow of every story; axe with real contrast in both themes.
//
// Story ids come from storybook-static/index.json, so a new Alert story is covered without editing this file.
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
const PREFIX = 'molecules-alert--';
const STORIES = Object.values(entries)
  .filter((e) => e.type === 'story' && e.id.startsWith(PREFIX))
  .map((e) => e.id.slice(PREFIX.length));
if (STORIES.length === 0) {
  console.error(`verify-alert-browser: no ${PREFIX}* stories in storybook-static/index.json — was Storybook built?`);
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
  await page.waitForSelector('ds-alert, ds-button');
  await page.evaluate(async (t) => {
    document.documentElement.setAttribute('data-theme', t);
    await Promise.all([...document.querySelectorAll('ds-alert,ds-button')].map((s) => s.updateComplete));
  }, theme);
};
const upd = () => page.evaluate(() => Promise.all([...document.querySelectorAll('ds-alert,ds-button')].map((s) => s.updateComplete)));
/** A blank page in the theme with one fixture set up by `html`, ready for measuring. */
const fixture = async (html, theme = 'light', width = 1400, boxWidth = 480) => {
  await page.setViewportSize({ width, height: 900 });
  await open(`${PREFIX}playground`, theme);
  await page.evaluate(([html, boxWidth]) => {
    document.body.innerHTML = `<div id="fx" style="padding: 24px; width: ${boxWidth}px;"><button id="before">before</button>${html}<button id="after">after</button></div>`;
  }, [html, boxWidth]);
  await upd();
  await page.waitForTimeout(50);
};
// Focus the close button itself rather than counting Tab presses from #before, so the setup does not depend on how many stops the actions render.
const focusClose = () => page.evaluate(() => document.getElementById('al').shadowRoot.querySelector('.close').focus());
const focusName = () =>
  page.evaluate(() => {
    const a = document.activeElement;
    if (!a) return 'none';
    if (a.localName === 'ds-alert') return 'alert:' + (a.shadowRoot.activeElement?.className ?? '');
    return a.id || a.localName;
  });

const TONES = ['neutral', 'info', 'success', 'warning', 'danger'];
const GLYPH = { neutral: 'info', info: 'info', success: 'check-circle', warning: 'alert-triangle', danger: 'alert-circle' };
const BTNS = '<ds-button id="act1" slot="actions" size="sm" variant="outline">Try again</ds-button><ds-button id="act2" slot="actions" size="sm" variant="ghost">View details</ds-button>';
const FULL = (attrs = '') => `<ds-alert id="al" ${attrs}><span slot="title">Payment failed</span>Your bank declined the card. Try another payment method.${BTNS}</ds-alert>`;

// ---- 1. computed colours = tokens, every tone, both modes ----------------------------------------------------------------------
for (const theme of ['light', 'dark']) {
  await fixture(TONES.map((tone) => `<ds-alert id="${tone}" tone="${tone}" dismissible><span slot="title">T</span>Message</ds-alert>`).join(''), theme);
  const out = await page.evaluate((tones) => {
    const probe = document.createElement('div');
    document.body.appendChild(probe);
    const toRgb = (c) => { probe.style.color = c; return getComputedStyle(probe).color; };
    const root = getComputedStyle(document.documentElement);
    const tok = (n) => toRgb(root.getPropertyValue(`--ds-alert-${n}`).trim());
    const res = {};
    for (const tone of tones) {
      const sr = document.getElementById(tone).shadowRoot;
      const r = getComputedStyle(sr.querySelector('.root'));
      res[`${tone} background`] = [r.backgroundColor, tok(`background-${tone}`)];
      res[`${tone} border`] = [r.borderTopColor, tok(`border-${tone}`)];
      res[`${tone} icon`] = [getComputedStyle(sr.querySelector('.icon ds-icon').shadowRoot.querySelector('svg')).color, tok(`icon-${tone}`)];
      res[`${tone} title`] = [getComputedStyle(sr.querySelector('.title')).color, tok('title-foreground')];
      res[`${tone} message`] = [getComputedStyle(sr.querySelector('.body')).color, tok('body-foreground')];
      res[`${tone} close`] = [getComputedStyle(sr.querySelector('.close')).color, tok('close-foreground')];
    }
    return res;
  }, TONES);
  for (const [k, [got, want]] of Object.entries(out)) check(`${theme}: ${k} resolves to its token`, got === want, `${got} vs ${want}`);
}

// ---- 2. geometry from tokens ------------------------------------------------------------------------------------------------------------
await fixture(FULL('tone="info" dismissible'));
const geo = await page.evaluate(() => {
  const sr = document.getElementById('al').shadowRoot;
  const R = (el) => el.getBoundingClientRect();
  const root = sr.querySelector('.root'); const rs = getComputedStyle(root); const rr = R(root);
  const icon = sr.querySelector('.icon'); const content = sr.querySelector('.content'); const close = sr.querySelector('.close');
  const title = sr.querySelector('.title'); const body = sr.querySelector('.body'); const actions = sr.querySelector('.actions');
  const act1 = document.getElementById('act1').getBoundingClientRect();
  const cs = (el) => getComputedStyle(el);
  return {
    padL: rs.paddingLeft, padR: rs.paddingRight, padT: rs.paddingTop, padB: rs.paddingBottom, radius: rs.borderTopLeftRadius, border: rs.borderTopWidth,
    w: Math.round(rr.width),
    iconW: Math.round(R(icon).width), iconH: Math.round(R(icon).height), iconSvg: Math.round(R(sr.querySelector('.icon ds-icon')).width),
    gapIconContent: Math.round(R(content).left - R(icon).right), gapContentClose: Math.round(R(close).left - R(content).right),
    closeW: Math.round(R(close).width), closeH: Math.round(R(close).height), closeIcon: Math.round(R(close.querySelector('ds-icon')).width), closeRadius: cs(close).borderTopLeftRadius,
    contentGap: cs(content).rowGap, titleToBody: Math.round(R(body).top - R(title).bottom),
    actionsGap: cs(actions).columnGap, actionsPadTop: cs(actions).paddingTop,
    actionH: Math.round(act1.height),
    titleFont: cs(title).fontSize + '/' + cs(title).lineHeight + '/' + cs(title).fontWeight, bodyFont: cs(body).fontSize + '/' + cs(body).lineHeight + '/' + cs(body).fontWeight,
    closeTopFromRoot: Math.round(R(close).top - rr.top - parseFloat(rs.borderTopWidth)), iconTopFromRoot: Math.round(R(icon).top - rr.top - parseFloat(rs.borderTopWidth)),
    titleTop: Math.round(R(title).top - rr.top - parseFloat(rs.borderTopWidth)),
  };
});
const tokenPx = await page.evaluate(() => { const s = getComputedStyle(document.documentElement); const g = (n) => s.getPropertyValue(`--ds-${n}`).trim(); return { titleSize: g('typography-size-label-md'), titleLh: g('typography-line-height-label-md'), titleW: g('typography-weight-label-md'), bodySize: g('typography-size-body-sm'), bodyLh: g('typography-line-height-body-sm'), bodyW: g('typography-weight-body-sm') }; });
check('padding is 16 inline and 12 block, corners 12, border 1', geo.padL === '16px' && geo.padR === '16px' && geo.padT === '12px' && geo.padB === '12px' && geo.radius === '12px' && geo.border === '1px', JSON.stringify(geo));
check('a 480 px container gives a 480 px alert', geo.w === 480, String(geo.w));
check('the tone icon box is 20 wide and one first line tall (17, the title line, here), with a 20 px glyph centred on that line', geo.iconW === 20 && geo.iconH === 17 && geo.iconSvg === 20, `${geo.iconW}x${geo.iconH} svg ${geo.iconSvg}`);
check('the gaps between the icon, the content and the close button are 12', geo.gapIconContent === 12 && geo.gapContentClose === 12, `${geo.gapIconContent} ${geo.gapContentClose}`);
check('the close button is 24 x 24 with 6 px corners and a 16 px icon', geo.closeW === 24 && geo.closeH === 24 && geo.closeRadius === '6px' && geo.closeIcon === 16, JSON.stringify([geo.closeW, geo.closeH, geo.closeRadius, geo.closeIcon]));
check('the content gap is 4, the actions gap and top padding are 8, the actions are 32 tall', geo.contentGap === '4px' && geo.actionsGap === '8px' && geo.actionsPadTop === '8px' && geo.actionH === 32, JSON.stringify([geo.contentGap, geo.actionsGap, geo.actionsPadTop, geo.actionH]));
check('the title is label/md and the message body/sm, from tokens', geo.titleFont === `${tokenPx.titleSize}px/${tokenPx.titleLh}px/${tokenPx.titleW}` && geo.bodyFont === `${tokenPx.bodySize}px/${tokenPx.bodyLh}px/${tokenPx.bodyW}`, `${geo.titleFont} · ${geo.bodyFont} vs ${JSON.stringify(tokenPx)}`);
check('the icon, the first text line and the close button start at the top padding', geo.iconTopFromRoot === 12 && geo.titleTop === 12 && geo.closeTopFromRoot === 12, JSON.stringify([geo.iconTopFromRoot, geo.titleTop, geo.closeTopFromRoot]));

// ---- 3. the title and actions rows take no room when empty; the tone icons ---------------------------------------------------------------
await fixture('<ds-alert id="a">Message only</ds-alert><ds-alert id="b"><span slot="title">Title</span>Message</ds-alert>');
const rows = await page.evaluate(() => { const m = (id, sel) => getComputedStyle(document.getElementById(id).shadowRoot.querySelector(sel)).display; const h = (id) => Math.round(document.getElementById(id).getBoundingClientRect().height); return { aTitle: m('a', '.title'), aActions: m('a', '.actions'), bTitle: m('b', '.title'), bActions: m('b', '.actions'), ha: h('a'), hb: h('b') }; });
check('with no title and no actions both rows are display:none and the alert is just the message', rows.aTitle === 'none' && rows.aActions === 'none' && rows.bTitle !== 'none' && rows.bActions === 'none' && rows.ha < rows.hb, JSON.stringify(rows));
await fixture(TONES.map((t) => `<ds-alert id="${t}" tone="${t}">Message</ds-alert>`).join(''));
const glyphs = await page.evaluate((tones) => Object.fromEntries(tones.map((t) => [t, document.getElementById(t).shadowRoot.querySelector('.icon ds-icon').getAttribute('name')])), TONES);
check('each tone shows its own glyph', TONES.every((t) => glyphs[t] === GLYPH[t]), JSON.stringify(glyphs));

// ---- 4. Tab order, dismissal and where focus goes -------------------------------------------------------------------------------------------
await fixture(FULL('dismissible'));
await page.focus('#before');
const order = [];
for (let i = 0; i < 4; i++) { await page.keyboard.press('Tab'); order.push(await focusName()); }
check('Tab visits the first action, the second action, the close button, then leaves the alert; the alert itself is never a stop', order.join('>') === 'act1>act2>alert:close>after', order.join('>'));

for (const key of ['Enter', 'Space', 'click']) {
  await fixture(FULL('dismissible'));
  await page.evaluate(() => { window.__events = []; document.addEventListener('ds-dismiss', (e) => window.__events.push({ detail: JSON.stringify(e.detail), bubbles: e.bubbles, composed: e.composed, cancelable: e.cancelable })); });
  await page.focus('#before');
  for (let i = 0; i < 3; i++) await page.keyboard.press('Tab');
  if (key === 'click') await page.evaluate(() => document.getElementById('al').shadowRoot.querySelector('.close').click());
  else await page.keyboard.press(key === 'Space' ? ' ' : 'Enter');
  const res = await page.evaluate(() => ({ gone: !document.getElementById('al'), events: window.__events }));
  const f = await focusName();
  check(`${key} on the close button fires ds-dismiss once (empty detail, bubbles, composed, cancelable), removes the alert and puts focus on the next element`, res.gone && res.events.length === 1 && res.events[0].detail === '{}' && res.events[0].bubbles && res.events[0].composed && res.events[0].cancelable && f === 'after', JSON.stringify(res) + ' ' + f);
}

await fixture(FULL('dismissible'));
await page.evaluate(() => document.getElementById('al').addEventListener('ds-dismiss', (e) => e.preventDefault()));
await focusClose();
await page.keyboard.press('Enter');
check('a cancelled ds-dismiss keeps the alert and focus stays on the close button', (await page.evaluate(() => !!document.getElementById('al'))) && (await focusName()) === 'alert:close', await focusName());

await fixture(FULL('dismissible'));
await page.focus('#act1');
await page.evaluate(() => document.getElementById('al').shadowRoot.querySelector('.close').click());
check('dismissing while focus is on an action moves focus on to the next element too', (await page.evaluate(() => !document.getElementById('al'))) && (await focusName()) === 'after', await focusName());

await fixture(FULL('dismissible'));
await page.focus('#before');
await page.evaluate(() => document.getElementById('al').shadowRoot.querySelector('.close').click());
check('dismissing with focus elsewhere leaves focus where it was', (await page.evaluate(() => !document.getElementById('al'))) && (await focusName()) === 'before', await focusName());

await page.setViewportSize({ width: 1400, height: 900 });
await open(`${PREFIX}playground`);
await page.evaluate(() => { document.body.innerHTML = '<button id="before">before</button><div id="reg"><ds-alert id="al" dismissible>Message</ds-alert></div>'; });
await upd();
await page.focus('#before');
await page.keyboard.press('Tab');
await page.keyboard.press('Enter');
check('with nothing after it, focus goes to the previous focusable element', (await page.evaluate(() => !document.getElementById('al'))) && (await focusName()) === 'before', await focusName());

await open(`${PREFIX}playground`);
await page.evaluate(() => { document.body.innerHTML = '<section id="reg"><ds-alert id="al" dismissible>Message</ds-alert></section>'; });
await upd();
await page.evaluate(() => document.getElementById('al').shadowRoot.querySelector('.close').focus());
await page.keyboard.press('Enter');
const region = await page.evaluate(() => ({ gone: !document.getElementById('al'), active: document.activeElement?.id, tabindex: document.getElementById('reg').getAttribute('tabindex') }));
check('with nothing focusable at all, focus goes to the region (not <body>), made focusable for the moment', region.gone && region.active === 'reg' && region.tabindex === '-1', JSON.stringify(region));
await page.evaluate(() => document.getElementById('reg').blur());
check('the temporary tabindex is removed when the region loses focus', (await page.evaluate(() => !document.getElementById('reg').hasAttribute('tabindex'))), '');

// ---- 4b. the hand-off in the hard cases (alert-qa-1, -3, -4, -5, -6) ----------------------------------------------------------------------
// a consumer that cancels ds-dismiss and removes the alert itself, later, like a React commit
await fixture(FULL('dismissible'));
// The consumer's 30 ms timer ran about 100 ms late even on an idle machine (traced), so a fixed 150 ms wait raced it: the removal and the hand-off landed
// between two separate reads, which showed "alert still there" beside "focus already on the next button" (failed three times in CI).
// Wait for the removal itself, then read the alert and the focus in one step.
await page.evaluate(() => document.getElementById('al').addEventListener('ds-dismiss', (e) => { e.preventDefault(); setTimeout(() => document.getElementById('al')?.remove(), 30); }));
await focusClose();
await page.keyboard.press('Enter');
await page.waitForFunction(() => !document.getElementById('al'), null, { timeout: 5000 }).catch(() => {});
await page.waitForTimeout(50);
const late = await page.evaluate(() => ({ gone: !document.getElementById('al'), focus: document.activeElement?.id || document.activeElement?.localName }));
check('a consumer that cancels ds-dismiss and removes the alert a moment later still gets focus on the next element, not <body>', late.gone && late.focus === 'after', JSON.stringify(late));
// the same, removing it inside the listener
await fixture(FULL('dismissible'));
await page.evaluate(() => document.getElementById('al').addEventListener('ds-dismiss', (e) => { e.preventDefault(); e.target.remove(); }));
await focusClose();
await page.keyboard.press('Enter');
await page.waitForTimeout(100);
check('and when the listener removes it on the spot', (await focusName()) === 'after', await focusName());
// a cancelled dismissal that is never followed by a removal leaves focus alone, even if the alert goes much later
await fixture(FULL('dismissible'));
await page.evaluate(() => document.getElementById('al').addEventListener('ds-dismiss', (e) => e.preventDefault()));
await focusClose();
await page.keyboard.press('Enter');
await page.waitForTimeout(1200);
await page.focus('#before');
await page.evaluate(() => document.getElementById('al').remove());
await page.waitForTimeout(100);
check('a cancelled dismissal whose alert is removed after more than a second does not pull focus away', (await focusName()) === 'before', await focusName());
// the last alert in a real modal dialog, with a button after it in the page
await fixture('<button id="outside-after">outside after</button>');
await page.evaluate(() => {
  document.body.insertAdjacentHTML('beforeend', '<dialog id="dlg"><button id="inside-before">inside before</button><ds-alert id="al" dismissible>In a dialog</ds-alert></dialog>');
  document.getElementById('dlg').showModal();
});
await upd();
await page.evaluate(() => document.getElementById('al').shadowRoot.querySelector('.close').focus());
await page.keyboard.press('Enter');
await page.waitForTimeout(100);
const dlg = await page.evaluate(() => ({ active: document.activeElement?.id, open: document.getElementById('dlg').open }));
check('the last alert in an open modal dialog: focus goes to the previous control inside it (the inert button outside is skipped), not <body>', dlg.open && dlg.active === 'inside-before', JSON.stringify(dlg));
await page.evaluate(() => document.getElementById('dlg')?.close());
// stacked dismissible alerts: the second Dismiss is the next stop
await fixture('<ds-alert id="a1" dismissible>One</ds-alert><ds-alert id="a2" dismissible>Two</ds-alert>');
await page.evaluate(() => document.getElementById('a1').shadowRoot.querySelector('.close').focus());
await page.keyboard.press('Enter');
await page.waitForTimeout(100);
const stacked = await page.evaluate(() => { const a = document.activeElement; return { active: a?.id, inner: a?.shadowRoot?.activeElement?.className }; });
check('dismissing the first of two stacked dismissible alerts puts focus on the second one\'s Dismiss button', stacked.active === 'a2' && stacked.inner === 'close', JSON.stringify(stacked));
// an alert alone in a shadow root
await fixture('<div id="host"></div>');
await page.evaluate(() => { const sr = document.getElementById('host').attachShadow({ mode: 'open' }); sr.innerHTML = '<ds-alert id="al" dismissible>Shadow</ds-alert>'; });
await upd();
await page.evaluate(() => document.getElementById('host').shadowRoot.getElementById('al').shadowRoot.querySelector('.close').focus());
await page.keyboard.press('Enter');
await page.waitForTimeout(100);
check('an alert alone inside a shadow root hands focus to the button that follows its host', (await focusName()) === 'after', await focusName());
// a heading in the title slot looks like a span
await fixture('<ds-alert id="s"><span slot="title">Payment failed</span>Message</ds-alert><ds-alert id="h"><h3 slot="title">Payment failed</h3>Message</ds-alert>');
const heights = await page.evaluate(() => ['s', 'h'].map((id) => Math.round(document.getElementById(id).getBoundingClientRect().height)));
check('an <h3> in the title slot makes the same alert height as a <span> (no browser margins or font size)', heights[0] === heights[1], heights.join(' vs '));

// ---- 5. never takes focus, never goes away by itself ------------------------------------------------------------------------------------
await fixture('');
await page.focus('#before');
await page.evaluate(() => { const el = document.createElement('ds-alert'); el.id = 'late'; el.setAttribute('live', 'polite'); el.setAttribute('dismissible', ''); el.innerHTML = '<span slot="title">Saved</span>Done.'; document.getElementById('fx').insertBefore(el, document.getElementById('after')); });
await upd();
await page.waitForTimeout(1500);
check('an inserted alert does not take focus and is still there 1.5 s later', (await focusName()) === 'before' && (await page.evaluate(() => !!document.getElementById('late'))), await focusName());

// ---- 6. live roles in the accessibility tree --------------------------------------------------------------------------------------------------
const roles = {};
for (const live of ['none', 'polite', 'assertive']) {
  await fixture(`<ds-alert id="al" live="${live}"><span slot="title">Payment failed</span>Your bank declined the card.</ds-alert>`);
  const tree = await readTree(cdp);
  roles[live] = tree.filter((n) => !n.ignored && (n.role === 'status' || n.role === 'alert')).map((n) => n.role);
}
check('live none has no status or alert role, polite is status, assertive is alert', roles.none.length === 0 && roles.polite.join() === 'status' && roles.assertive.join() === 'alert', JSON.stringify(roles));

// ---- 7. the close button: name, role, 24 px box, 44 px hit area below 1280, focus ring ---------------------------------------------------------
await fixture(FULL('dismissible'));
const tree = await readTree(cdp);
const named = tree.filter((n) => !n.ignored && n.name !== '' && n.role === 'button').map((n) => n.name);
check('the buttons in the tree are before, the two actions, Dismiss and after', [...named].sort().join('|') === ['before', 'Try again', 'View details', 'Dismiss', 'after'].sort().join('|'), named.join('|'));
const hit = async (width) => {
  await fixture(FULL('dismissible'), 'light', width);
  return page.evaluate(() => {
    const sr = document.getElementById('al').shadowRoot; const close = sr.querySelector('.close'); const r = close.getBoundingClientRect();
    const at = (dx, dy) => sr.elementFromPoint(r.left + r.width / 2 + dx, r.top + r.height / 2 + dy)?.closest('.close') === close;
    return { w: Math.round(r.width), within10: at(-21, 0) && at(21, 0) && at(0, -21) && at(0, 21), outside: at(-24, 0) };
  });
};
const narrow = await hit(800); const wide = await hit(1400);
check('below 1280 the close button is 24 x 24 with a 44 x 44 hit area; at 1280 and up the extender is gone', narrow.w === 24 && narrow.within10 && !narrow.outside && !wide.within10, JSON.stringify({ narrow, wide }));
await fixture(FULL('dismissible'));
await page.focus('#before');
for (let i = 0; i < 3; i++) await page.keyboard.press('Tab');
const ring = await page.evaluate(() => {
  const sr = document.getElementById('al').shadowRoot; const close = sr.querySelector('.close'); const s = getComputedStyle(close); const rr = sr.querySelector('.root').getBoundingClientRect(); const r = close.getBoundingClientRect();
  const off = parseFloat(s.outlineOffset); const w = parseFloat(s.outlineWidth);
  const want = getComputedStyle(document.documentElement).getPropertyValue('--ds-color-action-primary-focus').trim();
  const probe = document.createElement('div'); probe.style.color = want; document.body.appendChild(probe);
  return { style: s.outlineStyle, w, off, colour: s.outlineColor === getComputedStyle(probe).color, clear: r.top - off - w >= rr.top && r.right + off + w <= rr.right && r.bottom + off + w <= rr.bottom };
});
check('keyboard focus on the close button draws the F13a ring: 3 px solid, 3 px out, in color/action/primary/focus, clear of the alert edge', ring.style === 'solid' && ring.w === 3 && ring.off === 3 && ring.colour && ring.clear, JSON.stringify(ring));

// ---- 8. forced colours and reduced motion -------------------------------------------------------------------------------------------------------
await fixture(FULL('dismissible tone="danger"'));
await page.emulateMedia({ forcedColors: 'active' });
await page.waitForTimeout(100);
const forced = await page.evaluate(() => { const sr = document.getElementById('al').shadowRoot; const r = getComputedStyle(sr.querySelector('.root')); const c = getComputedStyle(sr.querySelector('.close')); return { root: [r.borderTopWidth, r.borderTopStyle], rootText: r.color === r.borderTopColor, close: [c.borderTopWidth, c.borderTopStyle] }; });
await page.emulateMedia({ forcedColors: 'none' });
check('in forced colours the alert keeps a 1 px solid border in its text colour, and the close button a 1 px border', forced.root.join() === '1px,solid' && forced.rootText && forced.close.join() === '1px,solid', JSON.stringify(forced));
await fixture(FULL('dismissible'));
const motionOn = await page.evaluate(() => { const c = document.getElementById('al').shadowRoot.querySelector('.close'); const s = getComputedStyle(c); const a = getComputedStyle(document.getElementById('al').shadowRoot.querySelector('.root')); return { close: s.transitionDuration, prop: s.transitionProperty, anim: a.animationName, rootT: a.transitionDuration }; });
await page.emulateMedia({ reducedMotion: 'reduce' });
await page.waitForTimeout(100);
const motionOff = await page.evaluate(() => getComputedStyle(document.getElementById('al').shadowRoot.querySelector('.close')).transitionDuration);
await page.emulateMedia({ reducedMotion: 'no-preference' });
check('only the close button transitions (background colour), nothing animates, and under reduced motion that is 0', motionOn.prop === 'background-color' && motionOn.close !== '0s' && motionOn.anim === 'none' && /^0s/.test(motionOn.rootT) && /^0s/.test(motionOff), JSON.stringify({ motionOn, motionOff }));

// ---- 9. long content wraps in a 280 px column, the actions wrap too -------------------------------------------------------------------------
await page.setViewportSize({ width: 320, height: 900 });
await open(`${PREFIX}long-content`);
await page.waitForTimeout(100);
const long = await page.evaluate(() => {
  const al = document.querySelector('ds-alert'); const sr = al.shadowRoot; const R = (el) => el.getBoundingClientRect();
  const a1 = R(document.querySelector('ds-button[slot="actions"]')); const a2 = R(document.querySelectorAll('ds-button[slot="actions"]')[1]);
  const content = R(sr.querySelector('.content')); const body = R(sr.querySelector('.body')); const root = R(sr.querySelector('.root')); const icon = R(sr.querySelector('.icon'));
  return { over: document.documentElement.scrollWidth - document.documentElement.clientWidth, rootW: Math.round(root.width), bodyInside: body.right <= content.right + 0.5 && body.right <= root.right, lines: Math.round(R(sr.querySelector('.title')).height / 20), wrapped: a2.top > a1.bottom - 1, actionsInside: a2.right <= root.right && a1.right <= root.right, iconTop: Math.round(icon.top - root.top - 1), iconH: Math.round(icon.height) };
});
check('long content: no sideways scroll, the text stays inside the content column, the title wraps, the actions wrap, and the icon stays on the first line', long.over <= 0 && long.rootW > 200 && long.rootW <= 280 && long.bodyInside && long.lines >= 2 && long.wrapped && long.actionsInside && long.iconTop === 12 && long.iconH === 17, JSON.stringify(long));
await page.setViewportSize({ width: 1400, height: 900 });

// ---- 10. the Announced story: the alert appears with a status role, focus stays on the button -------------------------------------------------------
await open(`${PREFIX}announced`);
await page.focus('ds-button');
await page.keyboard.press('Enter');
await page.waitForSelector('ds-alert');
const ann = await page.evaluate(() => ({ role: document.querySelector('ds-alert').shadowRoot.querySelector('.root').getAttribute('role'), active: document.activeElement.localName }));
check('Announced story: saving inserts a role=status alert and focus stays on the Save button', ann.role === 'status' && ann.active === 'ds-button', JSON.stringify(ann));

// ---- 11. every story fits 320 px --------------------------------------------------------------------------------------------------------------------------
{
  await page.setViewportSize({ width: 320, height: 900 });
  const bad = [];
  for (const id of STORIES) {
    await open(`${PREFIX}${id}`);
    await page.waitForTimeout(100);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over > 0) bad.push(`${id}: ${over}px sideways`);
  }
  check(`every Alert story (${STORIES.length}) fits a 320 px viewport with no sideways scroll`, bad.length === 0, bad.join(' | '));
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

// ---- 12. axe with real contrast on every Alert story, both themes -----------------------------------------------------------------------------------
for (const theme of ['light', 'dark']) {
  const bad = [];
  for (const id of STORIES) {
    await open(`${PREFIX}${id}`, theme);
    const res = await analyze('#storybook-root');
    for (const v of res.violations) bad.push(`${id}: ${v.id} (${v.nodes.length})`);
  }
  check(`axe: zero violations on every Alert story (${STORIES.length}) · ${theme}`, bad.length === 0, bad.slice(0, 4).join(' | '));
}

check('no console or page errors during the whole run', consoleErrors.length === 0, consoleErrors.slice(0, 2).join(' | '));

await browser.close();
const failures = results.filter((r) => !r.ok);
console.log(`\nalert browser: ${results.length - failures.length}/${results.length} passed`);
if (failures.length) process.exit(1);
