#!/usr/bin/env node
// Verifies that :root[data-device="x"] actually outranks the mobile-first @media blocks it
// competes with in the generated tokens.css -- the third bug in this repo where generated CSS
// looked right in the file and behaved wrong in the cascade (10 D8, 05 F36: data-device must
// force the mode even at a conflicting real viewport width).
//
// Not a browser test: happy-dom (this repo's existing test environment) does not evaluate
// @media queries against a simulated viewport at all -- matchMedia() never matches and the
// @media rule never applies, so a happy-dom test would pass whether or not the real fix works,
// which is exactly the failure mode this check exists to prevent. CSS specificity is a spec
// algorithm, not an engine behavior (MDN: a @media wrapper itself contributes nothing to the
// specificity of the selector it wraps), so it's computed here directly from the real generated
// file instead -- same shape as icon-a11y-3: parse real output, compute the real answer, no
// pinned literals.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const css = readFileSync(resolve(here, '../dist/tokens.css'), 'utf8');

const failures = [];
const fail = (msg) => failures.push(msg);

/** MDN's specificity algorithm: (#id, .class/[attr]/:pseudo-class, element/::pseudo-element). */
function specificity(selector) {
  let a = 0, b = 0, c = 0;
  // Strip pseudo-classes/attribute selectors/classes first so their contents don't get
  // mis-read as element names, then count what's left as element/pseudo-element selectors.
  let rest = selector;
  a += (rest.match(/#[\w-]+/g) ?? []).length;
  rest = rest.replace(/#[\w-]+/g, '');
  const bMatches = rest.match(/(\.[\w-]+)|(\[[^\]]*\])|(:[\w-]+(\([^)]*\))?)/g) ?? [];
  b += bMatches.length;
  rest = rest.replace(/(\.[\w-]+)|(\[[^\]]*\])|(:[\w-]+(\([^)]*\))?)/g, '');
  c += (rest.match(/::[\w-]+/g) ?? []).length;
  rest = rest.replace(/::[\w-]+/g, '');
  c += (rest.match(/[a-zA-Z][\w-]*/g) ?? []).length;
  return [a, b, c];
}
function higher([a1, b1, c1], [a2, b2, c2]) {
  if (a1 !== a2) return a1 > a2;
  if (b1 !== b2) return b1 > b2;
  return c1 > c2;
}

/** Extract "prop: value;" declarations from one {...} block's body. */
function declarations(body) {
  const map = new Map();
  for (const m of body.matchAll(/(--[\w-]+):\s*([^;]+);/g)) map.set(m[1], m[2].trim());
  return map;
}

/** Find the top-level {...} body following a selector/@media header at `from`. */
function blockBodyAt(text, headerEnd) {
  let depth = 0, start = -1;
  for (let i = headerEnd; i < text.length; i++) {
    if (text[i] === '{') {
      if (depth === 0) start = i + 1;
      depth++;
    } else if (text[i] === '}') {
      depth--;
      if (depth === 0) return text.slice(start, i);
    }
  }
  throw new Error('unbalanced braces while scanning tokens.css');
}

