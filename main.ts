// news-image-20261203 entry.
// Copies the pre-rendered front-page image (entry.png) to the output
// directory. Deterministic: every run writes byte-for-byte identical
// output. Uses only the Node.js standard library and no network.
// Note: entry.png holds JPEG bytes under the .png name, which the
// competition rules allow (the format is told apart by first bytes).
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(repoRoot, "entry.png"), join(outDir, "entry.png"));
