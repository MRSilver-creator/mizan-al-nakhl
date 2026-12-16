---
name: Mizan Al-Nakhl (ميزان النخل)
description: Civic Oasis Signage design system for Al Dhafra & Liwa date-palm groundwater and salinity irrigation scheduling.
colors:
  signal-green: "#0E7A56"
  signal-green-deep: "#0A5C40"
  signal-green-soft: "#E6F4EE"
  gantry: "#10232A"
  gantry-chip: "#1B3944"
  gantry-border: "#2A4E5C"
  ochre: "#C47A18"
  ochre-deep: "#9D5F0E"
  ochre-hover: "#7D4B0A"
  ochre-soft: "#FDF4E6"
  alert-red: "#B42318"
  alert-red-soft: "#FEF2F1"
  rain-blue: "#185886"
  rain-blue-soft: "#E7F2FA"
  bg: "#F6F7F5"
  surface: "#FFFFFF"
  surface-tinted: "#EEF2EF"
  ink-muted: "#445961"
  border: "#CFD8D4"
typography:
  display:
    fontFamily: "Alexandria, system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Alexandria, system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Alexandria, system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 700
    lineHeight: 1.5
  body:
    fontFamily: "Alexandria, system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Alexandria, system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif"
    fontSize: "0.84rem"
    fontWeight: 600
    lineHeight: 1.5
rounded:
  xs: "3px"
  sm: "6px"
  md: "8px"
  pill: "999px"
spacing:
  2xs: "0.35rem"
  xs: "0.55rem"
  sm: "0.75rem"
  md: "0.85rem"
  lg: "1rem"
  xl: "1.25rem"
components:
  gantry-header:
    backgroundColor: "{colors.gantry}"
    textColor: "{colors.bg}"
    padding: "0.9rem 1.25rem"
  decision-sign-hero:
    backgroundColor: "{colors.signal-green}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "1rem 1.25rem"
  board-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.gantry}"
    rounded: "{rounded.md}"
    padding: "1rem"
  button-primary:
    backgroundColor: "{colors.signal-green}"
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 0.95rem"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.signal-green-deep}"
  button-ochre:
    backgroundColor: "{colors.ochre-deep}"
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 0.95rem"
    height: "44px"
  button-ochre-hover:
    backgroundColor: "{colors.ochre-hover}"
  button-secondary:
    backgroundColor: "{colors.surface-tinted}"
    textColor: "{colors.gantry}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 0.95rem"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "#E1E9E4"
  button-gantry-ghost:
    backgroundColor: "{colors.gantry-chip}"
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 0.95rem"
    height: "44px"
  button-gantry-ghost-hover:
    backgroundColor: "#234957"
  button-tint:
    backgroundColor: "{colors.signal-green-soft}"
    textColor: "{colors.signal-green-deep}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 0.95rem"
    height: "44px"
  button-tint-hover:
    backgroundColor: "#D3EBDF"
  button-danger-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.alert-red}"
    rounded: "{rounded.sm}"
    padding: "0.35rem 0.8rem"
    height: "44px"
  button-danger-outline-hover:
    backgroundColor: "{colors.alert-red-soft}"
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.gantry}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 0.7rem"
    height: "44px"
  tab-button:
    backgroundColor: "{colors.surface-tinted}"
    textColor: "{colors.gantry}"
    rounded: "{rounded.sm}"
    padding: "0.45rem 0.95rem"
    height: "44px"
  tab-button-active:
    backgroundColor: "{colors.gantry}"
    textColor: "{colors.surface}"
  notice-strip:
    backgroundColor: "{colors.signal-green-soft}"
    textColor: "#0B4A34"
    rounded: "{rounded.md}"
    padding: "0.85rem 1rem"
  badge-normal:
    backgroundColor: "{colors.signal-green-soft}"
    textColor: "{colors.signal-green-deep}"
    rounded: "{rounded.pill}"
    padding: "0.2rem 0.55rem"
  badge-flush:
    backgroundColor: "#F8DFB9"
    textColor: "#6B3F08"
    rounded: "{rounded.pill}"
    padding: "0.2rem 0.55rem"
  badge-rain:
    backgroundColor: "#D9EBF8"
    textColor: "{colors.rain-blue}"
    rounded: "{rounded.pill}"
    padding: "0.2rem 0.55rem"
---

# Design System: Mizan Al-Nakhl (ميزان النخل)

