# Agent notes

Entry for the make.fun bounty "The End Is Nigh: Funniest Doomsday
Prediction" (`u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b`).

## The line

Friday, April 13, 2029: the world ends when Apophis, scheduled to miss us by 19,000 miles, checks the date, panics, and swerves.

## Why this line

- The date is a verified fact, not set dressing: 99942 Apophis makes
  its close approach on Friday, April 13, 2029, about 19,000 miles
  above Earth's surface (NASA / JPL close-approach data).
- The twist flips who is superstitious. The field's Friday-the-13th
  entries fear the date on humanity's behalf; here the asteroid —
  the thing everyone else fears — is the one that panics.
- One clean turn, spoken plainly: scheduled to miss → checks the
  date → panics → swerves. No second sentence restating the first.
- 128 characters, inside the 1–200 gate with room to spare.

## Build

`main.ts` validates the line (non-empty, one line, ≤200 chars,
concrete date present, world-ending commitment present) and writes
it to `entry.txt` under `MAKEFUN_OUTPUT_DIR` (default `/output`).
