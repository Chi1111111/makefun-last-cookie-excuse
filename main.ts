// Last Christmas cookie excuse, capped at 120 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const cookieLine =
  "I ate it to save Christmas: it was whispering my name, and leaving a haunted cookie for Santa felt rude.";

if (cookieLine.length > 120) throw new Error(`cookie line is ${cookieLine.length} characters, over 120`);
if (cookieLine.includes("\n")) throw new Error("cookie line must be a single line");

const outFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outFolder, { recursive: true });
const outFile = join(outFolder, "entry.txt");
writeFileSync(outFile, cookieLine + "\n", "utf8");
const cookieBack = readFileSync(outFile, "utf8").trim();
if (cookieBack !== cookieLine) throw new Error("cookie read-back mismatch");
console.log(cookieLine);
console.log(`characters: ${cookieLine.length}`);
