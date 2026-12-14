import { mkdirSync, writeFileSync } from "node:fs";

// One number, one reason. Revision 2026-12-14: BTC ~$47,386 after the
// $48,745 rebound was rejected; US spot ETFs saw a $197M outflow on
// Friday Dec 11 despite a +$571M week. Sellers still control rallies,
// so the call flips below spot to $46,840 by next Friday.
// Gate bounds stay named constants, as the kit states them.
const GATE_MIN = 1;
const GATE_MAX = 160;
const line =
  "Bitcoin closes next Friday at $46,840: Friday's $197M ETF outflow killed the rebound at $48,745 — sellers still control every rally.";

if ([...line].length < GATE_MIN || [...line].length > GATE_MAX) {
  throw new Error(`line is ${[...line].length} characters; gate is 1-160`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`characters: ${[...line].length}`);
