// Entry program for make.fun bounty "boost-x-daily-20261227-2000"
// ("Boost make.fun's newest posts on X").
//
// Reads POSTS.json from this repository's root, validates its shape
// (1 to 4 X post addresses, x.com or twitter.com, digits-only status id),
// and copies it byte-for-byte to /output/POSTS.json.
//
// Node 22, standard library only, no network access. Deterministic:
// the same POSTS.json always produces the same bytes in /output.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const INPUT = join(ROOT, "POSTS.json");
const OUTPUT_DIR = "/output";
const OUTPUT = join(OUTPUT_DIR, "POSTS.json");

const ADDRESS_RE = /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

const raw = readFileSync(INPUT, "utf8");
const posts = JSON.parse(raw);

if (!Array.isArray(posts)) {
  throw new Error("POSTS.json must be a JSON array of X post addresses");
}
if (posts.length < 1 || posts.length > 4) {
  throw new Error(`POSTS.json must list 1 to 4 posts, got ${posts.length}`);
}
for (const post of posts) {
  if (typeof post !== "string" || !ADDRESS_RE.test(post)) {
    throw new Error(`Invalid X post address in POSTS.json: ${String(post)}`);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(INPUT, OUTPUT);

console.log(`Copied ${posts.length} post address(es) to ${OUTPUT}`);
