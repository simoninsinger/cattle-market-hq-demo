# Cattle Market HQ — Demo

Pitch-grade preview of the Cattle Market HQ marketplace. Fractional ownership for elite US seedstock breeding cattle.

## Stack

- Next.js 14 (App Router)
- TypeScript (strict)
- Tailwind CSS
- Static data only (no backend, no DB)

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

## What's in the demo

Eight offerings across five seedstock programs, eight pages:

- `/` — landing (hero, three-number explainer, live offerings, data layer preview, breeder/investor splits)
- `/marketplace` — filterable browse (breed, status, sort by IRR / valuation / closing)
- `/marketplace/[id]` — full offering detail (the three numbers, revenue model, semen history, EPDs, pedigree, comps, verification stack, risks, deal mechanics, invest modal)
- `/dashboard/investor` — sample investor portfolio with positions, activity, breed allocation
- `/dashboard/breeder` — sample breeder dashboard (Sitz Angus POV) with active offering, pipeline, operational milestones
- `/data-pro` — Cattle Market HQ Pro data product (overview, breed composition, sire leaderboard, trending, top lots, platforms, pricing)
- `/how-it-works` — long-form explainer for breeders and investors plus FAQ
- `/marketplace/[id]/not-found` — 404 state

## Design system

Dark terminal-grade aesthetic carried forward from the existing `Cattle-Market-HQ.html` and `Cattle-Market-Dashboard.html` artifacts:

- Background `#0f1419`, surface `rgba(255,255,255,0.04)`, border `rgba(171,255,2,0.10)`
- Lime accent `#abff02`, text `#e8f0e8`, muted `rgba(232,240,232,0.45)`
- Inter for display type, JetBrains Mono for numerics and labels
- Monospace numerals everywhere (`font-variant-numeric: tabular-nums`)

## Data

All data lives in `/data` as static TypeScript files:

- `offerings.ts` — 8 offerings with full detail (pedigree, EPDs, revenue, comps, verification, risks)
- `sires.ts` — top sire leaderboard + trending sires (mirrors production data feed)
- `sales.ts` — recent sales and top lots
- `platforms.ts` — 9 auction platforms + aggregate totals + breed composition
- `investors.ts` — demo investor & breeder profiles with positions and activity

## Non-goals (explicit, for this demo)

No auth, no backend, no real payments, no blockchain, no email, no Form C generation, no KYC flow. Everything is illustrative. The invest modal shows a full three-step subscription flow but doesn't move funds.

## Build

```bash
npm run build
```

Produces 17 static pages, ~94 kB first-load JS on the landing page.
