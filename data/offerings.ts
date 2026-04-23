export type Offering = {
  id: string;
  sireName: string;
  tagline: string;
  breed: string;
  registrationNumber: string;
  birthDate: string;
  sex: "Bull" | "Cow" | "Heifer";

  breeder: {
    name: string;
    ranch: string;
    state: string;
    established: number;
    verified: boolean;
    about: string;
  };

  status: "active" | "funded" | "closing-soon" | "coming-soon";
  featured?: boolean;

  breederAsk: number;
  appraisal: number;
  compImplied: number;

  totalValuation: number;
  sharesOffered: number;
  sharePrice: number;
  breederRetains: number;
  committed: number;
  investors: number;
  minInvestment: number;
  closeDate: string;
  lockupMonths: number;

  projectedAnnualRevenue: number;
  revenueSources: { label: string; pct: number; dollars: number }[];
  projectedDistribution: number;
  projectedIRR: number;

  semenRevenueHistory: { year: number; revenue: number; units: number; pricePerUnit: number }[];

  compSires: { name: string; avgPrice: number; topPrice: number; lots: number; matchScore: number }[];

  verification: {
    cattleProof: boolean;
    dnaOnFile: boolean;
    healthRecords: boolean;
    parentVerified: boolean;
    insured: boolean;
    insurer?: string;
    appraiserName: string;
    appraiserCredential: string;
    appraisalDate: string;
  };

  epds: { name: string; label: string; value: number; percentile: number }[];

  pedigree: {
    sire: string;
    sireSire: string;
    sireDam: string;
    dam: string;
    damSire: string;
    damDam: string;
  };

  highlights: string[];
  story: string;
  riskFactors: string[];
  custody: string;
  exitStrategy: string;

  heroTone: "amber" | "lime" | "mist" | "steel";
};

