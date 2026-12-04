// Boost make.fun's newest posts on X — entry program (program/v1, Node 22).
//
// Reads POSTS.json from the repository root and writes an identical copy to
// the output directory. Nothing this program writes is scored: the house reads
// POSTS.json from the repository and the posts themselves from X, so copying
// the file is all the program has to do. Standard library only, no network,
// deterministic: two runs write the same bytes and exit 0.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const source = join(repoDir, "POSTS.json");
const parsed = JSON.parse(readFileSync(source, "utf8")) as unknown;
if (
  !parsed ||
  typeof parsed !== "object" ||
  !Array.isArray((parsed as { posts?: unknown }).posts) ||
  !(parsed as { posts: unknown[] }).posts.every((p) => typeof p === "string")
) {
  throw new Error('POSTS.json must hold {"posts": [...]} of post URLs');
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "POSTS.json"));
