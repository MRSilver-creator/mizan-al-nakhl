export const PPM_PER_DSM = 640;

export const LIWA_ZONES = Object.freeze([
  Object.freeze({
    id: 'mezairaa',
    nameEn: "Mezaira'a (Central Liwa)",
    nameAr: 'مزيرعة (وسط ليوا)',
    lat: 23.1453,
    lon: 53.7981,
    defaultEcDsM: 10.0,
    noteEn: 'EAD Atlas baseline ~10 dS/m (6,400 ppm) brackish groundwater.',
    noteAr: 'خط أساس هيئة البيئة ~10 ديسيسيمنز/م (6,400 جزء بالمليون).'
  }),
  Object.freeze({
    id: 'madinat_zayed',
    nameEn: 'Madinat Zayed (North Liwa Fringe)',
    nameAr: 'مدينة زايد (شمال ليوا)',
    lat: 23.6522,
    lon: 53.7052,
    defaultEcDsM: 7.0,
    noteEn: 'EAD Atlas northern fringe ~7 dS/m (4,480 ppm) better-quality wells.',
    noteAr: 'الطرف الشمالي ~7 ديسيسيمنز/م (4,480 جزء بالمليون) مياه أقل ملوحة.'
  }),
  Object.freeze({
    id: 'arada',
    nameEn: 'Arada (West Liwa)',
    nameAr: 'عرادة (غرب ليوا)',
    lat: 22.9760,
    lon: 53.4420,
    defaultEcDsM: 14.0,
    noteEn: 'West Liwa aquifer ~14 dS/m (8,960 ppm); weekly salt flush required.',
    noteAr: 'غرب ليوا ~14 ديسيسيمنز/م (8,960 جزء بالمليون)؛ يتطلب غسيل أملاح أسبوعي.'
  }),
  Object.freeze({
    id: 'shah',
    nameEn: 'Shah (South Liwa Fringe)',
    nameAr: 'شاه (جنوب ليوا)',
    lat: 22.8450,
    lon: 53.9120,
    defaultEcDsM: 20.0,
    noteEn: 'EAD Atlas southern fringe ~20 dS/m (12,800 ppm) high-salinity zone.',
    noteAr: 'الطرف الجنوبي ~20 ديسيسيمنز/م (12,800 جزء بالمليون) ملوحة حرجة.'
  }),
  Object.freeze({
    id: 'ghayathi',
    nameEn: 'Ghayathi',
    nameAr: 'غياثي',
    lat: 23.8890,
    lon: 52.8100,
    defaultEcDsM: 9.0,
    noteEn: 'Ghayathi farms ~9 dS/m (5,760 ppm) brackish groundwater.',
    noteAr: 'مزارع غياثي ~9 ديسيسيمنز/م (5,760 جزء بالمليون).'
  })
]);

export const CULTIVARS = Object.freeze([
  Object.freeze({
    id: 'khalas',
    nameEn: 'Khalas',
    nameAr: 'خلاص',
    thresholdEcE: 4.0,
    slopePctPerDsM: 3.6,
    tolerance: 'moderate'
  }),
  Object.freeze({
    id: 'lulu',
    nameEn: 'Lulu',
    nameAr: 'لولو',
    thresholdEcE: 5.0,
    slopePctPerDsM: 3.0,
    tolerance: 'high'
  }),
  Object.freeze({
    id: 'barhi',
    nameEn: 'Barhi',
    nameAr: 'برحي',
    thresholdEcE: 4.8,
    slopePctPerDsM: 3.2,
    tolerance: 'high'
  }),
  Object.freeze({
    id: 'fard',
    nameEn: 'Fard',
    nameAr: 'فرض',
    thresholdEcE: 4.5,
    slopePctPerDsM: 3.4,
    tolerance: 'moderate-high'
  }),
  Object.freeze({
    id: 'shahlah',
    nameEn: 'Shahlah',
    nameAr: 'شهلة',
    thresholdEcE: 3.5,
    slopePctPerDsM: 4.2,
    tolerance: 'sensitive'
  })
]);

export const TREE_AGES = Object.freeze({
  young: Object.freeze({ id: 'young', canopyM2: 12, kc: 0.45 }),
  medium: Object.freeze({ id: 'medium', canopyM2: 24, kc: 0.50 }),
  mature: Object.freeze({ id: 'mature', canopyM2: 32, kc: 0.55 })
});

