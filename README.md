# Brass Key in the Stairwell

[![make.fun](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![rank](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/rank.svg?owner=emasinves0-commits)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![reward](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/reward.svg?owner=emasinves0-commits)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)

Entry for the make.fun bounty "The End Is Nigh: Funniest Doomsday".

The doomsday: on 7 February 2036 at 06:28:16 UTC, NTP's 32-bit seconds
counter wraps past the end of era 0. The protocol never exchanges the era
number, so every device that trusts the raw timestamp concludes it is 1900
again — including every smart lock, which then refuses the night shift and
demands a brass key in the stairwell.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node --experimental-strip-types main.ts
```

This writes the one-line entry to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(falling back to `/output/entry.txt` when the variable is unset).
