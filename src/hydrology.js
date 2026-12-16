import {
  DEFAULT_FARM,
  IRRIGATION_METHODS,
  PPM_PER_DSM,
  TREE_AGES,
  getCultivarById,
  getZoneById
} from './data.js';

const FAO_CONCENTRATION_TABLE = [
  [0.05, 3.2],
  [0.10, 2.1],
  [0.15, 1.5],
  [0.20, 1.3],
  [0.25, 1.15],
  [0.30, 1.0]
];

export function clamp(value, min, max, fallback = min) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, num));
}

export function ppmToDsM(ppm) {
  const clean = clamp(ppm, 0, 30 * PPM_PER_DSM, DEFAULT_FARM.waterEcDsM * PPM_PER_DSM);
  return Math.round((clean / PPM_PER_DSM) * 100) / 100;
}

export function dsMToPpm(dsm) {
  const clean = clamp(dsm, 0, 30, DEFAULT_FARM.waterEcDsM);
  return Math.round(clean * PPM_PER_DSM);
}

export function normalizeFarmInputs(raw = {}) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const zone = getZoneById(src.zoneId);
  const cultivar = getCultivarById(src.cultivarId);
  const age = TREE_AGES[src.treeAge] || TREE_AGES[DEFAULT_FARM.treeAge];
  const method = IRRIGATION_METHODS[src.irrigationType] || IRRIGATION_METHODS[DEFAULT_FARM.irrigationType];
  const ecUnit = src.ecUnit === 'ppm' ? 'ppm' : 'dSm';
  const useZoneBaseline = Boolean(src.useZoneBaseline);

  const waterEcDsM = useZoneBaseline
    ? zone.defaultEcDsM
    : clamp(src.waterEcDsM, 0.2, 30.0, zone.defaultEcDsM);

  const palmCount = Math.round(clamp(src.palmCount, 1, 50000, DEFAULT_FARM.palmCount));
  const emitterFlowLph = clamp(src.emitterFlowLph, 10, 2000, method.defaultFlowLph);
  const currentPumpMinutes = Math.round(clamp(src.currentPumpMinutes, 5, 1440, DEFAULT_FARM.currentPumpMinutes));
  const currentDailyLitersPerTree = (currentPumpMinutes * emitterFlowLph) / 60;

  return {
    zoneId: zone.id,
    ecUnit,
    waterEcDsM,
    useZoneBaseline,
    palmCount,
    treeAge: age.id,
    cultivarId: cultivar.id,
    irrigationType: method.id,
    emitterFlowLph,
    currentPumpMinutes,
    currentDailyLitersPerTree
  };
}

/**
 * ICBA UAE salinity stress adjustment (Ks): higher brackish salinity lowers
 * stomatal conductance and date-palm daily transpiration.
 */
export function salinityTranspirationFactor(waterEcDsM) {
  const ec = clamp(waterEcDsM, 0.2, 30.0, DEFAULT_FARM.waterEcDsM);
  if (ec <= 5.0) return 1.0;
  return Math.max(0.55, 1.0 - 0.038 * (ec - 5.0));
}

/**
 * FAO-29 leaching requirement LR = ECw / (5 * ECe - ECw), capped to [0.05..0.30]
 * operational biosaline limits so extreme South Liwa wells remain finite and practical.
 */
export function computeLeachingRequirement(waterEcDsM, thresholdEcE = 4.0) {
  const ecw = clamp(waterEcDsM, 0.2, 30.0, DEFAULT_FARM.waterEcDsM);
  const ece = clamp(thresholdEcE, 1.0, 15.0, 4.0);
  const denom = 5 * ece - ecw;
  const rawLr = denom > 0 ? ecw / denom : Infinity;
  const minLf = ecw <= 2.0 ? 0.05 : 0.10;
  const leachingFraction = Math.min(0.30, Math.max(minLf, rawLr));
  const salinityBand = ecw <= 6.5 ? 'optimal' : ecw <= 12.0 ? 'elevated' : 'critical';

  return {
    leachingFraction,
    rawLr,
    salinityBand,
    capped: rawLr > 0.30
  };
}

/**
 * Piecewise linear interpolation of FAO-29 Table 3 root-zone concentration factor (ECe / ECw).
 */
export function faoConcentrationFactor(lf) {
  const x = clamp(lf, 0.05, 0.30, 0.20);
  for (let i = 0; i < FAO_CONCENTRATION_TABLE.length - 1; i += 1) {
    const [x0, y0] = FAO_CONCENTRATION_TABLE[i];
    const [x1, y1] = FAO_CONCENTRATION_TABLE[i + 1];
    if (x >= x0 && x <= x1) {
      const ratio = (x - x0) / (x1 - x0);
      return y0 + ratio * (y1 - y0);
    }
  }
  return 1.0;
}

