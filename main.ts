import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "February 7, 2036: the world ends at 06:28:16 UTC, when NTP clocks roll over without naming the era and every smart lock, sure it is 1900, demands a brass key from the night shift in the stairwell.";

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function assertEntryShape(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} outside 1..200`);
  }
  if (!text.includes("February 7, 2036")) {
    throw new Error("entry date missing");
  }
  if (!text.includes("06:28:16 UTC")) {
    throw new Error("entry rollover timestamp missing");
  }
}

function emitEntry(): void {
  assertEntryShape(ENTRY_TEXT);
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ENTRY_TEXT, "utf8");
}

emitEntry();
