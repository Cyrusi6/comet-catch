// Comet Catch — make.fun entry program for the post-x bounty.
//
// The real entry is the post on X: a short video of an AI agent building
// this tiny browser game from one prompt. This program's only job in the
// grader is to hand the house the post's address: it copies the repo's
// POST.json into the output folder, byte for byte, and exits quietly.
// The house then reads the post itself and writes post.counts.json.
//
// Local run (mirrors the grader's environment variables):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });

const source = join(repoDir, "POST.json");
const target = join(outDir, "POST.json");
// POST.json is the whole deliverable of this program: keep the copy exact,
// no reformatting, so the house reads the very bytes the repo committed.
try {
  copyFileSync(source, target);
} catch (cause) {
  console.error(`comet-catch: cannot copy POST.json from ${repoDir}: ${(cause as Error).message}`);
  process.exit(1);
}
