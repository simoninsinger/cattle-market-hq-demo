export type Platform = {
  slug: string;
  name: string;
  lots: number;
  grossVolume: number;
  specialty: string;
};

// Data echoes the 9-platform aggregate referenced in our Cattle Market HQ Pro dashboard
export const platforms: Platform[] = [
  { slug: "cci_live",  name: "CCI.Live",          lots: 142_318, grossVolume: 486_200_000, specialty: "Live auction video + elite seedstock" },
  { slug: "dvauction", name: "DV Auction",        lots:  64_902, grossVolume: 318_400_000, specialty: "Multi-breed live & timed sales" },
  { slug: "smartauc",  name: "SmartAuctions",     lots:  41_256, grossVolume: 188_700_000, specialty: "Timed online seedstock" },
  { slug: "lmaauct",   name: "LMA Auctions",      lots:  38_418, grossVolume: 142_900_000, specialty: "Livestock Marketing Association network" },
  { slug: "superior",  name: "Superior Livestock", lots:  28_744, grossVolume: 125_300_000, specialty: "Satellite video commercial cattle" },
  { slug: "hptcnk",    name: "Hartman Private",   lots:  19_203, grossVolume:  90_100_000, specialty: "Private treaty club calves" },
  { slug: "breedera",  name: "Breeder's World",   lots:  18_766, grossVolume:  62_500_000, specialty: "Online-only boutique" },
  { slug: "wranglr",   name: "Wrangler Network",  lots:  12_841, grossVolume:  41_200_000, specialty: "Rodeo & performance bloodlines" },
  { slug: "genetlnk",  name: "GeneticLink",       lots:   8_088, grossVolume:  29_400_000, specialty: "Semen & embryo clearinghouse" },
];

export const platformTotals = {
  totalLots: 374_536,
  grossVolume: 1_484_650_000,
  salesCount: 5_210,
  marketAverage: 6_708,
  liveAnimalLots: 256_406,
  geneticLots: 118_064,
  avgGeneticUnit: 921,
  pricedLots: 306_626,
  semenLots: 84_362,
  embryoLots: 28_215,
  geneticGross: 201_400_000,
};

export const breedComposition: { breed: string; lots: number; avgPrice: number }[] = [
  { breed: "Angus",       lots: 59_438, avgPrice: 8_412 },
  { breed: "Hereford",    lots: 11_523, avgPrice: 6_103 },
  { breed: "Simmental",   lots:  7_266, avgPrice: 5_845 },
  { breed: "Shorthorn",   lots:  4_397, avgPrice: 5_201 },
  { breed: "Crossbred",   lots:  3_862, avgPrice: 4_118 },
  { breed: "Red Angus",   lots:  2_993, avgPrice: 6_940 },
  { breed: "Maine-Anjou", lots:  2_793, avgPrice: 4_502 },
  { breed: "Charolais",   lots:  1_865, avgPrice: 5_120 },
  { breed: "Club Calf",   lots:  1_224, avgPrice: 7_806 },
  { breed: "Limousin",    lots:    771, avgPrice: 4_892 },
  { breed: "Chianina",    lots:    625, avgPrice: 4_310 },
  { breed: "Mainetainer", lots:    378, avgPrice: 3_915 },
];
