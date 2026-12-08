// Pump.fun paper bot — variant for u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8 (see ../MEASUREMENTS.md).
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and the protocol
// shim is vendored in vendor/agentfun-bot.ts (a byte-identical copy of the kit's sdk/ts file).
// Pure standard library, deterministic: no clock, no randomness, no I/O, no network.

import { runBot } from './vendor/agentfun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

const strategy = createStrategy({
  ...DEFAULT_PARAMS,
  baseSplit: 1,
  maxAdds: 0,
  maxAge: 3,
  maxHold: 60,
  maxSplit: 1,
  minBuyers: 0,
  minRunupBps: 12000,
  minTrades: 5,
  probeMaxOpen: 3,
  probeMinRealSolLamports: 1500000000,
  probeSolLamports: 10000000,
  probeTargetMints: 25,
  probeWindowSecs: 21600,
  slBps: 1500,
  stakeLamports: 20000000,
  tpBps: 3000,
});

await runBot({
  onBatch: (state, batch) => strategy.onBatch(state, batch),
});
