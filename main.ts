// Nine seconds before the deadline — entry program (Node 22, standard library only).
//
// It copies POST.json from this repository to /output/POST.json, where the gate
// reads it. That is all the program has to do. The entry is the X post itself:
// a 34-second video about the final ten seconds before a contest closes —
// entries landing, the leaderboard locking, one last entry in — ending with
// make.fun's referral end card carrying the referral code 6en97dxm.
// The house reads the post's views and interactions from X; nothing this
// program writes about the post is scored.
//
// POST.json currently holds a placeholder address. Replace it with the real
// post address (https://x.com/qoricu99/status/<id>) after Risma posts the
// video from @qoricu99, before the entry is submitted.
//
// Paths are resolved relative to this script file, never relative to the
// working directory: the grader may start the program from another directory.
// The output directory itself is never deleted — on the grader it is a mount
// point and the program runs as an unprivileged user, so removing it fails.
// It is only created (recursively) when missing.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? HERE;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Fail loudly instead of handing the gate an unreadable file: the gate
// refuses an entry whose POST.json does not parse or names no post address,
// so a bad file must stop the run here, not pass silently.
let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(join(OUTPUT_DIR, 'POST.json'), 'utf8'));
} catch (err) {
  console.error(`POST.json in ${OUTPUT_DIR} is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
if (typeof parsed !== 'object' || parsed === null || typeof (parsed as { url?: unknown }).url !== 'string') {
  console.error('POST.json must be a JSON object with a string "url" field.');
  process.exit(1);
}
