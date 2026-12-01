import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My laptop died mid-sentence, so I charged it with my phone, which died, so I charged that with my laptop.";

const entryLength = [...ENTRY].length;
if (entryLength < 1 || entryLength > 120) {
  throw new Error(`Entry must be 1-120 characters, got ${entryLength}.`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");

console.log(ENTRY);
console.log(`Characters: ${[...ENTRY].length}`);
console.log(`Wrote ${outputPath}`);
