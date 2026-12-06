import { mkdirSync, writeFileSync } from "node:fs";

// Final line: a real resignation — grievance (three years, answered with a slap), last day (effective Monday), handover (the sun) — the humour comes from the clock taking its job seriously. 161 chars, limit 199.
const ENTRY =
  "Dear Owner, after three years of ringing at 6:00 sharp and being answered with a slap, I resign, effective Monday. My replacement is the sun. It does not snooze.";

const CHAR_LIMIT = 199;
const entryLen = [...ENTRY].length;
if (ENTRY !== ENTRY.trim() || ENTRY.trim().length === 0 || entryLen > CHAR_LIMIT || ENTRY.includes("\n")) {
  console.error(
    `Invalid entry: ${entryLen} chars (limit ${CHAR_LIMIT}), must be a non-blank single line within the limit with no leading or trailing whitespace.`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
