import Link from "next/link";
import type { Offering } from "@/data/offerings";
import { percentFunded, threeNumbers } from "@/lib/calc";
import { fmtMoney, daysUntil, fmtNum } from "@/lib/format";
import ProgressBar from "./ProgressBar";
import StatusPill from "./StatusPill";

export default function OfferingCard({ o }: { o: Offering }) {
  const pct = percentFunded(o);
  const [ask, appraisal, comp] = threeNumbers(o);
  const days = daysUntil(o.closeDate);

  return (
    <Link
      href={`/marketplace/${o.id}`}
      className="card group hover:border-lime/30 transition-colors overflow-hidden flex flex-col"
    >
      <div className={`breed-img h-[150px] relative`}>
        <div className="absolute inset-x-4 top-4 flex justify-between items-start gap-3">
          <StatusPill status={o.status} />
          <span className="chip !px-2 !py-1 !text-[10px]">{o.breed}</span>
        </div>
        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
          <div>
            <div className="font-mono text-[10px] text-muted uppercase tracking-wider">{o.sex} · {o.registrationNumber}</div>
            <div className="font-semibold text-[16px] leading-tight mt-0.5 text-balance max-w-[260px]">{o.sireName}</div>
          </div>
        </div>
      </div>

      <div className="p-5 flex flex-col gap-4 flex-1">
        <div className="text-[13px] text-muted leading-relaxed line-clamp-2">{o.tagline}</div>

        <div className="grid grid-cols-3 gap-2">
          {[ask, appraisal, comp].map((n) => (
            <div key={n.label} className="bg-white/[0.03] rounded-md px-2.5 py-2.5 border border-white/[0.04]">
              <div className="text-[9px] uppercase tracking-wider text-muted">{n.label}</div>
              <div className="num text-[13px] font-semibold text-text mt-1">{fmtMoney(n.value, { compact: true, decimals: 2 })}</div>
            </div>
          ))}
        </div>

        {o.status !== "coming-soon" ? (
          <div>
            <ProgressBar value={pct} height={6} />
            <div className="flex justify-between mt-2 text-[11px] font-mono text-muted">
              <span><span className="text-lime">{fmtMoney(o.committed, { compact: true, decimals: 1 })}</span> raised</span>
              <span>{pct.toFixed(0)}% of {fmtMoney(o.totalValuation * 0.75, { compact: true, decimals: 1 })}</span>
            </div>
          </div>
        ) : (
          <div className="text-[12px] font-mono text-muted">
            Opens {new Date(o.closeDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
          </div>
        )}

        <div className="flex items-center justify-between pt-3 hairline text-[11.5px] font-mono text-muted">
          <span>
            {o.status === "funded" ? "Secondary liquidity window" :
             o.status === "coming-soon" ? "Investor interest list" :
             <>{fmtNum(o.investors)} investors · <span className="text-text">{days}d</span> left</>}
          </span>
          <span className="text-lime opacity-70 group-hover:opacity-100 transition-opacity">View →</span>
        </div>
      </div>
    </Link>
  );
}
