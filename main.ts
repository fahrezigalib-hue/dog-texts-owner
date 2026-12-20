import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "u said 'be good' then left me alone with a trash can full of chicken bones. that's entrapment. i'll be needing a lawyer and seconds.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
