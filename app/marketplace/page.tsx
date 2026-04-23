"use client";

import { useMemo, useState } from "react";
import OfferingCard from "@/components/OfferingCard";
import SectionHead from "@/components/SectionHead";
import { offerings } from "@/data/offerings";
import { fmtMoney, fmtNum } from "@/lib/format";

type Filter = "all" | "active" | "closing-soon" | "funded" | "coming-soon";
type Breed = "all" | "Angus" | "Hereford" | "Simmental" | "Charolais";
type Sort = "closing" | "price-hi" | "price-lo" | "yield";

const filters: { k: Filter; label: string }[] = [
  { k: "all", label: "All" },
  { k: "active", label: "Active" },
  { k: "closing-soon", label: "Closing soon" },
  { k: "funded", label: "Funded" },
  { k: "coming-soon", label: "Coming soon" },
];

const breeds: { k: Breed; label: string }[] = [
  { k: "all", label: "All breeds" },
  { k: "Angus", label: "Angus" },
  { k: "Hereford", label: "Hereford" },
  { k: "Simmental", label: "Simmental" },
  { k: "Charolais", label: "Charolais" },
];

export default function MarketplacePage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [breed, setBreed] = useState<Breed>("all");
  const [sort, setSort] = useState<Sort>("closing");
  const [minPrice, setMinPrice] = useState<number>(500);

  const visible = useMemo(() => {
    let list = offerings.filter(o => {
      if (filter !== "all" && o.status !== filter) return false;
      if (breed !== "all" && o.breed !== breed) return false;
      if (o.sharePrice < minPrice) return false;
      return true;
    });
    if (sort === "closing") list = [...list].sort((a, b) => new Date(a.closeDate).getTime() - new Date(b.closeDate).getTime());
    if (sort === "price-hi") list = [...list].sort((a, b) => b.totalValuation - a.totalValuation);
    if (sort === "price-lo") list = [...list].sort((a, b) => a.totalValuation - b.totalValuation);
    if (sort === "yield")    list = [...list].sort((a, b) => b.projectedIRR - a.projectedIRR);
    return list;
  }, [filter, breed, sort, minPrice]);

  const totalValue = offerings.reduce((s, o) => s + o.totalValuation, 0);
  const totalRaised = offerings.reduce((s, o) => s + o.committed, 0);
  const totalInvestors = offerings.reduce((s, o) => s + o.investors, 0);

  return (
    <>
      <section className="border-b border-white/[0.05] relative overflow-hidden">
        <div className="absolute -top-40 right-0 w-[500px] h-[500px] rounded-full bg-[rgba(171,255,2,0.06)] blur-3xl" />
        <div className="wrap py-12 md:py-16 relative">
          <SectionHead
            label="Marketplace"
            title={<>Every offering, live and priced against <span className="accent">real market data.</span></>}
            desc="Eight active offerings across five seedstock programs. Filter by breed, status, or minimum price. Sort by closing date or projected yield."
          />
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-[860px]">
            <Metric label="Total valuation" value={fmtMoney(totalValue, { compact: true, decimals: 1 })} />
            <Metric label="Raised" value={fmtMoney(totalRaised, { compact: true, decimals: 1 })} />
            <Metric label="Investors" value={fmtNum(totalInvestors)} />
            <Metric label="Offerings" value={String(offerings.length)} />
          </div>
        </div>
      </section>

      <section className="py-10 border-b border-white/[0.05] sticky top-[68px] bg-bg/90 backdrop-blur-xl z-40">
        <div className="wrap flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <div className="flex gap-2 flex-wrap">
            {filters.map(f => (
              <button
                key={f.k}
                onClick={() => setFilter(f.k)}
                className={`px-3 py-2 rounded-md text-[12px] border transition-colors ${
                  filter === f.k ? "border-lime/40 bg-[rgba(171,255,2,0.08)] text-lime" : "border-white/[0.07] text-text/70 hover:text-text"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex gap-3 flex-wrap items-center">
            <Select value={breed} onChange={v => setBreed(v as Breed)} options={breeds.map(b => ({ value: b.k, label: b.label }))} />
            <Select value={sort} onChange={v => setSort(v as Sort)} options={[
              { value: "closing", label: "Sort · Closing soon" },
              { value: "yield",   label: "Sort · Highest IRR" },
              { value: "price-hi", label: "Sort · Valuation high→low" },
              { value: "price-lo", label: "Sort · Valuation low→high" },
            ]} />
            <div className="chip !py-2">Min/share: <span className="text-text ml-1.5">{fmtMoney(minPrice)}</span></div>
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="wrap">
          {visible.length === 0 ? (
            <div className="card-soft p-10 text-center">
              <div className="text-[14px] text-text">No offerings match these filters.</div>
              <button onClick={() => { setFilter("all"); setBreed("all"); setMinPrice(500); }} className="btn btn-ghost mt-5">Reset filters</button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {visible.map(o => <OfferingCard key={o.id} o={o} />)}
            </div>
          )}

          <div className="mt-10 text-[12px] text-mute2 font-mono leading-relaxed">
            Offerings update daily at 9am CT. All listings are Regulation Crowdfunding. Past performance does not guarantee future revenue. Demo data — all prices are illustrative.
          </div>
        </div>
      </section>
    </>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="card p-4">
      <div className="num font-bold text-[22px] text-lime leading-none">{value}</div>
      <div className="text-[10.5px] uppercase tracking-wider2 text-muted mt-2">{label}</div>
    </div>
  );
}

function Select({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      className="bg-white/[0.04] border border-white/[0.08] rounded-md px-3 py-2 text-[12.5px] text-text outline-none cursor-pointer hover:border-lime/30"
    >
      {options.map(o => <option key={o.value} value={o.value} className="bg-bg">{o.label}</option>)}
    </select>
  );
}
