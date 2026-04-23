import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import StatTile from "@/components/StatTile";
import { platformTotals, platforms, breedComposition } from "@/data/platforms";
import { topSires, trendingSires } from "@/data/sires";
import { recentSales, topLots } from "@/data/sales";
import { fmtMoney, fmtNum, fmtDate } from "@/lib/format";

export default function DataProPage() {
  const maxBreed = breedComposition[0].lots;

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/[0.05]">
        <div className="absolute inset-0 bg-gradient-to-br from-[rgba(171,255,2,0.18)] via-[rgba(171,255,2,0.02)] to-transparent" />
        <div className="absolute inset-0 scan-overlay opacity-40" />
        <div className="wrap py-16 md:py-24 relative">
          <div className="chip mb-6 !text-lime !border-lime/40">Cattle Market HQ · Pro</div>
          <h1 className="text-[44px] md:text-[72px] font-extrabold leading-[1] tracking-tightest max-w-[940px] text-balance">
            The real-time data layer underneath <span className="text-lime">every US seedstock sale.</span>
          </h1>
          <p className="mt-8 text-[17px] text-text/75 max-w-[680px] leading-relaxed">
            Nine platforms. {fmtNum(platformTotals.totalLots)} lots. {fmtMoney(platformTotals.grossVolume, { compact: true, decimals: 2 })} in tracked volume. Prices, breeds, sires, progeny, trends — normalized into one feed. Used by seedstock breeders, commercial buyers, and now the team that's building Cattle Market HQ.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="#pricing" className="btn btn-primary !py-4 !px-6 text-[15px]">Get Pro access</Link>
            <Link href="/marketplace" className="btn btn-ghost !py-4 !px-6 text-[15px]">Browse marketplace</Link>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="section">
        <div className="wrap">
          <SectionHead label="Overview" title={<>Market <span className="accent">snapshot</span></>} desc={`Live data from 9 platforms. Updated every morning at 09:00 CT.`} />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <StatTile label="Total lots"            value={fmtNum(platformTotals.totalLots)} />
            <StatTile label="Gross volume"          value={fmtMoney(platformTotals.grossVolume, { compact: true, decimals: 2 })} />
            <StatTile label="Sales"                 value={fmtNum(platformTotals.salesCount)} />
            <StatTile label="Market average"        value={fmtMoney(platformTotals.marketAverage)} />
            <StatTile label="Live animal lots"      value={fmtNum(platformTotals.liveAnimalLots)} accent="text" />
            <StatTile label="Genetic lots"          value={fmtNum(platformTotals.geneticLots)}    accent="text" />
            <StatTile label="Avg genetic/unit"      value={fmtMoney(platformTotals.avgGeneticUnit)} accent="text" />
            <StatTile label="Priced lots"           value={fmtNum(platformTotals.pricedLots)}     accent="text" />
          </div>
        </div>
      </section>

      {/* BREED COMPOSITION */}
      <section className="section">
        <div className="wrap">
          <SectionHead label="Breed breakdown" title={<>Market <span className="accent">composition</span></>} desc="Distribution across 23 normalized breed categories. Top 12 shown." />

          <div className="card p-6">
            <div className="space-y-3">
              {breedComposition.map(b => {
                const pct = (b.lots / maxBreed) * 100;
                return (
                  <div key={b.breed} className="grid grid-cols-[110px_1fr_120px_80px] gap-4 items-center text-[13px]">
                    <div className="text-text text-right font-medium">{b.breed}</div>
                    <div className="bar-track" style={{ height: 22 }}>
                      <div className="bar-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <div className="num text-muted text-[11px] text-right">{fmtNum(b.lots)} lots</div>
                    <div className="num text-lime text-[12px] text-right">{fmtMoney(b.avgPrice)}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* TOP SIRES + TRENDING */}
      <section className="section">
        <div className="wrap grid md:grid-cols-2 gap-6">
          <div>
            <SectionHead label="Sire leaderboard" title={<>Top <span className="accent">sires</span></>} desc="Ranked by average sale price, minimum 5 progeny lots." />
            <div className="card overflow-hidden">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="bg-black/30 text-muted">
                    <th className="px-4 py-3 text-left font-medium tracking-wider2 uppercase text-[10px]">#</th>
                    <th className="px-4 py-3 text-left font-medium tracking-wider2 uppercase text-[10px]">Sire</th>
                    <th className="px-4 py-3 text-right font-medium tracking-wider2 uppercase text-[10px]">Avg</th>
                    <th className="px-4 py-3 text-right font-medium tracking-wider2 uppercase text-[10px]">Top</th>
                    <th className="px-4 py-3 text-right font-medium tracking-wider2 uppercase text-[10px]">Lots</th>
                  </tr>
                </thead>
                <tbody>
                  {topSires.slice(0, 12).map(s => (
                    <tr key={s.name} className="border-t border-white/[0.04]">
                      <td className="px-4 py-3 num text-[11px] text-mute2">{s.rank}</td>
                      <td className="px-4 py-3 text-text font-medium">{s.name}</td>
                      <td className="px-4 py-3 text-right num text-lime">{fmtMoney(s.avgPrice)}</td>
                      <td className="px-4 py-3 text-right num text-lime">{fmtMoney(s.topPrice)}</td>
                      <td className="px-4 py-3 text-right num text-muted text-[11px]">{s.lots}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <SectionHead label="Trending sires" title={<>Rising <span className="accent">stars</span></>} desc="Sires gaining market value in the last 90 days." />
            <div className="card overflow-hidden">
              {trendingSires.map(s => (
                <div key={s.name} className="flex items-center justify-between gap-4 px-5 py-4 border-t border-white/[0.04] first:border-t-0">
                  <div>
                    <div className="font-medium text-[14px]">{s.name}</div>
                    <div className="text-[11px] text-mute2 font-mono mt-0.5">{s.lots} lots · {fmtMoney(s.avgPrice)} avg</div>
                  </div>
                  <div className="num font-semibold text-lime">+{s.changePct}% ▲</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TOP LOTS + RECENT SALES */}
      <section className="section">
        <div className="wrap grid md:grid-cols-2 gap-6">
          <div>
            <SectionHead label="Top lots" title={<>Highest <span className="accent">sellers</span></>} desc="Most expensive lots across all platforms, last 12 months." />
            <div className="card overflow-hidden">
              {topLots.map(l => (
                <div key={l.rank} className="flex items-center gap-4 px-5 py-4 border-t border-white/[0.04] first:border-t-0">
                  <div className="num font-bold text-[22px] text-text/15 w-[28px] text-center">{l.rank}</div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-[13.5px] truncate">{l.lot}</div>
                    <div className="text-[11px] text-mute2 font-mono mt-0.5 truncate">{l.sale}</div>
                  </div>
                  <div className="num font-bold text-lime text-[15px]">{fmtMoney(l.price)}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionHead label="Recent sales" title={<>Sale <span className="accent">activity</span></>} desc="Closed seedstock sales ordered by date." />
            <div className="card overflow-hidden">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="bg-black/30 text-muted">
                    <th className="px-4 py-3 text-left font-medium tracking-wider2 uppercase text-[10px]">Sale</th>
                    <th className="px-4 py-3 text-left font-medium tracking-wider2 uppercase text-[10px] hidden sm:table-cell">Date</th>
                    <th className="px-4 py-3 text-right font-medium tracking-wider2 uppercase text-[10px]">Lots</th>
                    <th className="px-4 py-3 text-right font-medium tracking-wider2 uppercase text-[10px]">Avg</th>
                  </tr>
                </thead>
                <tbody>
                  {recentSales.map((s, i) => (
                    <tr key={i} className="border-t border-white/[0.04]">
                      <td className="px-4 py-3 text-text font-medium text-[12.5px]">{s.name}</td>
                      <td className="px-4 py-3 num text-muted text-[11px] hidden sm:table-cell">{fmtDate(s.date)}</td>
                      <td className="px-4 py-3 text-right num text-muted text-[11px]">{s.lots}</td>
                      <td className="px-4 py-3 text-right num text-lime">{fmtMoney(s.average)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* PLATFORMS */}
      <section className="section">
        <div className="wrap">
          <SectionHead label="The pipeline" title={<>Where the <span className="accent">data</span> comes from</>} desc="Nine auction & private-treaty platforms normalized into one feed." />
          <div className="grid md:grid-cols-3 gap-3">
            {platforms.map(p => (
              <div key={p.slug} className="card-soft p-5">
                <div className="flex items-center justify-between">
                  <div className="font-semibold text-[15px]">{p.name}</div>
                  <span className="chip">{fmtMoney(p.grossVolume, { compact: true, decimals: 1 })}</span>
                </div>
                <div className="text-[12px] text-muted mt-2 leading-relaxed">{p.specialty}</div>
                <div className="text-[11px] text-mute2 font-mono mt-3 pt-3 border-t border-white/[0.05]">{fmtNum(p.lots)} lots tracked</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="section">
        <div className="wrap">
          <SectionHead label="Pricing" title={<>Pick your <span className="accent">tier</span></>} desc="Free for marketplace users. Pro for breeders, buyers, and research teams." />

          <div className="grid md:grid-cols-3 gap-4">
            <PriceCard
              name="Free"
              price="$0"
              per="always"
              tagline="For investors browsing the marketplace"
              features={[
                "Full marketplace access",
                "Offering details with three prices",
                "Investor dashboard",
                "Quarterly liquidity windows",
              ]}
              cta="Browse marketplace"
              href="/marketplace"
            />
            <PriceCard
              name="Pro"
              price="$249"
              per="/month"
              tagline="For breeders, commercial buyers, and sale barns"
              features={[
                "Everything in Free",
                "Sire leaderboard + trending",
                "Breed composition over time",
                "Sale-by-sale comp export (CSV/API)",
                "Custom watchlists on sires & breeders",
                "Daily market email digest",
              ]}
              cta="Start 14-day trial"
              href="#"
              featured
            />
            <PriceCard
              name="Enterprise"
              price="Talk to us"
              per=""
              tagline="For research teams, analysts, and AI workloads"
              features={[
                "Everything in Pro",
                "Unlimited API rate",
                "Historical data (back to 2014)",
                "SSO + audit log",
                "Custom data cuts on demand",
              ]}
              cta="Contact sales"
              href="#"
            />
          </div>

          <div className="mt-10 text-center text-[12px] text-mute2 font-mono">
            Pricing is illustrative. Pro customers today subscribe through private contracts — we're formalizing public pricing in Q3 2026.
          </div>
        </div>
      </section>
    </>
  );
}

function PriceCard({
  name, price, per, tagline, features, cta, href, featured = false,
}: {
  name: string; price: string; per: string; tagline: string; features: string[]; cta: string; href: string; featured?: boolean;
}) {
  return (
    <div className={`card p-6 md:p-7 flex flex-col ${featured ? "shadow-glow bg-[rgba(171,255,2,0.05)]" : ""}`}>
      <div className="flex items-center justify-between">
        <div className="label !mb-0">{name}</div>
        {featured ? <span className="chip !text-lime !border-lime/40">Most chosen</span> : null}
      </div>
      <div className="mt-5 flex items-baseline gap-1">
        <span className="num font-extrabold text-[36px] text-text leading-none">{price}</span>
        <span className="text-muted text-[13px]">{per}</span>
      </div>
      <p className="text-[13px] text-muted mt-4 leading-relaxed">{tagline}</p>

      <ul className="mt-6 space-y-2.5 text-[13px] flex-1">
        {features.map(f => (
          <li key={f} className="flex items-start gap-3">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="mt-1 shrink-0 text-lime"><path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <span className="text-text/85">{f}</span>
          </li>
        ))}
      </ul>

      <Link href={href} className={`btn mt-7 w-full ${featured ? "btn-primary" : "btn-ghost"}`}>{cta}</Link>
    </div>
  );
}
