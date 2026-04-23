import { ReactNode } from "react";

export default function ComingSoonBadge({ children = "Coming soon" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider2 px-2 py-1 rounded border border-white/10 text-muted bg-white/[0.03]">
      <span className="w-1 h-1 rounded-full bg-muted" />
      {children}
    </span>
  );
}
