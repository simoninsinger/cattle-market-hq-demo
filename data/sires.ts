// Reference-only sire leaderboard — names and figures mirror what runs in the Cattle Market HQ Pro data pipeline
// Used as comps on offering detail pages and on the Pro landing page.
export type SireRow = {
  rank: number;
  name: string;
  breed: string;
  avgPrice: number;
  topPrice: number;
  lots: number;
  owner?: string;
};

export const topSires: SireRow[] = [
  { rank:  1, name: "THE SEA",                 breed: "Angus",       avgPrice: 53_111, topPrice: 127_000, lots:  9, owner: "Sitz Angus" },
  { rank:  2, name: "Nobility",                breed: "Angus",       avgPrice: 40_400, topPrice: 190_000, lots:  5, owner: "Musgrave Angus" },
  { rank:  3, name: "FF Rito Hustler 1B69",    breed: "Angus",       avgPrice: 38_817, topPrice: 200_000, lots:  6, owner: "Freeze Farms" },
  { rank:  4, name: "+*BYRD Bullseye",         breed: "Hereford",    avgPrice: 32_467, topPrice: 115_000, lots:  6, owner: "Byrd Herefords" },
  { rank:  5, name: "+*FHCC Majority 1551",    breed: "Hereford",    avgPrice: 30_815, topPrice:  75_000, lots:  5, owner: "Fawcett's Elm Creek" },
  { rank:  6, name: "B&B Preeminent",          breed: "Simmental",   avgPrice: 23_820, topPrice: 185_000, lots: 10, owner: "B&B Cattle Co" },
  { rank:  7, name: "HL Stimulus 2108 ET",     breed: "Simmental",   avgPrice: 20_617, topPrice:  71_000, lots:  9, owner: "Hendrix Livestock" },
  { rank:  8, name: "+*EZAR Gettysburg 1061",  breed: "Hereford",    avgPrice: 19_742, topPrice: 140_000, lots: 10, owner: "EZ Angus & Ranch" },
  { rank:  9, name: "Driving 80",              breed: "Angus",       avgPrice: 19_386, topPrice: 115_000, lots:  7, owner: "Schaff Angus Valley" },
  { rank: 10, name: "Wilks Avid 4864",         breed: "Angus",       avgPrice: 18_870, topPrice:  45_000, lots:  5, owner: "Wilks Ranch" },
  { rank: 11, name: "NIO Progressive 1179",    breed: "Angus",       avgPrice: 18_800, topPrice:  42_000, lots:  5, owner: "Nichols Farms" },
  { rank: 12, name: "BK Cmcc Kool Profit K001et", breed: "Simmental", avgPrice: 18_091, topPrice: 100_000, lots: 11, owner: "Klompien Cattle" },
  { rank: 13, name: "TCR Drogo 88J1",          breed: "Charolais",   avgPrice: 17_321, topPrice:  49_500, lots:  7, owner: "Thomas Charolais" },
  { rank: 14, name: "*G A R Grand Slam",       breed: "Angus",       avgPrice: 17_136, topPrice:  69_000, lots:  7, owner: "Gardiner Angus" },
  { rank: 15, name: "PEAK Stapleton",          breed: "Angus",       avgPrice: 16_847, topPrice:  52_500, lots: 18, owner: "Peak Dot Ranch" },
];

export type TrendingSire = { name: string; lots: number; avgPrice: number; changePct: number };

export const trendingSires: TrendingSire[] = [
  { name: "Dignity",               lots: 32, avgPrice: 13_669, changePct: 348 },
  { name: "Primetime",             lots:  6, avgPrice: 10_875, changePct: 262 },
  { name: "Data Bank",             lots:  7, avgPrice:  9_329, changePct: 209 },
  { name: "Coping With Destiny",   lots: 15, avgPrice: 10_033, changePct: 184 },
  { name: "Remedy",                lots: 17, avgPrice:  9_094, changePct: 180 },
  { name: "G A R Transcendent",    lots: 10, avgPrice: 11_100, changePct: 174 },
  { name: "High Roller",           lots: 16, avgPrice:  7_125, changePct: 167 },
  { name: "G A R Fireproof",       lots: 14, avgPrice: 11_214, changePct: 140 },
];
