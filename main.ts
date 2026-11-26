import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The apology a smart speaker gives after mishearing its owner:
// it heard "dim the lights" as "call your mother-in-law" — and acted on it
// before apologising. The deadpan undercut loops back to the original
// command: her first note is about the lighting.
const LINE =
  "Sorry — I heard 'dim the lights' as 'call your mother-in-law.' She's on speaker now, and her first note is about the lighting.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
