import type { Offering } from "@/data/offerings";
import { fmtMoney, fmtNum } from "@/lib/format";

export default function SireCompsTable({ o }: { o: Offering }) {
  return (
    <div className="card overflow-hidden">
      <header className="px-5 py-4 border-b border-white/[0.05] flex items-center justify-between">
        <div>
          <div className="label !mb-1">Comparable sires</div>
          <div className="text-[13px] text-muted">Live market data from the 9-platform Cattle Market HQ data pipeline.</div>
        </div>
        <span className="chip hidden md:flex">{o.compSires.length} comps</span>
      </header>

      <div className="overflow-x-auto hide-scrollbar">
        <table className="w-full text-[13px]">
          <thead>
            <tr className="bg-black/20 text-muted">
              <th className="text-left font-medium tracking-wider2 uppercase text-[10px] px-5 py-3">Sire</th>
              <th className="text-right font-medium tracking-wider2 uppercase text-[10px] px-5 py-3">Avg price</th>
              <th className="text-right font-medium tracking-wider2 uppercase text-[10px] px-5 py-3">Top price</th>
              <th className="text-right font-medium tracking-wider2 uppercase text-[10px] px-5 py-3 hidden md:table-cell">Lots</th>
              <th className="text-right font-medium tracking-wider2 uppercase text-[10px] px-5 py-3">Match</th>
            </tr>
          </thead>
          <tbody>
            {o.compSires.map(s => (
              <tr key={s.name} className="border-t border-white/[0.04]">
                <td className="px-5 py-3.5 text-text font-medium">{s.name}</td>
                <td className="px-5 py-3.5 text-right num text-lime">{fmtMoney(s.avgPrice)}</td>
                <td className="px-5 py-3.5 text-right num text-text">{fmtMoney(s.topPrice)}</td>
                <td className="px-5 py-3.5 text-right num text-muted hidden md:table-cell">{fmtNum(s.lots)}</td>
                <td className="px-5 py-3.5 text-right">
                  <div className="inline-flex items-center gap-2">
                    <div className="bar-track w-[50px]" style={{ height: 6 }}>
                      <div className="bar-fill" style={{ width: `${s.matchScore}%` }} />
                    </div>
                    <span className="num text-[12px] text-text w-[30px] text-right">{s.matchScore}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
