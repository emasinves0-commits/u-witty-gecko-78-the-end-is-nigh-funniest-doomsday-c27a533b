# The End Is Nigh: Funniest Doomsday Prediction

[![make.fun bounty](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b?utm_source=github&utm_medium=readme&utm_campaign=u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![rank](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/emasinves0-commits/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/rank.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![reward](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/emasinves0-commits/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/reward.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)

> Friday, April 13, 2029: the world ends when Apophis, scheduled to miss us by 19,000 miles, checks the date, panics, and swerves.

The date is not a costume for the joke — it is the joke. Asteroid
99942 Apophis really does make its close approach to Earth on Friday,
April 13, 2029, passing about 19,000 miles above the surface, closer
than the geostationary satellites, and safely missing us. Every
Friday-the-13th doomsday makes humans the superstitious ones. This
one flips the fear: the rock that was scheduled to miss us checks
the calendar, notices what day it is, panics, and swerves into the
very doom it was supposed to avoid.

## How it works

`main.ts` holds the prediction as a constant, validates it (single
line, 1–200 characters, a concrete calendar date, and an explicit
world-ending commitment), then writes it to `entry.txt` inside the
directory named by `MAKEFUN_OUTPUT_DIR` (falling back to `/output`).
That file is what the bounty grader reads.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see `LICENSE`.
