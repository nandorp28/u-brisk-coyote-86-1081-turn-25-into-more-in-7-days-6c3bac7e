// Turn $25 Into More in 7 Days: One Line
// Writes the chosen one-line money plan to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Monday I spend $25 on soap, sponges and a bucket, wash cars at $15 outside the supermarket \u2014 10 cars by Sunday is $150; if no one stops day one, the first wash is free and its owner sends me his neighbours.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Gate guard: the sealed scorer requires 1–240 UTF-8 chars, not only whitespace.
const len = [...ENTRY].length;
if (len < 1 || len > 240 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${len} outside the 1-240 char gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
