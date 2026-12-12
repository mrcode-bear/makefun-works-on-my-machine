// It Works on My Machine: One Line Excuse
// Entry for make.fun bounty u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.
// Writes exactly one text (at most 200 characters) to /output/entry.txt.
// The text is the whole entry: no trailing newline, so the file's
// character count is exactly the text's length.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "It works on my machine — because my machine is the only one with the undocumented env var, the cached build from March, and a timezone set to 'demo'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
