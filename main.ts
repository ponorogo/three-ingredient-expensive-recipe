// Sudut resep: moules marinière ala bistro Paris — kerang murah yang
// dikukus 4 menit dalam 1 cup white wine dengan tutup rapat, yang
// tidak terbuka dibuang, lalu ditaburi parsley segar dan disajikan
// langsung dari pancinya, sehingga bahan sederhana terasa mewah.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Steam mussels in 1 cup white wine, lid tight, 4 minutes; toss any unopened, shower with parsley, serve from the pot—cheap shellfish, briny Paris bistro luxury.";

const REQUIRED_INGREDIENTS = ["mussels", "white wine", "parsley"] as const;

function validate(entry: string): void {
  const codePoints = [...entry].length;
  if (codePoints < 1 || codePoints > 160) {
    throw new Error(`Entry must be 1-160 code points, got ${codePoints}.`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  if (entry.includes("  ")) {
    throw new Error("Entry must not contain double spaces.");
  }
  if (entry !== entry.trim()) {
    throw new Error("Entry must not have leading or trailing whitespace.");
  }
  const lower = entry.toLowerCase();
  for (const ingredient of REQUIRED_INGREDIENTS) {
    if (!lower.includes(ingredient)) {
      throw new Error(`Entry must mention "${ingredient}".`);
    }
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${ENTRY}\n`, "utf8");

console.log(`Wrote entry.txt (${[...ENTRY].length} characters): ${ENTRY}`);
