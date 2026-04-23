import Link from "next/link";
import type { Offering } from "@/data/offerings";
import StatusPill from "./StatusPill";
import { fmtDate } from "@/lib/format";

const toneClasses: Record<NonNullable<Offering["heroTone"]>, string> = {
  lime: "from-[rgba(171,255,2,0.18)] via-[rgba(171,255,2,0.05)] to-transparent",
  amber: "from-[rgba(255,181,71,0.18)] via-[rgba(255,181,71,0.04)] to-transparent",
  mist: "from-[rgba(140,180,220,0.14)] via-[rgba(140,180,220,0.04)] to-transparent",
  steel: "from-[rgba(180,200,220,0.10)] via-[rgba(180,200,220,0.03)] to-transparent",
};

export default function OfferingDetailHeader({ o }: { o: Offering }) {
  const tone = toneClasses[o.heroTone ?? "lime"];

  return (
    <header className="border-b border-white/[0.05] relative overflow-hidden">
      <div className={`absolute inset-0 bg-gradient-to-br ${tone}`} />
      <div className="absolute inset-0 scan-overlay opacity-30" />

      <div className="wrap py-12 md:py-16 relative">
        <nav className="flex items-center gap-2 text-[12px] text-muted font-mono mb-6">
          <Link href="/marketplace" className="hover:text-lime">Marketplace</Link>
          <span>›</span>
          <span>{o.breed}</span>
          <span>›</span>
          <span className="text-text">{o.sireName}</span>
        </nav>

        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-10 items-end">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <StatusPill status={o.status} />
              <span className="chip">{o.breed} · {o.sex}</span>
              <span className="chip">{o.registrationNumber}</span>
              {o.featured ? <span className="chip !text-lime !border-lime/40">Featured</span> : null}
            </div>
            <h1 className="text-[42px] md:text-[56px] font-extrabold leading-[1.02] tracking-tightest text-balance">
              {o.sireName}
            </h1>
            <p className="text-[16px] md:text-[18px] text-text/75 mt-5 max-w-[680px] leading-relaxed text-balance">
              {o.tagline}
            </p>

            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[13px] font-mono">
              <div>
                <span className="text-muted uppercase tracking-wider text-[10px] block">Breeder</span>
                <span className="text-text">{o.breeder.ranch}</span>
              </div>
              <div>
                <span className="text-muted uppercase tracking-wider text-[10px] block">Location</span>
                <span className="text-text">{o.breeder.state}</span>
              </div>
              <div>
                <span className="text-muted uppercase tracking-wider text-[10px] block">Est.</span>
                <span className="text-text">{o.breeder.established}</span>
              </div>
              <div>
                <span className="text-muted uppercase tracking-wider text-[10px] block">Birth date</span>
                <span className="text-text">{fmtDate(o.birthDate)}</span>
              </div>
            </div>
          </div>

          <div className="breed-img rounded-card aspect-[4/3] relative overflow-hidden hidden lg:block">
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-center">
                <div className="font-mono text-[11px] uppercase tracking-wider2 text-lime/80 mb-3">Live portrait · CMHQ</div>
                <div className="text-[80px] font-extrabold tracking-tightest text-text/15 leading-none select-none">
                  {o.sireName.split(" ").slice(0, 2).map(s => s[0]).join("")}
                </div>
                <div className="mt-4 text-[11px] text-muted font-mono">photo upload pending · verified live-stream available to accredited investors</div>
              </div>
            </div>
            <div className="absolute bottom-4 left-4 chip !text-[10px]">CMHQ-VERIFIED · LIVE</div>
          </div>
        </div>
      </div>
    </header>
  );
}
