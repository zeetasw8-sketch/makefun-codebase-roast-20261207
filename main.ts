// One-line codebase roast entry (137 characters).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const line = "Our codebase has 47 TODOs, three auth systems, and a README that says 'temporary'—the only stable API is the bug everyone now depends on.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line + '\n');
