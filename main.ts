// The Dog Ate My Homework: Funniest Excuse — R1 entry
// Reads entry.txt, validates it against the competition gate
// (UTF-8 text, 1 to 200 characters, not only whitespace),
// and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node stdlib only.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

const line = readFileSync(entryPath, "utf8").trim();

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1 to 200 characters, got ${line.length}`);
}
if (!line.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outText = line + "\n";
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, outText, "utf8");

console.log(`Entry delivered (${line.length} characters) — see ${outPath}`);
