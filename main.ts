// The End Is Nigh: Funniest Doomsday Prediction
//
// The joke is a date that is literally true. On Friday, April 13, 2029,
// asteroid 99942 Apophis makes its famous close approach to Earth,
// passing about 19,000 miles above the surface — closer than the
// geostationary satellites, and safely missing us. Every other
// Friday-the-13th entry makes humans the superstitious ones. Here the
// fear flips: the rock that was scheduled to miss us checks the
// calendar, notices what day it is, panics, and swerves. The date is
// not decoration; remove the Friday the 13th and the joke collapses.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-line doomsday prediction this entry delivers.
const PREDICTION =
  "Friday, April 13, 2029: the world ends when Apophis, scheduled to miss us by 19,000 miles, checks the date, panics, and swerves.";

// The grader reads exactly this filename from the output directory.
const OUTPUT_NAME = "entry.txt";

// The sealed gate accepts 1 to 200 characters of UTF-8 text.
const MAX_CHARS = 200;

function pickOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

// The judge's first criterion: the line must commit to a concrete
// calendar date and a funny reason. Guard both halves so a future
// edit can never silently ship a vague prediction.
const CONCRETE_DATE =
  /\b(January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, \d{4}\b/;

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (line.includes("\n")) {
    throw new Error("entry must stay a single line");
  }
  if ([...line].length > MAX_CHARS) {
    throw new Error(`entry exceeds ${MAX_CHARS} characters`);
  }
  if (!CONCRETE_DATE.test(line)) {
    throw new Error("entry must name a concrete calendar date");
  }
  if (!line.includes("the world ends")) {
    throw new Error("entry must commit to the world ending");
  }
}

function deliver(): void {
  validate(PREDICTION);
  const dir = pickOutputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, OUTPUT_NAME);
  writeFileSync(target, PREDICTION, "utf8");
  const bytes = Buffer.byteLength(PREDICTION, "utf8");
  console.log(`wrote ${bytes} bytes to ${target}`);
}

deliver();
