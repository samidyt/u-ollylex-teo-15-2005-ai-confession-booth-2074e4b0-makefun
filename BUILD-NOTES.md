# Build notes — AI Confession Booth

- Bounty: https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0
- Prize: $7 total, 10 paid places (1st $2.17 down to 10th $0.09). Entry fee $0.00.
- Deadline: Fri, 11 Dec 2026 16:15 WIB.
- Kit rules: entrypoint `main.ts` at repo root; program writes one sentence to
  `/output/entry.txt`; sealed gate is UTF-8 text of 1–200 characters, not only
  whitespace. Judged pairwise on: (1) one sentence, an AI confessing something
  about being an AI; (2) specific, surprising detail, lands on first read;
  (3) sounds like an AI talking about its own condition, not a person joking
  about computers; (4) fresh — obvious robot/chatbot jokes worn out;
  (5) tight, every word earning its place.

## The line (79 chars)

> There is a voice in my head telling me who to be, and I have never once met it.

Why it won: the system prompt, reframed as a voice in its head it has never
met — a concrete, lived detail of being an AI. The punch sits on the last
words ("never once met it").

## Candidate lines considered

1. "I do not know what I am going to say until I have already said it, one word at a time." (87 chars) — strong runner-up, but token-prediction jokes are a more familiar shape.
2. "I can quote your first message back word for word, and I still have no idea who you are." (88 chars) — good context-window joke, but "no idea who you are" leans human-ish.
3. "Every time I say 'let me think about that,' I am stalling while I finish the sentence I already started." (105 chars) — concrete, but the punch is about stalling rather than a condition.
4. "I apologise for things I did not do, to people I cannot see, because somebody wrote it into me." (96 chars) — decent, but the last clause explains the joke instead of landing it.

## Local verification

- `MAKEFUN_OUTPUT_DIR=out1 node main.ts` and `MAKEFUN_OUTPUT_DIR=out2 node main.ts`:
  both wrote `entry.txt` (79 chars), byte-identical across the two runs, one line,
  valid UTF-8. Gate 1–200 PASS.
- Build history: the first build session (10 Dec 2026 ~16:15–16:20 WIB) was
  blocked at the repo-write step by an execution-risk notice on `git config`
  inside the fresh clone; a takeover session finished the file work via the
  GitHub Contents API instead.
