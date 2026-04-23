import type { Offering } from "@/data/offerings";

const MAP: Record<Offering["status"], { label: string; cls: string; dot: string }> = {
  "active":       { label: "Active",        cls: "text-lime border-lime/40 bg-[rgba(171,255,2,0.06)]",    dot: "bg-lime animate-pulseDot" },
  "funded":       { label: "Fully funded",  cls: "text-text/80 border-white/15 bg-white/[0.04]",          dot: "bg-text/60" },
  "closing-soon": { label: "Closing soon",  cls: "text-warn border-warn/40 bg-[rgba(255,181,71,0.06)]",   dot: "bg-warn animate-pulseDot" },
  "coming-soon":  { label: "Coming soon",   cls: "text-text/80 border-white/15 bg-white/[0.04]",          dot: "bg-text/40" },
};

export default function StatusPill({ status }: { status: Offering["status"] }) {
  const { label, cls, dot } = MAP[status];
  return (
    <span className={`inline-flex items-center gap-2 text-[11px] px-2.5 py-1 rounded-md border font-mono uppercase tracking-wider ${cls}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}
