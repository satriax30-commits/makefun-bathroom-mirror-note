// Bathroom Mirror Note — make.fun entry
// Writes one short, warm, funny note to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const NOTE =
  "Dan, your pillow won the argument again at 6:47. Coffee's on. I married you anyway. — Ana";

// The gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space. Refuse to write a note that fails it.
if (NOTE.length < 1 || NOTE.length > 140 || NOTE.trim().length === 0) {
  throw new Error(`note is ${NOTE.length} chars, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NOTE, "utf8");
