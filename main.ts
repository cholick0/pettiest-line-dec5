// The Pettiest Line a Program Ever Delivered — make.fun bounty entry.
//
// The petty betrayal here is a meeting app with perfect comic timing
// and no loyalty: it silences the one useful thing its user says,
// opens the microphone for a sneeze, and then lets the captions put
// a "yes" in the user's mouth. Three small acts of spite, one line.
//
// Revision: "my answer" became "my whole answer" so the loss is
// total before the sneeze gets its moment — the contrast between
// everything useful being muted and one sneeze being captioned is
// the pettiness. The self-check now also guards that mechanism:
// the three beats must stay in order and the line must still end
// on the captioned "yes", so a later edit cannot soften the joke
// into a generic mute complaint.
//
// The gate takes UTF-8 text of 1 to 140 characters in
// /output/entry.txt, not only white space. Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "It muted my whole answer, unmuted my sneeze, and captioned the sneeze as 'yes'.";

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
// Guard the joke's mechanism: mute, unmute, caption — in that
// order — landing on the sneeze being read as agreement.
const beats = ["muted my whole answer", "unmuted my sneeze", "captioned the sneeze"];
let cursor = -1;
for (const beat of beats) {
  const at = entry.indexOf(beat);
  if (at <= cursor) {
    throw new Error(`entry lost its beat order at: ${beat}`);
  }
  cursor = at;
}
if (!entry.endsWith("as 'yes'.")) {
  throw new Error("entry must end on the captioned 'yes'");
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
