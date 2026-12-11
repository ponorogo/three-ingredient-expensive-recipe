import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Three ingredients only: whole leeks, a jammy egg yolk, and lemon zest.
// The trick is the char itself — blackening the leeks whole steams their
// hearts inside their own skins, so peeling away the burnt layer reveals
// something silky, sweet, and faintly smoky without any added fat or salt.
const ENTRY_TEXT =
  "Blister whole leeks jet-black over open flame 12 min; they steam sweet in skins. Peel char, split silky hearts, crown with jammy egg yolk + bright lemon zest.";

function fail(reason: string): never {
  console.error(`Invalid entry: ${reason}`);
  process.exit(1);
}

const codePoints = [...ENTRY_TEXT].length;
if (codePoints < 1 || codePoints > 160) {
  fail(`length must be 1-160 code points, got ${codePoints}`);
}
if (/[\r\n\u0000-\u001f\u007f]/u.test(ENTRY_TEXT)) {
  fail("entry must be a single line without control characters");
}
if (ENTRY_TEXT !== ENTRY_TEXT.trim()) {
  fail("entry must not have leading or trailing whitespace");
}
if (ENTRY_TEXT.trim().length === 0) {
  fail("entry must not be only whitespace");
}
// Plain ASCII only: keeps code-point, character, and UTF-8 byte counts
// identical, so no counter on the judging side can disagree on length.
if (/[^\x20-\x7e]/u.test(ENTRY_TEXT)) {
  fail("entry must contain printable ASCII characters only");
}
if (Buffer.byteLength(ENTRY_TEXT, "utf8") !== codePoints) {
  fail("entry byte length must equal its code-point length");
}
if (/ {2,}/u.test(ENTRY_TEXT)) {
  fail("entry must not contain repeated spaces");
}
const wordCount = ENTRY_TEXT.split(" ").length;
if (wordCount < 10 || wordCount > 40) {
  fail(`entry must be 10-40 words, got ${wordCount}`);
}
// Guard the brief itself: all three named ingredients must survive edits.
for (const ingredient of ["leeks", "jammy egg yolk", "lemon zest"]) {
  if (!ENTRY_TEXT.toLowerCase().includes(ingredient)) {
    fail(`entry must mention "${ingredient}"`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, ENTRY_TEXT + "\n", "utf8");
console.log(outputPath);
