import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? scriptDir;

// The call: a dated doomsday with a cosmic setup and a petty domestic punch.
// Parts are named so the date, the event, and the twist can be checked apart.
const date = "August 2, 2027";
const event =
  "the world ends during the longest eclipse of the century";
const twist =
  "when the Moon gets six minutes alone in the dark with Earth and spends them moving our furniture two inches to the left";

const entry = `${date}: ${event}, ${twist}.`;

// Guard the contest shape: one sentence, dated, inside the length cap.
const sentences = entry.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error(`entry must be one sentence, got ${sentences.length}`);
}
if (!/^[A-Z][a-z]+ \d{1,2}, \d{4}:/.test(entry)) {
  throw new Error("entry must open with a full date");
}
if (entry.length > 280) {
  throw new Error(`entry is ${entry.length} chars, over the 280 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${entry.length} chars)`);
