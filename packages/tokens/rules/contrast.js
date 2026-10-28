/**
 * Contrast rules F10-F14 and the F12a "reads as disabled" band, as one pure function over a colour lookup, so the token
 * validator (packages/tokens/scripts/validate.mjs) and the theme engine (packages/theme) run exactly the same checks.
 * No Node APIs: it takes `colorIn(path, mode)` (a dotted token path such as `color.foreground.default` and a mode name,
 * returning a hex string or null) and returns plain findings.
 */
export const hexToRgb = (hex) => { const h = hex.replace('#', '').slice(0, 6); const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
export const lum = (hex) => { const [r, g, b] = hexToRgb(hex).map((c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contrast = (a, b) => { const la = lum(a), lb = lum(b); return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05); };

/**
 * @param {{ colorIn: (path: string, mode: string) => string | null, modes: string[] }} input
 * @returns {{ failures: string[], warnings: string[] }}
 */
export function contrastFindings({ colorIn, modes: semModes }) {
  const failures = [], warnings = [];
  const fail = (m) => failures.push(m), warn = (m) => warnings.push(m);
  const pair = (fg, bg, min, rule, mode, severity = 'fail') => { const a = colorIn(fg, mode), b = colorIn(bg, mode); if (!a || !b) return; const c = contrast(a, b); if (c < min) (severity === 'fail' ? fail : warn)(`contrast [${mode}] ${fg.replace(/\./g, '/')} on ${bg.replace(/\./g, '/')} = ${c.toFixed(2)}:1 < ${min}:1 (${rule})`); };
  for (const mode of semModes) {
    // F10/F11: every same-mode foreground emphasis step against every same-mode background it's
    // permitted to sit on -- subtle was previously only checked against background/default (F11),
    // never against background/subtle or background/muted, which is exactly the gap that let
    // foreground/subtle on background/subtle ship unvalidated at 4.32:1 (a real semantic pairing,
    // not a demo artifact -- see kickoff/CHANGELOG.md). background/strong and background/inverse
    // stay separate, narrower checks (F12): the ramp deliberately doesn't promise subtle/muted text
    // reads on a strong or inverse surface.
    for (const fg of ['default', 'strong', 'muted']) for (const bg of ['default', 'subtle', 'muted']) pair(`color.foreground.${fg}`, `color.background.${bg}`, 4.5, 'F10', mode);
    // F10 carve-out: foreground/subtle is guaranteed against background/default and
    // background/subtle only, not background/muted -- lightest foreground on darkest same-mode
    // surface is the worst cell in the matrix, and the system doesn't promise it (matches F12's
    // existing no-promise carve-outs for subtle/muted text on strong/inverse). A real
    // foreground/subtle-on-muted usage is still caught, just not here: verify-story-runtime.mjs
    // runs axe against real rendered pages, so an actual usage gets flagged there regardless of
    // what this token-pair matrix promises.
    for (const bg of ['default', 'subtle']) pair('color.foreground.subtle', `color.background.${bg}`, 4.5, 'F10', mode);
    pair('color.foreground.default', 'color.background.strong', 4.5, 'F12', mode); pair('color.foreground.strong', 'color.background.strong', 4.5, 'F12', mode); pair('color.foreground.inverse', 'color.background.inverse', 4.5, 'F12', mode);
    for (const b of ['default', 'strong']) for (const bg of ['default', 'subtle', 'muted']) pair(`color.border.${b}`, `color.background.${bg}`, 3, 'F13', mode);
    pair('color.border.muted', 'color.background.default', 1.5, 'F13', mode);
    for (const bg of ['default', 'subtle', 'muted']) pair('color.action.primary.focus', `color.background.${bg}`, 3, 'F13a', mode);
    for (const intent of ['primary', 'danger', 'success', 'warning', 'info']) for (const st of ['default', 'hover', 'active']) pair('color.foreground.inverse', `color.action.${intent}.${st}`, 4.5, 'F14a', mode);
    for (const intent of ['secondary', 'neutral']) for (const st of ['default', 'hover', 'active']) pair('color.foreground.default', `color.action.${intent}.${st}`, 4.5, 'F14b', mode);
    pair('color.border.inverse', 'color.background.inverse', 3, '§2.2', mode);
    for (const intent of ['danger', 'success', 'warning', 'info', 'neutral']) pair(`color.status.${intent}.foreground`, `color.status.${intent}.background`, 4.5, 'status', mode);
    // F12a: disabled text is exempt from 1.4.3, but two things can still go wrong. Too much
    // contrast (> 3:1) and it no longer reads as disabled; too little (< 1.5:1) and it's
    // functionally invisible even for exempt text. Both bounds are checked against every
    // surface foreground/disabled can actually land on -- background/default, background/subtle
    // and background/muted (a disabled control can sit inside a card or panel, not only the page
    // background), plus every action/<intent>/disabled fill. This was a warning while the band
    // sat unenforced: validate.mjs flagged action/primary/disabled at 1.42:1 and nobody acted on
    // it until Button forced the issue. A warning that sits unread is the same as no check --
    // now that every pair is inside the band (the dark foreground/disabled fix that closed the
    // gap is a deliberate F5b exception, see semantic.json's note on the token), both bounds fail
    // the build instead, so a future intent added outside the window is caught immediately.
    const dis = colorIn('color.foreground.disabled', mode);
    const disabledSurfaces = [
      ['color.background.default', 'background/default'],
      ['color.background.subtle', 'background/subtle'],
      ['color.background.muted', 'background/muted'],
      ...['primary', 'secondary', 'danger', 'success', 'warning', 'info', 'neutral'].map((i) => [`color.action.${i}.disabled`, `action/${i}/disabled`]),
    ];
    for (const [path, label] of disabledSurfaces) {
      const bg = colorIn(path, mode);
      if (!dis || !bg) continue;
      const c = contrast(dis, bg);
      if (c > 3) fail(`contrast [${mode}] foreground/disabled on ${label} = ${c.toFixed(2)}:1 > 3:1 — no longer reads as disabled (F12a)`);
      else if (c < 1.5) fail(`contrast [${mode}] foreground/disabled on ${label} = ${c.toFixed(2)}:1 < 1.5:1 — illegible even for exempt disabled text (F12a)`);
    }
  }
  return { failures, warnings };
}
