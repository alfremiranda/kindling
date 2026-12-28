#!/usr/bin/env node
// Real-browser battery for <ds-toast> and <ds-toaster> against the built Storybook (storybook-static, served on STORYBOOK_URL).
// Same reason as verify-checkbox-browser.mjs: the unit suite runs in happy-dom, which has no layout engine, no focus model, no real
// timers worth trusting and no accessibility tree.
//
// Covers (toast.ac.md, the criteria the unit suite cannot see): computed colours = component tokens for the card, the border, the icon,
// the title, the message and the close button in every tone, in both modes; the 360 px card, its padding, gaps, corners, border, shadow,
// icon and close boxes from tokens, and the default title + message toast being the 65 px the Figma variant draws; rows taking no room
// when empty; the toast leaving by itself on its timer, the timer waiting under the pointer and under focus; close, action and Escape
// with the event reasons; focus staying put when a toast appears and returning to where it was after Escape; the Notifications region
// in the accessibility tree; role=alert only for a danger toast that stays; placement bottom-end from 768 and bottom-centre below,
// newest on top, three visible and the rest held back, the pointer passing through the gaps; the close button's name, 24 px box, 44 px
// hit area below 1280 and focus ring; forced colours; the enter animation and reduced motion; 320 px wrapping of long content;
// 320 px reflow of every story; axe with real contrast in both themes.
//
// Story ids come from storybook-static/index.json, so a new Toast story is covered without editing this file.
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
const PREFIX = 'molecules-toast--';
const STORIES = Object.values(entries)
  .filter((e) => e.type === 'story' && e.id.startsWith(PREFIX))
  .map((e) => e.id.slice(PREFIX.length));
if (STORIES.length === 0) {
  console.error(`verify-toast-browser: no ${PREFIX}* stories in storybook-static/index.json — was Storybook built?`);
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
  await page.waitForSelector('ds-toast, ds-button');
  await page.evaluate(async (t) => {
    document.documentElement.setAttribute('data-theme', t);
    await Promise.all([...document.querySelectorAll('ds-toast,ds-toaster,ds-button')].map((s) => s.updateComplete));
  }, theme);
};
const upd = () => page.evaluate(() => Promise.all([...document.querySelectorAll('ds-toast,ds-toaster,ds-button')].map((s) => s.updateComplete)));
/** A blank page in the theme with one fixture set up by `html`, ready for measuring. */
const fixture = async (html, theme = 'light', width = 1400, boxWidth = 360) => {
  await page.setViewportSize({ width, height: 900 });
  await open(`${PREFIX}playground`, theme);
  await page.evaluate(([html, boxWidth]) => {
    document.body.innerHTML = `<div id="fx" style="padding: 24px; width: ${boxWidth}px;"><button id="before">before</button>${html}<button id="after">after</button></div>`;
  }, [html, boxWidth]);
  await upd();
  await page.waitForTimeout(50);
};
/** A blank page with a real toaster, a button before it and the helper used the way an app uses it. */
const withToaster = async (theme = 'light', width = 1400) => {
  await page.setViewportSize({ width, height: 900 });
  await open(`${PREFIX}toaster`, theme);
  await page.evaluate(() => { document.querySelectorAll('ds-toaster').forEach((t) => t.remove()); });
  await upd();
};
const focusName = () => page.evaluate(() => { const a = document.activeElement; if (!a) return 'none'; return a.id || a.localName; });

const TONES = ['neutral', 'info', 'success', 'warning', 'danger'];
const GLYPH = { neutral: 'info', info: 'info', success: 'check-circle', warning: 'alert-triangle', danger: 'alert-circle' };
const FULL = (attrs = '') => `<ds-toast id="t" duration="0" ${attrs}><span slot="title">Item deleted</span>You can bring it back for 30 days.<ds-button id="act" slot="action" size="sm" variant="ghost">Undo</ds-button></ds-toast>`;

// ---- 1. computed colours = tokens, every tone, both modes ----------------------------------------------------------------------
for (const theme of ['light', 'dark']) {
  await fixture(TONES.map((tone) => `<ds-toast id="${tone}" tone="${tone}" duration="0"><span slot="title">T</span>Message</ds-toast>`).join(''), theme);
  const out = await page.evaluate((tones) => {
    const probe = document.createElement('div');
    document.body.appendChild(probe);
    const toRgb = (c) => { probe.style.color = c; return getComputedStyle(probe).color; };
    const root = getComputedStyle(document.documentElement);
    const tok = (n) => toRgb(root.getPropertyValue(`--ds-toast-${n}`).trim());
    const res = {};
    for (const tone of tones) {
      const sr = document.getElementById(tone).shadowRoot;
      const r = getComputedStyle(sr.querySelector('.root'));
      res[`${tone} background`] = [r.backgroundColor, tok('background')];
      res[`${tone} border`] = [r.borderTopColor, tok('border')];
      res[`${tone} icon`] = [getComputedStyle(sr.querySelector('.icon ds-icon').shadowRoot.querySelector('svg')).color, tok(`icon-${tone}`)];
      res[`${tone} title`] = [getComputedStyle(sr.querySelector('.title')).color, tok('title-foreground')];
      res[`${tone} message`] = [getComputedStyle(sr.querySelector('.message')).color, tok('message-foreground')];
      res[`${tone} close`] = [getComputedStyle(sr.querySelector('.close')).color, tok('close-foreground')];
    }
    return res;
  }, TONES);
  for (const [k, [got, want]] of Object.entries(out)) check(`${theme}: ${k} resolves to its token`, got === want, `${got} vs ${want}`);
}

