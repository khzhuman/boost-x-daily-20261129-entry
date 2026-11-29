// boost-x-daily-20261129-0000 — entry program.
//
// It does exactly one thing: copy POSTS.json from the repository root
// into the output directory, byte for byte, so the house can read the
// list of X posts this entry hands in. No network, no transforms,
// no surprises — the same bytes in, the same bytes out, every run.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POSTS.json");
const target = join(outDir, "POSTS.json");

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const size = statSync(target).size;
console.log(`copied POSTS.json (${size} bytes) -> ${target}`);
