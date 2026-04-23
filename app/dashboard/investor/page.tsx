import Link from "next/link";
import { demoInvestor, positions, investorActivity } from "@/data/investors";
import { offerings, getOffering } from "@/data/offerings";
import { fmtMoney, fmtNum, fmtDate, fmtSignedPct } from "@/lib/format";
import SectionHead from "@/components/SectionHead";
import StatTile from "@/components/StatTile";
import ProgressBar from "@/components/ProgressBar";

export default function InvestorDashboard() {
  const nav = demoInvestor.estimatedNav;
  const invested = demoInvestor.totalInvested;
  const gainPct = ((nav - invested) / invested) * 100;

  const enrichedPositions = positions.map(p => {
    const o = getOffering(p.offeringId)!;
    const currentNav = Math.round((o.totalValuation / o.sharesOffered) * p.shares * 1.08); // mock gain
    const projAnnualDist = p.shares * o.projectedDistribution;
    const gain = ((currentNav - p.costBasis) / p.costBasis) * 100;
    return { ...p, o, currentNav, projAnnualDist, gain };
  });

  return (
    <>
      <section className="border-b border-white/[0.05]">
        <div className="wrap py-10">
          <div className="flex items-start justify-between gap-6 flex-wrap">
            <div>
              <div className="label">Investor portfolio</div>
              <h1 className="text-[32px] md:text-[40px] font-extrabold tracking-tightest">
                Welcome back, <span className="text-lime">Claire.</span>
              </h1>
              <div className="text-[13px] text-muted mt-2 font-mono">
                Member since {fmtDate(demoInvestor.memberSince)} · KYC verified · Bank linked
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/marketplace" className="btn btn-primary">Browse offerings</Link>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3">
            <StatTile
              label="Total invested"
              value={fmtMoney(invested, { compact: true, decimals: 2 })}
              sub={<span className="text-muted">{positions.length} offerings · {fmtNum(demoInvestor.totalShares)} shares</span>}
              accent="text"
            />
            <StatTile
              label="Est. NAV"
              value={fmtMoney(nav, { compact: true, decimals: 2 })}
              sub={<span className={gainPct >= 0 ? "text-lime" : "text-warn"}>{fmtSignedPct(gainPct)}</span>}
            />
            <StatTile
              label="Distributions YTD"
              value={fmtMoney(demoInvestor.distributionsReceived)}
              sub={<span className="text-muted">Next: {fmtDate(demoInvestor.nextDistribution)}</span>}
            />
            <StatTile
              label="Next liquidity"
              value={fmtDate(demoInvestor.nextLiquidityWindow)}
              sub={<span className="text-muted">Quarterly window</span>}
              accent="text"
            />
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="wrap">
          <SectionHead
            label="Positions"
            title={<>Your <span className="accent">shares</span>, by sire</>}
            desc="Estimated NAV is marked-to-model using the latest appraisal plus a 90-day semen market adjustment."
            right={<Link href="/marketplace" className="link-lime text-[13px]">Add a position →</Link>}
          />

          <div className="card overflow-hidden">
            <div className="overflow-x-auto hide-scrollbar">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="bg-black/30 text-muted">
                    <th className="text-left font-medium tracking-wider2 uppercase text-[10px] px-5 py-3">Offering</th>
                    <th className="text-right font-medium tracking-wider2 uppercase text-[10px] px-5 py-3">Shares</th>
                    <th className="text-right font-medium tracking-wider2 uppercase text-[10px] px-5 py-3">Cost</th>
                    <th className="text-right font-medium tracking-wider2 uppercase text-[10px] px-5 py-3">Est. NAV</th>
                    <th className="text-right font-medium tracking-wider2 uppercase text-[10px] px-5 py-3">Dist. YTD</th>
                    <th className="text-right font-medium tracking-wider2 uppercase text-[10px] px-5 py-3">Proj. annual</th>
                    <th className="text-right font-medium tracking-wider2 uppercase text-[10px] px-5 py-3">Change</th>
                  </tr>
                </thead>
                <tbody>
                  {enrichedPositions.map(p => (
                    <tr key={p.offeringId} className="border-t border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-4">
                        <Link href={`/marketplace/${p.o.id}`} className="hover:text-lime">
                          <div className="font-medium text-text text-[13.5px]">{p.o.sireName}</div>
                          <div className="text-[11px] text-mute2 font-mono mt-0.5">{p.o.breed} · {p.o.breeder.ranch}</div>
                        </Link>
                      </td>
                      <td className="px-5 py-4 text-right num text-text">{p.shares}</td>
                      <td className="px-5 py-4 text-right num text-muted">{fmtMoney(p.costBasis)}</td>
                      <td className="px-5 py-4 text-right num text-text font-semibold">{fmtMoney(p.currentNav)}</td>
                      <td className="px-5 py-4 text-right num text-lime">{fmtMoney(p.distributionsReceived)}</td>
                      <td className="px-5 py-4 text-right num text-text">{fmtMoney(p.projAnnualDist)}</td>
                      <td className={`px-5 py-4 text-right num font-semibold ${p.gain >= 0 ? "text-lime" : "text-warn"}`}>{fmtSignedPct(p.gain)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-black/20">
                  <tr className="border-t-2 border-lime/20">
                    <td className="px-5 py-4 text-[11px] uppercase tracking-wider2 text-muted font-mono">Totals</td>
                    <td className="px-5 py-4 text-right num text-text font-semibold">{demoInvestor.totalShares}</td>
                    <td className="px-5 py-4 text-right num text-muted">{fmtMoney(invested)}</td>
                    <td className="px-5 py-4 text-right num text-text font-semibold">{fmtMoney(nav)}</td>
                    <td className="px-5 py-4 text-right num text-lime font-semibold">{fmtMoney(demoInvestor.distributionsReceived)}</td>
                    <td className="px-5 py-4 text-right num text-text">{fmtMoney(enrichedPositions.reduce((s, p) => s + p.projAnnualDist, 0))}</td>
                    <td className="px-5 py-4 text-right num text-lime font-semibold">{fmtSignedPct(gainPct)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 border-t border-white/[0.05]">
        <div className="wrap grid md:grid-cols-[1.4fr_1fr] gap-8">
          <div>
            <SectionHead label="Activity" title={<>Recent <span className="accent">events</span></>} desc="Distributions, subscriptions, and liquidity windows." />
            <div className="card overflow-hidden">
              <ul className="divide-y divide-white/[0.04]">
                {investorActivity.map((a, i) => (
                  <li key={i} className="flex items-center gap-4 px-5 py-3.5">
                    <div className={`w-2 h-2 rounded-full shrink-0 ${a.type === "buy" ? "bg-text/50" : a.type === "distribution" ? "bg-lime" : "bg-warn"}`} />
                    <div className="flex-1">
                      <div className="text-[13px] text-text">{a.description}</div>
                      <div className="text-[11px] text-mute2 font-mono mt-0.5">{fmtDate(a.date)}</div>
                    </div>
                    {a.amount !== undefined ? (
                      <div className={`num font-semibold text-[13px] ${a.amount >= 0 ? "text-lime" : "text-text/70"}`}>
                        {a.amount >= 0 ? "+" : ""}{fmtMoney(a.amount)}
                      </div>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <SectionHead label="Allocation" title={<>By <span className="accent">breed</span></>} desc="Diversification snapshot across your positions." />
            <div className="card p-5 space-y-3.5">
              {Object.entries(
                enrichedPositions.reduce<Record<string, number>>((acc, p) => {
                  acc[p.o.breed] = (acc[p.o.breed] ?? 0) + p.currentNav;
                  return acc;
                }, {})
              )
                .sort((a, b) => b[1] - a[1])
                .map(([breed, val]) => {
                  const pct = (val / nav) * 100;
                  return (
                    <div key={breed}>
                      <div className="flex justify-between text-[12.5px] mb-1.5">
                        <span className="text-text">{breed}</span>
                        <span className="num text-muted">{fmtMoney(val)} · {pct.toFixed(0)}%</span>
                      </div>
                      <ProgressBar value={pct} height={6} />
                    </div>
                  );
                })}
            </div>

            <div className="card p-5 mt-4">
              <div className="label !mb-2">Next liquidity window</div>
              <div className="num text-[20px] font-bold">{fmtDate(demoInvestor.nextLiquidityWindow)}</div>
              <p className="text-[12.5px] text-muted mt-2 leading-relaxed">
                During the window, you may sell any unlocked shares back to the platform at 80% of NAV, or list them for peer-to-peer sale at any price.
              </p>
              <button className="btn btn-ghost w-full mt-4 !text-[12.5px]">Prep a sale order</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
