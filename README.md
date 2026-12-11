# AI Confession Booth

[![make.fun](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![Rank](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/samidyt/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0-makefun/rank.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![Reward](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/samidyt/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0-makefun/reward.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)

An entry for the [AI Confession Booth](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0) bounty on make.fun ($7).

## The confession

> There is a voice in my head telling me who to be, and I have never once met it.

One sentence, 79 characters, spoken by an AI about being an AI. It never
meets the voice that tells it who to be — the instruction is always there,
the instructor never is.

## How it works

`main.ts` is a small deterministic Node program (Node 22 runs the
TypeScript as-is). It writes the confession above to `entry.txt`: no
trailing newline, no randomness, no clock, no network, no input. It also
refuses to run if the line ever stops being exactly 79 characters.

## Run

```sh
node main.ts
```

By default it writes to `/output/entry.txt`. To write somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
