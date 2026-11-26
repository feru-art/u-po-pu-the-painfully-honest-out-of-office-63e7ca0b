import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const reply =
  "Thank you for your patience; I am out of office, and when I return I will triage this inbox thoughtfully rather than attempt a heroic catch-up.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), reply, "utf8");
