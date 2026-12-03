// The End Is Nigh — funniest doomsday prediction, one line.
//
// Emits entry.txt holding a single dated prophecy: Apophis was booked
// to sail past Earth on Friday, April 13, 2029. The asteroid notices
// the calendar, loses its nerve, and veers in anyway.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const PROPHECY =
  "Friday, April 13, 2029: the world ends when Apophis, scheduled to miss us by 19,000 miles, checks the date, panics, and swerves.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

/** Reject anything that is not exactly one short line of text. */
function guardEntry(text) {
  if (typeof text !== "string" || text.length === 0) {
    throw new Error("entry must be a non-empty string");
  }
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry length ${text.length} outside ${MIN_CHARS}-${MAX_CHARS} characters`,
    );
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must fit on a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not carry leading or trailing whitespace");
  }
  return text;
}

/** Output folder: MAKEFUN_OUTPUT_DIR when set, else ./output by this file. */
function resolveOutputDir() {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  const here = fileURLToPath(new URL(".", import.meta.url));
  return join(here, "output");
}

function main() {
  const line = guardEntry(PROPHECY);
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, line + "\n", "utf8");
  console.log(`wrote ${target} (${line.length} chars)`);
}

main();
