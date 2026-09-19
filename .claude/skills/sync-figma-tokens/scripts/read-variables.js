// use_figma (read-only). Returns { total, chunks: n, chunk: <i>, sum, text } for chunk index CHUNK (set before running).
const CHUNK = 0; const SIZE = 14000;
const vars = await figma.variables.getLocalVariablesAsync(); const cols = await figma.variables.getLocalVariableCollectionsAsync(); const byId = Object.fromEntries(vars.map(v => [v.id, v]));
const hex = (c) => '#' + [c.r, c.g, c.b].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('') + (c.a !== undefined && c.a < 1 ? Math.round(c.a * 255).toString(16).padStart(2, '0') : '');
const conv = (v, x) => { if (x && x.type === 'VARIABLE_ALIAS') return '{' + byId[x.id].name + '}'; if (x && x.type === 'VARIABLE_EXPRESSION') return 'EXPR:' + x.expressionFunction + ':' + x.expressionArguments.map(a => a && a.type === 'VARIABLE_ALIAS' ? '{' + byId[a.id].name + '}' : JSON.stringify(a)).join(','); if (x && typeof x === 'object' && x.color && x.color.type === 'VARIABLE_ALIAS' && typeof x.opacity === 'number') return 'EXPR:COMPOSE_COLOR:{' + byId[x.color.id].name + '},' + x.opacity; if (v.resolvedType === 'COLOR' && x && typeof x === 'object') return hex(x); if (v.resolvedType === 'EASING' && x && typeof x === 'object') return JSON.stringify(x); return String(x); };
const T = { COLOR: 'c', FLOAT: 'n', STRING: 's', BOOLEAN: 'b', TIMING: 't', EASING: 'e' };
let all = '';
for (const col of cols) { all += '#' + col.name + '|' + col.modes.map(m => m.name).join(',') + '\n'; for (const id of col.variableIds) { const v = byId[id]; all += v.name + '|' + T[v.resolvedType] + '|' + col.modes.map(m => conv(v, v.valuesByMode[m.modeId])).join('|') + (v.description ? '|' + v.description.replace(/\n/g, ' ') : '') + '\n'; } }
const sum = (s) => { let r = 0; for (let i = 0; i < s.length; i++) r = (r + s.charCodeAt(i) * (i % 7 + 1)) % 1000000007; return r; };
const text = all.slice(CHUNK * SIZE, (CHUNK + 1) * SIZE);
return { total: all.length, chunks: Math.ceil(all.length / SIZE), chunk: CHUNK, sum: sum(text), text };
