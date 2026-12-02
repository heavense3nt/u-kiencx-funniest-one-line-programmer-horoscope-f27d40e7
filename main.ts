import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line programmer horoscope, written for this entry.
// Horoscope voice until the last few words: a planetary transit,
// a reassuring forecast about a quiet Friday on call, then the
// turn — the stars promising peace have never been paged at 3am.
const LINE =
  "This week, Saturn enters your on-call rotation, and the stars promise a quiet Friday \u2014 the stars have never been paged at 3am.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (LINE.length < 1 || LINE.length > 159) {
  throw new Error(`horoscope must be 1-159 characters, got ${LINE.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
