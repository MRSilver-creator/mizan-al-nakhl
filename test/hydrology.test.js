import test from 'node:test';
import assert from 'node:assert/strict';

import {
  DEFAULT_FARM,
  FALLBACK_FORECAST_LIWA,
  FALLBACK_MONTHLY_ET0_LIWA,
  getCultivarById,
  getZoneById
} from '../src/data.js';
import {
  buildWeeklySchedule,
  computeDailyIrrigation,
  computeLeachingRequirement,
  dsMToPpm,
  estimateYieldPercent,
  normalizeFarmInputs,
  ppmToDsM,
  runAnnualBacktest
} from '../src/hydrology.js';
import { formatWhatsAppWorkerMessage } from '../src/i18n.js';

test('1. FAO-29 Khalas yield benchmarks (100% at 4.0, ~75% at 11.0, ~50% at 18.0 dS/m)', () => {
  const khalas = getCultivarById('khalas');
  assert.equal(estimateYieldPercent(4.0, khalas), 100);

  const y11 = estimateYieldPercent(11.0, khalas);
  assert.ok(y11 >= 73 && y11 <= 77, `Expected ~75% at 11 dS/m, got ${y11}`);

  const y18 = estimateYieldPercent(18.0, khalas);
  assert.ok(y18 >= 48 && y18 <= 52, `Expected ~50% at 18 dS/m, got ${y18}`);
});

test('2. ICBA / EAD Abu Dhabi annual average daily water (130-210 L/tree/day)', () => {
  const backtest = runAnnualBacktest(FALLBACK_MONTHLY_ET0_LIWA, DEFAULT_FARM);
  assert.ok(
    backtest.annualAvgLitersPerTree >= 130 && backtest.annualAvgLitersPerTree <= 210,
    `Expected 130-210 L/tree/day, got ${backtest.annualAvgLitersPerTree}`
  );
  const annualM3PerTree = (backtest.annualAvgLitersPerTree * backtest.totalDays) / 1000;
  assert.ok(annualM3PerTree >= 50 && annualM3PerTree <= 77, `Expected 50-77 m3/tree/yr, got ${annualM3PerTree}`);
});

test('3. Winter vs summer seasonality (Mezaira’a Dec daily irrigation < 45% of Jun peak)', () => {
  const dec = FALLBACK_MONTHLY_ET0_LIWA.find((m) => m.month === '2025-12');
  const jun = FALLBACK_MONTHLY_ET0_LIWA.find((m) => m.month === '2026-06');
  const decDaily = computeDailyIrrigation({ et0Mm: dec.avgEt0Mm, rainMm: dec.avgRainMm, farm: DEFAULT_FARM });
  const junDaily = computeDailyIrrigation({ et0Mm: jun.avgEt0Mm, rainMm: jun.avgRainMm, farm: DEFAULT_FARM });

  const ratio = decDaily.grossLitersPerTree / junDaily.grossLitersPerTree;
  assert.ok(ratio < 0.45, `Expected Dec/Jun ratio < 0.45, got ${ratio}`);
});

test('4. Extreme South Liwa salinity (22 dS/m Shah) stays finite & safely capped at 0.30', () => {
  const khalas = getCultivarById('khalas');
  const lr = computeLeachingRequirement(22.0, khalas.thresholdEcE);
  assert.equal(lr.leachingFraction, 0.30);
  assert.equal(lr.salinityBand, 'critical');
  assert.equal(lr.capped, true);

  const schedule = buildWeeklySchedule(FALLBACK_FORECAST_LIWA, {
    ...DEFAULT_FARM,
    zoneId: 'shah',
    useZoneBaseline: false,
    waterEcDsM: 22.0
  });
  assert.ok(Number.isFinite(schedule.recommendedWeekM3));
  assert.ok(Number.isFinite(schedule.projectedYieldPct));
  for (const d of schedule.days) {
    assert.ok(Number.isFinite(d.pumpMinutes) && d.pumpMinutes >= 0);
  }
});

