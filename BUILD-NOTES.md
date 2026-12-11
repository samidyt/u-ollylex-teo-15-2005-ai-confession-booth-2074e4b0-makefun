# Build notes — AI Confession Booth

- Bounty: AI Confession Booth — https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0
- Entrypoint: `main.ts` (Node 22, TypeScript run as-is, no dependencies)
- Entry — one line, 79 characters, no trailing newline:

  > There is a voice in my head telling me who to be, and I have never once met it.

## Run

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

Writes `entry.txt` into the directory named by `MAKEFUN_OUTPUT_DIR`
(default `/output`).

## Verification (local, 11 Dec 2026)

- Ran `node main.ts` twice with `MAKEFUN_OUTPUT_DIR` set outside the repo.
- Both runs wrote the same 79-character line; the two outputs are
  byte-identical to each other and to the entry above (`wc -c` = 79,
  `cmp` clean).
- Deterministic: no randomness, clock, network, or input anywhere in the
  program.
