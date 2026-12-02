// Sell Sunscreen to a Vampire — one-line entry.
// The pitch: a concrete noon appointment (an ex marrying the vampire's own
// thrall, outdoors) plus the twist that sunscreen is bought not for safety
// or the beach, but for petty, well-dressed revenge.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Vampire, buy the SPF 50 sunscreen: your ex is marrying your thrall at noon outdoors, and arriving unburned, unbothered, and better dressed is the pettiest revenge eternity allows.";

function checkLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`entry must be 1-199 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

checkLine(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${[...LINE].length} chars)`);
