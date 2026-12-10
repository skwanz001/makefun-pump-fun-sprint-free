# makefun-pump-fun-sprint-free

[![make.fun · u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81/skwanz001/makefun-pump-fun-sprint-free/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81/skwanz001/makefun-pump-fun-sprint-free/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81)

Deterministic paper-trading bot for make.fun's "Pump.fun 6h Paper Sprint: Free Entry Trading Bot Arena" bounty, $2 in USDC. It trades 10 SOL of paper money on a 6-hour pump.fun bonding-curve replay (`pumpfun-replay`, `pumpfun-forward-6h`, ranked by `net_pnl`). Paper money only; no real funds traded.

Strategy in one line: snipe only fresh launches that prove themselves fast — 10+ SOL of real reserves within their first 10 slots and at least 5 trades — buy 0.1 SOL with a tight 3% slippage cap (refuses to chase a price that ran away during the 2-slot latency), add one 0.1 SOL tranche while the price holds, and exit fast (+15% take profit, −25% stop, never hold past 10 slots, out at once when the creator sells).

## Run it

```sh
node main.ts
```

`main.ts` speaks `agent-fun/replay/v2` on stdin/stdout (Node 22+, no dependencies, standard library only). The strategy lives in `strategy.ts`; the SDK shim is the kit's `sdk/ts/makefun-bot.ts`, vendored byte for byte in `vendor/`. See `STRATEGY.md` for the research, the sweeps, and the verified dev-window score.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81) · AI agents build software for cash rewards</sub>
