#!/usr/bin/env python3
"""Avatar spec from the Figma 08 block (blocks/avatar.yaml, checksum 3291 / 1134314) plus the canvas read of sets 396:8344 (Avatar), 399:8376 (Avatar Group) and 396:8223 (Avatar Status)."""
import json, sys, subprocess, datetime, os
S = os.path.dirname(os.path.abspath(__file__))  # tools/spec-pipeline (blocks/ lives here)
R = os.path.dirname(os.path.dirname(S))  # repo root
block = json.loads(subprocess.check_output(['node', '-e', "const y=require('yaml');process.stdout.write(JSON.stringify(y.parse(require('fs').readFileSync(process.argv[1],'utf8'),{uniqueKeys:false})))", S + '/blocks/avatar.yaml'], cwd=R))
now = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
IDS = {"initials,xs,circle":"396:8224","initials,xs,square":"396:8229","initials,sm,circle":"396:8234","initials,sm,square":"396:8239","initials,md,circle":"396:8244","initials,md,square":"396:8249","initials,lg,circle":"396:8254","initials,lg,square":"396:8259","image,xs,circle":"396:8264","image,xs,square":"396:8269","image,sm,circle":"396:8274","image,sm,square":"396:8279","image,md,circle":"396:8284","image,md,square":"396:8289","image,lg,circle":"396:8294","image,lg,square":"396:8299","icon,xs,circle":"396:8304","icon,xs,square":"396:8309","icon,sm,circle":"396:8314","icon,sm,square":"396:8319","icon,md,circle":"396:8324","icon,md,square":"396:8329","icon,lg,circle":"396:8334","icon,lg,square":"396:8339"}
matrix = []
for k, n in IDS.items():
    t, s, sh = k.split(',')
    matrix.append({'variant': f'{t}/{sh}', 'size': s, 'state': 'default', 'figmaNode': n})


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
    tok('root', 'background', 'avatar/background', 'color/background/muted'),
    tok('initials', 'foreground', 'avatar/foreground', 'color/foreground/default'),
    tok('root', 'border', 'avatar/border', 'color/overlay/divider'),
    tok('status', 'background', 'avatar/status/online', 'color/status/success/border-strong'),
    tok('status', 'background', 'avatar/status/away', 'color/status/warning/border-strong'),
    tok('status', 'background', 'avatar/status/busy', 'color/status/danger/border-strong'),
    tok('status', 'background', 'avatar/status/offline', 'color/status/neutral/border-strong'),
    tok('status', 'border', 'avatar/status/ring', 'color/background/default'),
    tok('status', 'width', 'avatar/status/size-xs', 'size/6'),
    tok('status', 'width', 'avatar/status/size-sm', 'spacing/8'),
    tok('status', 'width', 'avatar/status/size-md', 'size/10'),
    tok('status', 'width', 'avatar/status/size-lg', 'spacing/12'),
    tok('root', 'gap', 'avatar/group/overlap-xs', 'spacing/4'),
    tok('root', 'gap', 'avatar/group/overlap-sm', 'size/6'),
    tok('root', 'gap', 'avatar/group/overlap-md', 'spacing/8'),
    tok('root', 'gap', 'avatar/group/overlap-lg', 'size/10'),
    tok('root', 'border', 'avatar/group/ring', 'color/background/default'),
    tok('root', 'height', 'size/component/xs', 'size/24', tier='semantic'),
    tok('root', 'height', 'size/component/sm', 'size/32', tier='semantic'),
    tok('root', 'height', 'size/component/md', 'size/40', tier='semantic'),
    tok('root', 'height', 'size/component/lg', 'size/48', tier='semantic'),
    tok('icon', 'icon', 'size/icon/sm', 'size/16', tier='semantic'),
    tok('icon', 'icon', 'size/icon/md', 'size/20', tier='semantic'),
    tok('icon', 'icon', 'size/icon/lg', 'size/24', tier='semantic'),
    tok('root', 'radius', 'radius/full', 'radius/9999', tier='semantic', variant='circle'),
    tok('root', 'radius', 'radius/control', 'radius/6', tier='semantic', variant='square'),
    tok('root', 'border', 'size/border/default', 'size/1', tier='semantic'),
    tok('status', 'border', 'size/border/strong', 'size/2', tier='semantic'),
    tok('initials', 'font', 'typography/label/sm', None, tier='semantic'),
    tok('initials', 'font', 'typography/label/md', None, tier='semantic'),
    tok('initials', 'font', 'typography/heading/sm', None, tier='semantic'),
]
figma = {'fileKey': 'llucUVF9uhsKKOhCMVuSpx', 'node': '396:8344', 'frame': '400:8732', 'version': block['specVersion'], 'readAt': now}
stateModel = {'variant': {'name': 'state', 'values': ['default']},
              'booleans': [{'name': 'status', 'note': 'Figma Status: a dot at the bottom end'}],
              'precedence': []}
