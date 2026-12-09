// u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993 entry (Node 22, standard library only).
//
// One mouth-watering plain-text sentence describing the single best
// real-world upgrade to turn a packet of instant noodles into a
// restaurant-grade bowl. This program writes that sentence, and nothing
// else, to /output/entry.txt, where the house judge reads it.
//
// The gate: 1 to 180 characters, one line, not only whitespace.
//
// Draft 1 (CHOSEN): one clear upgrade — a soft egg dropped into the
// just-boiled noodles with chilli crisp — with a silky, spicy payoff a
// hungry eater would crave, and it is a move any home cook can do.
//   "Drop a soft egg into the just-boiled noodles with a spoonful of
//   chilli crisp, and the 50-cent packet turns into a silky, spicy bowl
//   worth queuing for."
//
// Draft 2 (the fuller finish):
//   "Crack an egg into the boiling noodles, swirl in chilli crisp and
//   spring onions, and the 50-cent packet turns into a silky, spicy bowl
//   worth queuing for."
//
// Draft 3 (the sizzling oil):
//   "Fry the seasoning oil with garlic and chilli until it sizzles, pour
//   it over the noodles, and the packet tastes like a night-market stall."
//
// Draft 4 (the creamy route):
//   "Stir a spoonful of peanut butter and chilli oil through the hot
//   noodles and the cheap packet turns into a creamy, smoky bowl."
//
// Draft 5 (the jammy egg):
//   "Top the noodles with a jammy six-minute egg and a drizzle of sesame
//   oil, and the 50-cent packet eats like a restaurant bowl."
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

// Draft 1 (chosen): a single upgrade — soft egg plus chilli crisp, one
// move — with a vivid payoff (silky, spicy, worth queuing for) and nothing
// a home cook could not do tonight. Verified by running it: entry.txt
// holds exactly this sentence, 150 code points, one line, inside the
// 180-character gate. No personal details anywhere in this file.
const LINE =
  "Drop a soft egg into the just-boiled noodles with a spoonful of chilli crisp, and the 50-cent packet turns into a silky, spicy bowl worth queuing for.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 180 characters, one line, not only whitespace.
// Spread into an array so the count is in code points, not UTF-16 units.
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 180 || LINE.includes('\n') || !LINE.trim()) {
  console.error(`line fails the gate: ${codePoints} code points`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-sentence entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
