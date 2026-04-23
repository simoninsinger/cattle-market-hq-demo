import { offerings } from "./offerings";

export type Position = {
  offeringId: string;
  shares: number;
  costBasis: number;
  purchasedAt: string;
  distributionsReceived: number;
};

export type LiquidityEvent = {
  date: string;
  type: "buy" | "distribution" | "window-open" | "window-close";
  description: string;
  amount?: number;
};

// Demo investor profile — "Claire Vega" — used for the investor dashboard
export const demoInvestor = {
  name: "Claire Vega",
  handle: "@clairevega",
  memberSince: "2025-11-02",
  accreditation: "retail",
  kycStatus: "verified",
  bankVerified: true,
  totalInvested: 24_750,
  totalShares: 31,
  estimatedNav: 27_410,
  distributionsReceived: 1_148,
  nextDistribution: "2026-06-30",
  nextLiquidityWindow: "2026-09-15",
};

export const positions: Position[] = [
  { offeringId: "sw-dominance-023",    shares: 8, costBasis:  8_000, purchasedAt: "2025-11-08", distributionsReceived: 384 },
  { offeringId: "byrd-bullseye-47k",   shares: 6, costBasis:  4_500, purchasedAt: "2025-12-14", distributionsReceived: 216 },
  { offeringId: "exar-elba-sovereign", shares: 5, costBasis:  6_250, purchasedAt: "2025-12-28", distributionsReceived: 298 },
  { offeringId: "gar-grand-slam-erica", shares: 7, costBasis: 3_500, purchasedAt: "2026-01-22", distributionsReceived: 180 },
  { offeringId: "peak-summit-7j",      shares: 5, costBasis:  3_750, purchasedAt: "2026-03-02", distributionsReceived:  70 },
];

export const investorActivity: LiquidityEvent[] = [
  { date: "2026-04-21", type: "distribution",  description: "Quarterly distribution — EXAR Elba Sovereign", amount: 67 },
  { date: "2026-04-18", type: "distribution",  description: "Quarterly distribution — SW Dominance 023",    amount: 113 },
  { date: "2026-04-12", type: "window-open",   description: "Q2 liquidity window opens for 14 offerings" },
  { date: "2026-03-02", type: "buy",           description: "Purchased 5 shares of PEAK Summit 7J",         amount: -3_750 },
  { date: "2026-02-15", type: "distribution",  description: "Quarterly distribution — Gardiner 3418",       amount: 52 },
  { date: "2026-01-22", type: "buy",           description: "Purchased 7 shares of Gardiner 3418",          amount: -3_500 },
  { date: "2025-12-28", type: "buy",           description: "Purchased 5 shares of EXAR Elba Sovereign",    amount: -6_250 },
  { date: "2025-12-14", type: "buy",           description: "Purchased 6 shares of BYRD Bullseye 47K",      amount: -4_500 },
  { date: "2025-11-08", type: "buy",           description: "Purchased 8 shares of SW Dominance 023",       amount: -8_000 },
];

// For the breeder dashboard — Sitz Angus POV
export const demoBreeder = {
  ranchName: "Sitz Angus Ranch",
  state: "Montana",
  owner: "Jim Sitz III",
  memberSince: "2025-09-14",
  registeredCows: 2_418,
  totalRaised: 1_312_000,
  retainedValue: 600_000,
  activeOfferings: 1,
  closedOfferings: 0,
  nextSale: "Sitz Angus Spring Sale — Apr 28, 2026",
};

export const breederOfferings = offerings
  .filter(o => o.breeder.ranch === "Sitz Angus Ranch")
  .map(o => ({
    offeringId: o.id,
    sireName: o.sireName,
    status: o.status,
    totalValuation: o.totalValuation,
    committed: o.committed,
    investors: o.investors,
    closeDate: o.closeDate,
  }));

// Watchlist on breeder dashboard — sales leads the ranch is tracking
export const breederLeads: { name: string; state: string; interest: string; stage: string }[] = [
  { name: "Anchor H Ranch",      state: "Texas",     interest: "Full-share allocation on next offering", stage: "Qualified" },
  { name: "Heritage Cattle Co.", state: "Colorado",  interest: "5-share allocation",                     stage: "Qualified" },
  { name: "Lowry Family Trust",  state: "Wyoming",   interest: "Syndicate participation",                stage: "Intro call" },
  { name: "Three Oaks Farms",    state: "Nebraska",  interest: "Secondary market position",              stage: "Discovery" },
];

export const breederMetrics = {
  offeringListedPrice: 2_400_000,
  offeringCommitted: 1_312_000,
  breederEquityRetained: 600_000,
  pctFunded: 73,
  avgTimeToFund: 42,
  nextDistributionRun: "2026-06-30",
  nextSemenCollection: "2026-05-02",
};
