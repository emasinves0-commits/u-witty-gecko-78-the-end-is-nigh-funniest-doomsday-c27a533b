import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";

const ENTRY_TEXT =
  "February 7, 2036: the world ends at 06:28:16 UTC, when NTP clocks roll over without naming the era and every smart lock, sure it is 1900, demands a brass key from the night shift in the stairwell.";

function assertEntryShape(text: string): void {
  if (text.length === 0) {
    throw new Error("entry text must not be empty");
  }
  if (text.endsWith("\n")) {
    throw new Error("entry text must not end with a newline");
  }
  if (!text.includes("06:28:16 UTC")) {
    throw new Error("entry text must carry the NTP rollover timestamp");
  }
}

function emit(text: string): void {
  assertEntryShape(text);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, text, "utf8");
}

emit(ENTRY_TEXT);
