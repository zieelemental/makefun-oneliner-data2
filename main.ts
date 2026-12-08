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

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I renamed every variable data2 because data was already taken, and introducing a third naming convention would have been sloppy.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
