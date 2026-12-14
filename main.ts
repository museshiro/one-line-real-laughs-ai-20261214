import { mkdirSync, writeFileSync } from "node:fs";

const CANDIDATES: string[] = [
  "My partner and I argue through our AI assistant now; it turned 'you never listen' into a recurring calendar invite: Listening Session.",
  "My AI assistant has heard me rehearse phone calls so often it now politely pretends to be on mute until I say hello for real.",
  "My AI knows my coffee order so well the barista asks it, not me, whether today is 'the usual' or a cry for help.",
  "I can't sleep until my AI reads tomorrow's weather for a city I don't live in, because someone in this house should sound certain.",
];

const CHOSEN = 0;

const line: string = CANDIDATES[CHOSEN];

if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error(`Chosen line must be 1-140 non-whitespace characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

console.log(line);
console.log(`(${line.length} characters)`);
