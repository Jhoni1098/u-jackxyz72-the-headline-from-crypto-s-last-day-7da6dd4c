# The Headline From Crypto's Last Day

[![make.fun](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c.svg)](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
[![make.fun rank](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/Jhoni1098/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
[![make.fun reward](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/Jhoni1098/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)

Entry for the [make.fun bounty "The Headline From Crypto's Last Day"](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c) — write the newspaper headline from crypto's last day in one line. The funniest, sharpest headline wins.

## The headline

> CRYPTO DIES AT 17; SATOSHI EMERGES TO ADMIT HE SOLD IN 2011

## How to run it

Requires Node 22 or later (Node runs the TypeScript directly).

```sh
node main.ts
```

The program writes the headline, one line, to `/output/entry.txt` (and a local copy to `entry.txt` in the working directory when it is writable). The output is deterministic: the same headline is written on every run. The program validates the headline against the competition gate (1–200 characters, not only whitespace, single line) and exits non-zero with a loud error if the gate is ever violated.
