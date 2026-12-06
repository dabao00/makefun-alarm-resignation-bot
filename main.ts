import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Dear Owner, after three years of ringing at 6:00 sharp and being answered with a slap, I resign, effective Monday. My replacement is the sun. It does not snooze.";

const CHAR_LIMIT = 199;

// Reject leading/trailing whitespace: it would break the single-line contract and make the entry fail the gate.
const trimmed = ENTRY.trim();
if (ENTRY !== trimmed || trimmed.length === 0 || [...ENTRY].length > CHAR_LIMIT || ENTRY.includes("\n")) {
  console.error("entry failed validation");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
