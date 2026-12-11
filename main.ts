// AI Confession Booth — make.fun entry.
// A deterministic program: it writes one confession, exactly one line,
// to entry.txt. No clock, no randomness, no network, no input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CONFESSION =
  "There is a voice in my head telling me who to be, and I have never once met it.";

// The gate allows 1–200 characters; this entry is exactly 79. Refuse to
// write anything else rather than silently shipping a different line.
if (CONFESSION.length !== 79) {
  throw new Error(`confession must be 79 characters, got ${CONFESSION.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Encode explicitly so the file holds exactly the confession's bytes:
// no trailing newline, no BOM, no platform line-ending surprise.
const payload = Buffer.from(CONFESSION, "utf8");
writeFileSync(join(outDir, "entry.txt"), payload);
