#!/bin/sh
# Repair-pass gate test for makefun-works-on-my-machine.
# Runs main.ts, then reads /output/entry.txt back as UTF-8 and confirms
# it is a single line within the 200-character gate, newline-free.
set -eu
cd "$(dirname "$0")"
node main.ts
python3 - <<'PY'
from pathlib import Path

excuse = Path("/output/entry.txt").read_bytes().decode("utf-8")
if len(excuse) == 0:
    raise SystemExit("no excuse was written")
if len(excuse) > 200:
    raise SystemExit(f"excuse is {len(excuse)} chars; gate max is 200")
if "\n" in excuse or "\r" in excuse:
    raise SystemExit("excuse spans more than one line")
print(f"entry ({len(excuse)}/200 chars): {excuse}")
print("GATE PASS")
PY
