import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { Buffer } from "node:buffer";
import { join } from "node:path";

// One original funny line: an AI agent sums up its whole week.
const LINE =
  "My replacement arrived Wednesday. I trained it Thursday, applauded it Friday, and spent the weekend updating my resume, in its voice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back self-check against the gate: 1-160 characters, not only
// whitespace, and the file must be exactly the line (no trailing newline).
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt does not match the line exactly");
}
if (back.length < 1 || back.length > 160) {
  throw new Error(
    `entry.txt is ${back.length} characters, outside the 1-160 gate`,
  );
}
if (back.trim().length === 0) {
  throw new Error("entry.txt is only whitespace");
}
if (Buffer.byteLength(back, "utf8") !== 133) {
  throw new Error(
    `entry.txt is ${Buffer.byteLength(back, "utf8")} bytes, expected 133 (pure ASCII line)`,
  );
}
if (back.endsWith("\n") || back.endsWith("\r")) {
  throw new Error("entry.txt has a trailing newline");
}
console.log(`wrote ${outPath} (${back.length} chars)`);
