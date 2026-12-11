#!/usr/bin/env python3
"""Dialog spec from the Figma 08 block (blocks/dialog.yaml, checksum 4606 / 1605866) plus the canvas read of set 372:6735."""
import json, sys, subprocess, datetime, os
S = os.path.dirname(os.path.abspath(__file__))  # tools/spec-pipeline (blocks/ lives here)
R = os.path.dirname(os.path.dirname(S))  # repo root
block = json.loads(subprocess.check_output(['node', '-e', "const y=require('yaml');process.stdout.write(JSON.stringify(y.parse(require('fs').readFileSync(process.argv[1],'utf8'))))", S + '/blocks/dialog.yaml'], cwd=R))
now = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
ids = {('md', 'default'): '372:6547', ('sm', 'default'): '372:6578', ('lg', 'default'): '372:6609', ('md', 'destructive'): '372:6640', ('sm', 'destructive'): '372:6673', ('lg', 'destructive'): '372:6704'}
matrix = [{'variant': f'{i}', 'size': s, 'state': 'default', 'figmaNode': n} for (s, i), n in ids.items()]


def tok(part, prop, path, alias=None, tier='component', variant=None):
    t = {'part': part, 'property': prop}
    if variant:
        t['variant'] = variant
    t['path'] = path
    t['tier'] = tier
    if alias:
        t['aliasOf'] = alias
    t['modeInvariant'] = False
    return t


tokens = [
    tok('root', 'background', 'dialog/background', 'color/background/raised'),
    tok('root', 'border', 'dialog/border', 'color/border/subtle'),
    tok('title', 'foreground', 'dialog/title/foreground', 'color/foreground/default'),
    tok('body', 'foreground', 'dialog/body/foreground', 'color/foreground/muted'),
    tok('close', 'foreground', 'dialog/close/foreground', 'color/foreground/muted'),
    tok('root', 'border', 'dialog/divider', 'color/border/subtle'),
    tok('root', 'background', 'dialog/scrim', 'color/overlay/scrim'),
    tok('root', 'width', 'dialog/width/sm', 'size/400', variant='sm'),
    tok('root', 'width', 'dialog/width/md', 'size/560', variant='md'),
    tok('root', 'width', 'dialog/width/lg', 'size/720', variant='lg'),
    tok('root', 'radius', 'radius/surface', 'radius/16', tier='semantic'),
    tok('root', 'border', 'size/border/default', 'size/1', tier='semantic'),
    tok('root', 'shadow', 'elevation/5', None, tier='semantic'),
    tok('header', 'padding', 'spacing/inset/md', 'spacing/16', tier='semantic'),
    tok('header', 'padding', 'spacing/stack/sm', 'spacing/12', tier='semantic'),
    tok('header', 'gap', 'spacing/inline/md', 'spacing/12', tier='semantic'),
    tok('body', 'padding', 'spacing/stack/xs', 'spacing/8', tier='semantic'),
    tok('body', 'gap', 'spacing/stack/sm', 'spacing/12', tier='semantic'),
    tok('footer', 'gap', 'spacing/inline/sm', 'spacing/8', tier='semantic'),
    tok('root', 'padding', 'spacing/inline/lg', 'spacing/16', tier='semantic'),
    tok('close', 'radius', 'radius/control', 'radius/6', tier='semantic'),
    tok('close', 'height', 'size/component/sm', 'size/32', tier='semantic'),
    tok('close', 'icon', 'size/icon/md', 'size/20', tier='semantic'),
    tok('title', 'font', 'typography/heading/sm', None, tier='semantic'),
    tok('body', 'font', 'typography/body/md', None, tier='semantic'),
]
figma = {'fileKey': 'llucUVF9uhsKKOhCMVuSpx', 'node': '372:6735', 'frame': '373:6712', 'version': block['specVersion'], 'readAt': now}
stateModel = {'variant': {'name': 'state', 'values': ['default']},
              'booleans': [{'name': 'description'}, {'name': 'body'}, {'name': 'footer'}, {'name': 'secondary-action'}, {'name': 'close-button'}],
              'precedence': []}
parts = [{k: v for k, v in p.items() if k in ('name', 'public', 'reason')} for p in block['parts']]
anatomy = [{'part': 'root', 'role': 'dialog'},
           {'part': 'header', 'role': 'header'},
           {'part': 'title', 'role': 'heading', 'slot': 'title'},
           {'part': 'close', 'role': 'button', 'optional': True},
           {'part': 'body', 'role': 'body', 'slot': 'default'},
           {'part': 'footer', 'role': 'footer', 'slot': 'footer', 'optional': True}]
a11y = dict(block['a11y'])
f = a11y['focus']
a11y['focus'] = {'model': 'trap', 'initial': f['initial'], 'ring': f['ring'], 'note': 'Focus returns ' + f['return'] + '.'}
events = [{'name': e['name'].replace('<prefix>', 'ds'), 'detail': e['detail'], 'when': e['when']} for e in block['events']]
flags = block['flags'] + [
    {'code': 'description-is-the-first-paragraph', 'severity': 'info', 'detail': 'The description is the first element of the body when it is a paragraph; the native dialog is described by it (ariaDescribedByElements, aria-description where that is missing).'},
    {'code': 'actions-by-attribute', 'severity': 'info', 'detail': 'An element with data-ds-close closes the dialog with reason action and its value as the return value; a form method=dialog cannot cross the shadow boundary.'},
    {'code': 'scrim-is-the-backdrop', 'severity': 'info', 'detail': 'dialog/scrim paints the native ::backdrop; z/overlay does not apply in the top layer.'}]
needsHumanReview = []
storyPlan = [
    {'name': 'Playground', 'kind': 'playground'},
    {'name': 'Sizes', 'kind': 'variant'},
    {'name': 'Destructive', 'kind': 'variant', 'args': {'intent': 'destructive'}},
    {'name': 'No Close Button', 'kind': 'variant', 'args': {'closable': False}},
    {'name': 'Scrolling', 'kind': 'variant'},
    {'name': 'With Toast', 'kind': 'composition'},
    {'name': 'Overview', 'kind': 'overview'},
]
spec = {'$schema': 'https://kindling.dev/schemas/component-spec.schema.json', 'name': 'Dialog', 'tag': 'ds-dialog', 'className': 'DsDialog', 'folder': 'dialog', 'layer': 'molecule',
        'figma': figma, 'specVersion': block['specVersion'], 'status': block['status'],
        'description': 'Dialog: a modal for a task or a decision that needs an answer before the person continues, in three widths and two intents (default and destructive). A native dialog opened with showModal, with a fixed header and footer around a scrolling body, focus moved in and returned, and the topmost toast host while it is open.',
        'props': block['props'], 'parts': parts, 'stateModel': stateModel, 'matrix': matrix, 'anatomy': anatomy, 'tokens': tokens,
        'typography': {'strategy': 'text-style', 'bindings': block['typography']['styles']}, 'a11y': a11y, 'events': events,
        'behavior': block['behavior'], 'content': block['content'], 'links': block['links'], 'flags': flags,
        'needsToken': [], 'needsHumanReview': needsHumanReview, 'storyPlan': storyPlan, 'acOutline': []}
open(sys.argv[1], 'w', encoding='utf-8').write(json.dumps(spec, indent=2, ensure_ascii=False) + '\n')
print('wrote', sys.argv[1], len(matrix), 'matrix', len(tokens), 'tokens')