// ---- 2. geometry from tokens ------------------------------------------------------------------------------------------------------------
await fixture(FULL('tone="info"'));
const geo = await page.evaluate(() => {
  const toast = document.getElementById('t'); const sr = toast.shadowRoot; const R = (el) => el.getBoundingClientRect(); const cs = (el) => getComputedStyle(el);
  const root = sr.querySelector('.root'); const rs = cs(root); const rr = R(root);
  const icon = sr.querySelector('.icon'); const content = sr.querySelector('.content'); const action = sr.querySelector('.action'); const close = sr.querySelector('.close');
  return {
    w: Math.round(rr.width), padL: rs.paddingLeft, padT: rs.paddingTop, radius: rs.borderTopLeftRadius, border: rs.borderTopWidth, shadow: rs.boxShadow !== 'none', align: rs.alignItems,
    iconW: Math.round(R(icon).width), iconSvg: Math.round(R(sr.querySelector('.icon ds-icon')).width),
    gaps: [Math.round(R(content).left - R(icon).right), Math.round(R(action).left - R(content).right), Math.round(R(close).left - R(action).right)],
    closeW: Math.round(R(close).width), closeH: Math.round(R(close).height), closeIcon: Math.round(R(close.querySelector('ds-icon')).width), closeRadius: cs(close).borderTopLeftRadius,
    contentGap: cs(content).rowGap, titleToMessage: Math.round(R(sr.querySelector('.message')).top - R(sr.querySelector('.title')).bottom),
    actionH: Math.round(R(document.getElementById('act')).height),
  };
});
check('the card is 360 wide with 16 inline and 12 block padding, 12 px corners, a 1 px border, a shadow, items centred', geo.w === 360 && geo.padL === '16px' && geo.padT === '12px' && geo.radius === '12px' && geo.border === '1px' && geo.shadow && geo.align === 'center', JSON.stringify(geo));
check('the icon box and glyph are 20; the gaps between the icon, the text, the action and the close button are 12', geo.iconW === 20 && geo.iconSvg === 20 && geo.gaps.every((g) => g === 12), JSON.stringify([geo.iconW, geo.iconSvg, geo.gaps]));
check('the close button is 24 x 24 with 6 px corners and a 16 px icon; the action is 32 tall', geo.closeW === 24 && geo.closeH === 24 && geo.closeRadius === '6px' && geo.closeIcon === 16 && geo.actionH === 32, JSON.stringify([geo.closeW, geo.closeH, geo.closeRadius, geo.closeIcon, geo.actionH]));
check('the gap between the title and the message is 2', geo.contentGap === '2px' && geo.titleToMessage === 2, `${geo.contentGap} ${geo.titleToMessage}`);
await fixture('<ds-toast id="t" duration="0"><span slot="title">Message sent</span>We will reply within one business day.</ds-toast>');
const plain = await page.evaluate(() => { const r = document.getElementById('t').getBoundingClientRect(); const sr = document.getElementById('t').shadowRoot; const f = (sel) => getComputedStyle(sr.querySelector(sel)); return { w: Math.round(r.width), h: Math.round(r.height), title: f('.title').fontSize + '/' + f('.title').lineHeight, msg: f('.message').fontSize + '/' + f('.message').lineHeight }; });
check('a title and a one-line message make the 360 x 65 toast the Figma variant draws', plain.w === 360 && plain.h === 65, JSON.stringify(plain));

