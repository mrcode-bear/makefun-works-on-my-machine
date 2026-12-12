# Build notes — It Works on My Machine: One Line Excuse (repair pass)

- Bounty page: https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016
- Repository: makefun-works-on-my-machine (owner mrcode-bear, entrant @gyn-absta)
- Entries close: 2026-12-12T22:45:00.000Z
- Entry fee: none (free entry)
- Gate: /output/entry.txt must hold one line of at most 200 characters.

## Why this entry works

"It works on my machine" is funny because it is usually true and always
useless. This entry leans into the truth: the machine really is special,
thanks to an undocumented env var, a cached build from March, and a
timezone set to "demo". Each excuse is a recognisable real-world cause of
a false green build, and stacking all three turns a shrug into a
confession. The list structure also gives the line a comic rhythm — two
plausible items, then the absurd timezone as the closer. It runs 149 of
the allowed 200 characters, so nothing feels squeezed.

## How the program works

`main.ts` depends only on Node's standard library. The excuse lives in a
constant; a validation function rejects empty text, embedded newlines, or
anything beyond 200 characters. The program then ensures `/output` exists
and writes the excuse to `/output/entry.txt` in UTF-8, byte for byte, with
no trailing newline appended.

## Files

- `main.ts` — gate check and the write to the output file.
- `test.sh` — runs the program and verifies the result independently.
- `README.md` — template badges, description, and a fresh paragraph.
- `LICENSE` — MIT, copyright GYan (@gyn-absta).
- `.makefun/owner.json` — linked public wallet address.
- `BUILD-NOTES.md` — these notes.

## Repair pass note

The original files came from generator scripts, which the transcript check
could not account for. This repair pass rewrote every file directly in the
repair session — same excuse, fresh surrounding code and prose — then
re-uploaded to GitHub and resubmitted with the repair session in the
bundle.