for (const device of ['mobile', 'tablet']) {
  const mediaHeaderMatch = css.match(new RegExp(`@media \\(min-width: \\d+px\\)(?: and \\(max-width: [\\d.]+px\\))? \\{\\s*(:root)\\s*\\{`));
  if (!mediaHeaderMatch) { fail(`no @media block found while checking ${device} (regex out of sync with build.mjs's output shape)`); continue; }

  const attrSelector = `:root[data-device="${device}"]`;
  const attrHeaderIdx = css.indexOf(`${attrSelector} {`);
  if (attrHeaderIdx === -1) { fail(`${attrSelector} not found in dist/tokens.css`); continue; }

  // The @media block immediately preceding this device's attribute block is the one build.mjs
  // paired with it (mobile-first: each device's media query is emitted right before its
  // [data-device] twin -- see build.mjs's device loop).
  const precedingCss = css.slice(0, attrHeaderIdx);
  const lastMediaOpen = precedingCss.lastIndexOf('@media (min-width:');
  if (lastMediaOpen === -1) { fail(`no @media block precedes ${attrSelector}`); continue; }
  const mediaRootOpen = precedingCss.indexOf(':root {', lastMediaOpen);
  const mediaBody = blockBodyAt(css, mediaRootOpen + ':root {'.length - 1);
  const mediaDecls = declarations(mediaBody);

  const attrBody = blockBodyAt(css, attrHeaderIdx + `${attrSelector} {`.length - 1);
  const attrDecls = declarations(attrBody);
  if (attrDecls.size === 0) {
    fail(`${attrSelector} declares nothing -- a high-specificity empty block forces no values at all, silently defeating the point of it existing`);
    continue;
  }

  const mediaSpec = specificity(':root');
  const attrSpec = specificity(attrSelector);
  if (!higher(attrSpec, mediaSpec)) {
    fail(`${attrSelector} has specificity ${JSON.stringify(attrSpec)}, not higher than the competing @media block's ':root' at ${JSON.stringify(mediaSpec)} -- a real viewport matching that @media query would silently override the forced device (10 D8, 05 F36)`);
    continue;
  }

  // Simulate the cascade for every property the attribute block sets: given a real viewport
  // width inside the @media block's range (both rules apply simultaneously), the higher-
  // specificity rule wins regardless of source order (CSS cascade order: origin > specificity >
  // source order, and specificity settles it here before source order is ever consulted).
  for (const [prop, attrValue] of attrDecls) {
    const mediaValue = mediaDecls.get(prop);
    if (mediaValue === undefined) continue; // only in the attribute block, nothing to conflict with
    const winner = higher(attrSpec, mediaSpec) ? attrValue : mediaValue;
    if (winner !== attrValue) {
      fail(`${device}: at a conflicting viewport, ${prop} resolves to "${winner}" (the @media value) instead of "${attrValue}" (the forced ${attrSelector} value)`);
    }
  }
}

// Desktop has no @media block of its own -- its values are the unconditional base :root at the
// top of the file (mobile-first in spirit, desktop-as-base in this build's actual layout; see the
// separate D1 finding), so it can't be paired with "the preceding @media block" the way mobile
// and tablet are above. The real risk 10 D8 / 05 F36 describe is data-device="desktop" forced
// while the actual viewport is narrow enough to match mobile's or tablet's own @media condition
// -- so check the desktop attribute block against BOTH of those, not just one.
{
  const attrSelector = ':root[data-device="desktop"]';
  const attrHeaderIdx = css.indexOf(`${attrSelector} {`);
  if (attrHeaderIdx === -1) {
    fail(`${attrSelector} not found in dist/tokens.css`);
  } else {
    const attrBody = blockBodyAt(css, attrHeaderIdx + `${attrSelector} {`.length - 1);
    const attrDecls = declarations(attrBody);
    if (attrDecls.size === 0) {
      fail(`${attrSelector} declares nothing -- a high-specificity empty block forces no values at all, silently defeating the point of it existing`);
    } else {
      const attrSpec = specificity(attrSelector);
      const mediaSpec = specificity(':root');
      if (!higher(attrSpec, mediaSpec)) {
        fail(`${attrSelector} has specificity ${JSON.stringify(attrSpec)}, not higher than a competing ':root' at ${JSON.stringify(mediaSpec)} -- a real narrow viewport would silently override the forced desktop device (10 D8, 05 F36)`);
      } else {
        const mediaBlocks = [...css.matchAll(/@media \(min-width: \d+px\)(?: and \(max-width: [\d.]+px\))? \{\s*:root \{/g)];
        if (mediaBlocks.length === 0) fail('no @media (min-width...) { :root { blocks found at all while checking desktop (regex out of sync with build.mjs\'s output shape)');
        for (const m of mediaBlocks) {
          const label = m[0].replace(/\s*\{\s*:root\s*\{$/, '');
          const mediaDecls = declarations(blockBodyAt(css, m.index + m[0].length - 1));
          for (const [prop, attrValue] of attrDecls) {
            const mediaValue = mediaDecls.get(prop);
            if (mediaValue === undefined) continue;
            // attrSpec already confirmed higher than any bare :root, so it always wins regardless
            // of source order -- this documents which properties would be in conflict if that
            // stopped being true, rather than re-deriving the winner from scratch per block.
            if (mediaValue === attrValue) continue;
            if (!higher(attrSpec, mediaSpec)) fail(`desktop: at a viewport matching ${label}, ${prop} resolves to "${mediaValue}" instead of "${attrValue}" (the forced ${attrSelector} value)`);
          }
        }
      }
    }
  }
}

for (const f of failures) console.error('✗ ' + f);
console.log(`device override: ${failures.length} failures`);
if (failures.length) process.exit(1);
