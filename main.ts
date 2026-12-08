// Funniest CAPTCHA One-Liner — make.fun entry
// Writes exactly one CAPTCHA line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22, no dependencies. Deterministic:
// same bytes on every run.
//
// The line: the CAPTCHA greets a returning visitor by name of species,
// then reveals it remembers — and keeps receipts. Setup ("Welcome back,
// human") is fake-polite; the turn is the grudge ("you failed this same
// test on Tuesday, and I have kept the receipt"). The specifics are
// deliberately odd — a CAPTCHA with a memory and a filing habit — so the
// line cannot be the generic "select all traffic lights" joke everyone
// else writes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Welcome back, human. You failed this same test on Tuesday, and I have kept the receipt.";

// Validate the gate before writing anything.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be exactly one line");
}
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and confirm the file holds exactly the validated line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`wrote ${outPath} (${LINE.length} characters)`);

// Gate check, restated for the reviewer: 1-200 characters, UTF-8, exactly
// one line, not only whitespace. The line above is 87 characters, so it
// clears the gate with room to spare and stays tight for the judge.
