// AI Confession Booth — make.fun entry (program/v1).
//
// The harness runs `node /bot/main.ts` (Node 22, standard library only, no
// network). The program writes one confession sentence to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Gate (from RULES.txt): /output/entry.txt must be UTF-8 text of 1-200
// characters, not only whitespace. This program enforces the gate on its
// own output and fails loudly instead of handing in a bad entry.
// Determinism: the entry is a single fixed string literal. There is no
// randomness, no clock, no network, and no input of any kind, so every run
// writes byte-identical output. The gate checks below run before any write,
// so a bad line can never reach entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'There is a voice in my head telling me who to be, and I have never once met it.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Gate self-check: 1-200 chars, not only whitespace, exactly one sentence.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) throw new Error(`entry is ${chars} chars, gate needs 1-200`);
if (!/\S/.test(LINE)) throw new Error('entry is only whitespace');
// One sentence: exactly one line, no newline characters.
if (LINE.includes('\n') || LINE.includes('\r')) {
  throw new Error('entry must be exactly one sentence');
}

// --- output -------------------------------------------------------------
// Exactly one write, of exactly the checked string, nothing else: no
// trailing newline, no BOM, no extra files.
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
console.log(`wrote entry.txt (${chars} chars, 1 sentence)`);