## Overview
**Creative North Star: "Civic Oasis Signage"**

Mizan Al-Nakhl draws its visual discipline from Abu Dhabi highway gantries and Liwa oasis wayfinding boards—enameled steel plates engineered to stay legible at 100 km/h and under harsh midday desert glare. Every surface is built for rapid operational scanning: a sovereign slate-teal top gantry establishes place and live weather telemetry, a dominant signal-green decision board states today's exact pump target and aquifer savings above the fold, and crisp alabaster data boards hold the 7-day schedule, foreman WhatsApp dispatch, and agronomic audit tools without modal interruption.

This system explicitly rejects generic SaaS dashboard styling, low-contrast pastel cards that wash out in UAE sunlight, decorative gradients, one-sided accent border bars, emoji chrome, and asymmetric physical CSS that breaks when switching between English LTR and Arabic RTL. Every color, keyline, and spacing unit serves sunlit legibility and instant bilingual comprehension.

**Key Characteristics:**
- **Sun-Crisp Alabaster & Enamel Contrast:** High-luminance matte alabaster ground (`#F6F7F5`) and pure white boards (`#FFFFFF`) framed by `1px` keylines (`#CFD8D4`) against deep slate-teal ink (`#10232A`).
- **Sovereign Bilingual Gantry:** Full-width `#10232A` header anchored by a `4px` desert-ochre bottom rule (`#C47A18`), carrying identity, Open-Meteo status chip, Pilot Report shortcut, and `العربية / EN` toggle.
- **Hero Decision Sign:** Dominant Signal Oasis Green board (`#0E7A56`) displaying today's pump minutes (`2.75rem`, `tabular-nums`), weekly `m³` savings, and root-zone cultivar salinity status.
- **Logical-Property Bilingual Parity:** Self-hosted `Alexandria` across Arabic and Latin subsets paired with CSS logical properties (`margin-inline`, `padding-inline-start`, `text-align: start/end`) for lossless LTR/RTL mirroring.

## Colors
High-contrast civic enamel colors calibrate outdoor sunlight readability, reserving saturated green for irrigation targets, desert ochre for foreman dispatch and flush pulses, and red/blue strictly for agronomic state changes.

### Primary
- **Signal Oasis Green** (`#0E7A56`): Primary decision sign background, primary submit buttons, active location pin accent, and dynamic Mizan backtest bar fill.
- **Deep Oasis Green** (`#0A5C40`): Primary decision sign border (`1px`), hover state for primary buttons, and foreground ink on tinted green badges and buttons.
- **Oasis Tint** (`#E6F4EE`): Soft background for standard advisory notice strips, normal schedule badges, and zone-baseline tint buttons.

### Secondary
- **Sovereign Slate-Teal** (`#10232A`): Top gantry shell, primary ink (`--ink`), active segmented control fill, active tab button fill, and annual backtest metric readout color.
- **Gantry Slate Chip** (`#1B3944`): Recessed surface for non-interactive gantry telemetry chips and gantry ghost buttons (`#234957` on hover).
- **Gantry Keyline** (`#2A4E5C`): `1px` border framing gantry chips, gantry ghost buttons, and scrollbar thumb color.
- **Desert Ochre** (`#C47A18`): Structural `4px` bottom rule on the gantry, keyboard `:focus-visible` outline (`2px`), chart swatch/bar fill for fixed-timer baseline usage, and `1px` focus indicator across all controls.
- **Button Ochre** (`#9D5F0E`): Accessible filled action color for WhatsApp dispatch and language-toggle buttons, achieving WCAG AA `>= 4.5:1` contrast with white text (`#7D4B0A` on hover).
- **Ochre Tint** (`#FDF4E6`): Warm highlight for Day-7 salt-flush schedule rows, elevated irrigation notice strips (`#E2B97E` border, `#6B3F08` text), and text selection background.

### Tertiary
- **Critical Salinity Red** (`#B42318`): Destructive delete-button ink and hover border for field log entries.
- **Critical Tint** (`#FEF2F1`): Background for critical salinity advisories (`>= 15%` EC spike or severe water salinity) paired with `#EAABA5` border and `#7B1811` text.
- **Rain Skip Blue** (`#185886`): Foreground text for rain-skip schedule badges (`#D9EBF8` pill fill).
- **Rain Tint** (`#E7F2FA`): Row highlight for forecast rain-skip days in the 7-day operational schedule.

