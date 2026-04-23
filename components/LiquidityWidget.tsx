import type { Offering } from "@/data/offerings";
import { fmtMoney, daysUntil, fmtNum } from "@/lib/format";
import { percentFunded, sharesRemaining, investorAllocation, projectedYieldOnCost } from "@/lib/calc";
import ProgressBar from "./ProgressBar";
import StatusPill from "./StatusPill";

type Props = { o: Offering; onInvest?: () => void };

export default function LiquidityWidget({ o, onInvest }: Props) {
  const pct = percentFunded(o);
  const remaining = sharesRemaining(o);
  const alloc = investorAllocation(o);
  const yieldOnCost = projectedYieldOnCost(o);
  const days = daysUntil(o.closeDate);

  return (
    <aside className="card p-6 sticky top-[88px]">
      <div className="flex items-center justify-between mb-5">
        <StatusPill status={o.status} />
        <span className="chip">Lockup · {o.lockupMonths} mo</span>
      </div>

      <div className="space-y-5">
        <div>
          <div className="text-[11px] uppercase tracking-wider text-muted font-mono mb-1.5">Share price</div>
          <div className="num text-[38px] font-bold text-text leading-none">{fmtMoney(o.sharePrice)}</div>
          <div className="text-[12px] text-muted mt-2">
            {fmtNum(o.sharesOffered)} shares · {fmtNum(Math.round(o.sharesOffered * o.breederRetains))} retained by {o.breeder.ranch.split(" ")[0]}
          </div>
        </div>

        <div className="hairline pt-4">
          <ProgressBar value={pct} height={8} />
          <div className="flex justify-between mt-3 text-[12px] font-mono">
            <span className="text-lime">{fmtMoney(o.committed, { compact: true, decimals: 2 })} raised</span>
            <span className="text-muted">of {fmtMoney(alloc, { compact: true, decimals: 2 })}</span>
          </div>
          <div className="mt-1 text-[11px] text-mute2 font-mono">
            {fmtNum(remaining)} shares remaining · {fmtNum(o.investors)} investors
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 hairline pt-4">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-muted font-mono">Projected yield</div>
            <div className="num text-[18px] font-bold text-lime mt-1">{yieldOnCost.toFixed(1)}%</div>
            <div className="text-[10px] text-mute2 font-mono mt-0.5">per share · first 12 mo</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-muted font-mono">Projected IRR</div>
            <div className="num text-[18px] font-bold text-lime mt-1">{o.projectedIRR.toFixed(1)}%</div>
            <div className="text-[10px] text-mute2 font-mono mt-0.5">5-yr base case</div>
          </div>
        </div>

        {o.status === "active" || o.status === "closing-soon" ? (
          <button onClick={onInvest} className="btn btn-primary w-full !py-3.5">
            Invest from {fmtMoney(o.minInvestment)}
          </button>
        ) : o.status === "coming-soon" ? (
          <button onClick={onInvest} className="btn btn-ghost w-full !py-3.5">
            Notify me when it opens
          </button>
        ) : (
          <button onClick={onInvest} className="btn btn-ghost w-full !py-3.5">
            Wait for next liquidity window
          </button>
        )}

        <div className="text-[11px] text-mute2 font-mono leading-relaxed hairline pt-4">
          {o.status === "active" ? (
            <>Offering closes in <span className="text-text">{days} days</span> · Funds held in escrow until close</>
          ) : o.status === "funded" ? (
            <>Next liquidity window · <span className="text-text">Q3 2026</span></>
          ) : o.status === "closing-soon" ? (
            <>Closes in <span className="text-warn">{days} days</span> — final allocation in progress</>
          ) : (
            <>Opens <span className="text-text">{new Date(o.closeDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span></>
          )}
        </div>
      </div>
    </aside>
  );
}
