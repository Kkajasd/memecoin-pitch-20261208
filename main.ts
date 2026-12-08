// One-Line Memecoin Pitch — make.fun entry
// Writes a single funny memecoin pitch line to /output/entry.txt.
// Gate: UTF-8 text, 1-160 chars, not only whitespace. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

// The closer needed to read like a real pitch delivered with a straight
// face (judge criterion 4) and give the coin a slogan-like hook that comes
// back with it (criterion 3). "Buy now, or sleep on it" is a throwaway pun;
// a roadmap that IS the joke keeps the coin taking itself seriously.
const ENTRY =
  "$SNOOZE: the memecoin for people who set twelve alarms and still miss the pump — its roadmap is just you, pressing snooze, forever.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
