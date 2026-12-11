#!/usr/bin/env python3
"""Alert spec from the Figma 08 block (blocks/alert.yaml, checksum 3530 / 1279866) plus the canvas read of set 348:5185."""
import json, sys, subprocess, datetime, os
S = '/private/tmp/claude-501/-Users-alfremiranda-Projects-kindling/f4c2a0da-6fb9-42a2-9514-328bb19dd1f5/scratchpad'
R = os.path.dirname(os.path.dirname(S))  # repo root
block = json.loads(subprocess.check_output(['node', '-e', "const y=require('yaml');process.stdout.write(JSON.stringify(y.parse(require('fs').readFileSync(process.argv[1],'utf8'))))", S + '/blocks/alert.yaml'], cwd=R))
now = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
TONES = ['neutral', 'info', 'success', 'warning', 'danger']
ids = {'neutral': '348:5036', 'info': '348:5069', 'success': '348:5098', 'warning': '348:5127', 'danger': '348:5156'}
matrix = [{'variant': t, 'state': 'default', 'figmaNode': ids[t]} for t in TONES]


def tok(part, prop, path, alias=None, tier='component', variant=None, state=None):
    t = {'part': part, 'property': prop}
    if variant:
        t['variant'] = variant
    if state:
        t['state'] = state
    t['path'] = path
    t['tier'] = tier
    if alias:
        t['aliasOf'] = alias
    t['modeInvariant'] = False
    return t


tokens = []
for tone in TONES:
    tokens.append(tok('root', 'background', f'alert/background/{tone}', f'color/status/{tone}/surface', variant=tone))
    tokens.append(tok('root', 'border', f'alert/border/{tone}', f'color/status/{tone}/border', variant=tone))
    tokens.append(tok('icon', 'foreground', f'alert/icon/{tone}', f'color/status/{tone}/border-strong', variant=tone))
tokens += [
    tok('title', 'foreground', 'alert/title/foreground', 'color/foreground/default'),
    tok('body', 'foreground', 'alert/body/foreground', 'color/foreground/default'),
    tok('close', 'foreground', 'alert/close/foreground', 'color/foreground/muted'),
    tok('root', 'padding', 'spacing/inline/lg', 'spacing/16', tier='semantic'),
    tok('root', 'padding', 'spacing/inset/sm', 'spacing/12', tier='semantic'),
    tok('root', 'gap', 'spacing/inline/md', 'spacing/12', tier='semantic'),
    tok('content', 'gap', 'spacing/inline/xs', 'spacing/4', tier='semantic'),
    tok('actions', 'gap', 'spacing/inline/sm', 'spacing/8', tier='semantic'),
    tok('actions', 'padding', 'spacing/inline/sm', 'spacing/8', tier='semantic'),
    tok('root', 'radius', 'radius/container', 'radius/12', tier='semantic'),
    tok('close', 'radius', 'radius/control', 'radius/6', tier='semantic'),
    tok('root', 'border', 'size/border/default', 'size/1', tier='semantic'),
    tok('icon', 'icon', 'size/icon/md', 'size/20', tier='semantic'),
    tok('close', 'icon', 'size/icon/sm', 'size/16', tier='semantic'),
    tok('close', 'height', 'size/component/xs', 'size/24', tier='semantic'),
    tok('title', 'font', 'typography/label/md', None, tier='semantic'),
    tok('body', 'font', 'typography/body/sm', None, tier='semantic'),
]
figma = {'fileKey': 'llucUVF9uhsKKOhCMVuSpx', 'node': '348:5185', 'frame': '350:5103', 'version': block['specVersion'], 'readAt': now}
stateModel = {'variant': {'name': 'state', 'values': ['default']},
              'booleans': [{'name': 'dismissible'},
                           {'name': 'title', 'note': 'Figma Title: present when the title slot has content'},
                           {'name': 'actions', 'note': 'Figma Actions: present when the actions slot has content'},
                           {'name': 'second-action', 'note': 'Figma Second action: a second ds-button in the actions slot'}],
              'precedence': []}
