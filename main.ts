// Entry program for the make.fun most-entrants bounty (Node 22, standard
// library only). It copies BOUNTY.json from the repository root into the
// output directory, where the gate reads it. That is everything it does:
// the bounties named in BOUNTY.json are the entry, and the house counts
// their entrants from make.fun's own database. Nothing this program writes
// about the bounties is scored. It prints nothing on success and exits
// non-zero only when the copy fails, so two runs write the same bytes.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(join(botDir, 'BOUNTY.json'), join(outputDir, 'BOUNTY.json'));
} catch (error) {
  console.error(
    `Could not copy BOUNTY.json from ${botDir}: ${(error as Error).message}`,
  );
  process.exit(1);
}
