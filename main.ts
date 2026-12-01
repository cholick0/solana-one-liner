// The Solana One-Liner Open — one line of copy pitching Solana to someone
// who has never used the network. The line names something real the network
// does well (sub-second settlement for less than a cent), stays plain for
// people outside crypto, and never pitches a coin, a price, or a return.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Solana moves money in under a second for less than a cent — paying online finally feels instant, not like waiting on a bank.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${LINE.length} characters)`);