/**
 * Maas-Hoffman / FAO-29 crop yield response to soil extract salinity ECe.
 */
export function estimateYieldPercent(ecE, cultivar) {
  const c = cultivar && typeof cultivar.thresholdEcE === 'number' ? cultivar : getCultivarById();
  const cleanEcE = clamp(ecE, 0, 40, c.thresholdEcE);
  if (cleanEcE <= c.thresholdEcE) return 100;
  const yieldPct = 100 - c.slopePctPerDsM * (cleanEcE - c.thresholdEcE);
  return Math.max(0, Math.min(100, yieldPct));
}

function litersToPumpMinutes(liters, emitterFlowLph) {
  if (liters <= 0) return 0;
  return Math.max(1, Math.round((liters / emitterFlowLph) * 60));
}

export function computeDailyIrrigation({ et0Mm, rainMm = 0, farm }) {
  const f = normalizeFarmInputs(farm);
  const age = TREE_AGES[f.treeAge];
  const cultivar = getCultivarById(f.cultivarId);
  const method = IRRIGATION_METHODS[f.irrigationType];

  const cleanEt0 = clamp(et0Mm, 0, 25, 0);
  const cleanRain = clamp(rainMm, 0, 300, 0);
  const effectiveRainMm = cleanRain > 2 ? cleanRain * 0.75 : 0;
  const ks = salinityTranspirationFactor(f.waterEcDsM);
  const rawEtMm = Math.max(0, cleanEt0 * age.kc * ks - effectiveRainMm);
  const etcLitersPerTree = rawEtMm * age.canopyM2;

  const leaching = computeLeachingRequirement(f.waterEcDsM, cultivar.thresholdEcE);
  const grossLitersPerTree = etcLitersPerTree === 0
    ? 0
    : etcLitersPerTree / ((1 - leaching.leachingFraction) * method.efficiency);

  const pumpMinutes = litersToPumpMinutes(grossLitersPerTree, f.emitterFlowLph);
  const deltaLitersPerTree = f.currentDailyLitersPerTree - grossLitersPerTree;

  return {
    etcLitersPerTree,
    grossLitersPerTree,
    pumpMinutes,
    effectiveRainMm,
    ks,
    leachingFraction: leaching.leachingFraction,
    salinityBand: leaching.salinityBand,
    deltaLitersPerTree
  };
}

export function buildWeeklySchedule(dailyForecast, rawFarm) {
  const f = normalizeFarmInputs(rawFarm);
  const cultivar = getCultivarById(f.cultivarId);
  const leaching = computeLeachingRequirement(f.waterEcDsM, cultivar.thresholdEcE);
  const safeDays = Array.isArray(dailyForecast) ? dailyForecast.slice(0, 7) : [];

  const days = safeDays.map((entry, idx) => {
    const et0Mm = clamp(entry?.et0Mm, 0, 25, 0);
    const rainMm = clamp(entry?.rainMm, 0, 300, 0);
    const tempMaxC = clamp(entry?.tempMaxC, -5, 60, 28);
    const calc = computeDailyIrrigation({ et0Mm, rainMm, farm: f });
    return {
      index: idx,
      date: typeof entry?.date === 'string' ? entry.date : `Day ${idx + 1}`,
      et0Mm,
      rainMm,
      tempMaxC,
      ...calc,
      isFlushDay: false,
      isRainSkip: calc.grossLitersPerTree === 0
    };
  });

  // Shift a +20% salt-flush pulse onto the last active irrigation day when ECw > 6.5 dS/m,
  // conserving the total weekly water volume across the other active days.
  if (f.waterEcDsM > 6.5 && days.length > 1) {
    const activeIndices = days.reduce((acc, d, idx) => {
      if (d.grossLitersPerTree > 0) acc.push(idx);
      return acc;
    }, []);

    if (activeIndices.length > 1) {
      const flushIdx = activeIndices[activeIndices.length - 1];
      const otherIndices = activeIndices.slice(0, -1);
      const otherTotal = otherIndices.reduce((sum, idx) => sum + days[idx].grossLitersPerTree, 0);
      const flushBase = days[flushIdx].grossLitersPerTree;
      const pulse = flushBase * 0.20;

      if (otherTotal > pulse) {
        const trimScale = (otherTotal - pulse) / otherTotal;
        for (const idx of otherIndices) {
          days[idx].grossLitersPerTree *= trimScale;
          days[idx].pumpMinutes = litersToPumpMinutes(days[idx].grossLitersPerTree, f.emitterFlowLph);
          days[idx].deltaLitersPerTree = f.currentDailyLitersPerTree - days[idx].grossLitersPerTree;
        }
        days[flushIdx].grossLitersPerTree = flushBase + pulse;
        days[flushIdx].pumpMinutes = litersToPumpMinutes(days[flushIdx].grossLitersPerTree, f.emitterFlowLph);
        days[flushIdx].deltaLitersPerTree = f.currentDailyLitersPerTree - days[flushIdx].grossLitersPerTree;
        days[flushIdx].isFlushDay = true;
      }
    }
  }

  const totalRecommendedLitersPerTree = days.reduce((s, d) => s + d.grossLitersPerTree, 0);
  const totalCurrentLitersPerTree = f.currentDailyLitersPerTree * days.length;
  const recommendedWeekM3 = (totalRecommendedLitersPerTree * f.palmCount) / 1000;
  const currentWeekM3 = (totalCurrentLitersPerTree * f.palmCount) / 1000;
  const savedWeekM3 = currentWeekM3 - recommendedWeekM3;
  const savedWeekPct = currentWeekM3 > 0 ? (savedWeekM3 / currentWeekM3) * 100 : 0;

  const recommendedEcE = f.waterEcDsM * faoConcentrationFactor(leaching.leachingFraction);
  const projectedYieldPct = Math.round(estimateYieldPercent(recommendedEcE, cultivar));

  return {
    farm: f,
    days,
    leaching,
    recommendedEcE,
    projectedYieldPct,
    recommendedWeekM3,
    currentWeekM3,
    savedWeekM3,
    savedWeekPct
  };
}

