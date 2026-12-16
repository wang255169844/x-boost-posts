// X Boost entry for make.fun bounty boost-x-daily-20261215-2000.
// Copies POSTS.json from the repository root into the output directory.
// The house reads POSTS.json from the repository itself; this program
// simply mirrors it so the graded output carries the same list.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(repoRoot, "POSTS.json");
const target = join(outputDir, "POSTS.json");

if (!existsSync(source)) {
  console.error(`POSTS.json not found at ${source}`);
  process.exit(1);
}

// Sanity-check the list shape before mirroring it: {"posts": [...urls]}.
const parsed = JSON.parse(readFileSync(source, "utf8")) as { posts?: unknown };
if (!Array.isArray(parsed.posts)) {
  console.error('POSTS.json must be {"posts": ["https://x.com/<handle>/status/<id>", ...]}');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);
console.log(`copied POSTS.json (${parsed.posts.length} post(s)) to ${target}`);
