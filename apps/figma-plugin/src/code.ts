/// <reference types="@figma/plugin-typings" />
import { generateTheme, parseThemeCode, toFigmaVariables, ThemeConfigError } from '@kindling-ds/theme';
import { apply, unloadedFonts, pickStyles, plan, summarise, type CollectionLike, type Plan, type VarLike, type VarValue } from './apply.js';

figma.showUI(__html__, { width: 360, height: 480, themeColors: true });

type ToCode = { type: 'preview' | 'apply'; code: string };

async function collections(): Promise<{ list: CollectionLike[]; real: Map<string, Variable> }> {
  const real = new Map<string, Variable>();
  const list: CollectionLike[] = [];
  for (const c of await figma.variables.getLocalVariableCollectionsAsync()) {
    const variables: VarLike[] = [];
    for (const id of c.variableIds) {
      const v = (await figma.variables.getVariableByIdAsync(id))!;
      real.set(v.id, v);
      variables.push({ id: v.id, name: v.name, resolvedType: v.resolvedType, valuesByMode: v.valuesByMode as Record<string, VarValue>, setValueForMode: (m, x) => v.setValueForMode(m, x as VariableValue) });
    }
    list.push({ name: c.name, modes: c.modes, variables });
  }
  return { list, real };
}

/** The weights the file uses (400, 500, 600): the Primitives typography/weight variables. */
async function weightsUsed(): Promise<number[]> {
  const { list } = await collections();
  const prim = list.find((c) => c.name === 'Primitives');
  return (prim?.variables ?? []).filter((v) => v.name.startsWith('typography/weight/')).map((v) => Object.values(v.valuesByMode)[0] as number).filter((n) => typeof n === 'number');
}

/** Every font the file's text uses, loaded before values change: Figma re-lays out text bound to a variable and refuses if its font is not loaded. */
async function loadFileFonts(): Promise<string[]> {
  await figma.loadAllPagesAsync();
  const seen = new Map<string, FontName>();
  for (const t of figma.root.findAllWithCriteria({ types: ['TEXT'] })) {
    const fonts = t.characters.length ? t.getRangeAllFontNames(0, t.characters.length) : t.fontName === figma.mixed ? [] : [t.fontName];
    for (const f of fonts) seen.set(`${f.family}|${f.style}`, f);
  }
  const missing: string[] = [];
  for (const f of seen.values()) { try { await figma.loadFontAsync(f); } catch { missing.push(`${f.family} ${f.style}`); } }
  return missing;
}

async function check(code: string): Promise<{ p: Plan; name: string; blockers: string[]; notes: string[]; load: Array<{ family: string; style: string }> }> {
  const { theme, name } = parseThemeCode(code);
  const notes: string[] = [];
  const load: Array<{ family: string; style: string }> = [];
  const { list } = await collections();
  const p = plan(toFigmaVariables(theme, undefined, { full: true }), list);
  const blockers: string[] = [];
  if (p.missing.length) blockers.push(`This file is missing ${p.missing.length} Kindling variable${p.missing.length === 1 ? '' : 's'} (for example ${p.missing[0]}). Run the plugin in a duplicate of the Kindling library.`);
  if (p.mismatched.length) blockers.push(`This file differs from the Kindling library: ${p.mismatched[0]}.`);
  const available = await figma.listAvailableFontsAsync();
  status('Loading the fonts your file uses…');
  const absent = await loadFileFonts();
  if (absent.length) blockers.push(`This file uses fonts that are not available on this computer: ${absent.slice(0, 3).join(', ')}${absent.length > 3 ? ' and more' : ''}.`);
  const weights = await weightsUsed();
  for (const family of p.fonts) {
    const styles = available.filter((f) => f.fontName.family === family).map((f) => f.fontName.style);
    if (!styles.length) { blockers.push(`The font ${family} is not available in Figma on this computer.`); continue; }
    const r = pickStyles(styles, weights);
    for (const a of r.approximated) notes.push(`${family} has no weight ${a.weight}; Figma will use the nearest (${a.use.join(' or ')}).`);
    for (const style of r.load) load.push({ family, style });
  }
  return { p, name, blockers, notes, load };
}

const status = (text: string) => figma.ui.postMessage({ type: 'status', text });

figma.ui.onmessage = async (msg: ToCode) => {
  try {
    status('Reading your file…');
    const { p, name, blockers, notes, load } = await check(msg.code);
    if (msg.type === 'preview' || blockers.length) {
      figma.ui.postMessage({ type: 'preview', name, summary: summarise(p), count: p.changes.length, blockers, notes, sample: p.changes.slice(0, 8).map((c) => `${c.variable} (${c.mode}): ${c.from} → ${c.to}`) });
      return;
    }
    status('Applying your theme…');
    for (const f of load) await figma.loadFontAsync(f);
    let n = 0;
    for (let attempt = 0; ; attempt++) {
      const { list } = await collections();
      try { n = apply(plan(toFigmaVariables(parseThemeCode(msg.code).theme, undefined, { full: true }), list), list); break; } catch (e) {
        // all or nothing: apply() has put every value back. Load the font Figma names and try again.
        const more = unloadedFonts(e instanceof Error ? e.message : String(e));
        if (!more.length || attempt >= 8) throw e;
        for (const f of more) await figma.loadFontAsync(f);
      }
    }
    figma.ui.postMessage({ type: 'applied', name, count: n, summary: summarise(p) });
  } catch (e) {
    figma.ui.postMessage({ type: 'error', message: e instanceof ThemeConfigError ? e.message : 'Something went wrong. Nothing was changed.' });
  }
};
