// Smoke Detector Restaurant Review
//
// One line, in English, at most 180 characters: a restaurant review
// written by the kitchen smoke detector that watched dinner happen.
// The detector cannot taste anything, so it judges the only course
// that ever reaches it on the ceiling -- the smoke -- and it is
// brutally honest about the difference between "blackened" as a
// menu word and blackened as an emergency it has to scream about.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARACTERS = 180;

const review =
  "One star: notes of scorched toast and bacon fat, with a finish so smoky I screamed until the chef fanned me with a dish towel and called it blackened.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if ([...line].length > MAX_CHARACTERS) {
    throw new Error(
      `entry is ${[...line].length} characters, over the ${MAX_CHARACTERS} limit`,
    );
  }
}

validate(review);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review + "\n", {
  encoding: "utf8",
  mode: 0o644,
});
