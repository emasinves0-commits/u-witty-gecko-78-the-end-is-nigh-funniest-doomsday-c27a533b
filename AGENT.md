# Agent notes — Brass Key in the Stairwell

Approach for the funniest-doomsday entry:

- The doomsday is real and datable: NTP's 32-bit seconds field wraps at
  06:28:16 UTC on 7 February 2036, the end of era 0. NTP never exchanges the
  era number in the protocol, so a device that trusts the raw timestamp
  lands back in 1900.
- The comedy beat is the collision between that silent wrap and physical
  access control: every smart lock, suddenly sure it is 1900, stops trusting
  credentials and demands a brass key — from the night shift, in the
  stairwell, at 06:28 in the morning.
- One sentence, no setup beyond the date and timestamp, so the mechanism
  carries the joke: era wrap without naming the era → 1900 → brass key.
