#!/usr/bin/env python3
"""Tooltip spec from the Figma 08 block (blocks/tooltip.yaml, checksum 3777 / 62 lines, specVersion 0.3.0) plus the canvas read of set 378:7284."""
import json, sys, subprocess, datetime, os
S = os.path.dirname(os.path.abspath(__file__))  # tools/spec-pipeline (blocks/ lives here)
R = os.path.dirname(os.path.dirname(S))  # repo root
block = json.loads(subprocess.check_output(['node', '-e', "const y=require('yaml');process.stdout.write(JSON.stringify(y.parse(require('fs').readFileSync(process.argv[1],'utf8'),{uniqueKeys:false})))", S + '/blocks/tooltip.yaml'], cwd=R))
# The moment of the real use_figma read of the block and the set (blocks/tooltip.yaml, checksum 4328 / 66 lines). Regenerating the spec
# from the saved block is not a new read, so it must not move this.
now = '2026-12-02T21:30:00Z'
IDS = {'top': '378:7260', 'bottom': '378:7266', 'start': '378:7272', 'end': '378:7278'}
matrix = [{'variant': p, 'state': 'default', 'booleans': ['arrow'], 'figmaNode': n} for p, n in IDS.items()]


def tok(part, prop, path, alias=None, tier='component', state=None):
    t = {'part': part, 'property': prop}
    if state:
        t['state'] = state
    t['path'] = path
    t['tier'] = tier
    if alias:
        t['aliasOf'] = alias
    t['modeInvariant'] = False
    return t


tokens = [
    tok('bubble', 'background', 'tooltip/background', 'color/background/inverse'),
    tok('bubble', 'foreground', 'tooltip/foreground', 'color/foreground/inverse'),
    tok('bubble', 'width', 'tooltip/max-width', 'size/240'),
    tok('bubble', 'gap', 'tooltip/offset', 'spacing/inline/sm'),  # measured to the arrow tip (ruled 2026-12-02)
    tok('bubble', 'radius', 'radius/indicator', 'radius/4', tier='semantic'),
    tok('bubble', 'padding', 'spacing/inline/sm', 'spacing/8', tier='semantic'),
    tok('bubble', 'padding', 'spacing/inline/xs', 'spacing/4', tier='semantic'),
    tok('bubble', 'shadow', 'elevation/2', None, tier='semantic'),
    tok('bubble', 'font', 'typography/body/sm', None, tier='semantic'),
    tok('bubble', 'duration', 'duration/fast', None, tier='semantic'),
]
figma = {'fileKey': 'llucUVF9uhsKKOhCMVuSpx', 'node': '378:7284', 'frame': '383:7226', 'version': block['specVersion'], 'readAt': now}
stateModel = {'variant': {'name': 'state', 'values': ['default']},
              'booleans': [{'name': 'arrow', 'note': 'Figma Arrow; placement top, bottom, start and end are the variants'}],
              'precedence': block['stateModel']['precedence']}
parts = [{k: v for k, v in p.items() if k in ('name', 'public', 'reason')} for p in block['parts']]
anatomy = [{'part': 'bubble', 'role': 'root', 'slot': 'default'}, {'part': 'arrow', 'role': 'decoration', 'optional': True}]
a11y = {'pattern': block['a11y']['pattern'],
        'role': block['a11y']['role'],
        'accessibleName': 'the tooltip never names itself; purpose=description describes the trigger, purpose=label names an icon-only trigger',
        'keyboard': block['a11y']['keyboard'],
        'focus': {'model': 'none', 'ring': block['a11y']['focus']['ring']},
        'states': 'open -> showPopover() in the top layer; closed -> hidePopover(); the trigger carries the relationship (aria-describedby, or aria-labelledby for purpose=label)',
        'reducedMotion': block['a11y']['reducedMotion']}
props = []
for pr in block['props']:
    p = {k: v for k, v in pr.items() if k != 'required'}
    if pr.get('required'):
        p['note'] = 'required: ' + pr.get('note', '')
    props.append(p)
needsHumanReview = []
storyPlan = [
    {'name': 'Playground', 'kind': 'playground'},
    {'name': 'Placement', 'kind': 'variant'},
    {'name': 'Without Arrow', 'kind': 'variant', 'args': {'arrow': False}},
    {'name': 'Icon Button', 'kind': 'variant', 'args': {'purpose': 'label'}},
    {'name': 'Near The Edge', 'kind': 'variant'},
    {'name': 'Overview', 'kind': 'overview'},
]
spec = {'$schema': 'https://kindling.dev/schemas/component-spec.schema.json', 'name': 'Tooltip', 'tag': 'ds-tooltip', 'className': 'DsTooltip', 'folder': 'tooltip', 'layer': 'atom',
        'figma': figma, 'specVersion': block['specVersion'], 'status': block['status'],
        'description': 'Tooltip: a short plain-text hint for a trigger, shown on hover and focus, hoverable and dismissible with Escape (WCAG 1.4.13). The host is role=tooltip and lives in the top layer (popover=manual); it flips and shifts to stay in view. The trigger gets aria-describedby, or, for an icon-only trigger, aria-labelledby.',
        'props': props, 'parts': parts, 'stateModel': stateModel, 'matrix': matrix, 'anatomy': anatomy, 'tokens': tokens,
        'typography': {'strategy': 'text-style', 'bindings': {'label': 'typography/body/sm'}}, 'a11y': a11y, 'events': [],
        'behavior': block['behavior'], 'content': block['content'], 'links': block['links'],
        'flags': block['flags'] + [{'code': 'raw-arrow', 'severity': 'info', 'detail': 'The arrow is a 10 by 5 px triangle drawn in CSS (a clip-path), as Figma draws it; its size is not a token. The bubble is positioned by CSS anchor positioning with a script that keeps it in the viewport and aims the arrow, and by the script alone where the browser has none.'}],
        'needsToken': [], 'needsHumanReview': needsHumanReview, 'storyPlan': storyPlan, 'acOutline': []}
open(sys.argv[1], 'w', encoding='utf-8').write(json.dumps(spec, indent=2, ensure_ascii=False) + '\n')
print('wrote', sys.argv[1], len(matrix), 'matrix', len(tokens), 'tokens')
