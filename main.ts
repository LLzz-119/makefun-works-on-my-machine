import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// It Works on My Machine: One Line Excuse
// One line, at most 200 characters.
// First pass: split the line so the claim and the three reasons are
// separate in the source, instead of one long string written once.
// The line is built in two parts: the claim, then the three reasons
// nobody else's machine can reproduce it.
const SETUP =
  "It works on my machine — because my machine has the one env var nobody documented, ";
const REASONS = "a cache from 2023, and a timezone set to yesterday.";
// Second pass: normalize whitespace so the joined line is exactly one
// line, with single spaces between the two parts.
const LINE = `${SETUP}${REASONS}`.replace(/\s+/g, " ").trim();

// Keep the entry inside the bounty limit: one line, 1-200 characters.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`Entry must be one line of 1-200 characters, got ${LINE.length}.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
