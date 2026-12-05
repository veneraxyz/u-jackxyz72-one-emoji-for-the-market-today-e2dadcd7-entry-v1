import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pick for 6 Dec 2026: 🫠 MELTING FACE (U+1FAE0).
//
// Market read behind the choice:
// - BTC melted ~30% in ~3 days — Dec 3 high ~$59,642, Dec 4 close $45,500,
//   Dec 5 flash-crash low ~$41,679 (lowest since Jan 2024).
// - ~$3.6B of leveraged longs liquidated in the move (~497k traders).
// - Fear & Greed at record lows; on Dec 6 BTC is still ~$43k.
// This is a slow-motion, multi-day meltdown, not a one-day dip —
// the market didn't just fall, it melted, and so did every holder's face.
const EMOJI = "\u{1FAE0}"; // 🫠

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EMOJI, "utf8");
