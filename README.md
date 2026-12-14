# The Honest Excuse

[![Make.fun](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)
[![Rank](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/Namskuy/honest-excuse/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)
[![Reward](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/Namskuy/honest-excuse/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)

Bounty: https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268

One line: the excuse you give your boss for missing a deadline, honest
enough that it might actually work.

> I said "almost done" on Monday when I'd only opened the file, then spent three days protecting that sentence instead of the deadline — long enough for you to promise Priya in Finance Friday. The file is still open. So am I, apparently.

## How it works

`main.ts` (Node 22, TypeScript as-is) writes that single line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output/entry.txt`.
No trailing newline, no chmod, deterministic across runs. The
30-candidate funnel that produced the line — pairwise cuts against the
judge brief, winner-pattern study, and the honest record that no
Antigravity verdict exists for it (quota exhausted) — is in
[FUNNEL.md](FUNNEL.md).

## Run locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/honest-excuse-out node main.ts
cat /tmp/honest-excuse-out/entry.txt
```
