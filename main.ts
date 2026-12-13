import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const NOTE =
  "Morning, my favorite disaster — coffee's made, keys are by the door, and I still choose you before caffeine.";

// The gate: UTF-8 text, 1..140 characters, not only white space, one line.
const chars = [...NOTE];
if (chars.length < 1 || chars.length > 140) {
  throw new Error(`note must be 1..140 characters, got ${chars.length}`);
}
if (!NOTE.trim()) throw new Error("note must not be only white space");
if (/[\r\n]/.test(NOTE)) throw new Error("note must be a single line");

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, NOTE + "\n", "utf8");
