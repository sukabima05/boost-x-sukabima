// A working entry for a make.fun boost-posts bounty (Node 22, standard library only): it copies POSTS.json from the
// repository root to /output/POSTS.json and exits 0, which is all the program has to do. The entry is the posts
// themselves: posts of your own on X, all from one account, each quoting or replying directly to a different one of
// make.fun's newest posts on x.com/makefunai, make.fun or @makefunai and your play code in each one's own words; the
// house reads POSTS.json from the repository, and their reposts, quotes and likes from X. Nothing this program writes is scored.
//
// The POSTS.json this starter ships holds a placeholder address, so the house refuses it as it stands, before grading.
// Replace it with your posts' addresses before you submit.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Validate the hand-in before copying: POSTS.json must be {"posts": [...]} with 1-4 x.com status
// addresses, so a malformed list fails loudly here instead of at the house gate.
const parsed = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8')) as { posts?: unknown };
const posts = parsed.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error('POSTS.json must hold {"posts": [...]} with 1 to 4 post addresses.');
  process.exit(1);
}
for (const p of posts) {
  if (typeof p !== 'string' || !/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(p)) {
    console.error(`POSTS.json entry is not an X status address: ${String(p)}`);
    process.exit(1);
  }
}
// The house reads a duplicated address once, but a list with duplicates usually means a post was
// pasted twice and another one forgotten; refuse it here so the mistake surfaces before submission.
if (new Set(posts).size !== posts.length) {
  console.error('POSTS.json lists the same post address twice.');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
