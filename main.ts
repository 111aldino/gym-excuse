// The Funniest Gym Excuse — one-line entry writer
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `I can't today — my orange cat's asleep on my gym bag, and she's scarier than my trainer.`;
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