### Neutral
- **Alabaster Daylight** (`#F6F7F5`): Root page canvas (`--bg`) and light gantry foreground text.
- **Enamel Board** (`#FFFFFF`): Elevated primary card surfaces (`.board`, `.farm-summary-bar`) and form input backgrounds.
- **Tinted Chalk** (`#EEF2EF`): Secondary inset surface (`--surface-tinted`) for WhatsApp message previews, inactive tabs, secondary buttons, segmented controls, backtest metric cells, and source citations.
- **Secondary Slate Ink** (`#445961`): Muted helper text (`--ink-muted`), table headers, input placeholders, chart axis labels, and footer metadata.
- **Enamel Keyline** (`#CFD8D4`): Standard `1px` perimeter border (`--border`) separating boards, tabs, and inset cells (`#B8C4BF` on form inputs, `#E2E8E5` on table row dividers).

### Named Rules
**The Sunlight Contrast Rule.** Every interactive text label, table readout, and status badge must clear WCAG AA (`>= 4.5:1` normal text, `>= 3:1` large display figures) against its surface; bright ochre (`#C47A18`) is restricted to structural lines, chart bars, and focus rings, while white-text ochre buttons must use darkened Button Ochre (`#9D5F0E`).
**The No-Gradient Enamel Rule.** Boards, gantry headers, and decision signs use flat solid enamel fills and `1px` perimeter keylines—never linear gradients, glassmorphism blurs, or glossy overlays that glare outdoors.
**The Dual-Ochre Hierarchy Rule.** Reserve Signal Oasis Green (`#0E7A56`) for recommended irrigation targets and agronomic savings, and reserve Ochre (`#9D5F0E` / `#C47A18`) for human dispatch actions, language switching, and Day-7 salt-flush interventions.

## Typography
**Display / Body / Label-Mono Fonts:** Self-hosted variable `Alexandria` (`400–700`, bundled in `alexandria-arabic.woff2`, `alexandria-latin-ext.woff2`, and `alexandria-latin.woff2` with `font-display: swap`), falling back to `system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif`. Its balanced geometric terminals unify Arabic and English numerals and headings without optical weight mismatch when toggling direction.

### Hierarchy
- **Display** (`700`, `2.75rem`, line-height `1.05`, tracking `-0.02em`; `2.2rem` below `480px`): Hero pump minutes readout (`.sign-value`) inside the Signal-Green Decision Sign Board, always paired with `tabular-nums`.
- **Headline** (`700`, `1.2rem`, line-height `1.25`, tracking `-0.015em`): Bilingual gantry brand title (`Mizan Al-Nakhl · ميزان النخل`); secondary stat readouts (`.sign-stat-value`) step to `1.25rem` (`700`, line-height `1.25`) on desktop and `1.05rem` below `720px`.
- **Title** (`700`, `1.05rem`, line-height `1.5`): Board section headings (`.board-header h2`), backtest metric figures (`1.15rem` on `.metric-cell strong`), and saved pilot list headings (`0.95rem`).
- **Body** (`400`, `1rem`, line-height `1.5`): Base document text, capped at `72ch` measure on advisory copy (`#advisory-text`) and methodology notes (`.sources-box p`); dense operational tables run at `0.88rem` (`0.78rem` below `480px`) and WhatsApp preview blocks at `0.82rem` (`0.78rem` below `720px`).
- **Label** (`600`, `0.84rem`, line-height `1.5`): Form field labels, inline field labels, gantry chips (`0.8rem`), table headers (`0.78rem`, `700`), field hints (`0.78rem`), and status pills (`0.75rem`, `700`).

### Named Rules
**The Tabular Parity Rule.** Every numeric pump minute, volume (`m³` / `L`), EC/ppm reading, temperature, and schedule cell must declare `font-variant-numeric: tabular-nums` (`.tabular` or `.data-table`) so live adjustments never cause horizontal jitter in LTR or RTL tables.

## Layout
The desktop workspace centers inside a `1368px` max-width shell (`padding: 0.85rem 1.25rem 1.5rem`, `0.85rem` grid gap) split into a collapsible `320px` start-side Farm Configuration rail and a flexible operational column (`grid-template-columns: 320px 1fr`, `1rem` gap). Inside the operational column, the full-width Signal-Green Decision Sign Board sits above the agronomic notice strip, followed by a `1.25fr 1fr` two-column split pairing the 7-day operational schedule table with the WhatsApp Foreman Dispatch board, and the inline Evidence / Field Log / Pilot Report tabbed board below.

