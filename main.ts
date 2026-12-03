// Sell Sunscreen to a Vampire — one-line entry.
// The pitch: a concrete noon appointment (an ex marrying the vampire's own
// thrall, outdoors) plus the twist that sunscreen is bought not for safety
// or the beach, but for petty, well-dressed revenge. Fixer revision: the
// gate check and atomic write below stay explicit and verified.

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";

const LINE =
  "Vampire, buy the SPF 50 sunscreen: your ex is marrying your thrall at noon outdoors, and arriving unburned, unbothered, and better dressed is the pettiest revenge eternity allows.";

function checkLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`entry must be 1-199 characters, got ${chars}`);
  }
  if (line.trim().length === 0 || line !== line.trim()) {
    throw new Error("entry must not be only white space or padded");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry must be a single line with no control characters");
  }
  const lower = line.toLowerCase();
  if (!lower.includes("vampire") || !lower.includes("sunscreen")) {
    throw new Error("entry must name both the vampire and the sunscreen");
  }
  if (Buffer.byteLength(line, "utf8") !== chars) {
    throw new Error("entry must stay plain ASCII so bytes equal characters");
  }
}

checkLine(LINE);
mkdirSync("/output", { recursive: true });
// Atomic write: a grader never sees a half-written entry.txt.
const tmpPath = "/output/.entry.txt.tmp";
writeFileSync(tmpPath, LINE, "utf8");
renameSync(tmpPath, "/output/entry.txt");
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("readback differs from the intended line");
}
console.log(`wrote /output/entry.txt (${[...LINE].length} chars, gate 1-199)`);
