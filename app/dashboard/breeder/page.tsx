import Link from "next/link";
import { demoBreeder, breederOfferings, breederLeads, breederMetrics } from "@/data/investors";
import { offerings, getOffering } from "@/data/offerings";
import { fmtMoney, fmtNum, fmtDate, daysUntil } from "@/lib/format";
import { percentFunded } from "@/lib/calc";
import SectionHead from "@/components/SectionHead";
import StatTile from "@/components/StatTile";
import ProgressBar from "@/components/ProgressBar";
import StatusPill from "@/components/StatusPill";

export default function BreederDashboard() {
  const active = breederOfferings[0];
  const activeOffering = active ? getOffering(active.offeringId)! : null;
  const pct = activeOffering ? percentFunded(activeOffering) : 0;

  return (
    <>
      <section className="border-b border-white/[0.05]">
        <div className="wrap py-10">
          <div className="flex items-start justify-between gap-6 flex-wrap">
            <div>
              <div className="label">Breeder dashboard</div>
              <h1 className="text-[32px] md:text-[40px] font-extrabold tracking-tightest">
                <span className="text-lime">{demoBreeder.ranchName}.</span>
              </h1>
              <div className="text-[13px] text-muted mt-2 font-mono">
                {demoBreeder.owner} · {demoBreeder.state} · {fmtNum(demoBreeder.registeredCows)} registered cows · member since {fmtDate(demoBreeder.memberSince)}
              </div>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="chip">Next sale · {demoBreeder.nextSale}</span>
              <button className="btn btn-primary">List another sire</button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3">
            <StatTile label="Total raised" value={fmtMoney(demoBreeder.totalRaised, { compact: true, decimals: 2 })} sub={<span className="text-muted">Across {demoBreeder.activeOfferings} offering</span>} />
            <StatTile label="Equity retained" value={fmtMoney(demoBreeder.retainedValue, { compact: true, decimals: 2 })} sub={<span className="text-muted">At current appraisal</span>} />
            <StatTile label="Active offerings" value={String(demoBreeder.activeOfferings)} sub={<span className="text-muted">{demoBreeder.closedOfferings} closed</span>} accent="text" />
            <StatTile label="Avg time to fund" value={`${breederMetrics.avgTimeToFund}d`} sub={<span className="text-muted">Platform avg: 58d</span>} />
          </div>
        </div>
      </section>

      {activeOffering ? (
        <section className="py-10 border-b border-white/[0.05]">
          <div className="wrap">
            <SectionHead
              label="Active offering"
              title={<>Your <span className="accent">live listing</span></>}
              desc="Real-time funding status, investor demographics, and platform visibility."
            />

            <div className="grid lg:grid-cols-[1.3fr_1fr] gap-6">
              <div className="card p-6 md:p-8">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <StatusPill status={activeOffering.status} />
                      <span className="chip">{activeOffering.breed} · {activeOffering.sex}</span>
                    </div>
                    <h3 className="text-[24px] font-bold tracking-tightest">{activeOffering.sireName}</h3>
                    <div className="text-[12px] text-muted font-mono mt-1">{activeOffering.registrationNumber}</div>
                  </div>
                  <Link href={`/marketplace/${activeOffering.id}`} className="btn btn-ghost !text-[12.5px]">View public listing →</Link>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-4 hairline pt-5">
                  <Metric label="Issue price (appraisal)" value={fmtMoney(activeOffering.appraisal, { compact: true, decimals: 2 })} />
                  <Metric label="Your retained value"       value={fmtMoney(Math.round(activeOffering.totalValuation * activeOffering.breederRetains), { compact: true, decimals: 2 })} />
                  <Metric label="Closes in"                 value={`${daysUntil(activeOffering.closeDate)} days`} />
                </div>

                <div className="mt-6 hairline pt-5">
                  <ProgressBar value={pct} height={10} label={`${fmtMoney(activeOffering.committed, { compact: true, decimals: 2 })} raised`} right={`${pct.toFixed(0)}% of ${fmtMoney(activeOffering.totalValuation * 0.75, { compact: true, decimals: 2 })}`} />
                  <div className="mt-4 text-[12.5px] text-muted grid grid-cols-2 gap-3">
                    <div>
                      <span className="text-mute2 uppercase text-[10px] tracking-wider block font-mono">Investors</span>
                      <span className="text-text num">{fmtNum(activeOffering.investors)}</span>
                    </div>
                    <div>
                      <span className="text-mute2 uppercase text-[10px] tracking-wider block font-mono">Avg. check</span>
                      <span className="text-text num">{fmtMoney(Math.round(activeOffering.committed / Math.max(1, activeOffering.investors)))}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="card p-5">
                  <div className="label !mb-3">Next operational milestones</div>
                  <ul className="space-y-3 text-[12.5px]">
                    <Milestone title="Semen collection — run #14" date={breederMetrics.nextSemenCollection} />
                    <Milestone title="Quarterly distribution run" date={breederMetrics.nextDistributionRun} />
                    <Milestone title="Insurance policy renewal" date="2026-08-01" />
                    <Milestone title="Q3 liquidity window — investor notice" date="2026-08-15" />
                  </ul>
                </div>

                <div className="card p-5">
                  <div className="label !mb-3">Investor composition</div>
                  <div className="space-y-3 text-[12.5px]">
                    <Split label="Retail, non-accredited" val="62%" bars={62} />
                    <Split label="Retail, accredited" val="28%" bars={28} />
                    <Split label="Institutional" val="10%" bars={10} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="py-10 border-b border-white/[0.05]">
        <div className="wrap grid lg:grid-cols-[1.3fr_1fr] gap-8">
          <div>
            <SectionHead
              label="Sales pipeline"
              title={<>Leads <span className="accent">tracking</span> your program</>}
              desc="Prospects we're prequalifying for your next offering. Contact them directly from the lead card."
            />
            <div className="card overflow-hidden">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="bg-black/30 text-muted">
                    <th className="text-left font-medium tracking-wider2 uppercase text-[10px] px-5 py-3">Lead</th>
                    <th className="text-left font-medium tracking-wider2 uppercase text-[10px] px-5 py-3">Location</th>
                    <th className="text-left font-medium tracking-wider2 uppercase text-[10px] px-5 py-3">Interest</th>
                    <th className="text-left font-medium tracking-wider2 uppercase text-[10px] px-5 py-3">Stage</th>
                  </tr>
                </thead>
                <tbody>
                  {breederLeads.map(l => (
                    <tr key={l.name} className="border-t border-white/[0.04]">
                      <td className="px-5 py-3.5 font-medium text-text">{l.name}</td>
                      <td className="px-5 py-3.5 text-muted">{l.state}</td>
                      <td className="px-5 py-3.5 text-muted">{l.interest}</td>
                      <td className="px-5 py-3.5">
                        <span className={`chip ${l.stage === "Qualified" ? "!text-lime !border-lime/40" : ""}`}>{l.stage}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <SectionHead label="Your breeding program" title={<>At a <span className="accent">glance</span></>} />
            <div className="card p-6">
              <dl className="space-y-3.5 text-[13px]">
                <Kv k="Registered cows" v={fmtNum(demoBreeder.registeredCows)} />
                <Kv k="Last 12-mo sale average" v={fmtMoney(12_840)} />
                <Kv k="Top sire, 2025 season" v="SW Dominance 023" />
                <Kv k="National ranking (Avg price)" v="#1 — top 5 since 2019" />
                <Kv k="CMHQ Pro connected" v="Yes · data feed live" />
                <Kv k="Next sale" v={demoBreeder.nextSale} />
              </dl>
              <div className="hairline mt-5 pt-4">
                <button className="btn btn-ghost w-full">Export sale catalog (PDF)</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-muted font-mono">{label}</div>
      <div className="num font-bold text-[18px] text-text mt-1.5">{value}</div>
    </div>
  );
}

function Milestone({ title, date }: { title: string; date: string }) {
  return (
    <li className="flex items-start gap-3">
      <span className="w-1.5 h-1.5 rounded-full bg-lime mt-2 shrink-0" />
      <div>
        <div className="text-text">{title}</div>
        <div className="text-[11px] text-mute2 font-mono mt-0.5">{fmtDate(date)}</div>
      </div>
    </li>
  );
}

function Split({ label, val, bars }: { label: string; val: string; bars: number }) {
  return (
    <div>
      <div className="flex justify-between mb-1.5">
        <span className="text-text">{label}</span>
        <span className="num text-muted">{val}</span>
      </div>
      <div className="bar-track" style={{ height: 5 }}><div className="bar-fill" style={{ width: `${bars}%` }} /></div>
    </div>
  );
}

function Kv({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted">{k}</dt>
      <dd className="text-text num">{v}</dd>
    </div>
  );
}
