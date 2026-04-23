export type SaleRow = {
  name: string;
  date: string;
  platform: string;
  lots: number;
  average: number;
};

// Recent high-signal seedstock sales — the kind of data CMHQ Pro surfaces daily
export const recentSales: SaleRow[] = [
  { name: "Hoffman Ranch Fall Bull Sale",          date: "2026-03-18", platform: "CCI.Live",            lots: 142, average: 12_480 },
  { name: "Hartman Cattle Co Bull Sale",           date: "2026-03-14", platform: "DV Auction",          lots:  96, average: 18_214 },
  { name: "Wilks Ranch Elite Female Sale",         date: "2026-03-09", platform: "SmartAuctions",       lots:  58, average: 22_900 },
  { name: "Express Ranches The Big Event",         date: "2026-02-28", platform: "CCI.Live",            lots: 212, average: 11_160 },
  { name: "The Source Sessions Scottsdale",        date: "2026-02-20", platform: "CCI.Live",            lots:  95, average:  7_314 },
  { name: "The Dakota Classic & First Class",      date: "2026-02-15", platform: "DV Auction",          lots: 282, average: 12_831 },
  { name: "Schaff Angus Valley Spring Sale",       date: "2026-02-11", platform: "DV Auction",          lots: 214, average: 14_060 },
  { name: "American Speckle Park Sale",            date: "2026-02-04", platform: "CCI.Live",            lots:  24, average:  2_415 },
  { name: "Byrd Hereford Production Sale",         date: "2026-01-28", platform: "SmartAuctions",       lots:  88, average:  9_710 },
  { name: "WinTex Farm Sale",                      date: "2026-01-22", platform: "CCI.Live",            lots:  61, average:  1_736 },
];

export type TopLot = { rank: number; lot: string; sale: string; price: number };
export const topLots: TopLot[] = [
  { rank: 1, lot: "E — Hoffman Ranch, White Tag, True F1 Black Baldy Bred Heifer", sale: "Hoffman Ranch Fall Bull Sale",   price: 721_500 },
  { rank: 2, lot: "FRKG ALPHA 311L",                                               sale: "Hartman Cattle Co Bull Sale",    price: 700_000 },
  { rank: 3, lot: "A — Wilks Avid 4864",                                           sale: "Wilks Ranch Elite Female Sale",  price: 660_000 },
  { rank: 4, lot: "EXAR Elba 9501",                                                sale: "Express Ranches The Big Event",  price: 650_000 },
  { rank: 5, lot: "FRKG MARVEL 271M",                                              sale: "Hartman Cattle Co Bull Sale",    price: 640_000 },
  { rank: 6, lot: "Musgrave Nobility 4077",                                        sale: "Musgrave Angus Genetic Horizon", price: 525_000 },
];
