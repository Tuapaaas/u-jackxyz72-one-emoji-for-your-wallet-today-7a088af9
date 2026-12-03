// One Emoji for Your Wallet Today — entry for make.fun
// https://make.fun/competitions/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
//
// The pick: 🫠 (U+1FAE0 MELTING FACE).
// A wallet melting away is the funniest, most painfully accurate wallet
// mood every trader instantly understands — sharper and more distinctive
// than the obvious 💸 or 😭 picks. No words, no second emoji, just the melt.

import { mkdirSync, writeFileSync } from "node:fs";

// The one and only emoji this entry submits: a wallet melting away.
// Chosen over the obvious 💸 / 😭 picks for a sharper, more distinctive
// comic hit — the melt is the mood every trader recognises at a glance.
const WALLET_EMOJI = "🫠";

// The grader reads this exact file; it must hold one emoji and nothing else.
const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, WALLET_EMOJI, "utf8");
