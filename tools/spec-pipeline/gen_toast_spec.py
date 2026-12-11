#!/usr/bin/env python3
"""Toast spec from the Figma 08 block (blocks/toast.yaml, checksum 3615 / 1236651) plus the canvas read of set 359:5719."""
import json, sys, subprocess, datetime, os
S = os.path.dirname(os.path.abspath(__file__))  # tools/spec-pipeline (blocks/ lives here)
R = os.path.dirname(os.path.dirname(S))  # repo root
block = json.loads(subprocess.check_output(['node', '-e', "const y=require('yaml');process.stdout.write(JSON.stringify(y.parse(require('fs').readFileSync(process.argv[1],'utf8'))))", S + '/blocks/toast.yaml'], cwd=R))
now = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
TONES = ['neutral', 'info', 'success', 'warning', 'danger']
ids = {'neutral': '359:5622', 'info': '359:5643', 'success': '359:5662', 'warning': '359:5681', 'danger': '359:5700'}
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


tokens = [
    tok('root', 'background', 'toast/background', 'color/background/raised'),
    tok('root', 'width', 'toast/width', 'size/360'),
    tok('root', 'border', 'toast/border', 'color/border/subtle'),
    tok('title', 'foreground', 'toast/title/foreground', 'color/foreground/default'),
    tok('message', 'foreground', 'toast/message/foreground', 'color/foreground/muted'),
    tok('close', 'foreground', 'toast/close/foreground', 'color/foreground/muted'),
]
for tone in TONES:
    tokens.append(tok('icon', 'foreground', f'toast/icon/{tone}', f'color/status/{tone}/border-strong', variant=tone))
tokens += [
    tok('root', 'padding', 'spacing/inline/lg', 'spacing/16', tier='semantic'),
    tok('root', 'padding', 'spacing/inset/sm', 'spacing/12', tier='semantic'),
    tok('root', 'gap', 'spacing/inline/md', 'spacing/12', tier='semantic'),
    tok('content', 'gap', 'spacing/stack/2xs', 'spacing/2', tier='semantic'),
    tok('root', 'padding', 'spacing/inset/md', 'spacing/16', tier='semantic'),
    tok('root', 'gap', 'spacing/stack/xs', 'spacing/8', tier='semantic'),
    tok('root', 'radius', 'radius/container', 'radius/12', tier='semantic'),
    tok('close', 'radius', 'radius/control', 'radius/6', tier='semantic'),
    tok('root', 'border', 'size/border/default', 'size/1', tier='semantic'),
    tok('root', 'shadow', 'elevation/3', None, tier='semantic'),
    tok('icon', 'icon', 'size/icon/md', 'size/20', tier='semantic'),
    tok('close', 'icon', 'size/icon/sm', 'size/16', tier='semantic'),
    tok('close', 'height', 'size/component/xs', 'size/24', tier='semantic'),
    tok('title', 'font', 'typography/label/md', None, tier='semantic'),
    tok('message', 'font', 'typography/body/sm', None, tier='semantic'),
    tok('root', 'duration', 'duration/fast', None, tier='semantic'),
    tok('root', 'easing', 'easing/standard', None, tier='semantic'),
]
figma = {'fileKey': 'llucUVF9uhsKKOhCMVuSpx', 'node': '359:5719', 'frame': '361:5700', 'version': block['specVersion'], 'readAt': now}
stateModel = {'variant': {'name': 'state', 'values': ['default']},
              'booleans': [{'name': 'icon'},
                           {'name': 'title', 'note': 'Figma Title: present when the title slot has content'},
                           {'name': 'message', 'note': 'Figma Message: present when the default slot has content'},
                           {'name': 'action', 'note': 'Figma Action: present when the action slot has content'},
                           {'name': 'close', 'note': 'Figma Close: the closable prop'}],
              'precedence': []}
parts = [{k: v for k, v in p.items() if k in ('name', 'public', 'reason')} for p in block['parts']]
anatomy = [{'part': 'root', 'role': 'root'},
           {'part': 'icon', 'role': 'icon', 'optional': True},
           {'part': 'title', 'role': 'title', 'slot': 'title', 'optional': True},
           {'part': 'message', 'role': 'body', 'slot': 'default', 'optional': True},
           {'part': 'action', 'role': 'action', 'slot': 'action', 'optional': True},
           {'part': 'close', 'role': 'button', 'optional': True}]
