import type { Offering } from "@/data/offerings";

export const breederRetainedValue = (o: Offering): number => Math.round(o.totalValuation * o.breederRetains);
export const investorAllocation = (o: Offering): number => o.totalValuation - breederRetainedValue(o);

export const percentFunded = (o: Offering): number => Math.min(100, (o.committed / investorAllocation(o)) * 100);

export const sharesSold = (o: Offering): number => Math.round((o.committed / o.sharePrice));
export const sharesRemaining = (o: Offering): number => Math.max(0, o.sharesOffered - sharesSold(o));

export type ThreePrice = { label: string; value: number; source: string };
export const threeNumbers = (o: Offering): ThreePrice[] => [
  { label: "Breeder ask", value: o.breederAsk, source: `Set by ${o.breeder.ranch}` },
  { label: "Independent appraisal", value: o.appraisal, source: `${o.verification.appraiserName}, ${o.verification.appraisalDate}` },
  { label: "Comp-implied", value: o.compImplied, source: `${o.compSires.length} comparable sires` },
];

export const projectedYieldOnCost = (o: Offering): number => (o.projectedDistribution / o.sharePrice) * 100;

export const spreadVsAsk = (o: Offering): number => ((o.appraisal - o.breederAsk) / o.breederAsk) * 100;

export const compSpread = (o: Offering): number => ((o.compImplied - o.appraisal) / o.appraisal) * 100;

export const navPerShare = (o: Offering, currentMultiplier = 1): number =>
  Math.round((o.totalValuation * currentMultiplier) / o.sharesOffered);

export const totalSemenRevenue = (o: Offering): number =>
  o.semenRevenueHistory.reduce((sum, y) => sum + y.revenue, 0);
