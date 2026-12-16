# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Date-palm family farm owners across the Liwa Crescent & Al Dhafra (Mezaira'a, Madinat Zayed, Arada, Shah, Ghayathi), checking on phones in bright desert daylight or remotely from Abu Dhabi to set daily pump minutes and dispatch clear Arabic, English, or Urdu instructions via WhatsApp to on-site farm foremen.
- **Secondary:** Tatweer Hackathon Edition 2 (Track 1: Environment — Ma Hawa Environment Award) judges evaluating real groundwater conservation and root-zone salinity harm reduction on Demo Day in Liwa (Dec 27, 2026).

## Product Purpose

Help Al Dhafra date-palm farms replace blind fixed-timer groundwater pumping with daily weather- and salinity-adjusted irrigation schedules, preventing fossil aquifer depletion in winter and root-zone salt buildup (29–52% yield loss) in summer. Success means a farm owner sees today's pump target, salt status, and WhatsApp dispatch within seconds, and judges can verify quantitative 12-month savings and real-user pilot test proof.

## Positioning

Turns keyless live Open-Meteo FAO-56 Penman-Monteith $ET_0$, EAD *Groundwater Atlas* Liwa salinity baselines (`7–22 dS/m`), and ICBA/FAO-29 UAE date-palm agronomy into exact daily pump minutes, a volume-conserving Day-7 `+20%` salt-flush pulse, a 3-language (`AR`/`EN`/`UR`) WhatsApp foreman slip, a real 365-day Liwa climate backtest, a weekly Field EC log, and a zero-backend Pilot Test Report — working offline in the desert with zero hardware or login required.

## Operating Context

- Used outdoors in glaring UAE sunlight on mobile phones (`390px`) and on desktop/projector screens (`1280px`) during Demo Day.
- Daily/weekly operational rhythm: open app -> check today's pump minutes & salinity state -> send 1-tap WhatsApp worker card -> optionally log weekly handheld EC/TDS readings or adjust farm setup.
- Secondary tools (12-Month Liwa Backtest, Weekly Field EC & Pump Log, Pilot Test Report) sit inline as non-interrupting views/tabs rather than blocking modals.
- GitHub Pages static deployment from repo root `main`.

## Capabilities and Constraints

- Zero-build static web app (`index.html`, `styles.css`, `src/*.js` ES Modules, offline-first PWA `sw.js`); zero external npm dependencies.
- Pure, DOM-free hydrology math in `src/hydrology.js` verified by `node --test test/hydrology.test.js` (9/9 tests must continue passing without relaxing bounds).
- Bilingual Arabic (`dir="rtl"`) and English (`dir="ltr"`) UI using CSS logical properties, plus Arabic/English/Urdu WhatsApp worker message templates.
- Client-side `localStorage` persistence for farm profile, weekly field EC logs (with CSV export and `>= 15%` EC rise alert), and Pilot Test Reports (Markdown/WhatsApp export).
- Out of scope: user accounts/login, backend databases, non-date-palm crops, simulated/fake IoT telemetry.

## Brand Commitments

- Name: **Mizan Al-Nakhl · ميزان النخل** ("Palm Balance").
- Anti-reference (confirmed by user): must NOT feel like a generic AI/SaaS dashboard, must NOT use low-contrast colors that wash out in UAE sunlight, must NOT break Arabic RTL alignment, and must NOT bury today's pump minutes under decorative clutter.

## Evidence on Hand

- Live Open-Meteo FAO-56 forecast and 365-day historical archive APIs + bundled verified Mezaira'a fallback (`2,532.4 mm/yr`, Dec `3.72 mm/d` vs Jun `10.40 mm/d`) in `src/data.js`.
- EAD *Groundwater Atlas of Abu Dhabi* Liwa zone salinity baselines (`7–20 dS/m`).
- ICBA/EAD UAE date-palm sap-flow and FAO-29 cultivar yield calibration (`test/hydrology.test.js` 9/9 passing).
- **Absent (do not fabricate):** real farmer testimonials/quotes and live IoT well-sensor telemetry.

## Product Principles

1. **Decision first, configuration second:** Lead the first viewport with today's pump minutes, salinity status, and 1-tap WhatsApp dispatch; keep farm setup compact and collapsible once configured.
2. **Sunlight legibility & true RTL parity:** Every metric, control, and table must read effortlessly outdoors in both English LTR and Arabic RTL.
3. **Honest agronomy over false certainty:** Cite EAD, ICBA, FAO-29/56, and Open-Meteo transparently; cap extreme South Liwa leaching (`0.30`) and state real agronomic limits clearly.
4. **Zero-friction field handoff:** Foremen never install an app — one tap sends exact daily pump minutes in Arabic, English, or Urdu via WhatsApp.

## Accessibility & Inclusion

- WCAG AA contrast (`>= 4.5:1` body, `>= 3:1` large text), `>= 44px` touch targets, full keyboard focus rings, semantic HTML landmarks, `aria-live` updates, and XSS-safe DOM rendering.
