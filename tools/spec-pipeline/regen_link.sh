#!/usr/bin/env bash
# Regenerates the spec and acceptance criteria from blocks/ (the Figma 08 block, re-read before running).
set -e
P="$(cd "$(dirname "$0")" && pwd)"; ROOT="$(cd "$P/../.." && pwd)"; export P ROOT
cd "$ROOT" && D=packages/core/src/link
python3 $P/gen_link_spec.py $D/link.spec.json && python3 $P/gen_ac.py link 0.2.0 link $P/ac_link.py $D/link.ac.md && python3 - <<'PY'
import json, importlib.util, os
P=os.environ['P']; ROOT=os.environ['ROOT']
R=ROOT+'/'
sp=importlib.util.spec_from_file_location('a',P+'/ac_link.py'); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
j=R+'packages/core/src/link/link.spec.json'
d=json.load(open(j)); d['acOutline']=[{'section':x[0],'id':'link-'+x[1],'source':x[6],'hint':x[5]} for x in m.AC]
open(j,'w').write(json.dumps(d,indent=2,ensure_ascii=False)+'\n')
PY
node $P/validate.mjs link 2>&1 | cut -c1-400
