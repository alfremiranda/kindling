#!/usr/bin/env python3
"""gen_ac.py <component> <specVersion> <name> <ac_<name>.py> <out.ac.md>
Builds <name>.ac.md (YAML front matter + one block per criterion) from the AC tuples:
(section, id, title, given, when, then, source, testable, stories, wcag[, manual])."""
import sys, importlib.util, datetime

comp, version, name, src, out = sys.argv[1:6]
sp = importlib.util.spec_from_file_location('acdata', src)
m = importlib.util.module_from_spec(sp)
sp.loader.exec_module(m)
AC = m.AC


def q(s):
    return '"' + s.replace('\\', '\\\\').replace('"', '\\"') + '"'


total = len(AC)
testable = sum(1 for a in AC if a[7])
lines = ['---', f'component: {comp}', f'spec: {name}.spec.json', f'specVersion: {version}', f'generated: "{datetime.date.today().isoformat()}"',
         'sections: [building, interaction, transition, responsive, accessibility, content, composition]',
         f'counts: {{ total: {total}, testable: {testable}, manual: {total - testable} }}', 'criteria:']
for a in AC:
    section, cid, title, given, when, then, source, ok, stories, wcag = a[:10]
    manual = a[10] if len(a) > 10 else None
    parts = [f'id: {comp}-{cid}', f'section: {section}', f'title: {q(title)}', f'given: {q(given)}', f'when: {q(when)}', f'then: {q(then)}', f'source: {q(source)}', f'testable: {"true" if ok else "false"}']
    if manual:
        parts.append(f'manual: {q(manual)}')
    parts.append('stories: [' + ', '.join(q(s) for s in stories) + ']')
    if wcag:
        parts.append('wcag: [' + ', '.join(q(w) for w in wcag) + ']')
    lines.append('  - { ' + ', '.join(parts) + ' }')
lines += ['---', '']
for a in AC:
    section, cid, title, given, when, then, source, ok, stories, wcag = a[:10]
    manual = a[10] if len(a) > 10 else None
    lines += [f'### {comp}-{cid} — {title}', f'Given {given}', f'When {when}', f'Then {then}', f'- source: {source}', f'- testable: {"true" if ok else "false"}']
    if manual:
        lines.append(f'- manual: {manual}')
    lines.append('- stories: [' + ', '.join(stories) + ']')
    if wcag:
        lines.append('- wcag: ' + ', '.join(wcag))
    lines.append('')
open(out, 'w', encoding='utf-8').write('\n'.join(lines))
print('wrote', out, total)
