// Last-cookie excuse — one line, at most 120 characters, family-friendly.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I ate it to save Christmas: it was whispering my name, and leaving a haunted cookie for Santa felt rude.";

if (entry.length > 120) throw new Error(`entry too long: ${entry.length} > 120 characters`);
if (entry.includes("\n")) throw new Error("entry must be a single line");
if (/https?:|www\./i.test(entry)) throw new Error("entry must not contain a link");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.txt");
writeFileSync(dest, entry + "\n");

const written = readFileSync(dest, "utf8").trim();
if (written !== entry) throw new Error("written entry.txt differs from entry");
console.log(entry);
console.log(`${entry.length} characters`);
