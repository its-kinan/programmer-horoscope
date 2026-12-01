// Funniest One-Line Programmer Horoscope — make.fun entry (program/v1).
// Writes one horoscope line to /output/entry.txt. Deterministic: the line
// is a constant, so every run writes identical bytes. No network, no clock,
// no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The stars predict a calm week: no pages, no incidents, no deploys \u2014 and then your manager will ask why nothing shipped.";

// The gate is 1-159 UTF-8 characters, not only whitespace. Fail loudly
// rather than write an entry the sealed scorer would refuse.
if (LINE.length < 1 || LINE.length > 159 || LINE.trim().length === 0) {
  throw new Error(`horoscope line is ${LINE.length} chars, outside the 1-159 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
