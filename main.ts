// The Honest Excuse — one line to /output/entry.txt.
// The confession is the mechanism: three days spent protecting a sentence
// instead of the deadline, long enough for the lie to be relayed to
// Finance, and a callback that turns the file's state ("still open")
// into the narrator's.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const line =
  'I said "almost done" on Monday when I\'d only opened the file, then spent three days protecting that sentence instead of the deadline — long enough for you to promise Priya in Finance Friday. The file is still open. So am I, apparently.';

// Gate: UTF-8, 1-280 characters, one line, no trailing newline — the
// confession lands flat or not at all, so nothing is appended after it.
// Never chmod the output directory: the grader owns it (LESSONS §4).
if (line.length < 1 || line.length > 280 || line.includes("\n")) {
  throw new Error(`entry line breaks the gate: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Deterministic: same bytes every run, no clock, no randomness, no input.
writeFileSync(join(outDir, "entry.txt"), Buffer.from(line, "utf8"));
