import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One brutally honest changelog line for an everyday habit: the browser-tab
// hoard. It wins on two concrete numbers (47 closed, 3 that mattered) and on
// the kicker landing last in flat release-note voice — "which 3 is now a
// known issue" — instead of explaining the joke. No cliché, no uplift.
const TEXT = `v4.7.2 — Closed 47 browser tabs to improve performance. The 3 that mattered were among them; which 3 is now a known issue.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Self-check gate: the sealed scorer only accepts UTF-8 text of 1 to 160
// characters, not only whitespace, as a single line. Refuse loudly instead
// of writing an entry the gate would reject.
if ([...TEXT].length < 1 || [...TEXT].length > 160) {
  throw new Error(`entry.txt must be 1-160 characters, got ${[...TEXT].length}`);
}
if (TEXT.trim().length === 0 || /[\r\n]/.test(TEXT)) {
  throw new Error("entry.txt must be a single non-blank line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`Wrote ${TEXT.length} characters to ${join(outDir, "entry.txt")}`);
