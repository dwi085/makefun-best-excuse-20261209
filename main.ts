// Best Excuse Wins — make.fun bounty u-cukimbekk-best-excuse-wins-ff0b70e9
// Writes one original excuse for missing a deadline to /output/entry.txt.
// Deterministic: no input, no randomness, no network. Exit 0.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "My Wi-Fi died at 9am, and without it I discovered I have no idea how to do my job.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });

// Gate guard: the sealed scorer requires 1-140 characters of non-whitespace
// text. Fail loudly here rather than shipping an invalid entry.
const trimmed = EXCUSE.trim();
if (trimmed.length < 1 || trimmed.length > 140) {
  throw new Error(`excuse is ${trimmed.length} chars, outside the 1-140 gate`);
}
writeFileSync(`${outDir}/entry.txt`, EXCUSE + "\n", "utf8");
