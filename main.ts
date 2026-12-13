import { mkdirSync, writeFileSync, existsSync } from "node:fs";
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

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