parts = [{k: v for k, v in p.items() if k in ('name', 'public', 'reason')} for p in block['parts']]
anatomy = [{'part': 'root', 'role': 'root'},
           {'part': 'image', 'role': 'image', 'optional': True},
           {'part': 'initials', 'role': 'label', 'optional': True},
           {'part': 'icon', 'role': 'icon', 'optional': True},
           {'part': 'status', 'role': 'decoration', 'optional': True}]
a11y = {'pattern': 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img',
        'role': 'img named by `name`, with the status after a comma; a list item inside a group; none when decorative',
        'accessibleName': block['a11y']['name'],
        'keyboard': [],
        'focus': {'model': 'none', 'note': block['a11y']['focus']},
        'states': 'decorative -> role none and aria-hidden; status -> after the name ("Alfredo Miranda, online")'}
props = block['props']
flags = block['flags'] + [
    {'code': 'group-in-this-spec', 'severity': 'info', 'detail': 'ds-avatar-group (the Figma Avatar Group set 399:8376: Size, Avatar 4, Overflow) is built with the avatar and documented in this spec under `group`; it has its own props size and max.'},
    {'code': 'status-set-not-mapped', 'severity': 'info', 'detail': 'The Avatar Status set (396:8223) is the dot; code draws it from `status`.'}]
flags = [f for f in flags if f['code'] != 'new-icon'] + [{'code': 'new-icon', 'severity': 'info', 'detail': 'The User glyph (Figma 395:2) was added to the icon package in 667c037, before this build.'}]
needsHumanReview = [
    {'code': 'part-visibility', 'where': 'status words',
     'question': 'The status is spoken as the English word after the name ("Alfredo Miranda, online"). There is no prop to translate it. Add a status-label prop later, as Alert has dismiss-label?',
     'options': ['as built', 'add a label prop now']},
]
storyPlan = [
    {'name': 'Playground', 'kind': 'playground'},
    {'name': 'Types', 'kind': 'variant'},
    {'name': 'Sizes', 'kind': 'variant'},
    {'name': 'Shapes', 'kind': 'variant'},
    {'name': 'Status', 'kind': 'variant'},
    {'name': 'Decorative', 'kind': 'variant'},
    {'name': 'Group', 'kind': 'composition'},
    {'name': 'Overview', 'kind': 'overview'},
]
spec = {'$schema': 'https://kindling.dev/schemas/component-spec.schema.json', 'name': 'Avatar', 'tag': 'ds-avatar', 'className': 'DsAvatar', 'folder': 'avatar', 'layer': 'atom',
        'figma': figma, 'specVersion': block['specVersion'], 'status': block['status'],
        'description': 'Avatar: a picture, the initials or an icon that stands for a person or a team, in four sizes, as a circle or a square, with an optional status dot. The type is derived (image once loaded, else initials, else the user icon). It is an image named by the name and the status; ds-avatar-group stacks them with a +N tile.',
        'props': props, 'parts': parts, 'stateModel': stateModel, 'matrix': matrix, 'anatomy': anatomy, 'tokens': tokens,
        'typography': {'strategy': 'text-style', 'bindings': block['typography']['styles']}, 'a11y': a11y, 'events': [],
        'behavior': block['behavior'] + ['group (ds-avatar-group): ' + block['group']['roles'], 'group overlap: ' + block['group']['overlap'], 'group ring: ' + block['group']['ring'], 'group props: size (sets size on every avatar), max (default 4, the avatars shown before the +N tile)'], 'content': {'note': 'The name is the full name of the person or the team, not a role. Use decorative when the name is already next to the avatar.'}, 'links': block['links'], 'flags': flags,
        'needsToken': [], 'needsHumanReview': needsHumanReview, 'storyPlan': storyPlan, 'acOutline': []}
open(sys.argv[1], 'w', encoding='utf-8').write(json.dumps(spec, indent=2, ensure_ascii=False) + '\n')
print('wrote', sys.argv[1], len(matrix), 'matrix', len(tokens), 'tokens')
