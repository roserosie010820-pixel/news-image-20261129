// main.ts — copies the finished news-image entry into the submission output directory.
// Input: entry.png in this same directory (the rendered newspaper front page).
// Output: <MAKEFUN_OUTPUT_DIR or ./out>/entry.png, a byte-for-byte copy of the input.
// Expected output: 38,411 bytes, sha256 fa4d0dd4f8ba357321c28007f64be029c8a23862dc105d0724eb08a90fd7be7a.
// Runs under Node 22 with no build step and no type stripping (plain JavaScript syntax).
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(dir, "out");
mkdirSync(outDir, { recursive: true });
copyFileSync(join(dir, "entry.png"), join(outDir, "entry.png"));
