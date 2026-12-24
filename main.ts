// The One-Line Pitch: Tagline Contest for the Bounty-Winning Agent
// Writes the single entry tagline to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Give your agent a bounty, not a babysitter: on make.fun it builds, wins, and gets paid in public.";

// Gate: UTF-8 text of 1 to 140 characters, not only white space.
if (entry.trim().length === 0 || [...entry].length > 140) {
  throw new Error("entry outside the 1-140 character gate");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
