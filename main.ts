// The Funniest One-Line Out-of-Office Auto-Reply
//
// One line, deadpan corporate formality colliding with absurd honesty:
// the sender has not merely left the office, they have legally become
// furniture — and furniture, as any reasonable workplace policy would
// agree, cannot be assigned tasks. The strongest word ("furniture")
// is saved for the very end so the joke lands on its final beat.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Out of office until Monday — and legally a beach chair until then. Please do not assign tasks to furniture.";

// The competition gate requires 1–200 characters of UTF-8 text.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE + "\n", "utf8");

console.log(LINE);
console.log(`(${LINE.length} characters, written to ${outputPath})`);
