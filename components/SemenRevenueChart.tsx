import type { Offering } from "@/data/offerings";
import { fmtMoney, fmtNum } from "@/lib/format";

export default function SemenRevenueChart({ o }: { o: Offering }) {
  const history = o.semenRevenueHistory;
  if (!history.length) {
    return (
      <div className="card p-6">
        <div className="label">Revenue model</div>
        <h3 className="text-[18px] font-semibold">This asset is a donor cow, not a bull</h3>
        <p className="text-[13px] text-muted mt-2 max-w-[500px] leading-relaxed">
          Revenue comes from embryo sales, live calf sales, and IVF licensing — not semen production. See the projected revenue mix above.
        </p>
      </div>
    );
  }

  const max = Math.max(...history.map(y => y.revenue));
  const totalRev = history.reduce((s, y) => s + y.revenue, 0);
  const totalUnits = history.reduce((s, y) => s + y.units, 0);

  return (
    <div className="card p-6">
      <header className="flex items-start justify-between gap-6 mb-5">
        <div>
          <div className="label !mb-1">Semen revenue history</div>
          <h3 className="text-[16px] font-semibold">Actual + projected gross revenue by year</h3>
        </div>
        <div className="text-right">
          <div className="num text-[22px] font-bold text-lime">{fmtMoney(totalRev, { compact: true, decimals: 2 })}</div>
          <div className="text-[10px] uppercase tracking-wider text-muted font-mono mt-1">{fmtNum(totalUnits)} units total</div>
        </div>
      </header>

      <div className="flex items-end gap-3 h-[180px]">
        {history.map((y, i) => {
          const h = (y.revenue / max) * 100;
          const isProjected = i === history.length - 1;
          return (
            <div key={y.year} className="flex-1 flex flex-col items-center gap-2 relative group">
              <div className="num text-[11px] text-text font-semibold">{fmtMoney(y.revenue, { compact: true, decimals: 1 })}</div>
              <div className="w-full flex-1 flex items-end">
                <div
                  className={`w-full rounded-t-md transition-all duration-500 ${isProjected ? "border border-dashed border-lime bg-[rgba(171,255,2,0.12)]" : "bg-gradient-to-t from-lime/25 to-lime/50 border-r-2 border-lime"}`}
                  style={{ height: `${h}%` }}
                />
              </div>
              <div className="text-[11px] text-muted font-mono">{y.year}{isProjected ? " ⚑" : ""}</div>
            </div>
          );
        })}
      </div>

      <div className="hairline mt-6 pt-5 grid grid-cols-3 gap-4 text-[12px] font-mono">
        {history.map(y => (
          <div key={y.year}>
            <div className="text-mute2 uppercase text-[10px] tracking-wider">{y.year}</div>
            <div className="mt-1 text-text">{fmtNum(y.units)} units · <span className="text-lime">${y.pricePerUnit}/unit</span></div>
          </div>
        ))}
      </div>

      <div className="mt-5 text-[11px] text-mute2 font-mono">⚑ Projected · Priced at current semen market + known 2026 bookings</div>
    </div>
  );
}
