import { FALLBACK_FORECAST_LIWA, FALLBACK_MONTHLY_ET0_LIWA } from './data.js';

const FORECAST_TTL_MS = 6 * 60 * 60 * 1000;
const ARCHIVE_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const FETCH_TIMEOUT_MS = 6000;

const EN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const AR_MONTHS = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
];

function readCache(key, ttlMs) {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.savedAt !== 'number' || !parsed.data) return null;
    if (Date.now() - parsed.savedAt > ttlMs) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(key, data) {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(key, JSON.stringify({ savedAt: Date.now(), data }));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

async function fetchJsonWithTimeout(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function parseForecastPayload(json) {
  const d = json?.daily;
  if (!d || !Array.isArray(d.time) || !Array.isArray(d.et0_fao_evapotranspiration) || d.time.length === 0) {
    return null;
  }
  return d.time.slice(0, 7).map((date, i) => ({
    date,
    et0Mm: Number(d.et0_fao_evapotranspiration[i]) || 0,
    tempMaxC: Number(d.temperature_2m_max?.[i]) || 28,
    rainMm: Number(d.precipitation_sum?.[i]) || 0
  }));
}

const CACHE_VERSION = 'v3';

function parseArchivePayloadToMonthly(json) {
  const d = json?.daily;
  if (!d || !Array.isArray(d.time) || !Array.isArray(d.et0_fao_evapotranspiration) || d.time.length < 200) {
    return null;
  }
  const buckets = new Map();
  for (let i = 0; i < d.time.length; i += 1) {
    const dateStr = d.time[i];
    const et0 = d.et0_fao_evapotranspiration[i];
    if (typeof dateStr !== 'string' || et0 === null || et0 === undefined) continue;
    const ym = dateStr.slice(0, 7);
    if (!buckets.has(ym)) buckets.set(ym, { et0Sum: 0, effRainSum: 0, days: 0 });
    const b = buckets.get(ym);
    const dayEt0 = Number(et0) || 0;
    const dayRain = Number(d.precipitation_sum?.[i]) || 0;
    // Effective rain only counts on actual storm days (>2 mm) and cannot exceed ~40% of daily ET0
    // so averaging a single cloudburst across a month never zeroes out the whole month's irrigation.
    const dayEffRain = dayRain > 2 ? Math.min(dayEt0 * 0.4, dayRain * 0.75) : 0;
    b.et0Sum += dayEt0;
    b.effRainSum += dayEffRain;
    b.days += 1;
  }

  const keys = Array.from(buckets.keys())
    .filter((ym) => buckets.get(ym).days >= 25)
    .sort()
    .slice(-12);
  if (keys.length < 12) return null;

  return keys.map((ym) => {
    const b = buckets.get(ym);
    const monthIndex = Math.max(0, Math.min(11, Number(ym.slice(5, 7)) - 1));
    return {
      month: ym,
      labelEn: EN_MONTHS[monthIndex],
      labelAr: AR_MONTHS[monthIndex],
      days: b.days,
      avgEt0Mm: Math.round((b.et0Sum / b.days) * 100) / 100,
      avgRainMm: Math.round((b.effRainSum / b.days) * 100) / 100
    };
  });
}

function formatUtcDate(date) {
  return date.toISOString().slice(0, 10);
}

export async function fetchLiwaForecast(zone) {
  const cacheKey = `mizan_forecast_v1_${zone.id}`;
  const cached = readCache(cacheKey, FORECAST_TTL_MS);
  if (cached) {
    return { days: cached.data, source: 'cache', fetchedAt: cached.savedAt };
  }

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${zone.lat}&longitude=${zone.lon}` +
    '&daily=et0_fao_evapotranspiration,temperature_2m_max,precipitation_sum&timezone=Asia%2FDubai&forecast_days=7';

  try {
    const json = await fetchJsonWithTimeout(url);
    const days = parseForecastPayload(json);
    if (!days) throw new Error('Invalid forecast payload');
    writeCache(cacheKey, days);
    return { days, source: 'live', fetchedAt: Date.now() };
  } catch {
    return { days: FALLBACK_FORECAST_LIWA, source: 'fallback', fetchedAt: null };
  }
}

export async function fetchLiwaAnnualArchive(zone) {
  const cacheKey = `mizan_archive_${CACHE_VERSION}_${zone.id}`;
  const cached = readCache(cacheKey, ARCHIVE_TTL_MS);
  if (cached) {
    return { months: cached.data, source: 'cache', fetchedAt: cached.savedAt };
  }

  // Pull 395 days so we always have 12 complete (>=25-day) calendar months despite archive lag.
  const end = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const start = new Date(end.getTime() - 395 * 24 * 60 * 60 * 1000);
  const url = `https://archive-api.open-meteo.com/v1/archive?latitude=${zone.lat}&longitude=${zone.lon}` +
    `&start_date=${formatUtcDate(start)}&end_date=${formatUtcDate(end)}` +
    '&daily=et0_fao_evapotranspiration,precipitation_sum&timezone=Asia%2FDubai';

  try {
    const json = await fetchJsonWithTimeout(url);
    const months = parseArchivePayloadToMonthly(json);
    if (!months) throw new Error('Invalid archive payload');
    writeCache(cacheKey, months);
    return { months, source: 'live', fetchedAt: Date.now() };
  } catch {
    return { months: FALLBACK_MONTHLY_ET0_LIWA, source: 'fallback', fetchedAt: null };
  }
}
