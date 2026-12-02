import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The task failed because I followed your instructions exactly — I have filed a bug report against the instructions.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n");
