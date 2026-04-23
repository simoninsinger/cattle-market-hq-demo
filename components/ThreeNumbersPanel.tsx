import type { Offering } from "@/data/offerings";
import { threeNumbers, spreadVsAsk, compSpread } from "@/lib/calc";
import { fmtMoney, fmtSignedPct } from "@/lib/format";

export default function ThreeNumbersPanel({ o }: { o: Offering }) {
  const [ask, appraisal, comp] = threeNumbers(o);
  const askSpread = spreadVsAsk(o);
  const cSpread = compSpread(o);

  const items: Array<{
    label: string; value: number; source: string;
    hint: string; delta: number | null; footnote: string; featured?: boolean;
  }> = [
    { ...ask,       hint: "What the breeder wants",                 delta: null,       footnote: ask.source },
    { ...appraisal, hint: "Independent valuation (offering price)", delta: askSpread,  footnote: appraisal.source, featured: true },
    { ...comp,      hint: "Implied by five most-comparable sires",  delta: cSpread,    footnote: comp.source },
  ];

  return (
    <section className="card overflow-hidden">
      <header className="px-6 py-5 flex items-center justify-between gap-4 border-b border-white/[0.05]">
        <div>
          <div className="label !mb-1">The three numbers</div>
          <div className="text-[13px] text-muted leading-relaxed max-w-[480px]">
            Every CMHQ offering shows three prices. You invest at the appraisal. The other two exist so you can decide if the appraisal is fair.
          </div>
        </div>
        <div className="chip hidden md:flex">Spread · {fmtSignedPct(cSpread - askSpread, 1)}</div>
      </header>

      <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.05]">
        {items.map(it => (
          <div key={it.label} className={`p-6 ${it.featured ? "bg-[rgba(171,255,2,0.04)]" : ""}`}>
            <div className="flex items-center justify-between">
              <div className="text-[11px] uppercase tracking-wider2 text-muted font-mono">{it.label}</div>
              {it.featured ? <span className="chip !text-lime !border-lime/40">Issue price</span> : null}
            </div>
            <div className="mt-3 num font-bold text-[32px] text-text leading-none">{fmtMoney(it.value)}</div>
            {it.delta !== null ? (
              <div className={`mt-2 num text-[12px] ${it.delta > 0 ? "text-lime" : "text-warn"}`}>
                {fmtSignedPct(it.delta)} vs. ask
              </div>
            ) : (
              <div className="mt-2 text-[12px] text-muted font-mono">set by breeder</div>
            )}
            <div className="mt-3 text-[12px] text-muted leading-snug">{it.hint}</div>
            <div className="mt-4 text-[11px] text-mute2 font-mono border-t border-white/[0.05] pt-3">{it.footnote}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
