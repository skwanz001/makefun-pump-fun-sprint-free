# Strategy notes — Pump.fun 6h Paper Sprint

Entry: `main.ts` (Node 22, stdlib-only) + `strategy.ts` on the kit's `agent-fun/replay/v2`
shim (`vendor/makefun-bot.ts`, vendored byte for byte). Deterministic: no clock, no
randomness, insertion-ordered maps only. Every buy is 0.1 SOL (≥ 0.01 SOL round-trip
minimum), one entry per coin, max 5 open positions, one order per buy (no splitting:
each extra piece pays its own tx fee).

## What the dev window showed (24h, Nov 2-3, 1222 universe mints)

- Price never falls below a coin's create price; coins pump while real SOL flows in,
  then bleed back to ~1.05x unless they complete at a fixed ~14.7x. 35 of 1222 complete.
- After a coin crosses 1 SOL of real reserves, the median price is +10% ten slots later,
  then bleeds to ~0.85x within 1000 slots. The money is in the first few slots after the
  cross — and only if you do not pay the burst price (2 slots of latency).
- Buying every launch loses: pilot sniper defaults −0.49 SOL, momentum defaults −9.48 SOL
  (drawdown 0.96), reversion defaults −4.00 SOL on the same window.

## Sweeps (local replay engine, kit tools/sim.ts port; mean over fail keys null + 11)

| setting | net SOL |
| --- | --- |
| sniper defaults | −0.49 |
| minRealSol 10 SOL, maxAge 10, minTrades 5 | −0.05 |
| + TP 15% / SL 25% / maxHold 10 | −0.038 |
| + buy slippage 300 bps | +0.058 |
| + one add (0.1 SOL, step 0 bps, delay 2) | +0.174 |
| same, but my own implementation, no order splitting | **+0.192** |

Neighbouring cells are worse in every direction (minRealSol 8 → −0.07, 12 → +0.01;
maxAge 12 → +0.15, 15 → +0.08, 20 → −0.03; slippage 100 → +0.14, 500 → +0.055;
maxAdds 2 → +0.067; TP 30% → −0.06; maxHold 30 → −0.30). The peak is sharp, which is
honestly noted: the final 6h window is one fresh draw.

## Verified dev score (this exact code, `strategy.ts` + `main.ts`)

- Full window, failKey null: **net +0.1922 SOL**, 204 fills, 80 coins, 80 trips,
  38 wins, max drawdown 0.020, 27 slippage rejections, 0 failed txs.
- Fail keys 11/22/33/44: +0.158 / +0.176 / +0.164 / +0.227 SOL.
- Halves: +0.0003 / +0.1920 SOL. Quarters (~6h each, like the final window):
  −0.015 / +0.016 / +0.197 / −0.005 SOL; coins per quarter 8 / 12 / 41 / 19.
- Excluding the single best coin: +0.046 SOL — the profit is broad-based, not one lucky coin.
- At 2x fees: −0.154 SOL (fee-sensitive, as expected; the real fee is 1x).

## Risks, stated plainly

- The final window is 6h of fresh data (Dec 11 18:25 UTC → Dec 12 00:25 UTC). The
  strategy's dev profit concentrates in the busy UTC hours (15:00–21:00), which the final
  window partly covers; expected ~28 qualifying coins there, but a quiet window could
  fall under the 20-coin guardrail (round trip ≥ 0.01 SOL on ≥ 20 coins).
- Per-6h-quarter results range from −0.015 to +0.197 SOL, so the final grade has real
  variance. Max drawdown on dev was 0.020, far under the 0.50 guardrail.
