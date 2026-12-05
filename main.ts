import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "seen 04:12, scored 04:13";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, NAME, "utf8");

const back = readFileSync(outPath);
if (Buffer.compare(back, Buffer.from(NAME, "utf8")) !== 0) {
  throw new Error("entry.txt byte mismatch");
}
const backStr = back.toString("utf8");
const len = [...backStr].length;
if (len < 1 || len > 140) {
  throw new Error(`entry length ${len} outside the 1-140 char gate`);
}
if (backStr.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
console.log(`wrote ${len} chars to ${outPath}`);