export const IRRIGATION_METHODS = Object.freeze({
  bubbler: Object.freeze({ id: 'bubbler', efficiency: 0.85, defaultFlowLph: 120 }),
  drip: Object.freeze({ id: 'drip', efficiency: 0.90, defaultFlowLph: 64 }),
  flood: Object.freeze({ id: 'flood', efficiency: 0.65, defaultFlowLph: 300 })
});

export const DEFAULT_FARM = Object.freeze({
  zoneId: 'mezairaa',
  ecUnit: 'dSm',
  waterEcDsM: 10.0,
  useZoneBaseline: true,
  palmCount: 100,
  treeAge: 'mature',
  cultivarId: 'khalas',
  irrigationType: 'bubbler',
  emitterFlowLph: 120,
  currentPumpMinutes: 180
});

// Verified Open-Meteo FAO-56 ET0 forecast for Mezaira'a (23.1453, 53.7981), Dec 13-19, 2026
export const FALLBACK_FORECAST_LIWA = Object.freeze([
  Object.freeze({ date: '2026-12-13', et0Mm: 3.67, tempMaxC: 26.0, rainMm: 0.0 }),
  Object.freeze({ date: '2026-12-14', et0Mm: 3.22, tempMaxC: 25.6, rainMm: 0.0 }),
  Object.freeze({ date: '2026-12-15', et0Mm: 3.56, tempMaxC: 26.7, rainMm: 0.0 }),
  Object.freeze({ date: '2026-12-16', et0Mm: 3.22, tempMaxC: 27.7, rainMm: 0.0 }),
  Object.freeze({ date: '2026-12-17', et0Mm: 4.13, tempMaxC: 29.4, rainMm: 0.0 }),
  Object.freeze({ date: '2026-12-18', et0Mm: 3.89, tempMaxC: 28.5, rainMm: 0.0 }),
  Object.freeze({ date: '2026-12-19', et0Mm: 3.78, tempMaxC: 24.0, rainMm: 0.6 })
]);

// Verified Open-Meteo Archive 12-month ET0 for Mezaira'a (2025-12 to 2026-11, annual total 2,532.4 mm)
export const FALLBACK_MONTHLY_ET0_LIWA = Object.freeze([
  Object.freeze({ month: '2025-12', labelEn: 'Dec', labelAr: 'ديسمبر', days: 31, avgEt0Mm: 3.72, avgRainMm: 0.05 }),
  Object.freeze({ month: '2026-01', labelEn: 'Jan', labelAr: 'يناير', days: 31, avgEt0Mm: 3.64, avgRainMm: 0.1 }),
  Object.freeze({ month: '2026-02', labelEn: 'Feb', labelAr: 'فبراير', days: 28, avgEt0Mm: 4.98, avgRainMm: 0.1 }),
  Object.freeze({ month: '2026-03', labelEn: 'Mar', labelAr: 'مارس', days: 31, avgEt0Mm: 5.96, avgRainMm: 0.1 }),
  Object.freeze({ month: '2026-04', labelEn: 'Apr', labelAr: 'أبريل', days: 30, avgEt0Mm: 7.56, avgRainMm: 0.05 }),
  Object.freeze({ month: '2026-05', labelEn: 'May', labelAr: 'مايو', days: 31, avgEt0Mm: 9.67, avgRainMm: 0 }),
  Object.freeze({ month: '2026-06', labelEn: 'Jun', labelAr: 'يونيو', days: 30, avgEt0Mm: 10.40, avgRainMm: 0 }),
  Object.freeze({ month: '2026-07', labelEn: 'Jul', labelAr: 'يوليو', days: 31, avgEt0Mm: 9.64, avgRainMm: 0 }),
  Object.freeze({ month: '2026-08', labelEn: 'Aug', labelAr: 'أغسطس', days: 31, avgEt0Mm: 8.69, avgRainMm: 0 }),
  Object.freeze({ month: '2026-09', labelEn: 'Sep', labelAr: 'سبتمبر', days: 30, avgEt0Mm: 7.95, avgRainMm: 0 }),
  Object.freeze({ month: '2026-10', labelEn: 'Oct', labelAr: 'أكتوبر', days: 31, avgEt0Mm: 6.25, avgRainMm: 0 }),
  Object.freeze({ month: '2026-11', labelEn: 'Nov', labelAr: 'نوفمبر', days: 30, avgEt0Mm: 4.70, avgRainMm: 0 })
]);

export function getZoneById(zoneId) {
  return LIWA_ZONES.find((z) => z.id === zoneId) || LIWA_ZONES[0];
}

export function getCultivarById(cultivarId) {
  return CULTIVARS.find((c) => c.id === cultivarId) || CULTIVARS[0];
}