a11y = dict(block['a11y'])
a11y['targetSize'] = {'min': 24, 'note': a11y['targetSize']['note']}
events = [{'name': e['name'].replace('<prefix>', 'ds'), 'detail': e['detail'], 'when': e['when']} for e in block['events']]
motion = [
    {'from': 'hidden', 'to': 'visible', 'preset': 'enter', 'duration': 'duration/fast', 'easing': 'easing/standard', 'properties': ['opacity', 'transform']},
    {'from': 'default', 'to': 'hover', 'preset': 'state', 'duration': 'duration/fast', 'easing': 'easing/standard', 'properties': ['close background']},
]
responsive = [
    {'device': 'mobile', 'change': 'The toaster sits at the bottom-centre of the viewport, as wide as the viewport less the offsets, up to the toast width.'},
    {'device': 'tablet', 'change': 'From 768 px wide the toaster moves to the bottom-end corner (bottom-right in left-to-right text).'},
]
flags = block['flags'] + [
    {'code': 'reduced-motion-appears', 'severity': 'info', 'detail': 'Ruled 2026-11-09: under reduced motion the toast appears without animation (every duration token is 0); no new token. The block says "fades or appears".'},
    {'code': 'react-controlled', 'severity': 'info', 'detail': 'Ruled A (2026-11-09): the React Toast (not toast()) always cancels ds-dismiss, calls onDsDismiss and leaves when state unmounts it; a behaviour exception to R6. ds-dismiss is cancellable for that reason.'},
    {'code': 'action-hidden-in-variants', 'severity': 'info', 'detail': 'The Action instance exists in every variant but is hidden (Action=false by default); it sits between the content and the close button, so the action is a root-level sibling, not part of the text column.'},
    {'code': 'toast-width-primitive', 'severity': 'info', 'detail': 'toast/width aliases the primitive size/360 (primitive-justified: no semantic size names a toast width); code clamps it to the viewport minus 32 px.'},
]
needsToken = []
needsHumanReview = []
storyPlan = [
    {'name': 'Playground', 'kind': 'playground'},
    {'name': 'Neutral', 'kind': 'variant', 'args': {'tone': 'neutral'}},
    {'name': 'Info', 'kind': 'variant', 'args': {'tone': 'info'}},
    {'name': 'Success', 'kind': 'variant', 'args': {'tone': 'success'}},
    {'name': 'Warning', 'kind': 'variant', 'args': {'tone': 'warning'}},
    {'name': 'Danger', 'kind': 'variant', 'args': {'tone': 'danger'}},
    {'name': 'Title Only', 'kind': 'variant'},
    {'name': 'With Action', 'kind': 'variant'},
    {'name': 'Error With Retry', 'kind': 'variant', 'args': {'tone': 'danger'}},
    {'name': 'No Icon', 'kind': 'variant', 'args': {'icon': False}},
    {'name': 'Not Closable', 'kind': 'variant', 'args': {'closable': False}},
    {'name': 'Toaster', 'kind': 'composition'},
    {'name': 'Long Content', 'kind': 'responsive'},
    {'name': 'Overview', 'kind': 'overview'},
]
spec = {'$schema': 'https://kindling.dev/schemas/component-spec.schema.json', 'name': 'Toast', 'tag': 'ds-toast', 'className': 'DsToast', 'folder': 'toast', 'layer': 'molecule',
        'figma': figma, 'specVersion': block['specVersion'], 'status': block['status'],
        'description': 'Toast: a brief message that confirms something the person just did, in five tones, with an optional action and a close button. It leaves by itself, never takes focus and is announced once by the toaster, the polite live region that owns its placement and stacking.',
        'props': block['props'] + [{'name': 'dismiss-label', 'type': 'string', 'default': 'Dismiss', 'note': "code-only; the close button's accessible name, to translate for the page's language (the toaster has a matching label, default Notifications)"}], 'parts': parts, 'stateModel': stateModel, 'matrix': matrix, 'anatomy': anatomy, 'tokens': tokens,
        'typography': {'strategy': 'text-style', 'bindings': block['typography']['styles']}, 'a11y': a11y, 'events': events, 'motion': motion, 'responsive': responsive,
        'behavior': block['behavior'], 'content': block['content'], 'links': block['links'], 'flags': flags,
        'needsToken': needsToken, 'needsHumanReview': needsHumanReview, 'storyPlan': storyPlan, 'acOutline': []}
out = sys.argv[1] if len(sys.argv) > 1 else S + '/toast.spec.json'
open(out, 'w', encoding='utf-8').write(json.dumps(spec, indent=2, ensure_ascii=False) + '\n')
print('wrote', out, len(matrix), 'matrix', len(tokens), 'tokens')