test('5. Heavy rain auto-skip (25 mm rain reduces daily irrigation & pump minutes to 0)', () => {
  const rainy = computeDailyIrrigation({ et0Mm: 3.5, rainMm: 25, farm: DEFAULT_FARM });
  assert.equal(rainy.grossLitersPerTree, 0);
  assert.equal(rainy.pumpMinutes, 0);
});

test('6. Input boundary clamping & 6400 ppm === 10 dS/m conversion', () => {
  assert.equal(ppmToDsM(6400), 10);
  assert.equal(dsMToPpm(10), 6400);

  const clamped = normalizeFarmInputs({
    zoneId: 'unknown_zone',
    useZoneBaseline: false,
    waterEcDsM: -5,
    palmCount: 999999,
    emitterFlowLph: NaN,
    currentPumpMinutes: 0
  });
  assert.equal(clamped.zoneId, 'mezairaa');
  assert.equal(clamped.waterEcDsM, 0.2);
  assert.equal(clamped.palmCount, 50000);
  assert.equal(clamped.emitterFlowLph, 120);
  assert.equal(clamped.currentPumpMinutes, 5);
});

test('7. Weekly salt-flush conservation & Day 7 flush flag when ECw > 6.5', () => {
  const unshiftedSum = FALLBACK_FORECAST_LIWA.reduce(
    (s, d) => s + computeDailyIrrigation({ et0Mm: d.et0Mm, rainMm: d.rainMm, farm: DEFAULT_FARM }).grossLitersPerTree,
    0
  );
  const schedule = buildWeeklySchedule(FALLBACK_FORECAST_LIWA, DEFAULT_FARM);
  const shiftedSum = schedule.days.reduce((s, d) => s + d.grossLitersPerTree, 0);

  const relDiff = Math.abs(shiftedSum - unshiftedSum) / unshiftedSum;
  assert.ok(relDiff < 0.015, `Expected weekly total conserved within 1.5%, got ${relDiff * 100}%`);
  assert.equal(schedule.days[6].isFlushDay, true);
});

test('8. 12-month backtest proof: savings (>40% at 180 min) & summer salt-risk detection (at 45 min)', () => {
  const overIrrigating = runAnnualBacktest(FALLBACK_MONTHLY_ET0_LIWA, {
    ...DEFAULT_FARM,
    currentPumpMinutes: 180
  });
  assert.ok(overIrrigating.annualSavedPct > 40, `Expected >40% saved, got ${overIrrigating.annualSavedPct}%`);

  const underIrrigating = runAnnualBacktest(FALLBACK_MONTHLY_ET0_LIWA, {
    ...DEFAULT_FARM,
    currentPumpMinutes: 45
  });
  assert.ok(
    underIrrigating.underIrrigatedMonths.length >= 4,
    `Expected >=4 under-irrigated summer months, got ${underIrrigating.underIrrigatedMonths.length}`
  );
});

test('9. Multilingual WhatsApp worker message formatter (ar, en, ur)', () => {
  const zone = getZoneById('mezairaa');
  const cultivar = getCultivarById('khalas');
  const schedule = buildWeeklySchedule(FALLBACK_FORECAST_LIWA, DEFAULT_FARM);

  for (const workerLang of ['ar', 'en', 'ur']) {
    const msg = formatWhatsAppWorkerMessage({ schedule, farm: DEFAULT_FARM, zone, cultivar, workerLang });
    assert.ok(msg.length > 80, `Message too short for ${workerLang}`);
    assert.ok(!msg.includes('undefined') && !msg.includes('NaN'), `Found invalid token in ${workerLang}`);
    const expectedZone = workerLang === 'ar' ? zone.nameAr : zone.nameEn;
    assert.ok(msg.includes(expectedZone), `Missing zone name in ${workerLang}`);
    assert.ok(msg.includes(String(schedule.days[6].pumpMinutes)), `Missing flush minutes in ${workerLang}`);
  }
});