- **Collapsible Rail & Breakpoints:**
  - `<= 1080px` (`compact-workspace`): Single-column layout (`grid-template-columns: 1fr`), revealing `.farm-summary-bar` and collapsing the configuration rail by default (`setupExpanded = false` in `src/app.js`). Inside `.operational-col`, visual order promotes `.two-up-grid` (`order: 1`, with `.dispatch-board` at `order: -1` above the schedule table) ahead of `.notice-strip` (`order: 2`) and `#evidence-section` (`order: 3`).
  - `<= 720px` (`mobile-split`): `.sign-hero` collapses to one column (`padding: 0.85rem 1rem`), `.sign-metrics` keeps a tight `1fr 1fr` two-up row, `.field-pair` collapses to `1fr`, and inside `.dispatch-board` action buttons move above a compact `110px` max-height WhatsApp preview.
  - `<= 480px` (`small-phone`): Gantry subtitle hides, shell padding tightens (`0.6rem 0.7rem 1.25rem`), board padding shrinks to `0.8rem`, and `.sign-value` scales to `2.2rem`.
- **Spacing Rhythm:** Uses tight operational increments (`0.35rem` field internal gap, `0.55rem` action row gap, `0.75rem` board content gap, `0.85rem` shell/column gap, `1rem` board padding & major grid gap, `1.25rem` container horizontal gutter).
- **Logical CSS Directionality:** Structural offsets (`margin-inline: auto`, `padding-inline-start: 1.25rem`, `text-align: start/end`) automatically flip between `dir="ltr"` and `dir="rtl"`, while the WhatsApp message preview resolves its own `dir` attribute (`ltr` for English, `rtl` for Arabic/Urdu) independently of the UI language.

## Elevation & Depth
Civic Oasis Signage uses flat enameled boards differentiated primarily by tonal surface contrast and crisp `1px` perimeter keylines rather than heavy drop shadows. Depth is established in three clear planes: the `#F6F7F5` desert-alabaster ground, `#FFFFFF` enameled boards lifted by a subtle ambient anchor shadow, and `#EEF2EF` tinted chalk recesses inside boards. The dark `#10232A` gantry header sits flush across the top edge without a shadow, separated from the workspace by its solid `4px` `#C47A18` ochre rule.

**Shadow Vocabulary:**
- **Board Low (`--shadow`):** `0 2px 8px rgba(16, 35, 42, 0.06)` — applied to `.board`, `.farm-summary-bar`, and `.sign-hero` for subtle daylight separation without muddy drop shadows.

### Named Rules
**The Keyline-Over-Shadow Rule.** Rely on `1px solid` borders (`#CFD8D4` on light boards, `#0A5C40` on the signal sign, `rgba(255, 255, 255, 0.22)` on recessed hero stat cells) to define component boundaries in bright sunlight; never stack deeper box-shadows or blurred glow effects on cards, inputs, or buttons.

## Shapes
Structural surfaces (`--radius: 8px`) use gently curved signage corners on `.brand-mark`, `.farm-summary-bar`, `.board`, `.sign-hero`, and `.notice-strip`, while interactive controls and inset panels (`.btn`, `.gantry-chip`, `.field input/select/textarea`, `.segmented`, `.tab-btn`, `.wa-preview`, `.metric-cell`, `.sources-box`, `.empty-state`, `.sign-stat`) tighten to `6px` for tactile precision. Inline schedule status badges use full `999px` pill geometry, SVG chart swatches use `3px`, and SVG bar rectangles use `rx="2"`.

### Named Rules
**The Full-Perimeter Keyline Rule.** Every framed notice strip, board, metric cell, and status chip carries a uniform `1px` perimeter border around all four sides—never use thick one-sided (`border-left` / `border-inline-start`) accent stripes that create visual clutter or asymmetry in RTL/LTR layouts.

## Components

### Gantry Header & Status Chips
Authoritative top bar anchoring app identity, weather source state, Pilot Report jump, and language switching.
- **Structure & Shape:** Full-bleed `#10232A` band with `4px solid #C47A18` bottom border; inner `1368px` flex container (`padding: 0.9rem 1.25rem`, `gap: 0.85rem`). Left brand lockup pairs a `42px × 42px` `#0E7A56` (`8px` radius) emblem containing an inline palm/droplet SVG with `.brand-title` and `.brand-subtitle`.
- **Telemetry Chip (`.gantry-chip`):** `36px` min-height (`6px` radius, `padding: 0.35rem 0.75rem`, `0.8rem` `600` weight). `.status-live` uses `#134A3C` fill with `#2C8A6B` border; `.status-fallback` uses `#4E3410` fill with `#A66A1D` border and `#EEF5F3` text.

