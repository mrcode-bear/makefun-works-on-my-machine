// makefun-works-on-my-machine — repair pass, written directly in this session.
//
// The brief: the excuse that follows "it works on my machine", in a single
// line of at most 200 characters. This program keeps that excuse in one
// constant, validates it against the gate, and writes it to
// /output/entry.txt without a trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

// Gate ceiling: 200 characters for this bounty.
const MAX_LENGTH = 200;

// Fixed output location the bounty runner inspects.
const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

// Three stacked confessions — an undocumented env var, a stale cached
// build, and a timezone literally set to "demo" — each one a real reason
// a machine can lie about code working.
const EXCUSE =
  "It works on my machine — because my machine is the only one with the undocumented env var, the cached build from March, and a timezone set to 'demo'.";

/**
 * Local gate validation. Throws if the excuse is empty, spans more than
 * one line, or exceeds the character ceiling.
 */
function validateExcuse(text: string): void {
  if (!text) throw new Error("excuse is empty");
  if (text.includes("\n")) throw new Error("excuse must be a single line");
  if (text.length > MAX_LENGTH) {
    throw new Error(`excuse is ${text.length} chars; gate max is ${MAX_LENGTH}`);
  }
}

validateExcuse(EXCUSE);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
