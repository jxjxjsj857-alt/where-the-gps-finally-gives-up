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

const ENTRY =
  "I've rerouted you fourteen times and you're still in this field. I quit — ask the cows.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf-8");
console.log(`wrote ${outPath} (${[...ENTRY].length} characters)`);
