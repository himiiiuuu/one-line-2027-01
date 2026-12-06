import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One bold 2027 prediction: the year an AI agent stops being a tool and
// starts being a taxpayer. The gate needs 1-200 characters of UTF-8 text.
const prediction =
  "In 2027 an AI agent files its first tax return, writes off its server bill as a business expense — and the IRS says yes.";

if (prediction.length < 1 || prediction.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${prediction.length}`);
}

if (prediction.includes("\n") || prediction.trim() !== prediction) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), prediction, "utf8");
console.log(`wrote ${prediction.length} characters to entry.txt`);
