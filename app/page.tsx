import Link from "next/link";
import OfferingCard from "@/components/OfferingCard";
import SectionHead from "@/components/SectionHead";
import StatTile from "@/components/StatTile";
import { offerings } from "@/data/offerings";
import { platformTotals } from "@/data/platforms";
import { topSires, trendingSires } from "@/data/sires";
import { fmtMoney, fmtNum } from "@/lib/format";

export default function LandingPage() {
  const active = offerings.filter(o => o.status === "active" || o.status === "closing-soon").slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/[0.05]">
        <div className="absolute inset-0 bg-gradient-to-br from-[rgba(171,255,2,0.18)] via-[rgba(171,255,2,0.02)] to-transparent" />
        <div className="absolute inset-0 scan-overlay opacity-40" />
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-[rgba(171,255,2,0.1)] blur-3xl" />

        <div className="wrap relative pt-20 md:pt-28 pb-20 md:pb-28">
          <div className="flex items-center gap-3 mb-8">
            <span className="chip !text-lime !border-lime/40">
              <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulseDot" />
              Regulation Crowdfunding · Live
            </span>
            <span className="chip">8 sires listed</span>
          </div>
          <h1 className="text-[48px] md:text-[80px] lg:text-[92px] font-extrabold leading-[0.98] tracking-tightest max-w-[1100px] text-balance">
            Fractional ownership for<br className="hidden md:block" />
            <span className="text-lime">elite US seedstock.</span>
          </h1>
          <p className="mt-8 text-[17px] md:text-[19px] text-text/75 max-w-[620px] leading-relaxed">
            A breeder lists a bull at 25% retained. Retail investors buy the other 75%. Three prices on every listing. 12-month lockup. Quarterly liquidity.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/marketplace" className="btn btn-primary !py-4 !px-6 text-[15px]">
              Browse 8 live offerings
            </Link>
            <Link href="/how-it-works" className="btn btn-ghost !py-4 !px-6 text-[15px]">
              How it works
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-[880px]">
            <StatTile label="Total raised" value={fmtMoney(8_217_000, { compact: true, decimals: 1 })} align="left" />
            <StatTile label="Active investors" value="1,967" align="left" />
            <StatTile label="Offerings live" value="8" align="left" />
            <StatTile label="Platforms tracked" value="9" align="left" />
          </div>
        </div>
      </section>

      {/* THE THREE NUMBERS */}
      <section className="section">
        <div className="wrap">
          <SectionHead
            label="The three numbers"
            title={<>The price is <span className="accent">never</span> just one number.</>}
            desc="Most cattle are sold on the gavel — whoever raises a paddle fastest sets the price. We show investors what the breeder wants, what an independent appraiser thinks, and what comparable sires tell us the bull is worth."
            right={<Link href="/marketplace" className="link-lime text-[13px]">See it on every offering →</Link>}
          />

          <div className="grid md:grid-cols-3 gap-4">
            {[
              { k: "Breeder ask", sub: "What the ranch wants — the opening number.", v: "$2,200,000", color: "text-text/80" },
              { k: "Independent appraisal", sub: "The issue price — set by a credentialed livestock appraiser.", v: "$2,400,000", color: "text-lime", featured: true },
              { k: "Comp-implied value", sub: "What comparable sires at auction would suggest.", v: "$2,685,000", color: "text-text" },
            ].map((n, i) => (
              <div key={i} className={`card p-6 ${n.featured ? "shadow-glow bg-[rgba(171,255,2,0.04)]" : ""}`}>
                <div className="label">{n.k}</div>
                <div className={`num text-[36px] font-bold ${n.color} leading-none mt-4`}>{n.v}</div>
                <div className="text-[13px] text-muted mt-5 leading-relaxed">{n.sub}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 text-[12px] text-mute2 font-mono leading-relaxed max-w-[780px]">
            Sample listing · SW Dominance 023 · Sitz Angus Ranch · Spread between ask and comp-implied is the investor's margin of safety.
          </div>
        </div>
      </section>

      {/* LIVE OFFERINGS */}
      <section className="section">
        <div className="wrap">
          <SectionHead
            label="Live offerings"
            title={<>Three sires funding <span className="accent">right now.</span></>}
            desc="Each offering is structured under Regulation Crowdfunding. The breeder retains 25% and full possession of the animal. Investors buy the remaining 75% in shares starting at $500."
            right={<Link href="/marketplace" className="link-lime text-[13px]">See all 8 →</Link>}
          />
          <div className="grid md:grid-cols-3 gap-5">
            {active.map(o => <OfferingCard key={o.id} o={o} />)}
          </div>
        </div>
      </section>

      {/* FOR BOTH SIDES */}
      <section className="section">
        <div className="wrap grid md:grid-cols-2 gap-6">
          <div className="card p-8">
            <div className="label">For breeders</div>
            <h2 className="text-[28px] font-bold tracking-tightest mt-2 text-balance">You keep 25% and full possession.<br/>We handle the paperwork.</h2>
            <p className="text-[14px] text-muted mt-4 leading-relaxed max-w-[480px]">
              List a bull, cow, or donor with us. We structure a Regulation Crowdfunding offering, file the Form C, run the appraisal, and bring the capital. You run the animal.
            </p>
            <ul className="mt-6 space-y-3 text-[13.5px]">
              {[
                "Average listing funds in 42 days",
                "Breeder retains full operational control",
                "No haircut on semen pricing, no auction-house commissions",
                "Tax strategy support from our partner CPAs",
              ].map(t => (
                <li key={t} className="flex items-start gap-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0 text-lime"><path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex gap-3">
              <Link href="/dashboard/breeder" className="btn btn-primary">Breeder dashboard</Link>
              <Link href="/how-it-works" className="btn btn-ghost">Read the playbook</Link>
            </div>
          </div>

          <div className="card p-8">
            <div className="label">For investors</div>
            <h2 className="text-[28px] font-bold tracking-tightest mt-2 text-balance">Reg CF offering. 12-month lockup.<br/>Three prices on every listing.</h2>
            <p className="text-[14px] text-muted mt-4 leading-relaxed max-w-[480px]">
              Buy shares of an elite sire starting at $500. Distributions come from semen sales, embryo flushes, and syndicate leases — paid quarterly. Quarterly liquidity windows after the 12-month lockup.
            </p>
            <ul className="mt-6 space-y-3 text-[13.5px]">
              {[
                "Minimum investment: $500 per offering",
                "Quarterly liquidity windows at NAV",
                "Full appraisal and Form C disclosure pack",
                "Mortality + fertility insurance baked in",
              ].map(t => (
                <li key={t} className="flex items-start gap-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0 text-lime"><path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex gap-3">
              <Link href="/marketplace" className="btn btn-primary">Browse offerings</Link>
              <Link href="/dashboard/investor" className="btn btn-ghost">Investor dashboard</Link>
            </div>
          </div>
        </div>
      </section>

      {/* DATA PROVENANCE */}
      <section className="section">
        <div className="wrap">
          <SectionHead
            label="Market data — Cattle Market HQ Pro"
            title={<>Every offering is priced against <span className="accent">real auction data.</span></>}
            desc="We run the largest seedstock data pipeline in the US. Nine platforms, 374,536 lots, $1.48B in tracked volume. Pro subscribers see it all in real time."
            right={<Link href="/data-pro" className="link-lime text-[13px]">See the Pro product →</Link>}
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <StatTile label="Lots tracked" value={fmtNum(platformTotals.totalLots)} />
            <StatTile label="Gross volume" value={fmtMoney(platformTotals.grossVolume, { compact: true, decimals: 2 })} />
            <StatTile label="Sales" value={fmtNum(platformTotals.salesCount)} />
            <StatTile label="Market average" value={fmtMoney(platformTotals.marketAverage)} />
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-4">
            <div className="card overflow-hidden">
              <div className="px-5 py-4 border-b border-white/[0.05]">
                <div className="label !mb-1">Top sires — leaderboard</div>
                <div className="text-[13px] text-muted">Ranked by average sale price · min 5 progeny lots</div>
              </div>
              <table className="w-full text-[13px]">
                <tbody>
                  {topSires.slice(0, 6).map(s => (
                    <tr key={s.name} className="border-t border-white/[0.04]">
                      <td className="px-5 py-3 font-mono text-mute2 w-[40px]">{s.rank}</td>
                      <td className="px-5 py-3 text-text font-medium">{s.name}</td>
                      <td className="px-5 py-3 text-right num text-lime">{fmtMoney(s.avgPrice)}</td>
                      <td className="px-5 py-3 text-right num text-muted text-[12px] w-[60px]">{s.lots}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="card overflow-hidden">
              <div className="px-5 py-4 border-b border-white/[0.05]">
                <div className="label !mb-1">Trending sires</div>
                <div className="text-[13px] text-muted">Rising average price — 90-day window</div>
              </div>
              <ul>
                {trendingSires.slice(0, 6).map(s => (
                  <li key={s.name} className="px-5 py-3 border-t border-white/[0.04] flex items-center justify-between">
                    <div>
                      <div className="text-text font-medium text-[13.5px]">{s.name}</div>
                      <div className="text-[11px] text-mute2 font-mono">{s.lots} lots · {fmtMoney(s.avgPrice)} avg</div>
                    </div>
                    <div className="num font-semibold text-lime">+{s.changePct}% ▲</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section">
        <div className="wrap">
          <SectionHead
            label="How it works"
            title={<>From <span className="accent">gavel</span> to <span className="accent">portfolio</span> in four steps.</>}
            desc="No jargon. A breeder lists a sire. We price it, disclose it, and open it for investment. Investors buy shares. Revenue distributes quarterly."
          />

          <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
            {[
              { n: "01", h: "Breeder lists", d: "Breeder uploads pedigree, health records, and ask price. We appraise the animal and generate three prices." },
              { n: "02", h: "Offering opens", d: "Form C is filed with the SEC. Offering opens at the independent appraisal price. Breeder retains 25% and custody." },
              { n: "03", h: "Investors subscribe", d: "Retail investors buy shares starting at $500. Funds sit in escrow until the raise closes." },
              { n: "04", h: "Revenue distributes", d: "Semen, embryo, and lease revenue is paid out quarterly, minus platform fee (2%) and breeder management fee (8%)." },
            ].map(s => (
              <li key={s.n} className="card p-6">
                <div className="num text-[10px] uppercase tracking-wider2 text-lime font-semibold">Step {s.n}</div>
                <div className="text-[17px] font-bold mt-3">{s.h}</div>
                <p className="text-[13px] text-muted mt-3 leading-relaxed">{s.d}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 text-center">
            <Link href="/how-it-works" className="btn btn-ghost">Read the long version</Link>
          </div>
        </div>
      </section>

      {/* DEMO NOTICE */}
      <section className="py-16">
        <div className="wrap">
          <div className="card-soft p-8 md:p-10 text-center max-w-[820px] mx-auto">
            <div className="label !justify-center">Demo</div>
            <h3 className="text-[24px] font-bold tracking-tightest mt-2 text-balance">
              Built as a pitch-grade preview — not a live marketplace.
            </h3>
            <p className="text-[14px] text-muted mt-4 max-w-[620px] mx-auto leading-relaxed">
              All prices, breeders, and sires on this site are illustrative. A real Cattle Market HQ offering requires Reg CF qualification, a signed Form C, and a registered funding portal. We're working on it.
            </p>
            <div className="mt-6 flex items-center gap-3 justify-center flex-wrap">
              <Link href="/marketplace" className="btn btn-primary">See the demo marketplace</Link>
              <Link href="/data-pro" className="btn btn-ghost">See Pro data product</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
