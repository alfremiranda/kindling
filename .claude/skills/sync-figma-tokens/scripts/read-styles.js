// use_figma (read-only). Text Styles + Effect Styles with their variable bindings, compact.
const vars = await figma.variables.getLocalVariablesAsync(); const byId = Object.fromEntries(vars.map(v => [v.id, v]));
const nm = (b) => b && byId[b.id] ? '{' + byId[b.id].name + '}' : '';
const text = (await figma.getLocalTextStylesAsync()).map(s => { const b = s.boundVariables || {}; return [s.name, s.fontName.family, s.fontName.style, s.fontSize, JSON.stringify(s.lineHeight), JSON.stringify(s.letterSpacing), nm(b.fontFamily), nm(b.fontWeight), nm(b.fontSize), nm(b.lineHeight), nm(b.letterSpacing)].join('|'); });
const effects = (await figma.getLocalEffectStylesAsync()).map(s => s.name + '|' + JSON.stringify(s.effects.map(e => ({ type: e.type, x: e.offset && e.offset.x, y: e.offset && e.offset.y, blur: e.radius, spread: e.spread, colorVar: e.boundVariables && e.boundVariables.color ? byId[e.boundVariables.color.id].name : undefined, color: e.color }))));
const paints = (await figma.getLocalPaintStylesAsync()).filter(p => p.paints.some(x => x.type.startsWith('GRADIENT'))).map(p => p.name + '|' + JSON.stringify(p.paints));
return { text, effects, gradients: paints };