// Demo catalog — eight offerings spanning breeds, stages, and funding states.
// All values are illustrative for the demo. Reg CF style offering language is used throughout.
export const offerings: Offering[] = [
  {
    id: "sw-dominance-023",
    sireName: "SW Dominance 023",
    tagline: "First calf crop out of the 2023 Denver Grand Champion — Montana-bred Angus.",
    breed: "Angus",
    registrationNumber: "AAA 20748119",
    birthDate: "2023-02-14",
    sex: "Bull",
    breeder: {
      name: "Sitz Angus Ranch",
      ranch: "Sitz Angus Ranch",
      state: "Montana",
      established: 1981,
      verified: true,
      about: "Third-generation Angus program in Dillon, MT. ~2,400 registered cows. Consistent top-5 sire rankings since 2019.",
    },
    status: "active",
    featured: true,

    breederAsk: 2_200_000,
    appraisal: 2_400_000,
    compImplied: 2_685_000,

    totalValuation: 2_400_000,
    sharesOffered: 1_800,
    sharePrice: 1_000,
    breederRetains: 0.25,
    committed: 1_312_000,
    investors: 287,
    minInvestment: 1_000,
    closeDate: "2026-06-18",
    lockupMonths: 12,

    projectedAnnualRevenue: 486_000,
    revenueSources: [
      { label: "Semen sales",    pct: 68, dollars: 330_480 },
      { label: "Embryo flushes", pct: 18, dollars:  87_480 },
      { label: "Syndicate lease",pct: 14, dollars:  68_040 },
    ],
    projectedDistribution: 225,
    projectedIRR: 18.2,

    semenRevenueHistory: [
      { year: 2024, revenue:  48_000, units:  1_200, pricePerUnit: 40 },
      { year: 2025, revenue: 186_000, units:  3_100, pricePerUnit: 60 },
      { year: 2026, revenue: 330_480, units:  4_131, pricePerUnit: 80 },
    ],

    compSires: [
      { name: "THE SEA",            avgPrice: 53_111, topPrice: 127_000, lots:  9, matchScore: 94 },
      { name: "Nobility",           avgPrice: 40_400, topPrice: 190_000, lots:  5, matchScore: 88 },
      { name: "FF Rito Hustler 1B69", avgPrice: 38_817, topPrice: 200_000, lots: 6, matchScore: 86 },
      { name: "Driving 80",         avgPrice: 19_386, topPrice: 115_000, lots:  7, matchScore: 81 },
      { name: "PEAK Stapleton",     avgPrice: 16_847, topPrice:  52_500, lots: 18, matchScore: 74 },
    ],

    verification: {
      cattleProof: true, dnaOnFile: true, healthRecords: true, parentVerified: true,
      insured: true, insurer: "American Livestock Insurance",
      appraiserName: "Dr. Marcus Reiner, DVM",
      appraiserCredential: "ASA Certified Livestock Appraiser #LV-2019-411",
      appraisalDate: "2026-04-02",
    },

    epds: [
      { name: "CED", label: "Calving Ease Direct",    value: 12,   percentile:  5 },
      { name: "BW",  label: "Birth Weight",            value:  0.1, percentile: 10 },
      { name: "WW",  label: "Weaning Weight",          value: 86,   percentile:  3 },
      { name: "YW",  label: "Yearling Weight",         value: 164,  percentile:  2 },
      { name: "MILK",label: "Milk",                    value: 34,   percentile: 15 },
      { name: "MARB",label: "Marbling",                value: 1.42, percentile:  1 },
      { name: "RE",  label: "Ribeye Area",             value: 1.18, percentile:  4 },
      { name: "$B",  label: "Beef Index",              value: 418,  percentile:  2 },
    ],

    pedigree: {
      sire: "SAV Renown 3439",
      sireSire: "SAV President 6847",
      sireDam: "SAV Madame Pride 0075",
      dam: "Sitz Blackbird 402X",
      damSire: "Connealy Capitalist 028",
      damDam: "Sitz Blackbird 186P",
    },

    highlights: [
      "Denver 2023 Grand Champion Bull — 93 points, first unanimous champion since 2016",
      "Top 1% in Marbling and $B among active Angus sires",
      "First calf crop (2026) produced three $40K+ bulls at Sitz spring sale",
      "Active contracts with ABS Global and Select Sires covering first 18 months",
      "Custody at Sitz Angus under a 10-year care agreement with mandatory insurance",
    ],

    story: "SW Dominance 023 is the product of a breeding program that Sitz Angus started planning in 2017. The ranch flushed four of its deepest donor cows to SAV Renown 3439 looking for a bull that could bring back the curve-bending calving ease and marbling combination they saw in their foundation cow family. 023 calved unassisted at 72 pounds and hit yearling weight at 1,428 pounds. He won the 2023 National Western Stock Show as a yearling, then went to work. His first calf crop is in the ground and selling — Sitz kept back 18 sons for herd use. This offering gives retail investors fractional exposure to a bull that has already proven himself in the showring, at the scale, and at the auction block.",

    riskFactors: [
      "Bull mortality risk — full replacement value insured but not total-loss-proof",
      "Fertility decline is possible; semen viability may fall below 70% motility by year 5",
      "Embryo and semen pricing is elastic; oversupply could cut distributions 30-50%",
      "Regulatory changes in AI export (principally to Brazil/Argentina) could reduce overseas revenue",
      "Sitz Angus retains operational control over collection schedule and marketing",
    ],
    custody: "Sitz Angus Ranch, Dillon, MT — bonded facility. Monthly status reports with vet-signed health log.",
    exitStrategy: "Shares become liquid at the first quarterly window (Sept 2027). Platform offers a standing bid at 80% of NAV. Redemptions at NAV happen on a best-effort basis.",
    heroTone: "lime",
  },

  {
    id: "byrd-bullseye-47k",
    sireName: "BYRD Bullseye 47K",
    tagline: "Leading Hereford sire of 2025 — proven marbling with Angus-beating carcass merit.",
    breed: "Hereford",
    registrationNumber: "HH 44182991",
    birthDate: "2022-09-22",
    sex: "Bull",
    breeder: {
      name: "Byrd Herefords",
      ranch: "Byrd Herefords",
      state: "Nebraska",
      established: 1968,
      verified: true,
      about: "Family Hereford seedstock operation near Red Cloud, NE. ~800 registered cows. Top-3 finalist, National Hereford Show 2024 & 2025.",
    },
    status: "active",

    breederAsk: 1_400_000,
    appraisal: 1_550_000,
    compImplied: 1_620_000,

    totalValuation: 1_550_000,
    sharesOffered: 1_550,
    sharePrice: 750,
    breederRetains: 0.25,
    committed: 895_500,
    investors: 201,
    minInvestment: 750,
    closeDate: "2026-05-30",
    lockupMonths: 12,

    projectedAnnualRevenue: 298_000,
    revenueSources: [
      { label: "Semen sales",    pct: 71, dollars: 211_580 },
      { label: "Embryo flushes", pct: 17, dollars:  50_660 },
      { label: "Syndicate lease",pct: 12, dollars:  35_760 },
    ],
    projectedDistribution: 168,
    projectedIRR: 16.4,

    semenRevenueHistory: [
      { year: 2024, revenue:  58_000, units: 1_450, pricePerUnit: 40 },
      { year: 2025, revenue: 142_000, units: 2_840, pricePerUnit: 50 },
      { year: 2026, revenue: 211_580, units: 3_526, pricePerUnit: 60 },
    ],

    compSires: [
      { name: "+*BYRD Bullseye",        avgPrice: 32_467, topPrice: 115_000, lots: 6, matchScore: 100 },
      { name: "+*FHCC Majority 1551",   avgPrice: 30_815, topPrice:  75_000, lots: 5, matchScore: 91 },
      { name: "+*EZAR Gettysburg 1061", avgPrice: 19_742, topPrice: 140_000, lots: 10, matchScore: 83 },
    ],

    verification: {
      cattleProof: true, dnaOnFile: true, healthRecords: true, parentVerified: true,
      insured: true, insurer: "American Livestock Insurance",
      appraiserName: "Janet Holloway, PhD",
      appraiserCredential: "AHA Certified Appraiser #CL-241",
      appraisalDate: "2026-03-28",
    },

    epds: [
      { name: "CED",   label: "Calving Ease Direct", value:  6.1, percentile: 15 },
      { name: "BW",    label: "Birth Weight",         value:  2.4, percentile: 25 },
      { name: "WW",    label: "Weaning Weight",       value: 68,   percentile:  5 },
      { name: "YW",    label: "Yearling Weight",      value: 112,  percentile:  4 },
      { name: "MILK",  label: "Milk",                 value: 28,   percentile: 22 },
      { name: "MARB",  label: "Marbling",             value: 0.38, percentile:  3 },
      { name: "REA",   label: "Ribeye Area",          value: 0.82, percentile:  6 },
      { name: "CHB",   label: "Certified Hereford Beef Index", value: 195, percentile: 4 },
    ],

    pedigree: {
      sire: "C Miles McKee 2103",
      sireSire: "AH JDH Cracker Jack 26U",
      sireDam: "C Miss Glory 7164",
      dam: "BYRD Miss Bullseye 18D",
      damSire: "+*BYRD Bullseye",
      damDam: "BYRD Miss Victor 97B",
    },

    highlights: [
      "Champion Hereford Bull, 2025 National Western Stock Show",
      "Five sons cleared $40K at fall 2025 sales — top son hit $115K",
      "Semen bookings for 2026 already 2.3x 2025 levels",
      "First bull in Byrd program history to hit top 5% on both maternal and carcass indices",
    ],

    story: "47K is the result of a 12-year linebreeding decision the Byrd family made in 2013 after they watched their own sire +*BYRD Bullseye throw inconsistent growth numbers. They went back to the Miles McKee line and re-flushed Miss Bullseye 18D to correct it. 47K was the fourth flush calf and the first to show both the maternal shape and the growth curve they'd targeted. He's been collected weekly since he was 18 months old. We've chosen this bull because the three numbers on this offering are tight — the ask, the appraisal, and the comp-implied value sit within 16% of each other.",

    riskFactors: [
      "Hereford semen market is smaller than Angus — downside scenarios cut revenue 40-60%",
      "Byrd Herefords retains right to first refusal on embryo flushes",
      "Registered Hereford demand has been flat for 3 years; growth projections assume trend continues",
    ],
    custody: "Byrd Herefords main facility, Red Cloud, NE. Backup semen storage at GeneticLink, Aurora, CO.",
    exitStrategy: "Quarterly liquidity window first available Aug 2027. Platform maintains standing 80%-of-NAV bid.",
    heroTone: "amber",
  },

  {
    id: "hl-stimulus-apex",
    sireName: "HL Stimulus Apex",
    tagline: "Simmental heifer bull leader — Hendrix Livestock's top-selling 2024 calf.",
    breed: "Simmental",
    registrationNumber: "ASA 3891774",
    birthDate: "2023-04-08",
    sex: "Bull",
    breeder: {
      name: "Hendrix Livestock",
      ranch: "Hendrix Livestock",
      state: "South Dakota",
      established: 1994,
      verified: true,
      about: "Simmental and SimAngus program, Brookings, SD. 1,200 registered cows. Host of the Dakota Classic sale series.",
    },
    status: "coming-soon",

    breederAsk: 1_150_000,
    appraisal: 1_220_000,
    compImplied: 1_290_000,

    totalValuation: 1_220_000,
    sharesOffered: 1_525,
    sharePrice: 600,
    breederRetains: 0.25,
    committed: 0,
    investors: 0,
    minInvestment: 600,
    closeDate: "2026-07-12",
    lockupMonths: 12,

    projectedAnnualRevenue: 215_000,
    revenueSources: [
      { label: "Semen sales",    pct: 66, dollars: 141_900 },
      { label: "Embryo flushes", pct: 21, dollars:  45_150 },
      { label: "Syndicate lease",pct: 13, dollars:  27_950 },
    ],
    projectedDistribution: 122,
    projectedIRR: 15.1,

    semenRevenueHistory: [
      { year: 2025, revenue:  72_000, units: 1_800, pricePerUnit: 40 },
      { year: 2026, revenue: 141_900, units: 2_838, pricePerUnit: 50 },
    ],

    compSires: [
      { name: "HL Stimulus 2108 ET",      avgPrice: 20_617, topPrice: 71_000, lots:  9, matchScore: 97 },
      { name: "B&B Preeminent",           avgPrice: 23_820, topPrice: 185_000, lots: 10, matchScore: 86 },
      { name: "BK Cmcc Kool Profit K001et", avgPrice: 18_091, topPrice: 100_000, lots: 11, matchScore: 79 },
    ],

    verification: {
      cattleProof: true, dnaOnFile: true, healthRecords: true, parentVerified: true,
      insured: false,
      appraiserName: "Dr. Samuel Briggs, DVM",
      appraiserCredential: "ASA Sanctioned Appraiser #SA-0081",
      appraisalDate: "2026-04-10",
    },

    epds: [
      { name: "CE",    label: "Calving Ease",        value: 15.2, percentile:  4 },
      { name: "BW",    label: "Birth Weight",         value: -1.4, percentile:  5 },
      { name: "WW",    label: "Weaning Weight",       value: 88,   percentile:  7 },
      { name: "YW",    label: "Yearling Weight",      value: 131,  percentile:  6 },
      { name: "MCE",   label: "Maternal Calving Ease",value: 12.1, percentile: 10 },
      { name: "MILK",  label: "Milk",                 value: 32,   percentile: 15 },
      { name: "MARB",  label: "Marbling",             value: 0.72, percentile:  8 },
      { name: "API",   label: "All Purpose Index",    value: 168,  percentile:  3 },
    ],

    pedigree: {
      sire: "HL Stimulus 2108 ET",
      sireSire: "TNT Bulletproof U215",
      sireDam: "HL Miss Upgrade 801",
      dam: "HL Miss Amerika 1521",
      damSire: "WS All Aboard B80",
      damDam: "HL Miss Amerika 701",
    },

    highlights: [
      "Projected lead sire at Dakota Classic 2027",
      "Current semen bookings for first 90 days exceed prior-year sire by 4.1x",
      "Will be featured in the 2026 ASA Fall Focus magazine",
    ],

    story: "Apex is the son of HL Stimulus 2108 ET, which ranks #7 on the national sire leaderboard by average sale price. Hendrix has been developing Apex as the heir to their Stimulus program since 2024. This offering will open for funding on June 15. We're previewing it now so breeders and early investors can get on the interest list.",

    riskFactors: [
      "Offering not yet qualified with SEC — launch timing subject to Form C filing acceptance",
      "Appraisal is preliminary; final appraisal happens within 45 days of offering launch",
      "Hendrix retains right to pull the offering before launch if a private buyer emerges at ask+15%",
    ],
    custody: "Hendrix Livestock main ranch, Brookings, SD.",
    exitStrategy: "Lockup runs 12 months from funding close. Quarterly windows thereafter.",
    heroTone: "mist",
  },

  {
    id: "gar-grand-slam-erica",
    sireName: "G A R Grand Slam x Erica 3418",
    tagline: "Foundation Angus donor cow — nine years of flush history, 94 live calves on the ground.",
    breed: "Angus",
    registrationNumber: "AAA 19210884",
    birthDate: "2017-03-11",
    sex: "Cow",
    breeder: {
      name: "Gardiner Angus Ranch",
      ranch: "Gardiner Angus Ranch",
      state: "Kansas",
      established: 1952,
      verified: true,
      about: "Seven-decade Angus program, Ashland, KS. Managing 3,500 registered cows. Annual production sale averages $11,500 across 500+ lots.",
    },
    status: "closing-soon",

    breederAsk: 820_000,
    appraisal: 875_000,
    compImplied: 940_000,

    totalValuation: 875_000,
    sharesOffered: 1_750,
    sharePrice: 500,
    breederRetains: 0.25,
    committed: 611_500,
    investors: 163,
    minInvestment: 500,
    closeDate: "2026-05-08",
    lockupMonths: 12,

    projectedAnnualRevenue: 194_000,
    revenueSources: [
      { label: "Embryo sales",    pct: 61, dollars: 118_340 },
      { label: "Live calf sales", pct: 27, dollars:  52_380 },
      { label: "IVF licensing",   pct: 12, dollars:  23_280 },
    ],
    projectedDistribution: 142,
    projectedIRR: 17.8,

    semenRevenueHistory: [],

    compSires: [
      { name: "*G A R Grand Slam",   avgPrice: 17_136, topPrice: 69_000, lots:  7, matchScore: 100 },
      { name: "THE SEA",             avgPrice: 53_111, topPrice: 127_000, lots: 9, matchScore: 68 },
      { name: "FF Rito Hustler 1B69", avgPrice: 38_817, topPrice: 200_000, lots: 6, matchScore: 65 },
    ],

    verification: {
      cattleProof: true, dnaOnFile: true, healthRecords: true, parentVerified: true,
      insured: true, insurer: "Ranchers Mutual",
      appraiserName: "Keith Vandermeer, DVM",
      appraiserCredential: "AAA Certified Appraiser #CA-1882",
      appraisalDate: "2026-03-15",
    },

    epds: [
      { name: "CED",   label: "Calving Ease Direct", value:  9.1, percentile: 12 },
      { name: "BW",    label: "Birth Weight",         value:  1.0, percentile: 18 },
      { name: "WW",    label: "Weaning Weight",       value: 76,   percentile:  9 },
      { name: "YW",    label: "Yearling Weight",      value: 142,  percentile:  8 },
      { name: "MILK",  label: "Milk",                 value: 38,   percentile:  6 },
      { name: "MARB",  label: "Marbling",             value: 1.08, percentile:  6 },
      { name: "$M",    label: "Maternal Index",       value: 101,  percentile:  4 },
    ],

    pedigree: {
      sire: "*G A R Grand Slam",
      sireSire: "Connealy Final Product",
      sireDam: "G A R Blackbird 5050",
      dam: "Gardiner Erica 2411",
      damSire: "G A R Prophet",
      damDam: "Gardiner Erica 0311",
    },

    highlights: [
      "Donor program averaged 11.2 grade-1 embryos per flush across 14 flushes",
      "94 live calves registered; average sale price $9,400",
      "Top daughter retained at Gardiner — sold 2025 for $142K",
      "Still productive at age 9 — confirmed pregnant on 2026 natural breeding",
    ],

    story: "3418 is a cow, not a bull — the offering mechanics are the same, but the revenue model is different. Instead of semen sales, the economics are driven by embryo production and live calf value. Gardiner Angus operates one of the oldest donor programs in the Angus breed, and 3418 has been a consistent producer since her first flush at age 3. This is the first time Gardiner has offered fractional ownership in a donor cow. The lockup is 12 months; after that, investors have quarterly exit windows at NAV.",

    riskFactors: [
      "Cow is 9 years old — reproductive efficiency declines historically after age 11",
      "Single mortality event would terminate the asset (full insured replacement value)",
      "IVF licensing revenue is dependent on continued demand from Brazilian and Australian programs",
      "Gardiner retains 50% priority on any retained heifer calves",
    ],
    custody: "Gardiner Angus Ranch, Ashland, KS. Vet-supervised flush schedule every 60-75 days.",
    exitStrategy: "Quarterly liquidity window first available May 2027. Standing 80%-of-NAV bid from platform.",
    heroTone: "lime",
  },

  {
    id: "peak-summit-7j",
    sireName: "PEAK Summit 7J",
    tagline: "Canadian-imported Angus — young sire with four progeny on the 2026 Denver Champion list.",
    breed: "Angus",
    registrationNumber: "AAA 20995772",
    birthDate: "2024-01-30",
    sex: "Bull",
    breeder: {
      name: "Peak Dot Ranch (US operations)",
      ranch: "Peak Dot Ranch",
      state: "South Dakota",
      established: 1982,
      verified: true,
      about: "Imported from Saskatchewan in 2025. Peak Dot is one of the largest Angus operations in Canada, with a South Dakota satellite facility for US marketing.",
    },
    status: "active",

    breederAsk: 1_700_000,
    appraisal: 1_780_000,
    compImplied: 2_050_000,

    totalValuation: 1_780_000,
    sharesOffered: 1_780,
    sharePrice: 750,
    breederRetains: 0.25,
    committed: 1_045_500,
    investors: 234,
    minInvestment: 750,
    closeDate: "2026-06-02",
    lockupMonths: 12,

    projectedAnnualRevenue: 354_000,
    revenueSources: [
      { label: "Semen sales",    pct: 72, dollars: 254_880 },
      { label: "Embryo flushes", pct: 16, dollars:  56_640 },
      { label: "Syndicate lease",pct: 12, dollars:  42_480 },
    ],
    projectedDistribution: 164,
    projectedIRR: 17.3,

    semenRevenueHistory: [
      { year: 2025, revenue:  22_000, units:    550, pricePerUnit: 40 },
      { year: 2026, revenue: 254_880, units:  4_248, pricePerUnit: 60 },
    ],

    compSires: [
      { name: "PEAK Stapleton",      avgPrice: 16_847, topPrice:  52_500, lots: 18, matchScore: 93 },
      { name: "THE SEA",             avgPrice: 53_111, topPrice: 127_000, lots:  9, matchScore: 79 },
      { name: "Driving 80",          avgPrice: 19_386, topPrice: 115_000, lots:  7, matchScore: 74 },
    ],

    verification: {
      cattleProof: true, dnaOnFile: true, healthRecords: true, parentVerified: true,
      insured: true, insurer: "American Livestock Insurance",
      appraiserName: "Dr. Marcus Reiner, DVM",
      appraiserCredential: "ASA Certified Livestock Appraiser #LV-2019-411",
      appraisalDate: "2026-04-07",
    },

    epds: [
      { name: "CED", label: "Calving Ease Direct",    value: 10,    percentile:  8 },
      { name: "BW",  label: "Birth Weight",            value:  0.8,  percentile: 16 },
      { name: "WW",  label: "Weaning Weight",          value: 92,    percentile:  2 },
      { name: "YW",  label: "Yearling Weight",         value: 171,   percentile:  1 },
      { name: "MILK",label: "Milk",                    value: 33,    percentile: 14 },
      { name: "MARB",label: "Marbling",                value: 1.06,  percentile:  7 },
      { name: "RE",  label: "Ribeye Area",             value: 1.22,  percentile:  2 },
      { name: "$B",  label: "Beef Index",              value: 394,   percentile:  4 },
    ],

    pedigree: {
      sire: "PEAK Stapleton",
      sireSire: "S Summit 956",
      sireDam: "Peak Dot Miss Rita 501",
      dam: "Peak Dot Summit Belle 104",
      damSire: "S Chisum 6175",
      damDam: "Peak Dot Belle 902",
    },

    highlights: [
      "Calved at 68 lbs — lightest birth weight among PEAK's 2024 bull calf crop",
      "Yearling weight of 1,512 lbs — on Peak Dot's all-time top-5 list",
      "Four heifer calves from sire PEAK Stapleton won their class at Denver 2026",
      "Semen already distributed into Australia and UK — export contracts in place",
    ],

    story: "Peak Dot has been importing and exporting Angus genetics for 40 years. 7J is the first bull they've brought south of the border specifically for the Cattle Market HQ offering structure. They wanted to prove out the model on a young sire with growth in the prime of his semen-producing years. The three numbers on this offering have the widest spread of anything we're currently listing — the comp-implied value is 15% above the appraisal, and the appraisal is 5% above the breeder ask. That spread is upside.",

    riskFactors: [
      "Young bull — semen viability and consistency data is limited to 8 months",
      "Peak Dot retains custody in South Dakota; breeder concentration risk",
      "International export revenue depends on USDA export protocols remaining in force",
    ],
    custody: "Peak Dot South Dakota facility, Howes, SD.",
    exitStrategy: "Quarterly liquidity window first available Sept 2027. Platform standing bid at 80% of NAV.",
    heroTone: "steel",
  },

  {
    id: "tcr-drogo-ambassador",
    sireName: "TCR Drogo Ambassador",
    tagline: "Charolais herdsire — dominant growth EPDs with top-2% REA.",
    breed: "Charolais",
    registrationNumber: "AICA M-934118",
    birthDate: "2023-05-18",
    sex: "Bull",
    breeder: {
      name: "Thomas Charolais",
      ranch: "Thomas Charolais Ranch",
      state: "Oklahoma",
      established: 1971,
      verified: true,
      about: "Oldest continuously registered Charolais breeder in Oklahoma. 650 registered cows. Founding member of the AICA Performance Program.",
    },
    status: "active",

    breederAsk:  680_000,
    appraisal:   740_000,
    compImplied: 772_000,

    totalValuation: 740_000,
    sharesOffered: 1_480,
    sharePrice: 500,
    breederRetains: 0.25,
    committed: 412_000,
    investors: 142,
    minInvestment: 500,
    closeDate: "2026-06-10",
    lockupMonths: 12,

    projectedAnnualRevenue: 144_000,
    revenueSources: [
      { label: "Semen sales",    pct: 74, dollars: 106_560 },
      { label: "Embryo flushes", pct: 15, dollars:  21_600 },
      { label: "Natural service",pct: 11, dollars:  15_840 },
    ],
    projectedDistribution: 78,
    projectedIRR: 13.8,

    semenRevenueHistory: [
      { year: 2025, revenue:  28_000, units:  700, pricePerUnit: 40 },
      { year: 2026, revenue: 106_560, units: 2_131, pricePerUnit: 50 },
    ],

    compSires: [
      { name: "TCR Drogo 88J1",    avgPrice: 17_321, topPrice: 49_500, lots: 7, matchScore: 100 },
      { name: "B&B Preeminent",    avgPrice: 23_820, topPrice: 185_000, lots: 10, matchScore: 72 },
    ],

    verification: {
      cattleProof: true, dnaOnFile: true, healthRecords: true, parentVerified: true,
      insured: true, insurer: "Oklahoma Farm Bureau",
      appraiserName: "Richard Doolittle, MS",
      appraiserCredential: "AICA Appraiser #CH-1166",
      appraisalDate: "2026-04-12",
    },

    epds: [
      { name: "CED",   label: "Calving Ease Direct", value:  5.2, percentile: 24 },
      { name: "BW",    label: "Birth Weight",         value:  0.6, percentile: 18 },
      { name: "WW",    label: "Weaning Weight",       value: 54,   percentile:  4 },
      { name: "YW",    label: "Yearling Weight",      value: 108,  percentile:  3 },
      { name: "MILK",  label: "Milk",                 value: 20,   percentile: 28 },
      { name: "REA",   label: "Ribeye Area",          value: 1.04, percentile:  2 },
      { name: "TSI",   label: "Terminal Sire Index",  value: 288,  percentile:  4 },
    ],

    pedigree: {
      sire: "TCR Drogo 88J1",
      sireSire: "MVW Commander 807",
      sireDam: "TCR Miss Perfection 812",
      dam: "TCR Ambassador Pearl 1801",
      damSire: "KCM M&M Hall of Fame 812",
      damDam: "TCR Pearl 2004",
    },

    highlights: [
      "2024 National Charolais Show — Reserve Champion Bull",
      "Top 2% Ribeye Area among active Charolais sires",
      "Backed by AICA Performance Program certification",
    ],

    story: "Ambassador is the growth bull in Thomas Charolais' current offering window. Charolais sires are typically sold as terminal growth bulls into commercial operations, and Ambassador's numbers — especially his ribeye and yearling weight — are the kind of figures the commercial cow-calf customer pays up for. Thomas is offering 55% of the bull via this fractional structure because they want diversified capital to help extend his career via ET and IVF programs.",

    riskFactors: [
      "Charolais semen demand is ~15% of Angus by volume — smaller total addressable market",
      "Commercial-focused semen sales have shorter pricing power than elite Angus semen",
      "Single-breed operation — Thomas Charolais does not have backup cryogenics at a second facility",
    ],
    custody: "Thomas Charolais main ranch, Madill, OK.",
    exitStrategy: "Quarterly liquidity window first available July 2027. Platform standing bid at 80% of NAV.",
    heroTone: "amber",
  },

  {
    id: "exar-elba-sovereign",
    sireName: "EXAR Elba Sovereign 19F",
    tagline: "Fully funded in 14 days — Express Ranches' first Cattle Market HQ sire.",
    breed: "Angus",
    registrationNumber: "AAA 20518334",
    birthDate: "2022-10-01",
    sex: "Bull",
    breeder: {
      name: "Express Ranches",
      ranch: "Express Ranches",
      state: "Oklahoma",
      established: 1987,
      verified: true,
      about: "Operates the largest Angus & Hereford seedstock inventory in North America. Yukon, OK. Hosts 'The Big Event' — the country's largest single-day bull sale.",
    },
    status: "funded",

    breederAsk: 3_200_000,
    appraisal: 3_350_000,
    compImplied: 3_610_000,

    totalValuation: 3_350_000,
    sharesOffered: 2_680,
    sharePrice: 1_250,
    breederRetains: 0.25,
    committed: 2_512_500,
    investors: 608,
    minInvestment: 1_250,
    closeDate: "2026-03-22",
    lockupMonths: 12,

    projectedAnnualRevenue: 720_000,
    revenueSources: [
      { label: "Semen sales",    pct: 64, dollars: 460_800 },
      { label: "Embryo flushes", pct: 22, dollars: 158_400 },
      { label: "Syndicate lease",pct: 14, dollars: 100_800 },
    ],
    projectedDistribution: 268,
    projectedIRR: 19.1,

    semenRevenueHistory: [
      { year: 2023, revenue:  88_000, units: 2_200, pricePerUnit: 40 },
      { year: 2024, revenue: 218_000, units: 3_633, pricePerUnit: 60 },
      { year: 2025, revenue: 381_000, units: 4_762, pricePerUnit: 80 },
      { year: 2026, revenue: 460_800, units: 4_608, pricePerUnit: 100 },
    ],

    compSires: [
      { name: "Nobility",            avgPrice: 40_400, topPrice: 190_000, lots:  5, matchScore: 91 },
      { name: "THE SEA",             avgPrice: 53_111, topPrice: 127_000, lots:  9, matchScore: 87 },
      { name: "FF Rito Hustler 1B69", avgPrice: 38_817, topPrice: 200_000, lots:  6, matchScore: 84 },
    ],

    verification: {
      cattleProof: true, dnaOnFile: true, healthRecords: true, parentVerified: true,
      insured: true, insurer: "American Livestock Insurance",
      appraiserName: "Dr. Patricia Crowe, DVM",
      appraiserCredential: "AAA Senior Appraiser #SR-0421",
      appraisalDate: "2026-02-28",
    },

    epds: [
      { name: "CED", label: "Calving Ease Direct",    value: 11,   percentile:  6 },
      { name: "BW",  label: "Birth Weight",            value:  0.2, percentile: 12 },
      { name: "WW",  label: "Weaning Weight",          value: 91,   percentile:  2 },
      { name: "YW",  label: "Yearling Weight",         value: 168,  percentile:  1 },
      { name: "MILK",label: "Milk",                    value: 36,   percentile: 10 },
      { name: "MARB",label: "Marbling",                value: 1.38, percentile:  1 },
      { name: "RE",  label: "Ribeye Area",             value: 1.14, percentile:  5 },
      { name: "$B",  label: "Beef Index",              value: 442,  percentile:  1 },
    ],

    pedigree: {
      sire: "EXAR Stud 4658B",
      sireSire: "Connealy In Sure 8524",
      sireDam: "EXAR Blackcap 2824",
      dam: "EXAR Elba 9501",
      damSire: "EXAR Upshot 0562B",
      damDam: "EXAR Elba 1547",
    },

    highlights: [
      "Fully funded in 14 days — fastest close in CMHQ platform history",
      "2023 'The Big Event' high-seller at $650K — now fractionally owned across 608 investors",
      "Semen priced at $100/unit — tied for highest active Angus price",
      "Already distributing to Brazil, Australia, Canada",
    ],

    story: "Sovereign was the $650K top-seller at Express Ranches' 'The Big Event' in 2023. At the time, a commercial investor bought him and immediately leased the right to collect semen back to Express. That investor approached Cattle Market HQ in late 2025 looking to liquidate part of his position. We worked with Express to structure this as the first 'secondary offering' on the platform — shares in a bull that had already been under private ownership for two years. The offering funded in 14 days.",

    riskFactors: [
      "Secondary offering — CMHQ did not underwrite original purchase at $650K; our appraisal is independent of that figure",
      "Sovereign is in the middle of his peak collection years; productivity drops after year 6 are standard",
      "Current semen pricing of $100/unit is tied with 2 other bulls for highest in breed — compression risk",
    ],
    custody: "Express Ranches headquarters, Yukon, OK.",
    exitStrategy: "Lockup runs through March 2027. Quarterly windows thereafter — first window sold out in 2 hours last quarter.",
    heroTone: "lime",
  },

  {
    id: "rito-hustler-legacy",
    sireName: "Rito Hustler Legacy 4B",
    tagline: "Son of Rito Hustler 1B69, #3 on the national sire leaderboard. First fractional offering.",
    breed: "Angus",
    registrationNumber: "AAA 21148877",
    birthDate: "2024-03-05",
    sex: "Bull",
    breeder: {
      name: "Freeze Farms",
      ranch: "Freeze Farms",
      state: "Kansas",
      established: 1957,
      verified: true,
      about: "Third-generation Angus operation near Decatur, KS. 900 registered cows. Long-time flush partners with Sitz Angus and Peak Dot.",
    },
    status: "closing-soon",

    breederAsk: 1_950_000,
    appraisal: 2_080_000,
    compImplied: 2_235_000,

    totalValuation: 2_080_000,
    sharesOffered: 2_080,
    sharePrice: 750,
    breederRetains: 0.25,
    committed: 1_428_000,
    investors: 332,
    minInvestment: 750,
    closeDate: "2026-05-04",
    lockupMonths: 12,

    projectedAnnualRevenue: 432_000,
    revenueSources: [
      { label: "Semen sales",    pct: 69, dollars: 298_080 },
      { label: "Embryo flushes", pct: 18, dollars:  77_760 },
      { label: "Syndicate lease",pct: 13, dollars:  56_160 },
    ],
    projectedDistribution: 198,
    projectedIRR: 17.7,

    semenRevenueHistory: [
      { year: 2025, revenue:  35_000, units:   875, pricePerUnit: 40 },
      { year: 2026, revenue: 298_080, units: 4_968, pricePerUnit: 60 },
    ],

    compSires: [
      { name: "FF Rito Hustler 1B69", avgPrice: 38_817, topPrice: 200_000, lots:  6, matchScore: 99 },
      { name: "THE SEA",              avgPrice: 53_111, topPrice: 127_000, lots:  9, matchScore: 82 },
      { name: "Nobility",             avgPrice: 40_400, topPrice: 190_000, lots:  5, matchScore: 80 },
    ],

    verification: {
      cattleProof: true, dnaOnFile: true, healthRecords: true, parentVerified: true,
      insured: true, insurer: "American Livestock Insurance",
      appraiserName: "Dr. Marcus Reiner, DVM",
      appraiserCredential: "ASA Certified Livestock Appraiser #LV-2019-411",
      appraisalDate: "2026-03-31",
    },

    epds: [
      { name: "CED", label: "Calving Ease Direct",    value:  9,    percentile: 11 },
      { name: "BW",  label: "Birth Weight",            value:  1.1,  percentile: 19 },
      { name: "WW",  label: "Weaning Weight",          value: 84,    percentile:  4 },
      { name: "YW",  label: "Yearling Weight",         value: 158,   percentile:  3 },
      { name: "MILK",label: "Milk",                    value: 31,    percentile: 18 },
      { name: "MARB",label: "Marbling",                value: 1.18,  percentile:  4 },
      { name: "RE",  label: "Ribeye Area",             value: 1.08,  percentile:  7 },
      { name: "$B",  label: "Beef Index",              value: 388,   percentile:  5 },
    ],

    pedigree: {
      sire: "FF Rito Hustler 1B69",
      sireSire: "Connealy Courage 25L",
      sireDam: "FF Miss Hustle 0202",
      dam: "Freeze Miss Impressive 2224",
      damSire: "FF Impressive 8036",
      damDam: "Freeze Miss 9418",
    },

    highlights: [
      "Direct son of #3-ranked sire on the national leaderboard",
      "DNA parent-verified and on file with AAA",
      "First bull out of Freeze Farms' 2024 deepest flush",
      "Balanced growth and maternal profile — top 5% in both $W and $B",
    ],

    story: "Legacy 4B is what you get when the Freeze family spent three years trying to replicate the 1B69 profile in a young bull. They flushed Miss Impressive 2224 — a cow with a maternal line going back to the original Impressive 8036 — to 1B69 three times before 4B was born. He's been semen-tested since 14 months and goes into his first full collection year in May 2026. The offering closes at month-end. Freeze is retaining 25% and all operational control.",

    riskFactors: [
      "Young bull — first 12 months of commercial semen sales have not yet happened",
      "Breeder concentration risk — Freeze Farms is custody, backup, and marketer",
      "Sire (1B69) is 14 years old; if 1B69 dies before 4B's first crop, demand could drop",
    ],
    custody: "Freeze Farms main facility, Decatur, KS. Backup cryogenics at ABS Global, DeForest, WI.",
    exitStrategy: "Quarterly liquidity window first available June 2027. Platform standing bid at 80% of NAV.",
    heroTone: "lime",
  },
];

export const getOffering = (id: string): Offering | undefined =>
  offerings.find(o => o.id === id);

export const featuredOffering = offerings.find(o => o.featured) ?? offerings[0];
