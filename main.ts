// Entry program for the 2026-12-18 make.fun Boost X bounty.
// The scored entry is the list of X post addresses in POSTS.json; this
// program copies that file into the output directory and exits 0.
// Node standard library only, no network access needed.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
const postsPath = join(botDir, 'POSTS.json');
copyFileSync(postsPath, join(outputDir, 'POSTS.json'));
console.log(`POSTS.json copied from ${postsPath} to ${outputDir}`);
