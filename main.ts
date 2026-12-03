/**
 * Where the GPS Finally Gives Up.
 *
 * The one line a navigation device says out loud at the moment it gives up
 * on you. The joke is the device quietly blaming the driver: fourteen
 * reroutes, still in the same field, and then it quits — not with a
 * recalculation, but by handing the job to the cows. Specific, flat,
 * passive-aggressive, and instantly got in one line.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SEGMENT_A = "I've rerouted you fourteen times";
const SEGMENT_B = "and you're still in this field.";
const SEGMENT_C = "I quit — ask the cows.";
const ENTRY = `${SEGMENT_A} ${SEGMENT_B} ${SEGMENT_C}`;

// The bounty gate is 1–200 characters; the line must stay exactly 87.
const EXPECTED_LENGTH = 87;
if ([...ENTRY].length !== EXPECTED_LENGTH) {
  throw new Error(
    `entry line is ${[...ENTRY].length} characters, expected ${EXPECTED_LENGTH}`,
  );
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf-8");
console.log(`wrote ${outPath} (${[...ENTRY].length} characters)`);
