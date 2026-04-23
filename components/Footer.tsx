import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(255,255,255,0.06)] mt-12">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-lime rounded-md grid place-items-center font-mono font-bold text-[12px] text-[#031212]">CM</div>
              <div className="font-semibold text-[15px]">Cattle Market <span className="text-lime">HQ</span></div>
            </div>
            <p className="text-muted text-[13px] leading-relaxed max-w-[340px]">
              Fractional ownership for elite US seedstock. Built by people who grew up in the barn.
            </p>
            <div className="flex gap-2 mt-6 flex-wrap">
              <span className="chip">Reg CF</span>
              <span className="chip">FINRA member portal</span>
              <span className="chip">AVMA-reviewed custody</span>
            </div>
          </div>

          <div>
            <div className="label">Marketplace</div>
            <ul className="space-y-2 text-[13px] text-text/80">
              <li><Link href="/marketplace" className="hover:text-lime">Browse offerings</Link></li>
              <li><Link href="/how-it-works" className="hover:text-lime">How it works</Link></li>
              <li><Link href="/dashboard/investor" className="hover:text-lime">Investor portal</Link></li>
              <li><Link href="/data-pro" className="hover:text-lime">Pro data</Link></li>
            </ul>
          </div>

          <div>
            <div className="label">For breeders</div>
            <ul className="space-y-2 text-[13px] text-text/80">
              <li><Link href="/dashboard/breeder" className="hover:text-lime">Breeder dashboard</Link></li>
              <li><Link href="/how-it-works#breeders" className="hover:text-lime">List a sire</Link></li>
              <li><Link href="/data-pro" className="hover:text-lime">Market data</Link></li>
              <li><a href="#" className="hover:text-lime">Partner program</a></li>
            </ul>
          </div>

          <div>
            <div className="label">Disclosures</div>
            <ul className="space-y-2 text-[13px] text-text/80">
              <li><a href="#" className="hover:text-lime">Form C (sample)</a></li>
              <li><a href="#" className="hover:text-lime">Risk factors</a></li>
              <li><a href="#" className="hover:text-lime">Privacy & terms</a></li>
              <li><a href="#" className="hover:text-lime">Contact compliance</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 hairline flex flex-col sm:flex-row gap-3 justify-between items-start text-[11px] text-mute2 font-mono">
          <div>© 2026 Cattle Market HQ, Inc. · Securities offered through CMHQ Funding Portal, LLC · FINRA member.</div>
          <div className="flex gap-4">
            <span>Build · v0.9.4</span>
            <span>Status · operational</span>
          </div>
        </div>

        <div className="mt-6 text-[11px] text-mute2 leading-relaxed font-mono">
          Offerings listed on this platform are made under Regulation Crowdfunding of the Securities Act of 1933. All investments carry risk, including total loss of capital. Past sire performance and comparable sale data do not guarantee future revenue. Demo application — all data is illustrative.
        </div>
      </div>
    </footer>
  );
}
