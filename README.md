# Mizan Al-Nakhl (ميزان النخل)

**Tatweer Hackathon Edition 2 · Track 1: Environment (Ma Hawa Environment Award)**

A zero-build, offline-first, bilingual (**Arabic RTL + English**) web scheduler helping date-palm farms across the **Liwa Crescent & Al Dhafra** cut winter groundwater waste and prevent root-zone salt buildup.

## Why It Matters

- Fixed pump timers waste scarce fossil groundwater in winter, when Liwa FAO-56 reference evapotranspiration ($ET_0$) drops from **10.4 mm/day** in June to **3.6 mm/day** in December–January.
- Brackish/saline Liwa well water (**7–22 dS/m** per EAD's *Groundwater Atlas of Abu Dhabi*) causes **29–52%** date yield loss when summer salt leaching is starved or unmanaged.
- Mizan Al-Nakhl turns live Open-Meteo $ET_0$ + well salinity into exact **daily pump minutes**, a **weekly salt-flush day**, a **1-tap WhatsApp worker card (Arabic / English / Urdu)**, a **12-month historical Liwa backtest**, and a **Pilot Test Report** modal for Milestone 3 user validation.

## Scientific Grounding

- **Open-Meteo FAO-56 Penman-Monteith $ET_0$**: Keyless 7-day forecast + 365-day historical archive at Liwa zone coordinates (plus bundled 365-day Mezaira'a fallback, `2,532.4 mm/yr`).
- **EAD *Groundwater Atlas of Abu Dhabi***: Zone salinity baselines (`7–20 dS/m` across Madinat Zayed, Ghayathi, Mezaira'a, Arada, Shah).
- **ICBA / EAD UAE Date-Palm Trials**: Localized $K_c$ (`0.45–0.55`), salinity stomatal factor $K_s$, and `130–210 L/tree/day` annual benchmark.
- **FAO-29 Leaching & Maas-Hoffman Yield Curves**: Operational leaching fraction (`0.05–0.30` cap) and cultivar thresholds (*Khalas, Lulu, Barhi, Fard, Shahlah*).

## Run Locally & Test

Requires Node.js v20+ (zero `npm install` needed):

```powershell
node --test test/hydrology.test.js
node scripts/dev.mjs
# Open http://localhost:4173
```

## Deploy to GitHub Pages

1. Push `main` to a GitHub repository.
2. Open **Settings → Pages → Build and deployment**.
3. Set Source to **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.

## Milestone 3 (Dec 15) Real-User Testing Guide

1. Share the live GitHub Pages URL (or local preview) with `>= 2` real testers (farm contacts, Al Dhafra residents, or UAE growers).
2. Have each tester select their Liwa zone, inspect today's pump minutes and WhatsApp worker card, and open **Pilot Test Report** in the top bar.
3. Save and download/copy each timestamped `.md` proof report for your Milestone 3 submission.
