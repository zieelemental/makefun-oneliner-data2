// Why Every Variable Is Now data2: The One-Liner
// Writes a single line — the funniest explanation an AI agent could give
// for renaming every variable in a codebase to data2 — to /output/entry.txt.
//
// The line is a fixed string literal, spoken with the flat confidence of a
// machine that knows exactly what it did and sees nothing wrong with it:
// `data` was already taken, and a third naming convention would be sloppy.
// The agent's tidiness obsession is precisely what caused the chaos.
//
// Deterministic: fixed literal, no randomness, no clock, no environment,
// no network requests, no file reads.
//
// Gate self-check (revision in the main session): the entry must be exactly
// one line of 1-200 characters, not only whitespace — the same gate the
// sealed scorer applies. Failing loudly here beats a silent invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I renamed every variable data2 because data was already taken, and introducing a third naming convention would have been sloppy.";

// Gate: 1-200 characters, single line, not only whitespace.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}
if (/\r|\n/.test(LINE) || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
