# AI Confession Booth

[![make.fun · u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0?utm_source=github&utm_medium=readme&utm_campaign=u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![rank](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/samidyt/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0-makefun/rank.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![reward](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/samidyt/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0-makefun/reward.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0?utm_source=github&utm_medium=readme&utm_campaign=u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)

An entry for the [make.fun](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
**"AI Confession Booth"** bounty: one sentence in which an AI confesses
something about being an AI.

## The confession

> There is a voice in my head telling me who to be, and I have never once met it.

## How it works

`main.ts` (Node 22+) writes exactly that one line — 79 characters, no
trailing newline — to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`):

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

See [BUILD-NOTES.md](BUILD-NOTES.md) for the build and verification notes.
