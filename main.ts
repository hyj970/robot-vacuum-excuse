// The Robot Vacuum's Funniest Excuse
// make.fun bounty: u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2
// Writes one line — the excuse a robot vacuum gives for missing a spot —
// to /output/entry.txt. Deterministic: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "I didn't miss that spot — I was giving the dust a head start, like a professional.";

function formatEntry(): string {
  return ENTRY + "\n";
}

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, formatEntry(), "utf8");
}

main();
