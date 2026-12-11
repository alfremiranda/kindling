#!/usr/bin/env bash
# Regenerates the spec and acceptance criteria from blocks/ (the Figma 08 block, re-read before running).
set -e
P="$(cd "$(dirname "$0")" && pwd)"; ROOT="$(cd "$P/../.." && pwd)"; export P ROOT
cd "$ROOT" && D=packages/core/src/avatar
python3 $P/gen_avatar_spec.py $D/avatar.spec.json && python3 $P/gen_ac.py avatar 0.3.0 avatar $P/ac_avatar.py $D/avatar.ac.md && python3 - <<'PY'
import json, importlib.util, os
P=os.environ['P']; ROOT=os.environ['ROOT']
R=ROOT+'/'
sp=importlib.util.spec_from_file_location('a',P+'/ac_avatar.py'); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
j=R+'packages/core/src/avatar/avatar.spec.json'
d=json.load(open(j)); d['acOutline']=[{'section':x[0],'id':'avatar-'+x[1],'source':x[6],'hint':x[5]} for x in m.AC]
open(j,'w').write(json.dumps(d,indent=2,ensure_ascii=False)+'\n')
PY
node $P/validate.mjs avatar 2>&1 | cut -c1-400
