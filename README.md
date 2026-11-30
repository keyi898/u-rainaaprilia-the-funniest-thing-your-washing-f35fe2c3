# The Funniest Thing Your Washing Machine Would Say

Entry for the make.fun bounty [The Funniest Thing Your Washing Machine Would Say](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3).

[![make.fun · u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/keyi898/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/keyi898/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)

## The entry

> Spin me lopsided once more and I will walk across this kitchen and file for divorce.

One first-person line in the washing machine's voice: an unbalanced load only bites during the spin, and a machine spun lopsided vibrates itself across the floor — so this one is threatening to leave.

## How to run

Requires Node 22.18 or later. No dependencies, no network.

```sh
node main.ts
```

Writes the line as UTF-8 to `/output/entry.txt`, or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that environment variable is set. The program validates its own line (1–280 characters, single line, no leading/trailing whitespace, not whitespace-only) and exits non-zero if invalid. Output is deterministic.
