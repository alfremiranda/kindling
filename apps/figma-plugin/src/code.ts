/// <reference types="@figma/plugin-typings" />
import { generateTheme, parseThemeCode, toFigmaVariables, ThemeConfigError } from '@kindling-ds/theme';
import { apply, cleanCode, unloadedFonts, pickStyles, plan, summarise, type CollectionLike, type Plan, type VarLike, type VarValue } from './apply.js';

figma.showUI(__html__, { width: 360, height: 480, themeColors: true });

type ToCode = { type: 'preview' | 'apply'; code: string } | { type: 'close' } | { type: 'undo' };

// Figma runs this code on the thread that also draws: pause now and then so the panel keeps painting.
const breathe = () => new Promise<void>((r) => setTimeout(r, 0));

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
  let n = 0;
  for (const t of figma.root.findAllWithCriteria({ types: ['TEXT'] })) {
    if (++n % 100 === 0) await breathe();
    const fonts = t.characters.length ? t.getRangeAllFontNames(0, t.characters.length) : t.fontName === figma.mixed ? [] : [t.fontName];
    for (const f of fonts) seen.set(`${f.family}|${f.style}`, f);
  }
  const missing: string[] = [];
  let loaded = 0;
  for (const f of seen.values()) { status('Loading your fonts', 0.15 + 0.35 * (loaded++ / seen.size)); try { await figma.loadFontAsync(f); } catch { missing.push(`${f.family} ${f.style}`); } }
  return missing;
}

async function check(code: string, loadFonts: boolean): Promise<{ p: Plan; name: string; blockers: string[]; notes: string[]; load: Array<{ family: string; style: string }> }> {
  const { theme, name } = parseThemeCode(cleanCode(code));
  const notes: string[] = [];
  const load: Array<{ family: string; style: string }> = [];
  const { list } = await collections();
  const p = plan(toFigmaVariables(theme, undefined, { full: true }), list);
  const blockers: string[] = [];
  if (p.missing.length) blockers.push(`This file is missing ${p.missing.length} Kindling variable${p.missing.length === 1 ? '' : 's'} (for example ${p.missing[0]}). Run the plugin in a duplicate of the Kindling library.`);
  if (p.mismatched.length) blockers.push(`This file differs from the Kindling library: ${p.mismatched[0]}.`);
  const available = await figma.listAvailableFontsAsync();
  // Loading every font in the file is the slow part, so only Apply does it.
  const absent = loadFonts ? await loadFileFonts() : [];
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

const status = (text: string, progress: number) => figma.ui.postMessage({ type: 'status', text, progress });

figma.ui.onmessage = async (msg: ToCode) => {
  if (msg.type === 'close') { figma.closePlugin(); return; }
  if (msg.type === 'undo') { figma.triggerUndo(); return; }
  try {
    if (msg.type === 'apply') { status('Reading your file', 0.05); await breathe(); }
    const { p, name, blockers, notes, load } = await check(msg.code, msg.type === 'apply');
    if (msg.type === 'preview' || blockers.length) {
      figma.ui.postMessage({ type: 'preview', name, summary: summarise(p), count: p.changes.length, blockers, notes, sample: p.changes.filter((c) => c.from.startsWith('#') && c.to.startsWith('#')).sort((a, b) => Number(b.variable.startsWith('color/brand/')) - Number(a.variable.startsWith('color/brand/'))).slice(0, 8).map((c) => ({ name: c.variable, from: c.from, to: c.to })) });
      return;
    }
    status('Applying your theme', 0.5);
    await breathe();
    for (const f of load) await figma.loadFontAsync(f);
    let n = 0;
    figma.commitUndo(); // each Apply is its own undo step
    for (let attempt = 0; ; attempt++) {
      const { list } = await collections();
      const step = async (done: number, total: number) => { if (done % 8 && done < total) return; status('Applying your theme', 0.5 + 0.5 * (done / total)); await breathe(); };
      try { n = await apply(plan(toFigmaVariables(parseThemeCode(cleanCode(msg.code)).theme, undefined, { full: true }), list), list, step); break; } catch (e) {
        // all or nothing: apply() has put every value back. Load the font Figma names and try again.
        const more = unloadedFonts(e instanceof Error ? e.message : String(e));
        if (!more.length || attempt >= 8) throw e;
        for (const f of more) await figma.loadFontAsync(f);
      }
    }
    figma.commitUndo();
    figma.ui.postMessage({ type: 'applied', name, count: n, summary: summarise(p) });
  } catch (e) {
    figma.ui.postMessage({ type: 'error', message: !(e instanceof ThemeConfigError) ? 'Something went wrong. Nothing was changed.' : /JSON|must have "kindling"|must be an object/.test(e.message) ? 'That isn’t a Kindling theme code. In Kindling Studio, copy the theme code and paste all of it here.' : `This theme code has a problem: ${e.message}.` });
  }
};
