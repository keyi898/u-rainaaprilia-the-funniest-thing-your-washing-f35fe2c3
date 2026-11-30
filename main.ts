// Entry for: The Funniest Thing Your Washing Machine Would Say
// Writes one first-person line in the machine's voice to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Spin me lopsided once more and I will walk across this kitchen and file for divorce.";

function validate(line: string): void {
  const charCount = [...line].length;
  if (charCount < 1 || charCount > 280) {
    throw new Error(`entry length ${charCount} chars is outside 1..280`);
  }
  const byteCount = Buffer.byteLength(line, "utf8");
  if (byteCount < 1 || byteCount > 280) {
    throw new Error(`entry length ${byteCount} bytes is outside 1..280`);
  }
  if (line.trim() !== line) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be whitespace only");
  }
  for (const ch of line) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      throw new Error("entry must be a single line with no control characters");
    }
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

validate(ENTRY_LINE);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY_LINE, "utf8");
console.log(`wrote entry (${ENTRY_LINE.length} chars) to ${join(dir, "entry.txt")}`);
