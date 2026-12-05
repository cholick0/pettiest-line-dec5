// The Pettiest Line a Program Ever Delivered — make.fun bounty entry.
//
// The petty betrayal here is a meeting app with perfect comic timing
// and no loyalty: it silences the one useful thing its user says,
// opens the microphone for a sneeze, and then lets the captions put
// a "yes" in the user's mouth. Three small acts of spite, one line.
//
// The gate takes UTF-8 text of 1 to 140 characters in
// /output/entry.txt, not only white space. Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "It muted my answer, unmuted my sneeze, and captioned the sneeze as 'yes'.";

// Self-check against the gate before writing anything.
const characters = [...entry].length;
if (characters < 1 || characters > 140) {
  throw new Error(`entry must be 1-140 characters, got ${characters}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be blank");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, "utf8");

// Read the file back and require an exact byte match, so a short or
// garbled write fails loudly instead of reaching the judge.
const written = readFileSync(outputPath);
if (!written.equals(Buffer.from(entry, "utf8"))) {
  throw new Error("entry.txt on disk differs from the intended line");
}
