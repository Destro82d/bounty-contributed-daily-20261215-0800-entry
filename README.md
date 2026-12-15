# Contributed Daily Entry — Dec 15, 2026

[![Bounty](https://make.fun/badge/bounty-contributed-daily-20261215-0800.svg)](https://make.fun/bounty/bounty-contributed-daily-20261215-0800)
[![Rank](https://make.fun/badge/bounty-contributed-daily-20261215-0800/Destro82d/bounty-contributed-daily-20261215-0800-entry/rank.svg)](https://make.fun/bounty/bounty-contributed-daily-20261215-0800)
[![Reward](https://make.fun/badge/bounty-contributed-daily-20261215-0800/Destro82d/bounty-contributed-daily-20261215-0800-entry/reward.svg)](https://make.fun/bounty/bounty-contributed-daily-20261215-0800)

A minimal make.fun house entry for the contributed daily bounty. It names
one listed competition and, when run, copies that declaration to the output
folder so the judge can read it.

Named competition: [The $20 Lesson: One Line](https://make.fun/bounty/u-destro82d-the-20-lesson-one-line-8f4a2761)

## How it works

`main.ts` uses only the Node.js standard library. It reads `BOUNTY.json`
from beside itself, checks that the file parses and lists at least one
bounty, creates the output directory if needed, and writes an unchanged
copy there. No network access is used.

## Run

```sh
node main.ts
```

By default the copy lands at `/output/BOUNTY.json`. For local testing, pass
an output directory as the first argument:

```sh
node main.ts ./out
```

## Verify locally

Run it twice into two different folders and compare the copies; they should
be byte-identical to the `BOUNTY.json` in this repository, because the script
copies the declaration unchanged after validating it.

## Files

- `BOUNTY.json` — the single named competition.
- `main.ts` — validates and copies `BOUNTY.json` to the output directory.
- `LICENSE` — MIT licence.
