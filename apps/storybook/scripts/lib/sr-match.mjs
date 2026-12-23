// The screen-reader scenario contract, with no dependency on Guidepup or on a Mac: the matcher that decides whether what
// VoiceOver said is what the scenario expects, and the validator for `<name>.sr.json`. The runner (verify-sr.mjs) is local
// only; this file is pure, so verify-sr-match.mjs can test it in CI.
//
// What VoiceOver says arrives as utterances, each a list of parts separated by ", " (for example "Choose a country,
// Country, Choose where we ship your order., required, collapsed, pop up button"). Matching works on those parts, whole,
// ignoring case and surrounding space, so a phrase never matches inside a longer one ("Country" is not found inside
// "Choose a country").

export const splitParts = (phrases) =>
  phrases.flatMap((phrase) => String(phrase).split(/,\s+/)).map((part) => part.trim()).filter(Boolean);

const norm = (s) => s.trim().toLowerCase();
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// A `within` entry with no count means "at least once": a screen reader repeats a control's words as focus moves, and which words come first is not what is asserted.
const entry = (e) => (typeof e === 'string' ? { text: e, count: 1 } : { text: e.text, anyOf: e.anyOf, count: e.count ?? (e.within === true || e.anyOf ? null : 1), within: e.within === true || Array.isArray(e.anyOf) });
const wholeWord = (text) => new RegExp(`(^|[^\\p{L}\\p{N}])${escapeRe(text.trim())}($|[^\\p{L}\\p{N}])`, 'iu');

/**
 * `must`: every entry appears exactly `count` times (default 1) as a whole part, and the first occurrences are in the
 * order the entries are listed. `mustNot`: no part equals the entry or contains it as a whole word or phrase.
 * Returns { ok, problems[] }, where every problem is a plain sentence that quotes what was and was not heard.
 */
export function checkSegment(phrases, { must = [], mustNot = [] } = {}) {
  const parts = splitParts(phrases);
  const problems = [];
  let last = -1;
  for (const raw of must) {
    const { text: single, anyOf, count, within } = entry(raw);
    const text = anyOf ? anyOf.join(' / ') : single;
    // `within`: VoiceOver reads a web control as one run of words ("Shipping expanded button"), not comma-separated parts, so the entry may sit inside a part as a whole word or phrase.
    const hit = anyOf ? (p) => anyOf.some((t) => wholeWord(t).test(p)) : within ? (p) => wholeWord(text).test(p) : (p) => norm(p) === norm(text);
    const at = parts.map((p, i) => (hit(p) ? i : -1)).filter((i) => i >= 0);
    if (count === null ? at.length < 1 : at.length !== count) problems.push(count === null ? `expected "${text}" at least once, heard it 0 times` : `expected "${text}" ${count} time${count === 1 ? '' : 's'}, heard it ${at.length}`);
    else if (!within && at[0] < last) problems.push(`"${text}" was heard before the entry listed ahead of it (the order is part of the expectation)`);
    if (at.length && !within) last = Math.max(last, at[0]);
  }
  for (const text of mustNot) {
    const re = new RegExp(`(^|[^\\p{L}\\p{N}])${escapeRe(text.trim())}($|[^\\p{L}\\p{N}])`, 'iu');
    const hit = parts.find((p) => re.test(p));
    if (hit !== undefined) problems.push(`heard "${hit}", which contains the forbidden "${text}"`);
  }
  return { ok: problems.length === 0, problems };
}

const STEP_KEYS = ['press', 'tabTo', 'type', 'act', 'next', 'interact', 'wait', 'mark'];

/** Shape check for a scenario file; returns a list of problems (empty when it is well formed). `stories` is a Set of story ids. */
export function validateScenarioFile(file, stories) {
  const problems = [];
  const fail = (m) => problems.push(m);
  if (!file || typeof file !== 'object') return ['the file is not an object'];
  if (typeof file.component !== 'string') fail('component must be a string');
  const browsers = file.browsers ?? ['Safari', 'Google Chrome'];
  if (!Array.isArray(browsers) || !browsers.length || browsers.some((b) => !['Safari', 'Google Chrome'].includes(b))) fail('browsers must list Safari and/or Google Chrome');
  if (!Array.isArray(file.scenarios) || !file.scenarios.length) return [...problems, 'scenarios must be a non-empty array'];
  const ids = new Set();
  for (const [i, s] of file.scenarios.entries()) {
    const at = `scenarios[${i}]${s?.id ? ` (${s.id})` : ''}`;
    if (typeof s?.id !== 'string' || !/^[a-z][a-z0-9-]*$/.test(s.id)) fail(`${at}: id must be kebab-case`);
    else if (ids.has(s.id)) fail(`${at}: duplicate id`);
    else ids.add(s.id);
    if (typeof s?.story !== 'string') fail(`${at}: story must be a string`);
    else if (stories && !stories.has(s.story)) fail(`${at}: story "${s.story}" is not in the built Storybook`);
    if (!Array.isArray(s?.steps) || !s.steps.length) { fail(`${at}: steps must be a non-empty array`); continue; }
    const marks = new Set();
    for (const [j, step] of s.steps.entries()) {
      const keys = Object.keys(step ?? {});
      if (keys.length !== 1 || !STEP_KEYS.includes(keys[0])) fail(`${at}.steps[${j}]: exactly one of ${STEP_KEYS.join(', ')}`);
      else if (keys[0] === 'mark') marks.add(step.mark);
    }
    if (!s.checks || typeof s.checks !== 'object') fail(`${at}: checks must map a mark to its expectations`);
    else for (const [mark, rule] of Object.entries(s.checks)) {
      if (!marks.has(mark)) fail(`${at}: checks["${mark}"] has no step { "mark": "${mark}" }`);
      if (!Array.isArray(rule?.must) && !Array.isArray(rule?.mustNot)) fail(`${at}: checks["${mark}"] needs must and/or mustNot`);
    }
    for (const m of marks) if (!(m in (s.checks ?? {}))) fail(`${at}: mark "${m}" has no checks, so it asserts nothing`);
  }
  return problems;
}
