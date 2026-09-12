#!/usr/bin/env node
// Renders every indexed story AND docs entry in a real browser and checks three things
// @storybook/test-runner's own (config-free) run doesn't: that it actually finished rendering
// (no Storybook error boundary, no thrown console/page error) and that every <slot> a custom
// element receives light-DOM children for actually got them assigned -- the ds-doc-hero
// MDX-slotting regression class. Axe-per-story stays on `test-storybook`'s own default path
// (already CI-proven via @storybook/addon-a11y's test integration); this script does not
// duplicate it.
//
// This is a plain Playwright script, not a `.storybook/test-runner.ts` postVisit hook, because
// Storybook 10's config-file loading calls node:module.register() unconditionally, which Jest's
// sandboxed runtime (test-runner's execution engine) hard-rejects -- confirmed against the
// currently-installed @storybook/test-runner@0.24.5 with an otherwise-empty config file
// (storybookjs/storybook#35336). @storybook/addon-vitest sidesteps that Jest dependency entirely,
// but its published versions (up to the 11.0.0-alpha line) pin `vitest: ^3.0.0 || ^4.0.0`, and
// this repo's packages are on vitest 5 -- adopting it now would mean downgrading vitest
// workspace-wide for every package's own test suite, not just this one check. A plain script
// against `storybook-static`'s own index.json needs neither.
//
// Deliberately not a screenshot-diff suite: it asserts render success, console cleanliness and
// slot assignment, not pixel output, so it carries no baseline images to maintain.
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const baseURL = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6007';
const { entries } = JSON.parse(readFileSync(resolve(here, '../storybook-static/index.json'), 'utf8'));
const targets = Object.values(entries).filter((e) => e.type === 'story' || e.type === 'docs');

/** Runs inside the page: every custom element with a shadow root that declares a <slot> and
 * has real (non-whitespace) light-DOM children should have at least one of its slots resolve
 * that content -- an element with children but zero assigned nodes is the MDX-slotting bug
 * class (content authored but never distributed), not a false positive from an intentionally
 * childless element. */
function findUnassignedSlots() {
  const offenders = [];
  const walk = (root) => {
    for (const el of root.querySelectorAll('*')) {
      if (el.shadowRoot) {
        const slots = el.shadowRoot.querySelectorAll('slot');
        if (slots.length) {
          const hasRealChildren = [...el.childNodes].some((n) => n.nodeType !== Node.TEXT_NODE || n.textContent.trim());
          if (hasRealChildren) {
            const anyAssigned = [...slots].some((s) => s.assignedNodes({ flatten: true }).length > 0);
            if (!anyAssigned) offenders.push(el.tagName.toLowerCase());
          }
        }
        walk(el.shadowRoot);
      }
    }
  };
  walk(document);
  return offenders;
}

const failures = [];

const browser = await chromium.launch();
for (const entry of targets) {
  const page = await browser.newPage();
  const consoleErrors = [];
  page.on('console', (msg) => { if (msg.type() === 'error') consoleErrors.push(msg.text()); });
  page.on('pageerror', (err) => consoleErrors.push(err.message));

  const viewMode = entry.type === 'docs' ? 'docs' : 'story';
  const rootSelector = viewMode === 'docs' ? '#storybook-docs' : '#storybook-root';
  const url = `${baseURL}/iframe.html?id=${entry.id}&viewMode=${viewMode}`;

  try {
    await page.goto(url, { waitUntil: 'load', timeout: 15000 });
    await page.waitForFunction((sel) => document.querySelector(sel)?.childElementCount > 0, rootSelector, { timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(150); // let microtask-queued Lit renders settle

    const errorMessage = await page.$eval('#error-message', (el) => el.textContent?.trim() ?? '').catch(() => '');
    const rootChildren = await page.$eval(rootSelector, (el) => el.childElementCount).catch(() => 0);

    if (errorMessage) failures.push(`${entry.id}: did not render -- Storybook error boundary: ${errorMessage}`);
    else if (rootChildren === 0) failures.push(`${entry.id}: did not render -- ${rootSelector} is empty`);

    if (consoleErrors.length) failures.push(`${entry.id}: console error(s) -- ${consoleErrors.join(' | ')}`);

    const unassigned = await page.evaluate(findUnassignedSlots);
    if (unassigned.length) failures.push(`${entry.id}: <${unassigned.join('>, <')}> has light-DOM children but no <slot> received them`);
  } catch (err) {
    failures.push(`${entry.id}: ${err.message}`);
  } finally {
    await page.close();
  }
}
await browser.close();

for (const f of failures) console.error('✗ ' + f);
console.log(`story runtime: ${targets.length} entries checked · ${failures.length} failures`);
if (failures.length) process.exit(1);
