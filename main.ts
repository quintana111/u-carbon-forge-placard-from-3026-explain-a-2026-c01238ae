// Placard from 3026 — make.fun entry
// Writes a single deadpan museum wall card (one sentence) to entry.txt.
// Node stdlib only. No network, no clock, no randomness: fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Remote control, 2026. A hand-held panel of rubber buttons, kept within reach of the sofa, lost between its cushions at least once a week and shaken when its batteries faded, by which one seated person changed what everyone else in the room was watching.";

function resolveOutputPath(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir) return join(dir, "entry.txt");
  const out = process.env.OUTPUT_PATH;
  if (out) return out;
  const arg = process.argv[2];
  if (arg) {
    return arg.endsWith(".txt") ? arg : join(arg, "entry.txt");
  }
  return "/output/entry.txt";
}

const outPath = resolveOutputPath();
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");
