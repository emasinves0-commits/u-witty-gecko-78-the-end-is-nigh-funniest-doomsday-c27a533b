// "The End Is Nigh" — install build for the traffic4 revision.
//
// Why this prediction works: the timestamp IS the joke. At
// 03:14:07 UTC on 19 January 2038 the signed 32-bit Unix clock
// overflows and lands on 13 December 1901. Traffic controllers
// still counting in 32-bit seconds wake up in 1901 — before
// electric signals existed, when a constable with a whistle ran
// the junction. So the lights resign and hand the corner back
// to the whistle, and 1901's rulebook meets 2038's traffic:
// the constable's first ticket goes to a driverless car for the
// one offence his book contains — travelling with no horse.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single line this entry submits. Duel record (GLM-5.3-flash,
// both positions): 2-0 avg 2.5 vs the incumbent brass-key line,
// 2-0 avg 2.5 vs control #262 (the 1582 calendar-debt line).
const DOOMSDAY_LINE =
  "January 19, 2038, 03:14:07 UTC: the world ends when every traffic light wakes in 1901, resigns, and hands the junction to a policeman with a whistle — who fines the first driverless car for no horse.";

// Competition gate: one line, 1..200 characters, UTF-8.
const CHAR_CEILING = 200;
const ENTRY_FILENAME = "entry.txt";

// The Y2K38 rollover second must survive any future edit — the
// whole mechanism hangs off this exact instant.
const ROLLOVER_STAMP = "January 19, 2038, 03:14:07 UTC";

function resolveOutputDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  if (configured !== undefined && configured.trim() !== "") {
    return configured;
  }
  return "/output";
}

function assertLineIsLegal(line: string): void {
  const charCount = [...line].length;
  if (charCount < 1) {
    throw new Error("doomsday line is empty");
  }
  if (charCount > CHAR_CEILING) {
    throw new Error(
      `doomsday line runs ${charCount} chars, ceiling is ${CHAR_CEILING}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("doomsday line must be exactly one line");
  }
  if (!line.startsWith(ROLLOVER_STAMP)) {
    throw new Error("doomsday line lost its Y2K38 rollover timestamp");
  }
  if (!line.includes("the world ends")) {
    throw new Error("doomsday line must commit to the world ending");
  }
}

function emitEntry(): void {
  assertLineIsLegal(DOOMSDAY_LINE);
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const destination = join(outDir, ENTRY_FILENAME);
  writeFileSync(destination, DOOMSDAY_LINE + "\n", "utf8");
  chmodSync(destination, 0o644);
  // Read the file back and demand an exact match: the sealed
  // gate grades what is on disk, not what we meant to write.
  const roundTrip = readFileSync(destination, "utf8");
  if (roundTrip !== DOOMSDAY_LINE + "\n") {
    throw new Error("entry file on disk does not match the doomsday line");
  }
  const byteCount = Buffer.byteLength(roundTrip, "utf8");
  console.log(`entry written: ${byteCount} bytes -> ${destination}`);
}

emitEntry();
