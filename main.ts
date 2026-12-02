import { mkdirSync, writeFileSync } from "node:fs";

// Drama Queen Houseplant: one line in the voice of a houseplant nobody
// has watered. The line is a fixed string: the entry is the words, and
// the program's job is only to hand them to the judge byte for byte.
// The sealed gate wants 1 to 140 characters; this line is 125.
const LINE =
  "Day 63 without water. You bought the succulent a misting bottle. I am a raisin now, and I have already picked my pallbearers.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
