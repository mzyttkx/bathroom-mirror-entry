import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const NOTE =
  "Morning, my favorite disaster — coffee's made, keys are by the door, and I still choose you before caffeine.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

// The gate: UTF-8 text, 1..140 characters, not only white space, one line.
// Count code points, not UTF-16 units, so an em dash or emoji counts once.
function validateNote(note: string): void {
  const count = [...note].length;
  if (count < MIN_CHARS || count > MAX_CHARS) {
    throw new Error(`note must be ${MIN_CHARS}..${MAX_CHARS} characters, got ${count}`);
  }
  if (!note.trim()) throw new Error("note must not be only white space");
  if (note !== note.trim()) throw new Error("note must not have leading or trailing space");
  if (/[\r\n\u2028\u2029]/.test(note)) {
    throw new Error("note must be a single line");
  }
  // No control characters: a sticky note is printable text only.
  if (/[\u0000-\u0008\u000b-\u001f\u007f]/.test(note)) {
    throw new Error("note must not contain control characters");
  }
}

validateNote(NOTE);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, NOTE + "\n", "utf8");