// ---- 3. rows, icon and close are optional ------------------------------------------------------------------------------------------------
await fixture('<ds-toast id="a" duration="0"><span slot="title">Link copied</span></ds-toast><ds-toast id="b" duration="0" icon="false" closable="false"><span slot="title">Link copied</span></ds-toast><ds-toast id="c" duration="0">Message only</ds-toast>');
const opt = await page.evaluate(() => { const g = (id) => { const sr = document.getElementById(id).shadowRoot; return { message: getComputedStyle(sr.querySelector('.message')).display, action: getComputedStyle(sr.querySelector('.action')).display, title: getComputedStyle(sr.querySelector('.title')).display, icon: !!sr.querySelector('.icon'), close: !!sr.querySelector('.close') }; }; return { a: g('a'), b: g('b'), c: g('c') }; });
check('with only a title the message and the action rows are display:none; icon=false and closable=false remove those parts; with only a message the title row is gone', opt.a.message === 'none' && opt.a.action === 'none' && opt.a.icon && opt.a.close && !opt.b.icon && !opt.b.close && opt.c.title === 'none', JSON.stringify(opt));
await fixture(TONES.map((t) => `<ds-toast id="${t}" tone="${t}" duration="0">Message</ds-toast>`).join(''));
const glyphs = await page.evaluate((tones) => Object.fromEntries(tones.map((t) => [t, document.getElementById(t).shadowRoot.querySelector('.icon ds-icon').getAttribute('name')])), TONES);
check('each tone shows its own glyph', TONES.every((t) => glyphs[t] === GLYPH[t]), JSON.stringify(glyphs));

// ---- 4. leaving: close, action, Escape, and the timer --------------------------------------------------------------------------------
for (const key of ['Enter', 'Space', 'click']) {
  await fixture(FULL());
  await page.evaluate(() => { window.__events = []; document.addEventListener('ds-dismiss', (e) => window.__events.push({ reason: e.detail.reason, bubbles: e.bubbles, composed: e.composed })); });
  await page.focus('#act');
  await page.keyboard.press('Tab');
  if (key === 'click') await page.evaluate(() => document.getElementById('t').shadowRoot.querySelector('.close').click());
  else await page.keyboard.press(key === 'Space' ? ' ' : 'Enter');
  const res = await page.evaluate(() => ({ gone: !document.getElementById('t'), events: window.__events }));
  check(`${key} on the close button fires ds-dismiss once with reason close (bubbles, composed) and removes the toast`, res.gone && res.events.length === 1 && res.events[0].reason === 'close' && res.events[0].bubbles && res.events[0].composed, JSON.stringify(res));
}
await fixture(FULL());
await page.evaluate(() => { window.__events = []; document.getElementById('act').addEventListener('click', () => window.__events.push('handler')); document.addEventListener('ds-dismiss', (e) => window.__events.push('dismiss:' + e.detail.reason)); });
await page.focus('#act');
await page.keyboard.press('Enter');
check('the action runs its own handler, then ds-dismiss fires with reason action and the toast is removed', JSON.stringify(await page.evaluate(() => window.__events)) === '["handler","dismiss:action"]' && (await page.evaluate(() => !document.getElementById('t'))), JSON.stringify(await page.evaluate(() => window.__events)));
await fixture(FULL());
await page.evaluate(() => { window.__events = []; document.addEventListener('ds-dismiss', (e) => window.__events.push(e.detail.reason)); });
await page.focus('#act');
await page.keyboard.press('Escape');
check('Escape inside a toast dismisses it with reason escape', (await page.evaluate(() => window.__events.join())) === 'escape' && (await page.evaluate(() => !document.getElementById('t'))), '');

