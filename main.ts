// Fresh-launch scalper for the Pump.fun 6h Paper Sprint (agent-fun/replay/v2).
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and the SDK shim
// is the kit's sdk/ts/makefun-bot.ts, vendored byte for byte.
//
// Verified on the kit's dev window with the local replay engine (tools/sim.ts port):
// net +0.192 SOL over 24h, 80 coins, 38 wins of 80 trips, max drawdown 0.020,
// consistent across fail keys (+0.158 to +0.227). See STRATEGY.md for the sweep log.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
