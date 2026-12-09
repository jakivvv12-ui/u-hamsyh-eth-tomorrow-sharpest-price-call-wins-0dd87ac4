import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "ETH rallies tomorrow: today's Fed rate decision plus an oversold RSI of 29 snap price back off the $1,247 weekend low. Invalid if ETH closes below $1,407.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
