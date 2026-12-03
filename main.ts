import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Apakah semua air sama? — jawab dalam SATU baris: apakah semua air sama,
// dan kenapa? Boleh lucu, boleh tajam, boleh puitis, asal satu baris.
const ENTRY =
  "Tidak: air hujan jatuh gratis, air mineral dijual mahal, air mata tak ternilai — sama-sama H2O, beda harga diri.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The gate allows 1 to 140 characters; refuse to write anything longer.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-140 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