parts = [{k: v for k, v in p.items() if k in ('name', 'public', 'reason')} for p in block['parts']]
anatomy = [{'part': 'root', 'role': 'root'},
           {'part': 'icon', 'role': 'icon'},
           {'part': 'title', 'role': 'heading', 'slot': 'title', 'optional': True},
           {'part': 'body', 'role': 'body', 'slot': 'default'},
           {'part': 'actions', 'role': 'actions', 'slot': 'actions', 'optional': True},
           {'part': 'close', 'role': 'button', 'optional': True}]
a11y = dict(block['a11y'])
a11y['targetSize'] = {'min': 24, 'note': a11y['targetSize']['note']}
events = [{'name': e['name'].replace('<prefix>', 'ds'), 'detail': e['detail'], 'when': e['when']} for e in block['events']]
flags = block['flags'] + [
    {'code': 'close-icon-binding', 'severity': 'info', 'detail': "The Close icon's stroke is bound to a variable in the Success variant only (four of five are unbound). Code uses alert/close/foreground for all five, which is what the token is for."},
    {'code': 'no-close-states', 'severity': 'info', 'detail': 'Figma draws no hover, pressed or focus state for the close button. Built with the library defaults: color/overlay/hover for hover and the F13a focus double ring.'},
    {'code': 'width-is-480-only-on-canvas', 'severity': 'info', 'detail': 'The variants are 480 wide on the canvas; the component fills its container (behavior[0]).'}]
needsHumanReview = [
    {'code': 'part-visibility', 'where': 'close button states',
     'question': 'Figma draws the close button in one state only. Built: hover is color/overlay/hover (the same tint the ghost Button uses) and keyboard focus is the library double ring (F13a). Right?',
     'options': ['as built', 'a dedicated alert/close/background/hover token (name it)']},
    {'code': 'part-visibility', 'where': 'focus after dismiss',
     'question': 'The block says focus moves to "the next sensible element, never <body>". Built: the next focusable element after the alert in document order; if there is none, the previous one; if there is none, the alert\'s parent region (made focusable with tabindex=-1). Focus is only moved when it was inside the alert. Right?',
     'options': ['as built', 'always the previous element', 'a consumer-supplied target']},
]
storyPlan = [
    {'name': 'Playground', 'kind': 'playground'},
    {'name': 'Neutral', 'kind': 'variant', 'args': {'tone': 'neutral'}},
    {'name': 'Info', 'kind': 'variant', 'args': {'tone': 'info'}},
    {'name': 'Success', 'kind': 'variant', 'args': {'tone': 'success'}},
    {'name': 'Warning', 'kind': 'variant', 'args': {'tone': 'warning'}},
    {'name': 'Danger', 'kind': 'variant', 'args': {'tone': 'danger'}},
    {'name': 'Body Only', 'kind': 'variant'},
    {'name': 'With Actions', 'kind': 'variant'},
    {'name': 'One Action', 'kind': 'variant'},
    {'name': 'Dismissible', 'kind': 'variant', 'args': {'dismissible': True}},
    {'name': 'Announced', 'kind': 'composition'},
    {'name': 'Long Content', 'kind': 'responsive'},
    {'name': 'Overview', 'kind': 'overview'},
]
spec = {'$schema': 'https://kindling.dev/schemas/component-spec.schema.json', 'name': 'Alert', 'tag': 'ds-alert', 'className': 'DsAlert', 'folder': 'alert', 'layer': 'molecule',
        'figma': figma, 'specVersion': block['specVersion'], 'status': block['status'],
        'description': 'Alert: an inline message in five tones (neutral, info, success, warning, danger) with an optional title, one or two actions and a dismiss button. Read in order with the page; announced only when inserted after load; never auto-dismisses and never takes focus.',
        'props': block['props'], 'parts': parts, 'stateModel': stateModel, 'matrix': matrix, 'anatomy': anatomy, 'tokens': tokens,
        'typography': {'strategy': 'text-style', 'bindings': block['typography']['styles']}, 'a11y': a11y, 'events': events,
        'behavior': block['behavior'], 'content': block['content'], 'links': block['links'], 'flags': flags,
        'needsToken': [], 'needsHumanReview': needsHumanReview, 'storyPlan': storyPlan, 'acOutline': []}
out = sys.argv[1] if len(sys.argv) > 1 else S + '/alert.spec.json'
open(out, 'w', encoding='utf-8').write(json.dumps(spec, indent=2, ensure_ascii=False) + '\n')
print('wrote', out, len(matrix), 'matrix', len(tokens), 'tokens')
