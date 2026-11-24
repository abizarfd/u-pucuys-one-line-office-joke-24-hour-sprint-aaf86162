// One-Line Office Joke: 24-Hour Sprint
// Writes a single funny line about office life to entry.txt.
// Node 22, stdlib only. No dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, one sentence, concrete scene + surprise twist.
// Chosen by pairwise judging against the judge brief (see README.md).
const JOKE =
  "The office plant died, so HR sent a condolence email and a link to the grief counselling portal.";

// Gate from the kit's RULES.txt: entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space.
const MAX_CHARS = 200;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Validate before writing anything.
if (JOKE.length < 1) {
  fail("joke is empty");
}
if (JOKE.length > MAX_CHARS) {
  fail(`joke is ${JOKE.length} characters, over the ${MAX_CHARS} limit`);
}
if (JOKE.trim().length === 0) {
  fail("joke is only white space");
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  fail("joke must be exactly one line");
}

const rawOutDir = process.env.MAKEFUN_OUTPUT_DIR;
const outDir =
  rawOutDir !== undefined && rawOutDir.trim() !== "" ? rawOutDir : "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, JOKE, "utf8");

// Read the file back and verify it matches byte for byte, with no trailing
// newline added.
const written = readFileSync(outPath, "utf8");
if (written !== JOKE) {
  fail("read-back mismatch: entry.txt does not match the joke byte for byte");
}

console.log(`wrote ${JOKE.length} characters to ${outPath}`);
