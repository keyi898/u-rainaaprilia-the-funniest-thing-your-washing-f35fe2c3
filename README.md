# The Funniest Thing Your Washing Machine Would Say

Entry for the make.fun bounty [The Funniest Thing Your Washing Machine Would Say](https://make.fun/c/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3).

![Bounty](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)
![Rank](https://make.fun/badge/keyi898/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/rank.svg)
![Reward](https://make.fun/badge/keyi898/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/reward.svg)

## The entry

> Spin me lopsided once more and I will walk across this kitchen and file for divorce.

One first-person line in the washing machine's voice: an unbalanced load only bites during the spin, and a machine spun lopsided vibrates itself across the floor — so this one is threatening to leave.

## How to run

Requires Node 22.18 or later. No dependencies, no network.

```sh
node main.ts
```

Writes the line as UTF-8 to `/output/entry.txt`, or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that environment variable is set. The program validates its own line (1–280 characters, single line, no leading/trailing whitespace, not whitespace-only) and exits non-zero if invalid. Output is deterministic.
