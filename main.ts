import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One Line, 2027
// One single sentence, at most 200 chars, predicting something about Bitcoin, gold or AI in 2027 - a call with a spine
// Note: the entry text below is the exact submission, written verbatim by this program to /output/entry.txt.
const LINE: string = "By 2027, Bitcoin will trade above gold's market cap, and your AI assistant will explain to your parents why you sold the house to buy it.";
const MAX_CHARS = 200;
const OUTPUT_PATH = "/output/entry.txt";

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`Entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only white space");
  }
  if (text !== text.trim()) {
    throw new Error("Entry must not have leading or trailing whitespace");
  }
}

function main(): void {
  validateEntry(LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf8" });
  const written: string = readFileSync(OUTPUT_PATH, { encoding: "utf8" });
  if (written !== LINE) {
    throw new Error("Verification failed: file content does not match entry");
  }
  console.log(`Entry: ${written}`);
  console.log(`Character count: ${written.length}`);
}

main();
