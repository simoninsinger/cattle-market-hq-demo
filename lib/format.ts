export const fmtMoney = (n: number, opts: { compact?: boolean; decimals?: number } = {}): string => {
  const { compact = false, decimals } = opts;
  if (compact) {
    if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(decimals ?? 2)}B`;
    if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(decimals ?? 2)}M`;
    if (n >= 1_000) return `$${(n / 1_000).toFixed(decimals ?? 1)}K`;
  }
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: decimals ?? 0,
    minimumFractionDigits: decimals ?? 0,
  });
};

export const fmtNum = (n: number, decimals = 0): string =>
  n.toLocaleString("en-US", { maximumFractionDigits: decimals, minimumFractionDigits: decimals });

export const fmtPct = (n: number, decimals = 1): string => `${n.toFixed(decimals)}%`;

export const fmtSignedPct = (n: number, decimals = 1): string => `${n >= 0 ? "+" : ""}${n.toFixed(decimals)}%`;

export const fmtDate = (iso: string): string => {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
};

export const fmtShortDate = (iso: string): string => {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

export const daysUntil = (iso: string): number => {
  const now = new Date();
  const target = new Date(iso);
  return Math.max(0, Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
};

export const pluralize = (n: number, singular: string, plural?: string): string =>
  `${fmtNum(n)} ${n === 1 ? singular : plural ?? `${singular}s`}`;