### Decision Sign Board (Signature Component)
Primary above-the-fold green highway sign displaying today's pump duration, weekly water saved, and root-zone salinity health.
- **Structure & Color:** `.sign-hero` (`#0E7A56` fill, `#FFFFFF` ink, `1px solid #0A5C40` border, `8px` radius, `padding: 1rem 1.25rem`, `--shadow`) arranged as a `1.1fr 1fr` grid (`1fr` below `720px`). Secondary stat cells (`.sign-stat`) sit inside a `rgba(16, 35, 42, 0.22)` recessed surface with `1px solid rgba(255, 255, 255, 0.22)` border, `6px` radius, and `#DCF2E9` / `#E4F6EF` sub-labels.

### Buttons
All buttons enforce a `44px` minimum touch target (`6px` radius, `0.5rem 0.95rem` padding, `0.88rem` `600` weight) with smooth `160ms cubic-bezier(0.22, 1, 0.36, 1)` color transitions and tactile `translateY(1px)` active press (`120ms`).
- **Primary (`.btn-primary`):** `#0E7A56` fill, `#FFFFFF` text; `#0A5C40` on `:hover`.
- **Ochre Dispatch (`.btn-ochre`):** `#9D5F0E` fill, `#FFFFFF` text; `#7D4B0A` on `:hover` (used for WhatsApp send link, Pilot WhatsApp share, and `العربية / EN` gantry toggle).
- **Secondary (`.btn-secondary`):** `#EEF2EF` fill, `#10232A` ink, `1px solid #CFD8D4` border; `#E1E9E4` on `:hover`.
- **Gantry Ghost (`.btn-gantry-ghost`):** `#1B3944` fill, `#FFFFFF` ink, `1px solid #2A4E5C` border; `#234957` on `:hover`.
- **Tint (`.btn-tint`):** `#E6F4EE` fill, `#0A5C40` ink, `1px solid #B7DCCD` border, `0.82rem` font; `#D3EBDF` on `:hover`.
- **Danger Outline (`.btn-danger-outline`):** `#FFFFFF` fill, `#B42318` ink, `1px solid #EAABA5` border, `0.35rem 0.8rem` padding, `0.82rem` font; `#FEF2F1` fill and `#B42318` border on `:hover`.
- **States:** All buttons show `2px solid #C47A18` outline (`outline-offset: 2px`) on `:focus-visible`, `translateY(1px)` on `:active`, and `opacity: 0.55; cursor: not-allowed` on `:disabled`.

### Segmented Controls & Inline Tabs
Tactile binary/ternary selectors for EC units (`dS/m` / `ppm`), foreman language (`العربية` / `English` / `اردو`), and inline workspace views (`12-Month Backtest`, `Field Log`, `Pilot Report`).
- **Segmented Control (`.segmented` / `.seg-btn`):** `#EEF2EF` container (`1px solid #CFD8D4`, `6px` radius, `overflow: hidden`); each `.seg-btn` is `44px` tall (`padding: 0.35rem 0.7rem`, `0.82rem` `600` weight). `.active` flips to `#10232A` background and `#FFFFFF` text.
- **Inline Tabs (`.tabs-bar` / `.tab-btn`):** `0.5rem` gap with `1px solid #CFD8D4` bottom divider (`padding-bottom: 0.75rem`). Inactive tabs use `#EEF2EF` fill, `#10232A` ink, and `1px solid #CFD8D4` border (`#E2EAE5` on `:hover`); `.active` uses `#10232A` fill/border and `#FFFFFF` text. Supports Left/Right keyboard arrow navigation mirrored for RTL.

### Form Inputs & Farm Configuration Rail
High-contrast `44px` controls organized cleanly inside the `320px` configuration board and inline log/pilot forms.
- **Inputs (`.field input`, `select`, `textarea`):** `#FFFFFF` fill, `1px solid #B8C4BF` border (`#10232A` on `:hover`, `2px solid #C47A18` outline on `:focus-visible`), `6px` radius, `padding: 0.5rem 0.7rem`, `0.92rem` text, `#0E7A56` `caret-color`, and `#445961` placeholder (`opacity: 1`). `textarea` sets `min-height: 84px` and `resize: vertical`.

