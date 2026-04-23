import Link from "next/link";
import { notFound } from "next/navigation";
import { offerings, getOffering, Offering } from "@/data/offerings";
import OfferingDetailHeader from "@/components/OfferingDetailHeader";
import ThreeNumbersPanel from "@/components/ThreeNumbersPanel";
import InvestTrigger from "@/components/InvestTrigger";
import SemenRevenueChart from "@/components/SemenRevenueChart";
import VerificationStack from "@/components/VerificationStack";
import SireCompsTable from "@/components/SireCompsTable";
import OfferingCard from "@/components/OfferingCard";
import { fmtMoney, fmtNum, fmtDate } from "@/lib/format";

export function generateStaticParams() {
  return offerings.map(o => ({ id: o.id }));
}

export default function OfferingDetailPage({ params }: { params: { id: string } }) {
  const o = getOffering(params.id);
  if (!o) notFound();

  const others = offerings.filter(x => x.id !== o.id).slice(0, 3);

  return (
    <>
      <OfferingDetailHeader o={o} />

      <div className="wrap py-10 md:py-14">
        <div className="grid lg:grid-cols-[1fr_380px] gap-10">
          {/* MAIN COLUMN */}
          <div className="space-y-10 min-w-0">
            <ThreeNumbersPanel o={o} />

            {/* Story */}
            <section>
              <div className="label">Why this offering</div>
              <h2 className="h-display">Background <span className="accent">& thesis</span></h2>
              <p className="text-[15px] text-text/80 leading-[1.75] max-w-[680px] text-balance">{o.story}</p>

              <div className="mt-8 grid sm:grid-cols-2 gap-3">
                {o.highlights.map(h => (
                  <div key={h} className="card-soft p-4 flex items-start gap-3">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="mt-1 shrink-0 text-lime"><path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    <span className="text-[13.5px] leading-relaxed">{h}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Revenue */}
            <section>
              <div className="label">Revenue model</div>
              <h2 className="h-display">Projected <span className="accent">annual revenue</span>: {fmtMoney(o.projectedAnnualRevenue)}</h2>
              <div className="grid md:grid-cols-[1fr_1fr] gap-4 mt-6">
                <div className="card p-6">
                  <div className="label !mb-1">Revenue mix (2026 projected)</div>
                  <div className="mt-4 space-y-3">
                    {o.revenueSources.map(r => (
                      <div key={r.label}>
                        <div className="flex justify-between text-[13px] mb-1.5">
                          <span className="text-text">{r.label}</span>
                          <span className="num text-text">{fmtMoney(r.dollars)} <span className="text-muted">· {r.pct}%</span></span>
                        </div>
                        <div className="bar-track" style={{ height: 6 }}><div className="bar-fill" style={{ width: `${r.pct}%` }} /></div>
                      </div>
                    ))}
                  </div>
                  <div className="hairline mt-5 pt-4 grid grid-cols-2 gap-4 text-[12px] font-mono">
                    <div>
                      <div className="text-muted uppercase text-[10px] tracking-wider">Per share / yr</div>
                      <div className="num text-lime text-[16px] font-bold mt-1">{fmtMoney(o.projectedDistribution)}</div>
                    </div>
                    <div>
                      <div className="text-muted uppercase text-[10px] tracking-wider">5-yr IRR</div>
                      <div className="num text-lime text-[16px] font-bold mt-1">{o.projectedIRR.toFixed(1)}%</div>
                    </div>
                  </div>
                </div>
                <SemenRevenueChart o={o} />
              </div>
            </section>

            {/* EPDs + Pedigree */}
            <section className="grid md:grid-cols-2 gap-4">
              <div className="card overflow-hidden">
                <header className="px-5 py-4 border-b border-white/[0.05]">
                  <div className="label !mb-1">EPDs</div>
                  <div className="text-[13px] text-muted">Expected Progeny Differences — percentile rank within breed</div>
                </header>
                <table className="w-full text-[13px]">
                  <tbody>
                    {o.epds.map(e => (
                      <tr key={e.name} className="border-t border-white/[0.04]">
                        <td className="px-5 py-3 text-text font-medium w-[80px]">{e.name}</td>
                        <td className="px-5 py-3 text-muted text-[12px]">{e.label}</td>
                        <td className="px-5 py-3 text-right num text-text w-[70px]">{e.value}</td>
                        <td className="px-5 py-3 text-right num text-lime w-[70px]">top {e.percentile}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="card overflow-hidden">
                <header className="px-5 py-4 border-b border-white/[0.05]">
                  <div className="label !mb-1">Pedigree</div>
                  <div className="text-[13px] text-muted">3-generation</div>
                </header>
                <div className="p-5 grid grid-cols-2 gap-y-3 gap-x-6 text-[12.5px]">
                  <Pedigree role="Sire"       name={o.pedigree.sire} />
                  <Pedigree role="Dam"        name={o.pedigree.dam} />
                  <Pedigree role="Sire's sire"name={o.pedigree.sireSire} />
                  <Pedigree role="Dam's sire" name={o.pedigree.damSire} />
                  <Pedigree role="Sire's dam" name={o.pedigree.sireDam} />
                  <Pedigree role="Dam's dam"  name={o.pedigree.damDam} />
                </div>
                <div className="hairline px-5 py-3 text-[11px] text-mute2 font-mono">Parent-verified via {o.breed === "Hereford" ? "AHA" : "AAA"} genomic panel · on file since {fmtDate(o.birthDate)}</div>
              </div>
            </section>

            {/* Comps */}
            <section>
              <div className="label">Market context</div>
              <h2 className="h-display">How the <span className="accent">comps</span> price this offering</h2>
              <p className="desc mt-3 mb-6">
                We match every listing against the 9-platform Cattle Market HQ data pipeline. The match score is a composite of breed, EPD profile, progeny count, and recency.
              </p>
              <SireCompsTable o={o} />
            </section>

            {/* Verification + Breeder */}
            <section className="grid md:grid-cols-[1.2fr_1fr] gap-4">
              <VerificationStack o={o} />
              <div className="card p-6">
                <div className="label">The breeder</div>
                <div className="mt-3 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-lime/15 grid place-items-center font-bold text-lime text-[16px]">
                    {o.breeder.ranch.split(" ").slice(0,2).map(s => s[0]).join("")}
                  </div>
                  <div>
                    <div className="text-[16px] font-semibold">{o.breeder.ranch}</div>
                    <div className="text-[12px] text-muted font-mono mt-0.5">{o.breeder.state} · est. {o.breeder.established}</div>
                  </div>
                </div>
                <p className="text-[13px] text-muted leading-relaxed mt-4">{o.breeder.about}</p>
                <div className="hairline mt-4 pt-4 space-y-2 text-[12px]">
                  <div className="flex justify-between"><span className="text-muted">Custody</span><span className="text-text text-right max-w-[60%]">{o.custody}</span></div>
                  <div className="flex justify-between"><span className="text-muted">Exit</span><span className="text-text text-right max-w-[60%]">{o.exitStrategy}</span></div>
                </div>
              </div>
            </section>

            {/* Risks */}
            <section>
              <div className="label">Risk factors</div>
              <h2 className="h-display">What could <span className="accent">go wrong</span></h2>
              <p className="desc mt-3 mb-6">
                Required disclosures under Regulation Crowdfunding. Read before subscribing.
              </p>
              <ul className="card divide-y divide-white/[0.05]">
                {o.riskFactors.map((r, i) => (
                  <li key={i} className="px-5 py-4 flex items-start gap-4">
                    <span className="font-mono text-[11px] text-mute2 w-[24px] shrink-0 mt-0.5">R{String(i+1).padStart(2, "0")}</span>
                    <span className="text-[13px] text-text/85 leading-relaxed">{r}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Deal mechanics */}
            <section>
              <div className="label">Deal mechanics</div>
              <h2 className="h-display">The <span className="accent">fine print,</span> in one table</h2>
              <div className="card-soft mt-6 overflow-hidden">
                <dl className="divide-y divide-white/[0.05]">
                  <Row k="Issuer"            v={`${o.breeder.ranch} — Series ${o.id.toUpperCase()}`} />
                  <Row k="Offering type"     v="Regulation Crowdfunding (Reg CF)" />
                  <Row k="Issue price"       v={fmtMoney(o.sharePrice)} />
                  <Row k="Shares offered"    v={`${fmtNum(o.sharesOffered)} total — ${fmtNum(Math.round(o.sharesOffered * (1 - o.breederRetains)))} to investors`} />
                  <Row k="Breeder retained"  v={`${(o.breederRetains * 100).toFixed(0)}% (${fmtNum(Math.round(o.sharesOffered * o.breederRetains))} shares)`} />
                  <Row k="Minimum"           v={fmtMoney(o.minInvestment)} />
                  <Row k="Lockup"            v={`${o.lockupMonths} months from funding close`} />
                  <Row k="Distributions"     v="Quarterly, paid in cash" />
                  <Row k="Platform fee"      v="2% of distributions" />
                  <Row k="Breeder fee"       v="8% management fee" />
                  <Row k="Close date"        v={fmtDate(o.closeDate)} />
                </dl>
              </div>
            </section>
          </div>

          {/* SIDE COLUMN */}
          <InvestTrigger o={o} />
        </div>
      </div>

      {/* OTHER LISTINGS */}
      <section className="section border-t border-white/[0.05] bg-[rgba(255,255,255,0.02)]">
        <div className="wrap">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <div className="label">Other live offerings</div>
              <h2 className="h-display">More <span className="accent">elite seedstock</span></h2>
            </div>
            <Link href="/marketplace" className="link-lime text-[13px]">See all →</Link>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {others.map(x => <OfferingCard key={x.id} o={x} />)}
          </div>
        </div>
      </section>
    </>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-6 px-5 py-3.5 text-[13px]">
      <dt className="text-muted">{k}</dt>
      <dd className="text-text text-right font-mono">{v}</dd>
    </div>
  );
}

function Pedigree({ role, name }: { role: string; name: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-muted font-mono">{role}</div>
      <div className="text-text font-medium mt-0.5 text-[13px]">{name}</div>
    </div>
  );
}
