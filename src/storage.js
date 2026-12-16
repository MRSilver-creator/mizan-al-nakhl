import { DEFAULT_FARM } from './data.js';
import { clamp, normalizeFarmInputs } from './hydrology.js';

const KEYS = {
  farm: 'mizan_farm_v1',
  logs: 'mizan_logs_v1',
  pilotReports: 'mizan_pilot_reports_v1',
  lang: 'mizan_lang_v1',
  workerLang: 'mizan_worker_lang_v1'
};

function safeReadJson(key, fallback) {
  try {
    if (typeof localStorage === 'undefined') return fallback;
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function safeWriteJson(key, value) {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota / private mode failures
  }
}

export function loadUiLang() {
  try {
    if (typeof localStorage === 'undefined') return 'en';
    const v = localStorage.getItem(KEYS.lang);
    return v === 'ar' ? 'ar' : 'en';
  } catch {
    return 'en';
  }
}

export function saveUiLang(lang) {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(KEYS.lang, lang === 'ar' ? 'ar' : 'en');
  } catch {
    // Ignore
  }
}

export function loadWorkerLang() {
  try {
    if (typeof localStorage === 'undefined') return 'ar';
    const v = localStorage.getItem(KEYS.workerLang);
    return v === 'en' || v === 'ur' ? v : 'ar';
  } catch {
    return 'ar';
  }
}

export function saveWorkerLang(lang) {
  try {
    if (typeof localStorage === 'undefined') return;
    const clean = lang === 'en' || lang === 'ur' ? lang : 'ar';
    localStorage.setItem(KEYS.workerLang, clean);
  } catch {
    // Ignore
  }
}

export function loadFarmProfile() {
  const saved = safeReadJson(KEYS.farm, null);
  return normalizeFarmInputs(saved || DEFAULT_FARM);
}

export function saveFarmProfile(farm) {
  const normalized = normalizeFarmInputs(farm);
  safeWriteJson(KEYS.farm, normalized);
  return normalized;
}

export function loadFieldLogs() {
  const list = safeReadJson(KEYS.logs, []);
  return Array.isArray(list) ? list : [];
}

export function appendFieldLog({ date, ecDsM, pumpMinutes, note = '' }) {
  const logs = loadFieldLogs();
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    date: typeof date === 'string' && date ? date : new Date().toISOString().slice(0, 10),
    ecDsM: Math.round(clamp(ecDsM, 0.2, 30.0, 10.0) * 100) / 100,
    pumpMinutes: Math.round(clamp(pumpMinutes, 0, 1440, 0)),
    note: String(note || '').trim().slice(0, 140)
  };
  const next = [entry, ...logs].slice(0, 100);
  safeWriteJson(KEYS.logs, next);
  return next;
}

export function deleteFieldLog(id) {
  const logs = loadFieldLogs().filter((item) => item.id !== id);
  safeWriteJson(KEYS.logs, logs);
  return logs;
}

export function detectEcRiseAlert(logs, baselineEcDsM) {
  if (!Array.isArray(logs) || logs.length === 0 || !Number.isFinite(baselineEcDsM) || baselineEcDsM <= 0) {
    return { triggered: false, pctChange: 0, latestEcDsM: null };
  }
  const latestEcDsM = Number(logs[0].ecDsM);
  const pctChange = ((latestEcDsM - baselineEcDsM) / baselineEcDsM) * 100;
  return {
    triggered: pctChange >= 15,
    pctChange: Math.round(pctChange),
    latestEcDsM
  };
}

function escapeCsvCell(value) {
  const str = String(value ?? '');
  const formulaSafe = /^[=+\-@]/.test(str) ? `'${str}` : str;
  if (/[",\n\r]/.test(formulaSafe)) {
    return `"${formulaSafe.replaceAll('"', '""')}"`;
  }
  return formulaSafe;
}

export function exportLogsCsv(logs) {
  const header = ['Date', 'Well_EC_dSm', 'Actual_Pump_Minutes', 'Note'].join(',');
  const rows = (Array.isArray(logs) ? logs : []).map((l) =>
    [escapeCsvCell(l.date), escapeCsvCell(l.ecDsM), escapeCsvCell(l.pumpMinutes), escapeCsvCell(l.note)].join(',')
  );
  return [header, ...rows].join('\n');
}

export function loadPilotReports() {
  const list = safeReadJson(KEYS.pilotReports, []);
  return Array.isArray(list) ? list : [];
}

export function savePilotReport(report) {
  const list = loadPilotReports();
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
    testerName: String(report?.testerName || 'Anonymous Tester').trim().slice(0, 80),
    role: String(report?.role || 'Al Dhafra Resident').trim().slice(0, 80),
    clarityScore: Math.round(clamp(report?.clarityScore, 1, 5, 5)),
    wouldShare: String(report?.wouldShare || 'Yes').trim().slice(0, 40),
    quote: String(report?.quote || '').trim().slice(0, 500),
    snapshot: report?.snapshot || {}
  };
  const next = [entry, ...list].slice(0, 25);
  safeWriteJson(KEYS.pilotReports, next);
  return { entry, list: next };
}

export function formatPilotReportMarkdown(report) {
  const s = report?.snapshot || {};
  return [
    `# Mizan Al-Nakhl — Pilot User Test Proof`,
    ``,
    `- **Timestamp**: ${report?.timestamp || new Date().toISOString()}`,
    `- **Tester**: ${report?.testerName || 'Tester'} (${report?.role || 'Resident'})`,
    `- **Zone & Farm**: ${s.zoneName || 'Mezaira’a'} · ${s.palmCount || 100} ${s.cultivarName || 'Khalas'} palms · ${s.waterEcDsM || 10} dS/m`,
    `- **Today's Target vs. Fixed**: ${s.todayMinutes ?? '-'} min/day vs. ${s.currentPumpMinutes ?? '-'} min/day`,
    `- **Projected Annual Groundwater Saved**: ${s.annualSavedM3 ?? '-'} m³ (${s.annualSavedPct ?? '-'}%)`,
    `- **Clarity Rating**: ${report?.clarityScore || 5}/5`,
    `- **Would Use/Share WhatsApp Card**: ${report?.wouldShare || 'Yes'}`,
    `- **Tester Feedback**: "${report?.quote || 'No additional comment'}"`
  ].join('\n');
}
