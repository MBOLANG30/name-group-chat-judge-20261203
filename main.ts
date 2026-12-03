import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning group chat name for the chat between the entrant and the
// make.fun judge AI: two people in the chat, one verdict, no appeal.
const NAME = "Two People, One Verdict, No Appeal";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters, not
// only white space, and a single line — reject anything that breaks that.
if (
  NAME.length < 1 ||
  NAME.length > 140 ||
  NAME.trim().length === 0 ||
  /[\r\n]/.test(NAME)
) {
  throw new Error("entry name fails the 1-140 character single-line gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), NAME, "utf8");
