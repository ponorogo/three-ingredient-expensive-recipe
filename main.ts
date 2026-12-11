// Sudut resep: kurma isi blue cheese yang dipanggang sebentar, lalu
// ditaburi walnut panggang. Manis, asin, dan funky-nya menyatu jadi
// rasa papan keju mewah yang muat dalam satu sendok teh saja.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Broil dates stuffed with blue cheese 3 min until molten; rain over toasted walnuts. Sweet, salty, funky — a cheese board that fits on a teaspoon.";

const REQUIRED_INGREDIENTS = ["dates", "blue cheese", "walnuts"] as const;

// Validasi dijaga ketat sebelum menulis apa pun: entri wajib satu baris,
// tidak kosong, maksimal 160 karakter code point, tanpa spasi ganda,
// dan ketiga bahan harus benar-benar disebut namanya di dalam teks.
function fail(message: string): never {
  console.error(`Invalid entry: ${message}`);
  process.exit(1);
}

function validate(entry: string): void {
  const length = [...entry].length;
  if (length === 0) fail("entry must not be empty");
  if (length > 160) fail(`entry is ${length} characters; limit is 160`);
  if (entry.includes("\n") || entry.includes("\r")) {
    fail("entry must fit on a single line");
  }
  if (entry.includes("  ")) fail("entry must not contain double spaces");
  const lower = entry.toLowerCase();
  for (const ingredient of REQUIRED_INGREDIENTS) {
    if (!lower.includes(ingredient)) {
      fail(`entry must mention ${ingredient}`);
    }
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, `${ENTRY}\n`, "utf8");

console.log(`Wrote ${[...ENTRY].length}-character entry to ${outputPath}`);