export function runAnnualBacktest(monthlySeries, rawFarm) {
  const f = normalizeFarmInputs(rawFarm);
  const series = Array.isArray(monthlySeries) ? monthlySeries : [];

  let totalDays = 0;
  let annualRecommendedLitersPerTree = 0;
  let annualCurrentM3 = 0;
  let annualRecommendedM3 = 0;
  const underIrrigatedMonths = [];
  let minDailyLiters = Infinity;
  let maxDailyLiters = 0;

  const months = series.map((m) => {
    const days = Math.round(clamp(m?.days, 1, 31, 30));
    const avgEt0Mm = clamp(m?.avgEt0Mm, 0, 25, 0);
    const avgRainMm = clamp(m?.avgRainMm, 0, 300, 0);
    const calc = computeDailyIrrigation({ et0Mm: avgEt0Mm, rainMm: avgRainMm, farm: f });

    const recommendedDailyLitersPerTree = calc.grossLitersPerTree;
    const recommendedMonthM3 = (recommendedDailyLitersPerTree * days * f.palmCount) / 1000;
    const currentMonthM3 = (f.currentDailyLitersPerTree * days * f.palmCount) / 1000;
    const savedMonthM3 = currentMonthM3 - recommendedMonthM3;
    const underIrrigatedSaltRisk = recommendedDailyLitersPerTree > 0
      && f.currentDailyLitersPerTree < recommendedDailyLitersPerTree * 0.85;

    if (underIrrigatedSaltRisk) {
      underIrrigatedMonths.push(m.month || m.labelEn || '');
    }

    if (recommendedDailyLitersPerTree < minDailyLiters) minDailyLiters = recommendedDailyLitersPerTree;
    if (recommendedDailyLitersPerTree > maxDailyLiters) maxDailyLiters = recommendedDailyLitersPerTree;

    totalDays += days;
    annualRecommendedLitersPerTree += recommendedDailyLitersPerTree * days;
    annualCurrentM3 += currentMonthM3;
    annualRecommendedM3 += recommendedMonthM3;

    return {
      month: m.month || '',
      labelEn: m.labelEn || m.month || '',
      labelAr: m.labelAr || m.labelEn || m.month || '',
      days,
      avgEt0Mm,
      recommendedDailyLitersPerTree,
      recommendedPumpMinutes: calc.pumpMinutes,
      recommendedMonthM3,
      currentMonthM3,
      savedMonthM3,
      underIrrigatedSaltRisk
    };
  });

  const annualSavedM3 = annualCurrentM3 - annualRecommendedM3;
  const annualSavedPct = annualCurrentM3 > 0 ? (annualSavedM3 / annualCurrentM3) * 100 : 0;
  const annualAvgLitersPerTree = totalDays > 0 ? annualRecommendedLitersPerTree / totalDays : 0;
  const peakToLowRatio = minDailyLiters > 0 && Number.isFinite(minDailyLiters)
    ? maxDailyLiters / minDailyLiters
    : 1;

  return {
    farm: f,
    months,
    totalDays,
    annualCurrentM3,
    annualRecommendedM3,
    annualSavedM3,
    annualSavedPct,
    annualAvgLitersPerTree,
    underIrrigatedMonths,
    peakToLowRatio
  };
}
