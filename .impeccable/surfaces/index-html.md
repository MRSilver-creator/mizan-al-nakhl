---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["styles.css","src/app.js"]
---

# Surface Brief: Mizan Al-Nakhl Primary Workspace

- **Scope:** `index.html`, `styles.css`, `src/app.js`
- **Mode:** Operate (code-led)
- **Audience:** Liwa Crescent & Al Dhafra date-palm farm owners checking daily pump targets outdoors on phones (`390px`) or remotely, plus Tatweer Hackathon Track 1 judges on desktop/projector (`1280px`).
- **Job:** Read today's exact pump minutes, water saved, and root-zone salinity state immediately; adjust farm/well parameters cleanly when needed; dispatch the 3-language (`AR`/`EN`/`UR`) WhatsApp foreman slip in one tap; and inspect the 12-month Liwa backtest, weekly Field EC log, and Pilot Test Report inline without modal interruption.
- **Proof:** Live Open-Meteo FAO-56 $ET_0$ forecast + 365-day Liwa climate backtest + EAD zone baselines (`7–20 dS/m`) + inline Milestone 3 Pilot Test Report.
- **Constraints:** Zero-build ES modules, zero npm deps, offline PWA (`sw.js`), self-hosted fonts, WCAG AA sunlight contrast, bilingual Arabic RTL + English LTR logical CSS, `node --test test/hydrology.test.js` 9/9 passing.

## Direction contract

- **THESIS:** Replace the generic cream-and-green SaaS card stack with **Civic Oasis Signage** — Abu Dhabi bilingual highway & oasis wayfinding boards that put today's pump decision (`min/day`), groundwater conservation, and 1-tap WhatsApp dispatch on an unmistakable enameled gantry above the fold.
- **OWN-WORLD:** Sun-crisp alabaster boards (`#F6F7F5` / `#FFFFFF`), sovereign slate-teal gantry shell (`#10232A`), signal oasis-green primary decision board (`#0E7A56`), and desert-ochre (`#C47A18`) dispatch/action accents, paired with `1px` enameled keylines (`#D3DBD7`), bilingual geometric sans typography with strict `tabular-nums`, and zero decorative gradients, side-stripe bars, or emoji chrome.
- **STORY:** A Liwa farm owner opens the page in glaring sunlight, immediately reads Today's Pump Target (`42 min`), sees `76%` groundwater saved and `Day-7 Salt Flush` status, taps once to send the Arabic/English/Urdu schedule to their foreman via WhatsApp, expands or edits their Farm Configuration rail only when needed, and switches inline workspace tabs to audit 12-month savings, log weekly EC readings, or record a Pilot Test Report.
- **FIRST VIEWPORT:** Top slate-teal bilingual gantry bar (`#10232A` with `#C47A18` bottom rule) carrying app identity, zone/salinity badge, Open-Meteo status, and `العربية / EN` toggle; below it, a two-zone workspace matching `.impeccable/mocks/decision/model-pick.html` — collapsible docked left/start Farm Configuration rail (`340px` on desktop, compact summary bar + expand drawer on mobile) beside the dominant `#0E7A56` signal-green Pump Target sign board (`42 min`, weekly `m³` saved, root-zone salinity & cultivar yield) and a two-column split for the 7-day operational schedule and 1-tap WhatsApp Foreman Dispatch.
- **FORM:** Civic Oasis Signage (`IMPECCABLE'S PICK`, position 1 of grounded list; `seed:42f9b49a32715f36`; chosen HTML sketch `.impeccable/mocks/decision/model-pick.html`).
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
