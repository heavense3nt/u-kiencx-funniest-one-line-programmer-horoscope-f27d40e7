import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line programmer horoscope, written for this entry.
// Horoscope voice until the last few words: a planetary transit, a
// reassuring forecast about the Friday release, then the turn —
// the stars giving the all-clear have never actually read the code.
const LINE =
  "This week, Venus enters your deploy pipeline, and the stars say your Friday release will be fine \u2014 the stars have never read your code.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (LINE.length < 1 || LINE.length > 159) {
  throw new Error(`horoscope must be 1-159 characters, got ${LINE.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