### Notice Strips
Full-perimeter inline advisory banners conveying winter savings, under-irrigation warnings, or critical salinity alerts.
- **Anatomy & Variants:** `8px` radius, `padding: 0.85rem 1rem`, `0.9rem` `500` weight, `20px × 20px` inline SVG icon (`gap: 0.65rem`). Default uses `#E6F4EE` fill, `#A8D4C2` border, `#0B4A34` text; `.notice-elevated` uses `#FDF4E6` fill, `#E2B97E` border, `#6B3F08` text; `.notice-critical` uses `#FEF2F1` fill, `#EAABA5` border, `#7B1811` text. Hidden via `[hidden] { display: none; }`.

### Data Tables & Status Badges
Tabular 7-day forecast schedule and weekly Field EC log tables inside horizontal `.table-wrap` scroll containers.
- **Table Rules (`.data-table`):** Full-width collapsed borders, `font-variant-numeric: tabular-nums`, `0.88rem` body (`0.78rem` on `<= 480px`), `#E2E8E5` `1px` bottom row dividers, `text-align: start` text columns, `text-align: end` `.num` columns, and `padding-inline-start: 1.25rem` on `.action-cell`. Flush days highlight `.row-flush` (`#FDF4E6`) and rain-skip days highlight `.row-rain` (`#E7F2FA`).
- **Badges (`.badge`):** `999px` pill, `padding: 0.2rem 0.55rem`, `0.75rem` `700` weight: `.badge-normal` (`#E6F4EE` / `#0A5C40`), `.badge-flush` (`#F8DFB9` / `#6B3F08`), `.badge-rain` (`#D9EBF8` / `#185886`).

### WhatsApp Dispatch Board & Annual Backtest Chart
Operational field handoff card and 12-month comparative SVG bar chart.
- **Dispatch Preview (`.wa-preview`):** `#EEF2EF` inset box (`1px solid #CFD8D4`, `6px` radius, `padding: 0.75rem`, `0.82rem`, `max-height: 225px`, `dir="auto"` or `rtl`/`ltr` per worker language).
- **Backtest SVG Chart (`.chart-wrap svg`):** `viewBox="0 0 440 210"`, `max-width: 760px`, dashed `#CFD8D4` gridlines, `#445961` y-axis labels, paired `rx="2"` bars comparing Fixed Timer (`#C47A18`) vs. Dynamic Mizan (`#0E7A56`).

## Do's and Don'ts

### Do:
- **Do** keep today's pump target (`min/day`), weekly `m³` savings, and root-zone cultivar salinity status inside the dominant `#0E7A56` Signal-Green Decision Sign above the fold.
- **Do** use Button Ochre (`#9D5F0E`, hover `#7D4B0A`) for white-text dispatch buttons so outdoor contrast stays above `4.5:1`.
- **Do** enforce `44px` minimum height on all buttons, segmented controls, tabs, and form inputs, and `2px solid #C47A18` (`outline-offset: 2px`) on `:focus-visible`.
- **Do** apply `font-variant-numeric: tabular-nums` and CSS logical properties (`margin-inline`, `padding-inline-start`, `text-align: start/end`) on all numeric tables and layouts for seamless Arabic RTL and English LTR switching.
- **Do** wrap notice strips, boards, and metric cells in uniform `1px` perimeter borders (`#CFD8D4`, `#A8D4C2`, `#E2B97E`, `#EAABA5`).

### Don't:
- **Don't** place white text on bright Desert Ochre (`#C47A18`) or use washed-out pastel ink on `#F6F7F5` / `#FFFFFF` boards.
- **Don't** introduce decorative gradients, blur/glassmorphism panels, emoji status icons, or one-sided accent border bars (`border-left` / `border-inline-start`).
- **Don't** hide secondary tools (12-Month Backtest, Field EC Log, Pilot Report) behind blocking modals; render them inline inside `.tabs-bar` / `.tab-panel`.
- **Don't** hardcode physical `left` / `right` spacing or alignment in CSS rules that must mirror under `dir="rtl"`.
- **Don't** omit `@media (prefers-reduced-motion: reduce)` safeguards (`transition-duration: 0.01ms !important`) on interactive state transitions.
