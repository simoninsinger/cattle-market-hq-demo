import Link from "next/link";
import SectionHead from "@/components/SectionHead";

export default function HowItWorksPage() {
  return (
    <>
      <section className="border-b border-white/[0.05] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[rgba(171,255,2,0.15)] via-transparent to-transparent" />
        <div className="absolute inset-0 scan-overlay opacity-30" />
        <div className="wrap py-16 md:py-20 relative">
          <div className="label">How it works</div>
          <h1 className="text-[44px] md:text-[64px] font-extrabold leading-[1.02] tracking-tightest max-w-[880px] text-balance">
            Fractional ownership, <span className="text-lime">without the mystery.</span>
          </h1>
          <p className="mt-6 text-[16px] md:text-[17px] text-text/75 max-w-[680px] leading-relaxed">
            This page is the long version. The short version is: a breeder lists a sire at 25% retained, we price it three ways, investors buy the other 75% in shares, and revenue distributes every quarter.
          </p>
          <div className="mt-8 flex gap-3 flex-wrap">
            <a href="#breeders" className="btn btn-ghost">For breeders →</a>
            <a href="#investors" className="btn btn-ghost">For investors →</a>
            <a href="#faq" className="btn btn-ghost">FAQ →</a>
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="section">
        <div className="wrap">
          <SectionHead label="The flow" title={<>Four steps, <span className="accent">four parties</span>.</>} desc="The breeder, the appraiser, the investor, and the platform. Each does one job. Nothing overlaps." />

          <ol className="space-y-5">
            {[
              {
                n: "01",
                h: "Breeder lists",
                d: "The breeder uploads registration papers, health records, pedigree, photos, and a suggested ask price. We don't change the ask. We add two more numbers underneath it.",
                sub: "Inputs: CattleProof record, vet log, AAA/ASA/AHA registration, breeder-set ask.",
              },
              {
                n: "02",
                h: "Independent appraisal + comp run",
                d: "A credentialed livestock appraiser visits the animal within 14 days, produces a written valuation, and signs a Form C–ready appraisal. Separately, our data pipeline (9 platforms, ~375k lots) produces a comp-implied value from the five most similar sires actively selling.",
                sub: "Outputs: appraisal value (issue price), comp-implied value, risk factors, custody plan.",
              },
              {
                n: "03",
                h: "Offering opens to investors",
                d: "We file the Form C with the SEC. The offering posts to the marketplace at the appraisal price. The breeder retains 25% of shares + full custody. The remaining 75% is sold to retail investors starting at a $500 minimum. Funds sit in escrow with North Capital until the raise closes.",
                sub: "Tech: Reg CF rails via a registered funding portal. KYC via Alloy. Escrow via North Capital.",
              },
              {
                n: "04",
                h: "Revenue distributes quarterly",
                d: "Semen sales, embryo sales, and syndicate leases are deposited into the LLC holding the sire. After a 2% platform fee and an 8% breeder management fee, net revenue distributes to shareholders on a quarterly cadence. Shareholders see the collection schedule, the buyer list, and the unit price in their investor dashboard.",
                sub: "Lockup: 12 months post close. Then quarterly liquidity windows at 80% of NAV, or peer-to-peer resale.",
              },
            ].map(s => (
              <li key={s.n} className="card p-6 md:p-8 flex gap-5">
                <div className="num font-bold text-[32px] text-lime leading-none shrink-0">{s.n}</div>
                <div>
                  <h3 className="text-[22px] font-bold tracking-tightest">{s.h}</h3>
                  <p className="text-[14.5px] text-text/80 mt-3 leading-[1.7] max-w-[700px]">{s.d}</p>
                  <div className="hairline mt-4 pt-3 text-[12px] text-mute2 font-mono">{s.sub}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FOR BREEDERS */}
      <section id="breeders" className="section">
        <div className="wrap grid lg:grid-cols-[1fr_1fr] gap-10">
          <div>
            <SectionHead label="For breeders" title={<>You keep 25% and <span className="accent">full possession.</span></>} desc="We handle the paperwork. You run the animal." />
            <div className="space-y-4 text-[14.5px] leading-[1.7] text-text/85 max-w-[560px]">
              <p>If you've ever sold a bull at auction, you've seen the margin leak: the auction house takes 6-10%, the guy who "bought him" flips 50% of semen rights to a sire firm, and the next ranch over the mountain ends up with a chunk of your best genetics at a price you'd never have accepted on the phone. We think that's silly.</p>
              <p>On Cattle Market HQ, you set the ask. We produce the appraisal. We file the papers. You keep 25% of the animal and custody. Retail investors — not sire firms — buy the rest. Semen sales flow through an LLC you manage. You get paid first on the management fee. Then 75% of net revenue goes to shareholders, and 25% stays with you.</p>
            </div>

            <ul className="mt-8 space-y-3 text-[13.5px]">
              {[
                "No auction-house haircut, no sire-firm flipping of your genetics",
                "Breeder management fee: 8% of gross revenue, paid quarterly",
                "Right of first refusal on embryo flushes",
                "Photo-op and marketing support at every major national show",
                "Custody stays at your ranch under a 10-year care agreement",
              ].map(t => (
                <li key={t} className="flex items-start gap-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0 text-lime"><path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex gap-3">
              <Link href="/dashboard/breeder" className="btn btn-primary">See breeder dashboard</Link>
              <a href="#faq" className="btn btn-ghost">Read the FAQ</a>
            </div>
          </div>

          <aside className="card p-6 md:p-8">
            <div className="label !mb-1">Sample economics</div>
            <h3 className="text-[20px] font-bold mt-2">What a breeder nets on a <span className="text-lime">$2.4M</span> offering</h3>

            <table className="w-full mt-5 text-[13px]">
              <tbody>
                <Kv k="Issue price (appraisal)" v="$2,400,000" />
                <Kv k="Breeder retained (25%)"   v="$600,000" em />
                <Kv k="Investor allocation"     v="$1,800,000" />
                <Kv k="Platform fee (2%)"        v="$36,000" />
                <Kv k="Breeder mgmt fee (8% of gross)" v="~$38,880/yr" em />
                <Kv k="Projected annual gross"  v="$486,000" />
                <Kv k="Net to shareholders (75%)"      v="~$328,320/yr" />
                <Kv k="Breeder net per year"    v="~$38,880 + 25% of $328,320 = ~$120,960/yr" em last />
              </tbody>
            </table>

            <div className="mt-5 text-[11px] text-mute2 font-mono leading-relaxed">
              Figures illustrative. Based on current SW Dominance 023 offering. Net figures before taxes, insurance, and operating costs reimbursed to the breeder.
            </div>
          </aside>
        </div>
      </section>

      {/* FOR INVESTORS */}
      <section id="investors" className="section">
        <div className="wrap grid lg:grid-cols-[1fr_1fr] gap-10">
          <aside className="card p-6 md:p-8 order-2 lg:order-1">
            <div className="label !mb-1">Sample offering</div>
            <h3 className="text-[20px] font-bold mt-2">What a retail investor gets for <span className="text-lime">$1,000</span></h3>

            <table className="w-full mt-5 text-[13px]">
              <tbody>
                <Kv k="Investment amount"     v="$1,000" />
                <Kv k="Share price"           v="$1,000" />
                <Kv k="Shares purchased"      v="1" />
                <Kv k="Projected annual distribution" v="$225 per share" em />
                <Kv k="Lockup"                v="12 months from close" />
                <Kv k="First distribution"    v="Quarter after close (prorated)" />
                <Kv k="5-yr IRR (base case)"  v="18.2%" em />
                <Kv k="Downside"              v="Total loss if bull dies uninsured" last />
              </tbody>
            </table>

            <div className="mt-5 text-[11px] text-mute2 font-mono leading-relaxed">
              All offerings include mortality insurance. Total loss is a real but insured outcome.
            </div>
          </aside>

          <div className="order-1 lg:order-2">
            <SectionHead label="For investors" title={<>Reg CF, real data, <span className="accent">no drama.</span></>} desc="Minimum $500. 12-month lockup. Quarterly liquidity." />
            <div className="space-y-4 text-[14.5px] leading-[1.7] text-text/85 max-w-[560px]">
              <p>Most retail investors have never thought about cattle as an asset class. Fair enough — there hasn't been a retail-friendly way in. The closest thing is buying a share of a private ranch LLC at $50K minimums, with 7-year lockups, and no mark-to-market in between.</p>
              <p>Our offering is different. Every listing shows three prices. You invest at the middle one (the independent appraisal). The lockup is 12 months. After that, you can sell at 80% of NAV back to the platform any quarterly window — or list peer-to-peer at any price you want. Revenue distributes quarterly. The data on comparable sires comes from nine platforms and ~375k lots.</p>
            </div>

            <ul className="mt-8 space-y-3 text-[13.5px]">
              {[
                "Minimum investment: $500 per offering (most are $750-$1250)",
                "No accreditation required — Reg CF means open to retail",
                "Tax reporting: K-1 issued annually through partnership LLC structure",
                "Mortality + fertility insurance included on every listing",
                "Quarterly liquidity windows after 12-month lockup",
              ].map(t => (
                <li key={t} className="flex items-start gap-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0 text-lime"><path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex gap-3">
              <Link href="/marketplace" className="btn btn-primary">Browse offerings</Link>
              <Link href="/dashboard/investor" className="btn btn-ghost">See sample portfolio</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section">
        <div className="wrap">
          <SectionHead label="FAQ" title={<>Honest <span className="accent">answers</span></>} desc="Questions we get from both sides, answered the way we'd answer them at the barn." />

          <div className="space-y-3 max-w-[860px]">
            {[
              {
                q: "What happens if the bull dies?",
                a: "Every offering is insured at full replacement value with a mortality + fertility rider. The insurer pays out to the shareholder LLC within 60-90 days; the LLC distributes the proceeds back to shareholders on a pro-rata basis. You don't go to zero, but you also don't make money — the upside ends at the insured value.",
              },
              {
                q: "Who sets the three numbers?",
                a: "The breeder sets the ask. A credentialed livestock appraiser (AAA, ASA, AICA, or AHA certified) sets the appraisal. Our data pipeline produces the comp-implied value from the five most similar active sires. We never touch any of the three numbers ourselves.",
              },
              {
                q: "Why 25% breeder retention?",
                a: "Two reasons. First, the breeder needs a real incentive to keep marketing the sire — 25% is the minimum that meaningfully aligns them. Second, it's the number that consistently came up in our 40+ breeder validation interviews as the point where they felt they still 'owned' the animal.",
              },
              {
                q: "What's the platform's revenue model?",
                a: "We charge a 2% fee on quarterly distributions and a 1.5% fee on secondary-market transactions. The breeder pays us a one-time 1% origination fee at listing. That's it. We don't take equity in the sire and we don't take a cut of the original offering.",
              },
              {
                q: "How is this different from buying cattle futures?",
                a: "Cattle futures let you speculate on the price of commercial feeder cattle. Seedstock genetics are a different market entirely — the animal produces revenue (semen, embryos, lease) rather than just a commodity price. Our offerings give you exposure to the revenue side of elite genetics, not the commodity side of finished beef.",
              },
              {
                q: "Can I sell shares before the 12-month lockup?",
                a: "Only in narrow circumstances — hardship, death in family, some defined financial hardship events. Otherwise no. This is a feature, not a bug: a 12-month lockup is what lets us price these shares at NAV rather than at a lockup discount.",
              },
              {
                q: "Is this SEC-registered?",
                a: "Each individual offering is filed as a Regulation Crowdfunding (Reg CF) offering with the SEC. We are not a broker-dealer. We operate through a registered funding portal. Every Form C is publicly available on EDGAR.",
              },
              {
                q: "What do the chip labels like 'CattleProof' on a listing mean?",
                a: "CattleProof is a blockchain-backed livestock provenance record used by ~200 elite seedstock programs. We integrate with their API to display whether an animal has an append-only ownership and health record. It's not a substitute for the paper trail — it's a supplement.",
              },
            ].map((item, i) => (
              <details key={i} className="card group" open={i === 0}>
                <summary className="px-5 py-4 flex items-center justify-between cursor-pointer list-none">
                  <span className="text-[15px] font-semibold">{item.q}</span>
                  <span className="text-lime font-mono text-[12px] group-open:rotate-45 transition-transform">+</span>
                </summary>
                <div className="px-5 pb-5 text-[14px] text-text/80 leading-[1.7] max-w-[780px]">{item.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="wrap text-center">
          <h2 className="h-display text-balance">Still have questions?</h2>
          <p className="desc mx-auto mt-4">Our compliance and ops team answers every email within one business day.</p>
          <div className="mt-8 flex justify-center gap-3 flex-wrap">
            <Link href="/marketplace" className="btn btn-primary">Browse marketplace</Link>
            <Link href="/dashboard/breeder" className="btn btn-ghost">See breeder dashboard</Link>
            <Link href="/data-pro" className="btn btn-ghost">See Pro data</Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Kv({ k, v, em = false, last = false }: { k: string; v: string; em?: boolean; last?: boolean }) {
  return (
    <tr className={!last ? "border-b border-white/[0.05]" : ""}>
      <td className="py-2.5 text-muted text-[12.5px]">{k}</td>
      <td className={`py-2.5 text-right num ${em ? "text-lime font-semibold" : "text-text"}`}>{v}</td>
    </tr>
  );
}
