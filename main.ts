// Rapid BTC Call Sprint — one committed line on where Bitcoin goes next.
// Grounded price facts verified live 2026-12-05 ~02:45 UTC:
// BTC ~$44k-$45k, down ~15% in 24h; Dec 4 low $42k, close ~$45.5k;
// Dec 3 close $52,853; daily RSI-14 deeply oversold; resistance $50k-$53.5k.
// Deterministic: no network, no clock, no randomness.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC bounces toward $48k-$50k over the next 24-48 hours off the deeply oversold RSI-14 washout with the $42k low holding, capped by $50k-$53.5k resistance; wrong if BTC closes below $42k.";

// The competition caps the call at one tight line of at most 280 characters.
if (ENTRY.length > 280 || ENTRY.includes("\n")) {
  throw new Error(`entry violates the one-line cap: ${ENTRY.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
chmodSync(outPath, 0o644);
console.log(ENTRY);
