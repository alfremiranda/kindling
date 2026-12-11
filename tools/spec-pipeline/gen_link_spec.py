#!/usr/bin/env python3
"""Link spec from the Figma 08 block (blocks/link.yaml, checksum 2486 / 1006116) plus the canvas read of set 403:8598."""
import json, sys, subprocess, datetime, os
S = os.path.dirname(os.path.abspath(__file__))  # tools/spec-pipeline (blocks/ lives here)
R = os.path.dirname(os.path.dirname(S))  # repo root
block = json.loads(subprocess.check_output(['node', '-e', "const y=require('yaml');process.stdout.write(JSON.stringify(y.parse(require('fs').readFileSync(process.argv[1],'utf8'),{uniqueKeys:false})))", S + '/blocks/link.yaml'], cwd=R))
now = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
IDS = {('inline', 'md', 'default'): '403:8546', ('inline', 'md', 'hover'): '403:8550', ('inline', 'md', 'focus'): '403:8554', ('inline', 'sm', 'default'): '403:8559', ('inline', 'sm', 'hover'): '403:8563', ('inline', 'sm', 'focus'): '403:8567',
       ('standalone', 'md', 'default'): '403:8572', ('standalone', 'md', 'hover'): '403:8576', ('standalone', 'md', 'focus'): '403:8580', ('standalone', 'sm', 'default'): '403:8585', ('standalone', 'sm', 'hover'): '403:8589', ('standalone', 'sm', 'focus'): '403:8593'}
matrix = [{'variant': v, 'size': s, 'state': st, 'figmaNode': n} for (v, s, st), n in IDS.items()]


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


tokens = [
    tok('link', 'foreground', 'link/foreground/default', 'color/action/primary/hover', state='default'),
    tok('link', 'foreground', 'link/foreground/hover', 'color/action/primary/active', state='hover'),
    tok('link', 'border', 'color/action/primary/focus', None, tier='semantic', state='focus'),
    tok('link', 'border', 'size/border/focus', 'size/3', tier='semantic', state='focus'),
    tok('link', 'radius', 'radius/indicator', 'radius/4', tier='semantic'),
    tok('link', 'border', 'size/border/default', 'size/1', tier='semantic'),
    tok('link', 'border', 'size/border/strong', 'size/2', tier='semantic', state='hover'),
    tok('icon', 'gap', 'spacing/inline/xs', 'spacing/4', tier='semantic'),
    tok('icon', 'icon', 'size/icon/sm', 'size/16', tier='semantic'),
    tok('link', 'font', 'typography/label/md', None, tier='semantic', variant='standalone'),
    tok('link', 'font', 'typography/label/sm', None, tier='semantic', variant='standalone'),
]
figma = {'fileKey': 'llucUVF9uhsKKOhCMVuSpx', 'node': '403:8598', 'frame': '406:8830', 'version': block['specVersion'], 'readAt': now}
stateModel = {'variant': {'name': 'state', 'values': ['default', 'hover', 'focus']},
              'booleans': [{'name': 'icon', 'note': 'Figma Icon + Glyph; external sets it automatically'}],
              'precedence': []}
parts = [{k: v for k, v in p.items() if k in ('name', 'public', 'reason')} for p in block['parts']]
anatomy = [{'part': 'link', 'role': 'root', 'slot': 'default'}, {'part': 'icon', 'role': 'icon', 'slot': 'icon', 'optional': True}]
a11y = {'pattern': 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a',
        'role': block['a11y']['role'],
        'accessibleName': block['a11y']['name'],
        'keyboard': block['a11y']['keyboard'],
        'focus': {'model': 'single', 'ring': block['a11y']['focus']['ring']},
        'targetSize': 24,
        'states': 'external -> the new tab is announced by a hidden " (opens in a new tab)" in the name; no href -> not a link, text only',
        'reducedMotion': 'the colour change is the only transition',
        'note': block['a11y']['inText'] + '. Target size: ' + block['a11y']['targetSize']}
a11y.pop('note')
props = [{k: v for k, v in pr.items() if k != 'required'} | ({'note': ('required: ' + pr['note']) if pr.get('required') else pr.get('note', '')} if pr.get('required') else {}) for pr in block['props']] + [{'name': 'external-label', 'type': 'string', 'default': 'opens in a new tab', 'note': 'code-only; the hidden words an external link adds to its name, to translate for the page\'s language (as Alert has dismiss-label)'}]
flags = block['flags'] + [
    {'code': 'contrast-number', 'severity': 'info', 'detail': 'The block says 5.45:1 or more; measured on real rendered surfaces the lowest is 5.43:1 (muted, light), still over 4.5:1 (link-qa-16). Docs state 5.43; the block\'s number is Cowork\'s to correct.'},
    {'code': 'visited-one-colour', 'severity': 'info', 'detail': 'Visited and active keep the one link colour, with no token of their own (ruled 2026-11-10). Author styles beat the browser\'s visited colour, and inline links stay underlined, so a state is never colour alone.'}]
needsHumanReview = []
storyPlan = [
    {'name': 'Playground', 'kind': 'playground'},
    {'name': 'Inline', 'kind': 'variant', 'args': {'variant': 'inline'}},
    {'name': 'Standalone', 'kind': 'variant', 'args': {'variant': 'standalone'}},
    {'name': 'External', 'kind': 'variant'},
    {'name': 'With Icon', 'kind': 'variant'},
    {'name': 'Overview', 'kind': 'overview'},
]
spec = {'$schema': 'https://kindling.dev/schemas/component-spec.schema.json', 'name': 'Link', 'tag': 'ds-link', 'className': 'DsLink', 'folder': 'link', 'layer': 'atom',
        'figma': figma, 'specVersion': block['specVersion'], 'status': block['status'],
        'description': 'Link: a link that goes somewhere, inline in running text (always underlined) or standalone (the label text style), with an external variant that opens a new tab and says so. A native anchor in the shadow root with delegated focus; with no href it is plain text.',
        'props': props, 'parts': parts, 'stateModel': stateModel, 'matrix': matrix, 'anatomy': anatomy, 'tokens': tokens,
        'typography': {'strategy': 'text-style', 'bindings': {'inline': 'inherit', 'standalone-md': 'typography/label/md', 'standalone-sm': 'typography/label/sm'}}, 'a11y': a11y, 'events': [],
        'behavior': block['behavior'], 'content': block['content'], 'links': block['links'], 'flags': flags,
        'needsToken': [], 'needsHumanReview': needsHumanReview, 'storyPlan': storyPlan, 'acOutline': []}
open(sys.argv[1], 'w', encoding='utf-8').write(json.dumps(spec, indent=2, ensure_ascii=False) + '\n')
print('wrote', sys.argv[1], len(matrix), 'matrix', len(tokens), 'tokens')
