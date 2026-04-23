"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/marketplace",   label: "Marketplace" },
  { href: "/how-it-works",  label: "How it works" },
  { href: "/data-pro",      label: "Pro" },
  { href: "/dashboard/investor", label: "Portfolio" },
  { href: "/dashboard/breeder",  label: "Breeder" },
];

export default function Nav() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <nav className="sticky top-0 z-50 bg-[rgba(15,20,25,0.85)] backdrop-blur-2xl border-b border-[rgba(255,255,255,0.06)]">
      <div className="wrap flex items-center gap-4 h-[68px]">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 bg-lime rounded-lg grid place-items-center font-mono font-bold text-[14px] text-[#031212] transition-transform group-hover:scale-[1.03]">
            CM
          </div>
          <div className="font-semibold text-[15px] tracking-tight">
            Cattle Market <span className="text-lime">HQ</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-1 ml-6">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className={`px-3 py-2 rounded-md text-[13px] transition-colors ${
                isActive(l.href) ? "text-lime bg-[rgba(171,255,2,0.08)]" : "text-text/80 hover:text-text hover:bg-white/[0.04]"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-3">
          <div className="chip hidden sm:flex">
            <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulseDot" />
            <span>Reg CF · Live</span>
          </div>
          <Link href="/marketplace" className="btn btn-primary text-[13px] py-2 px-4">
            Browse offerings
          </Link>
        </div>
      </div>
    </nav>
  );
}