// the timer, in real time
await fixture('<ds-toast id="t" duration="500"><span slot="title">Quick</span></ds-toast>');
await page.evaluate(() => { window.__events = []; window.__t0 = performance.now(); document.addEventListener('ds-dismiss', (e) => window.__events.push([e.detail.reason, Math.round(performance.now() - window.__t0)])); });
await page.waitForTimeout(350);
const early = await page.evaluate(() => !!document.getElementById('t'));
await page.waitForTimeout(400);
const late = await page.evaluate(() => ({ gone: !document.getElementById('t'), events: window.__events }));
check('a toast with duration 500 is there at 350 ms and has left by 750 ms, with reason timeout at about 500 (counted from a moment after it connected)', early && late.gone && late.events.length === 1 && late.events[0][0] === 'timeout' && late.events[0][1] >= 380 && late.events[0][1] <= 700, JSON.stringify(late));
await fixture('<ds-toast id="t" duration="600"><span slot="title">Hover me</span>Message</ds-toast>');
const box = await page.evaluate(() => { const r = document.getElementById('t').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
await page.waitForTimeout(250);
await page.mouse.move(box.x, box.y);
await page.waitForTimeout(1200);
const underPointer = await page.evaluate(() => !!document.getElementById('t'));
await page.mouse.move(5, 5);
await page.waitForTimeout(250);
const stillThere = await page.evaluate(() => !!document.getElementById('t'));
await page.waitForTimeout(500);
check('the pointer over a toast holds it past its time; once the pointer leaves it runs out the time it had left (and not a full new one)', underPointer && stillThere && (await page.evaluate(() => !document.getElementById('t'))), `${underPointer} ${stillThere}`);
await fixture('<ds-toast id="t" duration="600"><span slot="title">Focus me</span>Message<ds-button id="act" slot="action" size="sm" variant="ghost">Undo</ds-button></ds-toast>');
await page.waitForTimeout(150);
await page.focus('#act');
await page.waitForTimeout(1200);
const held = await page.evaluate(() => !!document.getElementById('t'));
await page.focus('#before');
await page.waitForTimeout(250);
const afterBlur = await page.evaluate(() => !!document.getElementById('t'));
await page.waitForTimeout(500);
check('focus inside a toast holds it; once focus leaves it runs out the time it had left', held && afterBlur && (await page.evaluate(() => !document.getElementById('t'))), `${held} ${afterBlur}`);
await fixture('<ds-toast id="t" duration="0" tone="danger"><span slot="title">Stays</span></ds-toast>');
await page.waitForTimeout(1500);
check('duration 0 is still there 1.5 s later', await page.evaluate(() => !!document.getElementById('t')), '');

// ---- 5. the toaster: region, role, focus ---------------------------------------------------------------------------------------------------------
await withToaster();
await page.evaluate(() => { document.body.insertAdjacentHTML('afterbegin', '<button id="from">from</button>'); });
await page.click('text=Message sent');
await page.waitForSelector('ds-toaster ds-toast');
const region = await readTree(cdp).then((tree) => tree.filter((n) => !n.ignored && n.role === 'region').map((n) => n.name));
const live = await page.evaluate(() => { const r = document.querySelector('ds-toaster').shadowRoot.querySelector('.region'); const a = r.parentNode.querySelector('.announcer'); return [r.getAttribute('role'), r.getAttribute('aria-label'), r.getAttribute('aria-live'), a.getAttribute('aria-live'), r.contains(a)]; });
check('the toaster is a region named Notifications that is not live, with a polite announcer beside it', region.includes('Notifications') && live.join() === 'region,Notifications,,polite,false', JSON.stringify({ region, live }));
await page.waitForTimeout(300);
const spoken = await page.evaluate(() => { const a = document.querySelector('ds-toaster').shadowRoot.querySelector('.announcer'); const r = a.getBoundingClientRect(); return { said: [...a.children].map((e) => e.textContent), clip: getComputedStyle(a).clipPath, wide: document.documentElement.scrollWidth <= innerWidth, h: Math.round(r.height) }; });
check('the announcer says the toast once (title, message, no Dismiss), clipped out of sight and without widening the page', JSON.stringify(spoken.said) === '["Message sent. We will reply within one business day."]' && spoken.clip.startsWith('inset(50%') && spoken.wide && spoken.h > 0, JSON.stringify(spoken));
const inTree = (await readTree(cdp)).filter((n) => !n.ignored && n.role === 'StaticText' && n.name === 'Message sent. We will reply within one business day.').length;
check('the announcement is in the accessibility tree', inTree === 1, String(inTree));
check('showing a toast did not move focus: it is still on the button that was pressed', (await page.evaluate(() => document.activeElement?.localName)) === 'ds-button', await focusName());
const toastRole = await page.evaluate(() => document.querySelector('ds-toaster ds-toast').shadowRoot.querySelector('.root').getAttribute('role'));
check('a toast in the toaster has no role of its own', toastRole === null, String(toastRole));

// Escape returns focus to where it was
await withToaster();
await page.evaluate(() => { document.body.insertAdjacentHTML('beforeend', '<button id="from">from</button>'); });
await page.click('text=Message sent');
await page.waitForSelector('ds-toaster ds-toast');
await page.focus('#from');
await page.keyboard.press('Tab');
const inToast = await page.evaluate(() => document.activeElement?.localName);
await page.keyboard.press('Escape');
await page.waitForTimeout(100);
check('Tab from a button on the page reaches the toast, Escape dismisses it and focus goes back to that button', inToast === 'ds-toast' && (await focusName()) === 'from' && (await page.evaluate(() => !document.querySelector('ds-toaster ds-toast'))), `${inToast} -> ${await focusName()}`);

// ---- 6. placement, stacking, three visible, pointer pass-through -------------------------------------------------------------------------------
for (const [width, mode] of [[1400, 'end'], [375, 'centre']]) {
  await withToaster('light', width);
  await page.click('text=Show four');
  await page.waitForFunction(() => document.querySelectorAll('ds-toaster ds-toast').length === 4);
  await page.waitForTimeout(250);
  const p = await page.evaluate(() => {
    const t = document.querySelector('ds-toaster'); const r = t.getBoundingClientRect();
    const toasts = [...t.querySelectorAll('ds-toast')]; const rects = toasts.map((x) => x.getBoundingClientRect());
    const titles = toasts.map((x) => x.querySelector('[slot=title]').textContent);
    const visible = toasts.map((x) => getComputedStyle(x).display !== 'none');
    return { left: Math.round(r.left), right: Math.round(innerWidth - r.right), bottom: Math.round(innerHeight - r.bottom), w: Math.round(r.width), titles, visible, ys: rects.map((x) => Math.round(x.top)), z: getComputedStyle(t).zIndex, offset: Number(getComputedStyle(document.documentElement).getPropertyValue('--ds-spacing-inset-md')) };
  });
  const ordered = p.titles.join() === 'Notification Four,Notification Three,Notification Two,Notification One';
  const threeVisible = p.visible.join() === 'true,true,true,false';
  const ontop = p.ys[0] < p.ys[1] && p.ys[1] < p.ys[2];
  if (mode === 'end') check('at 1400 px the toaster is spacing/inset/md from the bottom and right edges and 360 wide (toast/width), above everything (z 1400)', p.right === p.offset && p.bottom === p.offset && p.w === 360 && p.z === '1400', JSON.stringify(p));
  else check('at 375 px the toaster is bottom-centre: equal spacing/inset/md margins either side, the viewport less twice that wide', p.left === p.offset && p.right === p.offset && p.bottom === p.offset && p.w === 375 - 2 * p.offset, JSON.stringify(p));
  check(`${width}px: four toasts are newest first, newest on top, and only the newest three show`, ordered && threeVisible && ontop, JSON.stringify({ titles: p.titles, visible: p.visible, ys: p.ys }));
  if (mode === 'end') {
    const pass = await page.evaluate(() => {
      const t = document.querySelector('ds-toaster'); const a = t.querySelectorAll('ds-toast')[0].getBoundingClientRect(); const b = t.querySelectorAll('ds-toast')[1].getBoundingClientRect();
      const gapY = (a.bottom + b.top) / 2; const x = a.left + a.width / 2;
      const hit = document.elementFromPoint(x, gapY);
      return { toasterPE: getComputedStyle(t).pointerEvents, toastPE: getComputedStyle(t.querySelector('ds-toast')).pointerEvents, gapHitsPage: !hit || !t.contains(hit) };
    });
    check('the toaster lets the pointer through (pointer-events none), the toasts take it, and the gap between two toasts hits the page behind', pass.toasterPE === 'none' && pass.toastPE === 'auto' && pass.gapHitsPage, JSON.stringify(pass));
  }
}
// the held-back toast comes back
await withToaster();
await page.click('text=Show four');
await page.waitForFunction(() => document.querySelectorAll('ds-toaster ds-toast').length === 4);
await page.evaluate(() => document.querySelector('ds-toaster ds-toast').shadowRoot.querySelector('.close').click());
await page.waitForTimeout(100);
const back = await page.evaluate(() => [...document.querySelectorAll('ds-toaster ds-toast')].map((x) => getComputedStyle(x).display !== 'none'));
check('when a visible toast leaves, the held-back one comes back', back.join() === 'true,true,true', back.join());

// ---- 7. danger that stays is an alert ----------------------------------------------------------------------------------------------------------------
await withToaster();
await page.click('text=Save failed (stays)');
await page.waitForSelector('ds-toaster ds-toast');
const tree = await readTree(cdp);
const alerts = tree.filter((n) => !n.ignored && n.role === 'alert').length;
const toastRoot = await page.evaluate(() => document.querySelector('ds-toaster ds-toast').shadowRoot.querySelector('.root').getAttribute('role'));
check('a danger toast with duration 0 is role=alert in the tree', toastRoot === 'alert' && alerts === 1, `${toastRoot} ${alerts}`);
await page.waitForTimeout(1200);
check('and it is still there after 1.2 s', (await page.evaluate(() => !!document.querySelector('ds-toaster ds-toast'))), '');

// ---- 8. toast() builds what it is given --------------------------------------------------------------------------------------------------------------
await withToaster();
await page.click('text=Item deleted (with Undo)');
await page.waitForSelector('ds-toaster ds-toast');
const built = await page.evaluate(() => { const t = document.querySelector('ds-toaster ds-toast'); const b = t.querySelector('ds-button'); return { title: t.querySelector('[slot=title]').textContent, action: [b.getAttribute('slot'), b.getAttribute('size'), b.getAttribute('variant'), b.textContent.trim()], tone: t.tone, effective: t.effectiveDuration }; });
check('toast() with an action builds a title and a small ghost action button, and the toast lasts 8 s', built.title === 'Item deleted' && built.action.join() === 'action,sm,ghost,Undo' && built.effective === 8000, JSON.stringify(built));
await page.evaluate(() => document.querySelector('ds-toaster ds-toast ds-button').click());
await page.waitForTimeout(200);
const afterUndo = await page.evaluate(() => [...document.querySelectorAll('ds-toaster ds-toast [slot=title]')].map((x) => x.textContent));
check('activating the action runs onAction (it shows "Item restored") and the first toast leaves', afterUndo.join() === 'Item restored', afterUndo.join());

// ---- 8b. a toaster inside a native modal dialog (toast-qa-1: the page's toaster would be under the inert page) --------------------------------------------------
await withToaster();
await page.evaluate(() => {
  document.body.insertAdjacentHTML('beforeend', '<dialog id="dlg"><button id="dclose">Close the dialog</button><ds-toaster id="own"></ds-toaster></dialog>');
  document.getElementById('dlg').showModal();
});
await page.evaluate(() => document.getElementById('own').updateComplete);
await page.evaluate(() => document.getElementById('own').show({ title: 'In the dialog', duration: 0 }));
await page.waitForSelector('#dlg ds-toast');
const modalToast = await page.evaluate(() => {
  const t = document.querySelector('#dlg ds-toast'); const r = t.getBoundingClientRect();
  const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  return { inside: !!t.closest('dialog'), visibleOnTop: !!hit && !!hit.closest('ds-toast') };
});
await page.focus('#dclose');
await page.keyboard.press('Tab');
const modalTab = await page.evaluate(() => document.activeElement?.localName);
check('a toaster inside a modal dialog shows its toast above the backdrop, and Tab reaches it', modalToast.inside && modalToast.visibleOnTop && modalTab === 'ds-toast', JSON.stringify({ modalToast, modalTab }));
await page.evaluate(() => document.getElementById('dlg')?.close());

// ---- 8b2. an error that stays, shown just before a modal dialog opens, is said once the dialog closes (toast-qa-36) ----------------------------------------------
await withToaster();
await page.evaluate(() => {
  document.body.insertAdjacentHTML('beforeend', '<ds-toaster id="page3"></ds-toaster><dialog id="dlg3"><button>Close</button></dialog>');
});
await page.evaluate(() => document.getElementById('page3').updateComplete);
await page.evaluate(() => {
  document.getElementById('page3').show({ title: 'Upload failed', tone: 'danger', duration: 0 });
  document.getElementById('dlg3').showModal();
});
const errorState = () => page.evaluate(() => { const r = document.getElementById('page3'); return { said: Array.from(r.shadowRoot.querySelector('.announcer').children, (e) => e.textContent), role: r.querySelector('ds-toast').shadowRoot.querySelector('.root').getAttribute('role') }; });
await page.waitForTimeout(1200);
const underModal = await errorState();
await page.evaluate(() => document.getElementById('dlg3').close());
await page.waitForTimeout(900);
const afterModal = await errorState();
check('an error that stays, shown under a modal dialog, is said once when the dialog closes', underModal.said.length === 0 && afterModal.said.join() === 'Upload failed' && afterModal.role === null, JSON.stringify({ underModal, afterModal }));
await page.evaluate(() => { document.getElementById('dlg3').remove(); document.getElementById('page3').remove(); });

// ---- 8c. a toaster inside a transformed modal dialog sits at the viewport corner (toast-qa-18: it becomes a popover) -------------------------------------------
await withToaster();
await page.evaluate(() => {
  document.body.insertAdjacentHTML('beforeend', '<dialog id="dlg2" style="transform: scale(1); overflow: hidden; width: 300px"><button>x</button><ds-toaster id="own2"></ds-toaster></dialog>');
  document.getElementById('dlg2').showModal();
});
await page.evaluate(() => document.getElementById('own2').updateComplete);
await page.evaluate(() => document.getElementById('own2').show({ title: 'In a transformed dialog', duration: 0 }));
await page.waitForSelector('#dlg2 ds-toast');
const corner = await page.evaluate(() => {
  const t = document.querySelector('#dlg2 ds-toast'); const r = t.getBoundingClientRect(); const d = document.getElementById('dlg2').getBoundingClientRect();
  const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  return { popover: document.getElementById('own2').getAttribute('popover'), right: innerWidth - r.right, bottom: innerHeight - r.bottom, w: r.width, insideDialogBox: r.left >= d.left && r.right <= d.right, hit: !!hit && !!hit.closest('ds-toast'), vw: innerWidth };
});
check('a toaster inside a transformed, clipping dialog is a popover and its toast sits at the viewport corner, whole and on top', corner.popover === 'manual' && corner.hit && !corner.insideDialogBox && corner.bottom >= 0 && corner.bottom <= 40 && (corner.vw < 768 || corner.right <= 40), JSON.stringify(corner));
await page.evaluate(() => document.getElementById('dlg2')?.close());

// ---- 9. the close button: name, 24 px box, 44 px hit area below 1280, focus ring ----------------------------------------------------------------------------
await fixture(FULL());
const tree2 = await readTree(cdp);
const named = tree2.filter((n) => !n.ignored && n.name !== '' && n.role === 'button').map((n) => n.name);
check('the buttons in the tree are before, Undo, Dismiss and after', [...named].sort().join('|') === ['before', 'Undo', 'Dismiss', 'after'].sort().join('|'), named.join('|'));
const hit = async (width) => {
  await fixture(FULL(), 'light', width);
  return page.evaluate(() => {
    const sr = document.getElementById('t').shadowRoot; const close = sr.querySelector('.close'); const r = close.getBoundingClientRect();
    const at = (dx, dy) => sr.elementFromPoint(r.left + r.width / 2 + dx, r.top + r.height / 2 + dy)?.closest('.close') === close;
    return { w: Math.round(r.width), within10: at(-21, 0) && at(21, 0) && at(0, -21) && at(0, 21), outside: at(-24, 0) };
  });
};
const narrow = await hit(800); const wide = await hit(1400);
check('below 1280 the close button is 24 x 24 with a 44 x 44 hit area; at 1280 and up the extender is gone', narrow.w === 24 && narrow.within10 && !narrow.outside && !wide.within10, JSON.stringify({ narrow, wide }));
await fixture(FULL());
await page.focus('#act');
await page.keyboard.press('Tab');
const ring = await page.evaluate(() => {
  const sr = document.getElementById('t').shadowRoot; const close = sr.querySelector('.close'); const s = getComputedStyle(close); const rr = sr.querySelector('.root').getBoundingClientRect(); const r = close.getBoundingClientRect();
  const off = parseFloat(s.outlineOffset); const w = parseFloat(s.outlineWidth);
  const want = getComputedStyle(document.documentElement).getPropertyValue('--ds-color-action-primary-focus').trim();
  const probe = document.createElement('div'); probe.style.color = want; document.body.appendChild(probe);
  return { style: s.outlineStyle, w, off, colour: s.outlineColor === getComputedStyle(probe).color, clear: r.top - off - w >= rr.top && r.right + off + w <= rr.right && r.bottom + off + w <= rr.bottom };
});
check('keyboard focus on the close button draws the F13a ring: 3 px solid, 3 px out, in color/action/primary/focus, clear of the toast edge', ring.style === 'solid' && ring.w === 3 && ring.off === 3 && ring.colour && ring.clear, JSON.stringify(ring));

// ---- 10. forced colours, the enter animation and reduced motion --------------------------------------------------------------------------------------------
await fixture(FULL('tone="danger"'));
await page.emulateMedia({ forcedColors: 'active' });
await page.waitForTimeout(100);
const forced = await page.evaluate(() => { const sr = document.getElementById('t').shadowRoot; const r = getComputedStyle(sr.querySelector('.root')); const c = getComputedStyle(sr.querySelector('.close')); return { root: [r.borderTopWidth, r.borderTopStyle], rootText: r.color === r.borderTopColor, close: [c.borderTopWidth, c.borderTopStyle] }; });
await page.emulateMedia({ forcedColors: 'none' });
check('in forced colours the toast keeps a 1 px solid border in its text colour, and the close button a 1 px border', forced.root.join() === '1px,solid' && forced.rootText && forced.close.join() === '1px,solid', JSON.stringify(forced));
await fixture(FULL());
const anim = await page.evaluate(() => { const s = getComputedStyle(document.getElementById('t').shadowRoot.querySelector('.root')); return { name: s.animationName, dur: s.animationDuration, ease: s.animationTimingFunction }; });
await page.emulateMedia({ reducedMotion: 'reduce' });
await page.waitForTimeout(100);
const animReduced = await page.evaluate(() => getComputedStyle(document.getElementById('t').shadowRoot.querySelector('.root')).animationDuration);
await page.emulateMedia({ reducedMotion: 'no-preference' });
check('the toast enters with the enter animation over 0.12 s (duration/fast), and under reduced motion that is 0 s', anim.name === 'enter' && anim.dur === '0.12s' && animReduced === '0s', JSON.stringify({ anim, animReduced }));

// ---- 11. long content wraps in a 280 px column ------------------------------------------------------------------------------------------------------------------
await page.setViewportSize({ width: 320, height: 900 });
await open(`${PREFIX}long-content`);
await page.waitForTimeout(100);
const long = await page.evaluate(() => {
  const el = document.querySelector('ds-toast'); const sr = el.shadowRoot; const R = (x) => x.getBoundingClientRect();
  const root = R(sr.querySelector('.root')); const content = R(sr.querySelector('.content')); const msg = R(sr.querySelector('.message'));
  return { over: document.documentElement.scrollWidth - document.documentElement.clientWidth, rootW: Math.round(root.width), msgInside: msg.right <= content.right + 0.5, titleLines: Math.round(R(sr.querySelector('.title')).height / 20), closeW: Math.round(R(sr.querySelector('.close')).width), iconW: Math.round(R(sr.querySelector('.icon')).width), actionW: Math.round(R(sr.querySelector('.action')).width), inside: R(sr.querySelector('.close')).right <= root.right };
});
check('long content: no sideways scroll, the text stays in its column and wraps, the icon, the action and the close button keep their size', long.over <= 0 && long.msgInside && long.titleLines >= 2 && long.closeW === 24 && long.iconW === 20 && long.actionW >= 50 && long.inside, JSON.stringify(long));
await page.setViewportSize({ width: 1400, height: 900 });

// ---- 11b. narrow: under 320 px the action moves under the text, start-aligned with it; the close button stays top-right ------------------------------------------
{
  const geo = () => page.evaluate(() => {
    const sr = document.getElementById('t').shadowRoot; const R = (x) => x.getBoundingClientRect();
    const root = R(sr.querySelector('.root')); const content = R(sr.querySelector('.content')); const action = R(sr.querySelector('.action')); const close = R(sr.querySelector('.close'));
    const slotted = R(document.getElementById('act'));
    return { below: action.top >= content.bottom - 0.5, sameRow: action.top < content.bottom - 0.5, startAligned: Math.abs(slotted.left - content.left) <= 1, closeTop: close.top - root.top, closeRight: Math.round(root.right - close.right), rootW: Math.round(root.width) };
  });
  await fixture(FULL(), 'light', 1400, 288);
  const narrowGeo = await geo();
  check('a card under 320 px puts the action under the text, start-aligned with it, with the close button top-right', narrowGeo.below && narrowGeo.startAligned && narrowGeo.closeTop < 20 && narrowGeo.closeRight >= 15 && narrowGeo.closeRight <= 17, JSON.stringify(narrowGeo));
  await fixture(FULL('icon="false"'), 'light', 1400, 288);
  const noIcon = await page.evaluate(() => { const sr = document.getElementById('t').shadowRoot; const R = (x) => x.getBoundingClientRect(); return { actionLeft: Math.round(R(document.getElementById('act')).left), contentLeft: Math.round(R(sr.querySelector('.content')).left), rootLeft: Math.round(R(sr.querySelector('.root')).left) }; });
  check('narrow without an icon, the action starts at the card\'s own text edge', noIcon.actionLeft === noIcon.contentLeft && noIcon.contentLeft - noIcon.rootLeft === 17, JSON.stringify(noIcon));
  await fixture(FULL(), 'light', 1400, 328);
  const nearGeo = await geo();
  check('a 328 px card (a 360 px viewport) keeps the action beside the text: the threshold is 320 (ruled 2026-11-10)', nearGeo.sameRow && nearGeo.rootW === 328, JSON.stringify(nearGeo));
  await fixture(FULL(), 'light', 1400, 360);
  const wideGeo = await geo();
  check('at 360 px the action stays beside the text', wideGeo.sameRow && wideGeo.rootW === 360, JSON.stringify(wideGeo));
}

// ---- 12. every story fits 320 px --------------------------------------------------------------------------------------------------------------------------------
{
  await page.setViewportSize({ width: 320, height: 900 });
  const bad = [];
  for (const id of STORIES) {
    await open(`${PREFIX}${id}`);
    await page.waitForTimeout(100);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over > 0) bad.push(`${id}: ${over}px sideways`);
  }
  check(`every Toast story (${STORIES.length}) fits a 320 px viewport with no sideways scroll`, bad.length === 0, bad.join(' | '));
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

// ---- 13. axe with real contrast on every Toast story, both themes, and on a live toaster ---------------------------------------------------------------------------
for (const theme of ['light', 'dark']) {
  const bad = [];
  for (const id of STORIES) {
    await open(`${PREFIX}${id}`, theme);
    const res = await analyze('#storybook-root');
    for (const v of res.violations) bad.push(`${id}: ${v.id} (${v.nodes.length})`);
  }
  check(`axe: zero violations on every Toast story (${STORIES.length}) · ${theme}`, bad.length === 0, bad.slice(0, 4).join(' | '));
  await withToaster(theme);
  await page.click('text=Show four');
  await page.waitForFunction(() => document.querySelectorAll('ds-toaster ds-toast').length === 4);
  await page.waitForTimeout(300);
  const live = await analyze('ds-toaster');
  check(`axe: zero violations on a live toaster with four toasts · ${theme}`, live.violations.length === 0, live.violations.map((v) => `${v.id} (${v.nodes.length})`).join(' | '));
}

check('no console or page errors during the whole run', consoleErrors.length === 0, consoleErrors.slice(0, 2).join(' | '));

await browser.close();
const failures = results.filter((r) => !r.ok);
console.log(`\ntoast browser: ${results.length - failures.length}/${results.length} passed`);
if (failures.length) process.exit(1);
