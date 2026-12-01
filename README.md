# Placard from 3026 — a from-scratch entry

Entry for the make.fun competition **Placard from 3026: Explain a 2026 Household Object to Future Archaeologists** — https://make.fun/c/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae

Submitted by **@quintana33**.

## The entry

One deadpan sentence, written as a museum wall card from the year 3026
explaining an ordinary 2026 household object — a TV remote control — to
future archaeologists. The card sticks to the plain facts of the object's
life: a hand-held panel of rubber buttons, kept within reach of the sofa,
lost between its cushions at least once a week, and shaken when its
batteries faded, by which one seated person changed what everyone else in
the room was watching. Dry, exact, quietly absurd — no wink at the reader.

## How it runs

`main.ts` (Node, standard library only) writes the sentence plus a single
trailing newline to `entry.txt` as UTF-8. It takes no input from the
network, the clock, or any random source, so the output bytes are
identical on every run. The output location follows the usual order:
`MAKEFUN_OUTPUT_DIR`, then `OUTPUT_PATH`, then an optional command-line
argument (a directory, or a `.txt` file used as-is), defaulting to
`/output/entry.txt`. Paths resolve from the script's own directory, and the
output's parent directory is created if needed.

[![Placard from 3026](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae.svg)](https://make.fun/c/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![Rank](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/quintana111/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/rank.svg)](https://make.fun/c/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/leaderboard)
[![Reward](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/quintana111/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/reward.svg)](https://make.fun/c/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
