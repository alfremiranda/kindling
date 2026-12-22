#!/usr/bin/env bash
# Regenerates the Menu and Menu Item specs and acceptance criteria (blocks/menu.yaml and blocks/menu-item.yaml are the Figma 08 blocks, re-read before running).
set -e
P="$(cd "$(dirname "$0")" && pwd)"; ROOT="$(cd "$P/../.." && pwd)"; export P ROOT
cd "$ROOT"
python3 $P/gen_menu_spec.py
python3 $P/gen_ac.py menu 0.1.0 menu $P/ac_menu.py packages/core/src/menu/menu.ac.md
python3 $P/gen_ac.py menu-item 0.1.0 menu-item $P/ac_menu_item.py packages/core/src/menu-item/menu-item.ac.md
node $P/validate.mjs menu menu-item 2>&1 | cut -c1-400
