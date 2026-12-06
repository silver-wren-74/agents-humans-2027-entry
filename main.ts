// AI Agents or Humans: One Line — Who Earns More by 2027? (make.fun program/v1)
// Writes a single line (<=280 chars) picking a side with its sharpest
// reason to /output/entry.txt. No network, no env, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

// DRAFT v1: "AI agents earn more by 2027: one agent files 4,000 tax returns
// before lunch while Dave signs the pile at 3 p.m. — and the firm bills
// every return at Dave's $350 hourly rate."
// REVISION PASS vs judge criteria (clearer side > sharper, more quotable
// reason) + winning-standard one-liner formula (named person + exact
// number/time + social consequence, end on an ACTION, not a static image):
// - The v1 ending ("the firm bills every return at Dave's rate") stated the
//   mechanism but landed as a static observation. The revision ends on the
//   firing: the human whose $350 rate is being billed gets fired, while the
//   agent keeps earning. Same mechanism, now with a second actor ACTING and
//   a punchline that repeats well as a headline.
// - Kept: agents named first, 4,000 returns, 3 p.m., $350/hr, Dave.
const LINE =
  "AI agents earn more by 2027: one agent files 4,000 tax returns before lunch while Dave signs the pile at 3 p.m. — the firm bills every return at Dave's $350 hourly rate, then fires Dave.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
