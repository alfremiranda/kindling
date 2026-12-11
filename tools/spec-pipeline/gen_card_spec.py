#!/usr/bin/env python3
"""Card spec from the Figma 08 block (blocks/card.yaml, checksum 2691 / 965132) plus the canvas read of set 366:6223."""
import json, sys, subprocess, datetime, os
S = os.path.dirname(os.path.abspath(__file__))  # tools/spec-pipeline (blocks/ lives here)
R = os.path.dirname(os.path.dirname(S))  # repo root
block = json.loads(subprocess.check_output(['node', '-e', "const y=require('yaml');process.stdout.write(JSON.stringify(y.parse(require('fs').readFileSync(process.argv[1],'utf8'))))", S + '/blocks/card.yaml'], cwd=R))
now = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
ids = {'outlined': '366:6171', 'elevated': '366:6198'}
matrix = [{'variant': v, 'state': 'default', 'figmaNode': ids[v]} for v in ('outlined', 'elevated')]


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
    tok('root', 'background', 'card/background', 'color/background/raised'),
    tok('root', 'border', 'card/border', 'color/border/subtle', variant='outlined'),
    tok('media', 'background', 'card/media/background', 'color/background/muted'),
    tok('root', 'border', 'card/border/hover', 'color/border/strong', variant='outlined'),
    tok('title', 'foreground', 'card/title/foreground', 'color/foreground/default'),
    tok('description', 'foreground', 'card/description/foreground', 'color/foreground/muted'),
    tok('root', 'border', 'color/action/primary/focus', None, tier='semantic'),
    tok('root', 'border', 'size/border/focus', 'size/3', tier='semantic'),
    tok('root', 'radius', 'radius/surface', 'radius/16', tier='semantic'),
    tok('root', 'border', 'size/border/default', 'size/1', tier='semantic', variant='outlined'),
    tok('root', 'shadow', 'elevation/2', None, tier='semantic', variant='elevated'),
    tok('root', 'shadow', 'elevation/3', None, tier='semantic', variant='elevated'),
    tok('content', 'padding', 'spacing/inset/md', 'spacing/16', tier='semantic'),
    tok('content', 'gap', 'spacing/stack/sm', 'spacing/12', tier='semantic'),
    tok('header', 'gap', 'spacing/inline/xs', 'spacing/4', tier='semantic'),
    tok('footer', 'gap', 'spacing/inline/sm', 'spacing/8', tier='semantic'),
    tok('title', 'font', 'typography/heading/sm', None, tier='semantic'),
    tok('description', 'font', 'typography/body/sm', None, tier='semantic'),
]
figma = {'fileKey': 'llucUVF9uhsKKOhCMVuSpx', 'node': '366:6223', 'frame': '368:6369', 'version': block['specVersion'], 'readAt': now}
stateModel = {'variant': {'name': 'state', 'values': ['default']},
              'booleans': [{'name': 'media', 'note': 'Figma Media: present when the media slot has content'},
                           {'name': 'description'}, {'name': 'body'}, {'name': 'footer'},
                           {'name': 'second-action', 'note': 'Figma Second action: a second ds-button in the footer slot'}],
              'precedence': []}
parts = [{k: v for k, v in p.items() if k in ('name', 'public', 'reason')} for p in block['parts']]
anatomy = [{'part': 'root', 'role': 'root'},
           {'part': 'media', 'role': 'media', 'slot': 'media', 'optional': True},
           {'part': 'header', 'role': 'header', 'optional': True},
           {'part': 'body', 'role': 'body', 'slot': 'default', 'optional': True},
           {'part': 'footer', 'role': 'footer', 'slot': 'footer', 'optional': True}]
a11y = dict(block['a11y'])
a11y.pop('targetSize', None)  # the card is not a target (the schema's minimum is 24); the stretched link is the target
flags = block['flags'] + [
    {'code': 'padding-differs-by-layout-mode', 'severity': 'info', 'detail': 'spacing/inset/md is 24 in the Desktop Layout mode and 16 on Mobile; the component reads the token, so it follows the mode.'},
    {'code': 'width-is-360-only-on-canvas', 'severity': 'info', 'detail': 'The variants are 360 wide on the canvas; the component fills its container (behavior[0]).'}]
needsHumanReview = []
storyPlan = [
    {'name': 'Playground', 'kind': 'playground'},
    {'name': 'Outlined', 'kind': 'variant', 'args': {'variant': 'outlined'}},
    {'name': 'Elevated', 'kind': 'variant', 'args': {'variant': 'elevated'}},
    {'name': 'Without Media', 'kind': 'variant'},
    {'name': 'One Action', 'kind': 'variant'},
    {'name': 'Clickable', 'kind': 'composition'},
    {'name': 'In A List', 'kind': 'composition'},
    {'name': 'Long Content', 'kind': 'responsive'},
    {'name': 'Overview', 'kind': 'overview'},
]
spec = {'$schema': 'https://kindling.dev/schemas/component-spec.schema.json', 'name': 'Card', 'tag': 'ds-card', 'className': 'DsCard', 'folder': 'card', 'layer': 'molecule',
        'figma': figma, 'specVersion': block['specVersion'], 'status': block['status'],
        'description': 'Card: a grouping surface for related content: optional 16:9 media, a title and a description, a body slot and one or two footer actions, outlined or elevated. Not interactive by itself; a clickable card is one link stretched over it.',
        'props': block['props'], 'parts': parts, 'stateModel': stateModel, 'matrix': matrix, 'anatomy': anatomy, 'tokens': tokens,
        'typography': {'strategy': 'text-style', 'bindings': block['typography']['styles']}, 'a11y': a11y, 'events': [],
        'behavior': block['behavior'], 'content': block['content'], 'links': block['links'], 'flags': flags,
        'needsToken': [], 'needsHumanReview': needsHumanReview, 'storyPlan': storyPlan, 'acOutline': []}
out = sys.argv[1]
open(out, 'w', encoding='utf-8').write(json.dumps(spec, indent=2, ensure_ascii=False) + '\n')
print('wrote', out, len(matrix), 'matrix', len(tokens), 'tokens')
