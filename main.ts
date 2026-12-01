import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Placard from 3026 — a museum wall card from the year 3026 explaining
// an ordinary 2026 household object (a TV remote control) to future
// archaeologists. Deadpan, exact, quietly absurd.
const ENTRY =
  "Remote control, 2026. A hand-held panel of rubber buttons, kept within reach of the sofa, lost between its cushions at least once a week and shaken when its batteries faded, by which one seated person changed what everyone else in the room was watching.";

// An argument names a file when it ends in .txt, otherwise a directory
// that entry.txt is written into.
function resolveArgPath(scriptDir: string, arg: string): string {
  if (arg.endsWith(".txt")) {
    return resolve(scriptDir, arg);
  }
  return resolve(scriptDir, arg, "entry.txt");
}

// Resolve the output path: MAKEFUN_OUTPUT_DIR wins, then OUTPUT_PATH,
// then an optional command-line argument, else /output/entry.txt.
// All paths resolve from the script's own directory, not the cwd.
function resolveOutputPath(): string {
  const scriptDir = dirname(fileURLToPath(import.meta.url));

  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outDir) {
    return resolve(scriptDir, outDir, "entry.txt");
  }

  const outPath = process.env.OUTPUT_PATH;
  if (outPath) {
    return resolve(scriptDir, outPath);
  }

  const arg = process.argv[2];
  if (arg) {
    return resolveArgPath(scriptDir, arg);
  }

  return "/output/entry.txt";
}

const outputPath = resolveOutputPath();
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY + "\n", "utf8");
