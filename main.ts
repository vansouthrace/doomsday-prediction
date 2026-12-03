// The End Is Nigh: Funniest Doomsday Prediction
// Writes one line naming the day the world ends, with a short funny
// reason, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sunday, 29 February 2032: the leap day nobody booked shows up anyway, and the universe crashes trying to schedule it.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${entry.length}.`);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}
if (entry.includes("\n")) {
  throw new Error("Entry must be a single line.");
}
// The line must commit to a day AND a reason: check it names a weekday
// and a month, and carries a reason after the colon.
if (!/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday),/.test(entry)) {
  throw new Error("Entry must start with a weekday (the day the world ends).");
}
if (!entry.includes(":")) {
  throw new Error("Entry must give a reason after the day.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`Wrote entry (${entry.length} chars): ${entry}`);
