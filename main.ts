// Standup Alibi Sprint — program/v1 entry.
// Writes a single-sentence excuse for missing the morning standup to
// /output/entry.txt, with a gate check: one sentence, UTF-8, 1-180 chars,
// not whitespace only.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised line: the payoff now lands in three beats — the nod, the
// standup-format reply ("no blockers"), and the visual kicker (tree pose) —
// while "sprint" is trimmed so the line stays safely inside 180 chars.
const ENTRY =
  "I missed standup because I clicked the wrong link at 8:59 and spent fifteen minutes giving my update to a yoga class, who all nodded, said 'no blockers', and held tree pose.";

function gateCheck(text: string): void {
  if (!text || !text.trim()) throw new Error("entry is empty or whitespace only");
  const chars = [...text].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`entry must be 1-180 characters, got ${chars}`);
  }
  // The excuse must name the meeting it misses (judge criterion 1).
  if (!/standup/i.test(text)) {
    throw new Error("entry must name the standup meeting");
  }
  // Exactly one sentence: one terminal period, at the end, no other
  // sentence-ending punctuation inside.
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  // Valid UTF-8 round-trip.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry is not valid UTF-8");
  }
}

gateCheck(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${[...ENTRY].length} chars to /output/entry.txt`);
