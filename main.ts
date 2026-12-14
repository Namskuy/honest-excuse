// The Honest Excuse — one line to /output/entry.txt.
// The confession is the mechanism: three days spent protecting a sentence
// instead of the deadline, and a callback that turns the file's state
// ("still open") into the narrator's.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const line =
  'I said "almost done" on Monday when I\'d only opened the file, then spent three days protecting that sentence instead of the deadline. The file is still open. So am I, apparently.';

// Gate: UTF-8, 1-280 characters, one line, no trailing newline — the
// confession lands flat or not at all, so nothing is appended after it.
if (line.length < 1 || line.length > 280 || line.includes("\n")) {
  throw new Error(`entry line breaks the gate: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
