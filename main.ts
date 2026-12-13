import { mkdirSync, writeFileSync } from "node:fs";

// One number, one reason. Spot BTC was ~$48,072 on 2026-12-13 after a
// ~29% month; US spot ETFs took in ~$571M in the week ending Dec 11,
// ending six straight weeks (~$7.8B) of net outflows (Farside/SoSoValue
// via The Block). The call: flow reversal carries price through the
// $50k round number by next Friday.
const line =
  "Bitcoin closes next Friday at $50,480: spot ETFs just took in $571M, ending six straight weeks and $7.8B of outflows — sellers are spent.";

if ([...line].length < 1 || [...line].length > 160) {
  throw new Error(`line is ${[...line].length} characters; gate is 1-160`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`characters: ${[...line].length}`);
