# Mizan Al-Nakhl (ميزان النخل) — Specification

Status: ready-for-agent
Track: Tatweer Hackathon Edition 2 — Track 1: Environment (Ma Hawa Environment Award)

## Place, People & Problem

- **Place**: Liwa Crescent & Al Dhafra farms (Mezaira'a, Madinat Zayed, Arada, Shah, Ghayathi).
- **People**: Family date-palm farm owners and on-site pump foremen/workers.
- **Problem**: Fixed-timer irrigation wastes scarce fossil groundwater during winter (when Liwa $ET_0$ drops from `10.4 mm/day` in June to `3.6 mm/day` in December–January) while brackish/saline well water (`7–22 dS/m` per EAD Groundwater Atlas) drives root-zone salt accumulation and 29–52% yield losses if summer leaching is starved.

## Scientific Basis

- **Open-Meteo FAO-56 Penman-Monteith $ET_0$**: Live 7-day forecast + 365-day historical archive at zone coordinates (with verified Mezaira'a offline fallback: `2,532.4 mm/yr`).
- **ICBA / EAD Abu Dhabi Date-Palm Calibration**: Tree maturity canopy areas (`12 / 24 / 32 m²`), localized `Kc` (`0.45 / 0.50 / 0.55`), and salinity stomatal transpiration reduction `Ks` (`1.0` at `<= 5 dS/m`, down to `0.55` floor).
- **FAO-29 Leaching & Maas-Hoffman Yield**: $LR = EC_w / (5 \cdot EC_e - EC_w)$ bounded to `[0.05..0.30]` operational biosaline limits, FAO-29 Table 3 concentration factor, and UAE cultivar tolerance curves (*Khalas, Lulu, Barhi, Fard, Shahlah*).

## Core MVP Scope

1. Bilingual Arabic (RTL) + English (LTR) mobile-first static PWA (`index.html`, `styles.css`, `src/*.js`).
2. Farm profile setup with `localStorage` persistence and EAD zone salinity baselines.
3. Live 7-day pump-minutes schedule + weekly salt-flush day (`+20%` depth on Day 7 when `EC_w > 6.5 dS/m`, conserving weekly total).
4. 1-tap WhatsApp worker card in Arabic, English, or Urdu (`https://wa.me/?text=...`).
5. 12-month Liwa Open-Meteo backtest chart (Current Fixed vs. Dynamic Mizan Al-Nakhl `m³`).
6. Weekly Field EC & Pump Log with `>= 15%` EC spike warning and CSV export.
7. Zero-backend Pilot Test Report `<dialog>` modal generating timestamped Markdown/JSON proof for Milestone 3.

## Out-of-Scope Guardrails

- No accounts, login, or backend database.
- No fake/simulated IoT sensor streams.
- Date palms only; zero npm dependencies or build step.

## Milestones & Acceptance

- **Milestone 3 (Dec 15, 23:59 UAE — pass/fail)**: Working core deployed and tested with `>= 2` real people with captured Pilot Test Reports.
- **Final Submission (Dec 19, 23:59 UAE — pass/fail)**: Complete MVP + 12-month evidence + real user proof ready for Dec 27 Liwa Demo Day.
