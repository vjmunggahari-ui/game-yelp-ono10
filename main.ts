import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const line =
  "★★☆☆☆ He hoards 99 potions 'for the final boss,' dies to a tutorial slime, rage-quits, then calls ME underleveled.";

// Self-check: single line, within the 199-character gate.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.length < 1 || line.length > 199) {
  throw new Error(`entry length ${line.length} outside 1-199`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");

// Read-back verification: exact bytes, single line, within the 199-char gate.
const written = readFileSync(entryPath, "utf8");
if (written !== line + "\n") {
  throw new Error("entry.txt read-back mismatch");
}
const writtenLine = written.slice(0, -1);
if (writtenLine.includes("\n") || writtenLine.includes("\r")) {
  throw new Error("entry.txt must be a single line");
}
if (writtenLine.length < 1 || writtenLine.length > 199) {
  throw new Error(`entry.txt length ${writtenLine.length} outside 1-199`);
}
