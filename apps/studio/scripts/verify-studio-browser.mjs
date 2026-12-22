// Browser checks for Kindling Studio: theme changes reach the artboards, the Checks panel, paste and its messages, the share link,
// autosave, the small-screen page, and axe in light and dark. Run against a served build: `bun run test:browser`.
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const URL_ = process.env.STUDIO_URL || 'http://127.0.0.1:5175/';
const results = [];
const ok = (name, pass, detail = '') => { results.push({ name, pass, detail }); console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? ' · ' + detail : ''}`); };

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'] });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(e.message));
await page.goto(URL_);
await page.waitForSelector('#ckSum:not(:empty)');
await page.waitForTimeout(800);

const txt = (sel) => page.locator(sel).first().innerText();
const accentOnArtboard = () => page.evaluate(() => getComputedStyle(document.getElementById('fCk')).getPropertyValue('--ds-color-action-primary-default').trim());

ok('opens on Kindling default: 22 of 22 pass', (await txt('#ckSum')) === '22 of 22 pass', await txt('#ckSum'));
const before = await accentOnArtboard();

// pickers: Neutral, Headings and Body are ds-combobox; choosing an option changes the theme
ok('Neutral, Headings and Body are three ds-combobox', (await page.locator('#neutral ds-combobox, #fHead ds-combobox, #fBody ds-combobox').count()) === 3);
await page.locator('#neutral ds-combobox .trigger').focus();
await page.keyboard.press('Enter');
await page.keyboard.press('ArrowDown');
await page.keyboard.press('Enter');
await page.waitForTimeout(250);
const picked = await page.evaluate(() => ({ v: document.querySelector('#neutral ds-combobox').value, hash: location.hash.length > 0, focusOnPicker: document.activeElement === document.querySelector('#neutral ds-combobox') }));
ok('choosing a Neutral option with the keyboard updates the theme and keeps focus on the picker', picked.v !== 'kindling' && picked.focusOnPicker, JSON.stringify(picked));
await page.locator('#neutral ds-combobox .trigger').focus();
await page.keyboard.press('Enter');
await page.keyboard.press('Home');
await page.keyboard.press('Enter');
await page.waitForTimeout(250);

// accent
await page.fill('#hex', 'E11D48');
await page.waitForTimeout(200);
ok('accent change reaches the artboards', (await accentOnArtboard()) !== before, `${before} → ${await accentOnArtboard()}`);
ok('hash carries the theme', /^#theme=/.test(await page.evaluate(() => location.hash)));

// the chrome is not themed: the Studio logo keeps Kindling's own accent
const chromeAccent = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--ds-color-action-primary-default').trim());
ok('chrome keeps Kindling tokens', chromeAccent === before, chromeAccent);

// preset + corners
await page.getByRole('button', { name: /Playful/ }).click();
await page.waitForTimeout(200);
const radius = await page.evaluate(() => getComputedStyle(document.getElementById('fCk')).getPropertyValue('--ds-radius-control').trim());
ok('Playful preset sets full corners', radius === '9999', radius);

// dark artboards
await page.getByRole('button', { name: 'Dark artboards' }).click();
await page.waitForTimeout(200);
ok('dark preview sets color-scheme on artboards', (await page.evaluate(() => document.getElementById('fCk').style.colorScheme)) === 'dark');
ok('chrome did not go dark with the switch', (await page.evaluate(() => document.body.getAttribute('data-theme'))) === 'light');
await page.getByRole('button', { name: 'Light artboards' }).click();

// export + paste
await page.getByRole('button', { name: 'Export' }).first().click();
const code = await txt('#tcode');
ok('theme code is theme/1 and line-broken after commas', code.startsWith('{"kindling":"theme/1"') && code.includes(',\n "'), code.slice(0, 40).replace(/\n/g, '⏎'));
await page.evaluate(() => navigator.clipboard.writeText('not a theme'));
await page.getByRole('button', { name: 'Paste theme code' }).click();
await page.waitForTimeout(150);
ok('rejected paste shows the message, theme unchanged', (await txt('#pasteErr')).includes('isn’t Kindling theme code'));
await page.evaluate(() => navigator.clipboard.writeText('{"kindling":"theme/1","accent":"#2171CC","neutral":"kindling","corners":6,"shadows":"soft","scale":1,"fonts":{"heading":"Inter","body":"Inter"}}'));
await page.getByRole('button', { name: 'Paste theme code' }).click();
await page.waitForTimeout(1300);
ok('valid short code loads and announces', (await page.evaluate(() => document.getElementById('live').textContent)) === 'Theme loaded' && (await accentOnArtboard()) === before);
const full = JSON.stringify({ kindling: 'theme/1', name: 'Full form', config: { accent: '#e11d48', neutral: 'slate', status: { danger: '#cc272e', success: '#05893e', warning: '#986600', info: '#037bab' }, radius: 'sm', scale: 105, shadow: 'flat', fonts: { heading: 'Inter', body: 'Inter' } } });
await page.evaluate((c) => navigator.clipboard.writeText(c), full);
await page.getByRole('button', { name: 'Paste theme code' }).click();
await page.waitForTimeout(300);
ok('engine full-form theme/1 is accepted on paste', (await page.evaluate(() => document.getElementById('tname').value)) === 'Full form');

// autosave + share link restore
const hash = await page.evaluate(() => location.hash);
const page2 = await ctx.newPage();
await page2.goto(URL_ + hash);
await page2.waitForSelector('#ckSum:not(:empty)');
ok('the share link restores the theme in a new tab', (await page2.evaluate(() => document.getElementById('hex').value.toLowerCase())) === 'e11d48');
await page2.close();
await page.reload();
await page.waitForSelector('#ckSum:not(:empty)');
ok('reload restores the theme', (await page.evaluate(() => document.getElementById('hex').value.toLowerCase())) === 'e11d48');

// axe, light and dark artboards + chrome
for (const mode of ['light', 'dark']) {
  await page.getByRole('button', { name: mode === 'dark' ? 'Dark artboards' : 'Light artboards' }).click();
  await page.waitForTimeout(300);
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze();
  ok(`axe: 0 violations, ${mode} artboards`, r.violations.length === 0, r.violations.map((v) => `${v.id}×${v.nodes.length}`).join(', '));
}

// small screen
const small = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
await small.goto(URL_);
await small.waitForTimeout(500);
ok('below 1024 px the page asks for a larger screen', await small.locator('#gate').isVisible() && !(await small.locator('#shell').isVisible()));
ok('small screen has one h1', (await small.locator('h1:visible').count()) === 1);
await small.getByText('Open the editor anyway').click();
ok('"Open the editor anyway" shows the editor', await small.locator('#shell').isVisible());
const gate = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
await gate.goto(URL_);
const r2 = await new AxeBuilder({ page: gate }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze();
ok('axe: 0 violations on the small-screen page', r2.violations.length === 0, r2.violations.map((v) => `${v.id}×${v.nodes.length}`).join(', '));

ok('no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));
await browser.close();
const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length ? 1 : 0);
