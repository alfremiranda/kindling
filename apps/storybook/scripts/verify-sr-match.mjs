#!/usr/bin/env node
// The CI-safe half of the screen-reader layer (verify-sr.mjs is local only): the phrase matcher behaves, and every
// packages/core/src/*/*.sr.json is well formed and names stories that exist in the built Storybook. Needs no Mac, no
// VoiceOver and no Guidepup.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkSegment, splitParts, validateScenarioFile } from './lib/sr-match.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const results = [];
const check = (name, ok, detail = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`); };

// A real Chrome caption of the designer's, from before the duplicate "group" was fixed: it must FAIL the Tab-in scenario.
const buggy = ['Choose a country, Country, Choose where we ship your order., required, menu pop up, collapsed, button', 'Country, Choose where we ship your order., invalid data, group'];
const fixed = ['Choose a country, Country, Choose where we ship your order., required, menu pop up, collapsed, button'];
const tabIn = { must: ['Choose a country', 'Country', 'Choose where we ship your order.', 'required'], mustNot: ['group', 'invalid data'] };

check('splits an utterance into whole parts', JSON.stringify(splitParts(['a, b,  c.'])) === '["a","b","c."]');
check('the fixed Chrome caption passes the Tab-in expectations', checkSegment(fixed, tabIn).ok, JSON.stringify(checkSegment(fixed, tabIn).problems));
const bad = checkSegment(buggy, tabIn);
check('the buggy Chrome caption fails: the second "Country" and "Choose where..." and the forbidden "group" and "invalid data"', !bad.ok && bad.problems.length >= 4, JSON.stringify(bad.problems));
check('"Country" is not found inside "Choose a country": a phrase matches a whole part only', checkSegment(['Choose a country, required'], { must: ['Country'] }).problems.length === 1);
check('matching ignores case and space', checkSegment(['  CHOOSE A COUNTRY ,  Required'], { must: ['choose a country', 'required'] }).ok);
check('a count other than one is stated, and enforced', checkSegment(['x, y, x'], { must: [{ text: 'x', count: 2 }] }).ok && !checkSegment(['x, y'], { must: [{ text: 'x', count: 2 }] }).ok);
check('each must is exactly once: a repeat fails', !checkSegment(['x, x'], { must: ['x'] }).ok);
check('the order of must entries is part of the expectation', checkSegment(['a, b'], { must: ['a', 'b'] }).ok && !checkSegment(['b, a'], { must: ['a', 'b'] }).ok);
check('a `within` entry matches a whole word inside a part, and not inside a longer word', checkSegment(['Shipping expanded button. You are on a heading level 3'], { must: [{ text: 'expanded', within: true }, { text: 'heading level 3', within: true }] }).ok && !checkSegment(['unexpanded'], { must: [{ text: 'expanded', within: true }] }).ok);
check('a `within` entry with no count passes when heard twice', checkSegment(['a button', 'b button'], { must: [{ text: 'button', within: true }] }).ok);
check('an `anyOf` entry passes on any of its words, and `within` entries ignore order', checkSegment(['Returns expanded button'], { must: [{ anyOf: ['collapsed', 'expanded'] }, { text: 'Returns', within: true }] }).ok && !checkSegment(['Returns button'], { must: [{ anyOf: ['collapsed', 'expanded'] }] }).ok);
check('mustNot matches a whole word inside a part, not a longer word', !checkSegment(['a group, b'], { mustNot: ['group'] }).ok && checkSegment(['grouped, b'], { mustNot: ['group'] }).ok);
check('an empty segment fails a must and passes a mustNot', !checkSegment([], { must: ['x'] }).ok && checkSegment([], { mustNot: ['x'] }).ok);

// scenario files
const good = { component: 'x', scenarios: [{ id: 'a', story: 's', steps: [{ press: 'Tab' }, { mark: 'm' }], checks: { m: { must: ['x'] } } }] };
check('a well formed scenario file validates', validateScenarioFile(good, new Set(['s'])).length === 0);
check('a story that does not exist is caught', validateScenarioFile(good, new Set(['other'])).some((p) => /not in the built Storybook/.test(p)));
check('a mark with no checks asserts nothing, and is caught', validateScenarioFile({ ...good, scenarios: [{ ...good.scenarios[0], checks: {} }] }, null).some((p) => /asserts nothing/.test(p)));
check('checks for a mark that is never reached are caught', validateScenarioFile({ ...good, scenarios: [{ ...good.scenarios[0], steps: [{ press: 'Tab' }] }] }, null).some((p) => /no step/.test(p)));
check('a step with two actions is caught', validateScenarioFile({ ...good, scenarios: [{ ...good.scenarios[0], steps: [{ press: 'Tab', act: true }, { mark: 'm' }] }] }, null).some((p) => /exactly one/.test(p)));

const indexFile = resolve(here, '../storybook-static/index.json');
const stories = existsSync(indexFile) ? Object.values(JSON.parse(readFileSync(indexFile, 'utf8')).entries).filter((e) => e.type === 'story') : null;
const coreDir = resolve(here, '../../../packages/core/src');
const files = readdirSync(coreDir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => resolve(coreDir, d.name, `${d.name}.sr.json`)).filter(existsSync);
check(`found the scenario files (${files.length})`, files.length >= 1);
for (const f of files) {
  const component = f.split('/').slice(-2)[0];
  const set = stories ? new Set(stories.filter((e) => String(e.importPath).includes(`/${component}/${component}.stories`)).map((e) => e.id.split('--').pop())) : null;
  const problems = validateScenarioFile(JSON.parse(readFileSync(f, 'utf8')), set);
  check(`${component}.sr.json is well formed${set ? ' and names stories that exist' : ' (no build to check the stories against)'}`, problems.length === 0, problems.join(' | '));
}
const failed = results.filter((r) => !r).length;
console.log(`\nscreen-reader matcher: ${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
