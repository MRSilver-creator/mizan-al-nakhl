import {
  CULTIVARS,
  FALLBACK_FORECAST_LIWA,
  FALLBACK_MONTHLY_ET0_LIWA,
  IRRIGATION_METHODS,
  LIWA_ZONES,
  getCultivarById,
  getZoneById
} from './data.js';
import {
  buildWeeklySchedule,
  dsMToPpm,
  ppmToDsM,
  runAnnualBacktest
} from './hydrology.js';
import { buildWhatsAppUrl, formatWhatsAppWorkerMessage, t } from './i18n.js';
import {
  appendFieldLog,
  deleteFieldLog,
  detectEcRiseAlert,
  exportLogsCsv,
  formatPilotReportMarkdown,
  loadFarmProfile,
  loadFieldLogs,
  loadPilotReports,
  loadUiLang,
  loadWorkerLang,
  saveFarmProfile,
  savePilotReport,
  saveUiLang,
  saveWorkerLang
} from './storage.js';
import { fetchLiwaAnnualArchive, fetchLiwaForecast } from './weather.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

const isCompactViewport = () => typeof window !== 'undefined' && window.innerWidth < 1080;

const state = {
  lang: loadUiLang(),
  workerLang: loadWorkerLang(),
  farm: loadFarmProfile(),
  forecast: FALLBACK_FORECAST_LIWA,
  forecastSource: 'fallback',
  archive: FALLBACK_MONTHLY_ET0_LIWA,
  archiveSource: 'fallback',
  logs: loadFieldLogs(),
  pilotReports: loadPilotReports(),
  activeTab: 'backtest',
  setupExpanded: !isCompactViewport(),
  latestSchedule: null,
  latestBacktest: null
};

const el = {
  html: document.documentElement,
  weatherStatus: document.getElementById('weather-status'),
  weatherStatusText: document.getElementById('weather-status-text'),
  langToggleBtn: document.getElementById('lang-toggle-btn'),
  pilotJumpBtn: document.getElementById('pilot-jump-btn'),
  workspaceLayout: document.getElementById('workspace-layout'),
  farmSummaryText: document.getElementById('farm-summary-text'),
  toggleSetupBtn: document.getElementById('toggle-setup-btn'),
  toggleSetupLabel: document.getElementById('toggle-setup-label'),
  zoneSelect: document.getElementById('zone-select'),
  zoneNote: document.getElementById('zone-note'),
  ecInput: document.getElementById('ec-input'),
  ecEquiv: document.getElementById('ec-equiv'),
  useBaselineBtn: document.getElementById('use-baseline-btn'),
  palmCountInput: document.getElementById('palm-count-input'),
  treeAgeSelect: document.getElementById('tree-age-select'),
  cultivarSelect: document.getElementById('cultivar-select'),
  irrigationSelect: document.getElementById('irrigation-select'),
  flowInput: document.getElementById('flow-input'),
  currentPumpInput: document.getElementById('current-pump-input'),
  currentEquiv: document.getElementById('current-equiv'),
  kpiTodayValue: document.getElementById('kpi-today-value'),
  kpiTodaySub: document.getElementById('kpi-today-sub'),
  kpiSavedValue: document.getElementById('kpi-saved-value'),
  kpiSavedSub: document.getElementById('kpi-saved-sub'),
  kpiYieldValue: document.getElementById('kpi-yield-value'),
  kpiYieldSub: document.getElementById('kpi-yield-sub'),
  advisoryBanner: document.getElementById('advisory-banner'),
  advisoryText: document.getElementById('advisory-text'),
  scheduleTbody: document.getElementById('schedule-tbody'),
  whatsappPreview: document.getElementById('whatsapp-preview'),
  whatsappSendLink: document.getElementById('whatsapp-send-link'),
  whatsappCopyBtn: document.getElementById('whatsapp-copy-btn'),
  evidenceSection: document.getElementById('evidence-section'),
  tabButtons: Array.from(document.querySelectorAll('.tab-btn')),
  panelBacktest: document.getElementById('panel-backtest'),
  panelLog: document.getElementById('panel-log'),
  panelPilot: document.getElementById('panel-pilot'),
  backtestSubtitle: document.getElementById('backtest-subtitle'),
  btSavedM3: document.getElementById('bt-saved-m3'),
  btDynamicM3: document.getElementById('bt-dynamic-m3'),
  btAvgDaily: document.getElementById('bt-avg-daily'),
  btRiskMonths: document.getElementById('bt-risk-months'),
  backtestChartWrap: document.getElementById('backtest-chart-wrap'),
  logSpikeAlert: document.getElementById('log-spike-alert'),
  logSpikeText: document.getElementById('log-spike-text'),
  logForm: document.getElementById('log-form'),
  logDate: document.getElementById('log-date'),
  logEc: document.getElementById('log-ec'),
  logPump: document.getElementById('log-pump'),
  logNote: document.getElementById('log-note'),
  logTbody: document.getElementById('log-tbody'),
  logEmptyMsg: document.getElementById('log-empty-msg'),
  exportCsvBtn: document.getElementById('export-csv-btn'),
  pilotForm: document.getElementById('pilot-form'),
  pilotName: document.getElementById('pilot-name'),
  pilotRole: document.getElementById('pilot-role'),
  pilotClarity: document.getElementById('pilot-clarity'),
  pilotShare: document.getElementById('pilot-share'),
  pilotQuote: document.getElementById('pilot-quote'),
  pilotMdPreview: document.getElementById('pilot-md-preview'),
  pilotCopyBtn: document.getElementById('pilot-copy-btn'),
  pilotDownloadBtn: document.getElementById('pilot-download-btn'),
  pilotWaLink: document.getElementById('pilot-wa-link'),
  pilotSavedTitle: document.getElementById('pilot-saved-title'),
  pilotSavedList: document.getElementById('pilot-saved-list'),
  pilotEmptyMsg: document.getElementById('pilot-empty-msg')
};

function createSvgElement(tag, attrs = {}, text = '') {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  if (text) node.textContent = text;
  return node;
}

function populateSelectOptions() {
  const zoneVal = state.farm.zoneId;
  el.zoneSelect.replaceChildren();
  for (const z of LIWA_ZONES) {
    const opt = document.createElement('option');
    opt.value = z.id;
    opt.textContent = state.lang === 'ar' ? z.nameAr : z.nameEn;
    el.zoneSelect.appendChild(opt);
  }
  el.zoneSelect.value = zoneVal;

  const cultVal = state.farm.cultivarId;
  el.cultivarSelect.replaceChildren();
  for (const c of CULTIVARS) {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = state.lang === 'ar' ? c.nameAr : c.nameEn;
    el.cultivarSelect.appendChild(opt);
  }
  el.cultivarSelect.value = cultVal;
}

function syncRailVisibility() {
  el.workspaceLayout.classList.toggle('rail-collapsed', !state.setupExpanded);
  el.workspaceLayout.closest('.shell')?.classList.toggle('rail-collapsed', !state.setupExpanded);
  el.toggleSetupBtn.setAttribute('aria-expanded', String(state.setupExpanded));
  el.toggleSetupLabel.textContent = t(state.lang, state.setupExpanded ? 'hideFarmBtn' : 'editFarmBtn');
}

function applyTranslations() {
  const isAr = state.lang === 'ar';
  el.html.lang = isAr ? 'ar' : 'en';
  el.html.dir = isAr ? 'rtl' : 'ltr';

  for (const node of document.querySelectorAll('[data-i18n]')) {
    node.textContent = t(state.lang, node.dataset.i18n);
  }
  for (const node of document.querySelectorAll('[data-i18n-placeholder]')) {
    node.placeholder = t(state.lang, node.dataset.i18nPlaceholder);
  }
  populateSelectOptions();
  syncRailVisibility();
}

function syncFormValues() {
  const f = state.farm;
  el.zoneSelect.value = f.zoneId;
  el.treeAgeSelect.value = f.treeAge;
  el.cultivarSelect.value = f.cultivarId;
  el.irrigationSelect.value = f.irrigationType;
  el.palmCountInput.value = String(f.palmCount);
  el.flowInput.value = String(f.emitterFlowLph);
  el.currentPumpInput.value = String(f.currentPumpMinutes);

  if (f.ecUnit === 'ppm') {
    el.ecInput.step = '50';
    el.ecInput.min = '128';
    el.ecInput.max = '19200';
    el.ecInput.value = String(dsMToPpm(f.waterEcDsM));
    el.ecEquiv.textContent = t(state.lang, 'ecEquivDsm', { val: f.waterEcDsM.toFixed(1) });
  } else {
    el.ecInput.step = '0.1';
    el.ecInput.min = '0.2';
    el.ecInput.max = '30';
    el.ecInput.value = f.waterEcDsM.toFixed(1);
    el.ecEquiv.textContent = t(state.lang, 'ecEquivPpm', { val: dsMToPpm(f.waterEcDsM).toLocaleString() });
  }

  for (const btn of document.querySelectorAll('[data-ec-unit]')) {
    btn.classList.toggle('active', btn.dataset.ecUnit === f.ecUnit);
  }
  for (const btn of document.querySelectorAll('[data-worker-lang]')) {
    btn.classList.toggle('active', btn.dataset.workerLang === state.workerLang);
  }

  const zone = getZoneById(f.zoneId);
  const cultivar = getCultivarById(f.cultivarId);
  const zoneName = state.lang === 'ar' ? zone.nameAr : zone.nameEn;
  const cultName = state.lang === 'ar' ? cultivar.nameAr : cultivar.nameEn;
  el.zoneNote.textContent = state.lang === 'ar' ? zone.noteAr : zone.noteEn;
  el.farmSummaryText.textContent = `${zoneName} · ${f.waterEcDsM.toFixed(1)} dS/m · ${f.palmCount} ${cultName} · ${f.currentPumpMinutes} ${t(state.lang, 'minUnit')}`;

  const weekM3 = ((f.currentDailyLitersPerTree * 7 * f.palmCount) / 1000).toFixed(1);
  el.currentEquiv.textContent = t(state.lang, 'currentEquiv', {
    liters: Math.round(f.currentDailyLitersPerTree),
    m3: weekM3
  });
}

function renderWeatherBadge() {
  const src = state.forecastSource;
  el.weatherStatus.className = `gantry-chip ${src === 'fallback' ? 'status-fallback' : 'status-live'}`;
  const key = src === 'live' ? 'statusLive' : src === 'cache' ? 'statusCache' : 'statusFallback';
  el.weatherStatusText.textContent = t(state.lang, key);
}

function renderBacktestChart(backtest) {
  const width = 440;
  const height = 210;
  const pad = { top: 16, right: 8, bottom: 30, left: 40 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const maxVal = Math.max(
    1,
    ...backtest.months.map((m) => Math.max(m.currentMonthM3, m.recommendedMonthM3))
  );

  const svg = createSvgElement('svg', {
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': t(state.lang, 'backtestTitle')
  });

  for (const frac of [0, 0.5, 1]) {
    const y = pad.top + plotH * (1 - frac);
    svg.appendChild(createSvgElement('line', {
      x1: pad.left,
      y1: y,
      x2: width - pad.right,
      y2: y,
      stroke: '#cfd8d4',
      'stroke-dasharray': frac === 0 ? '' : '3 3'
    }));
    svg.appendChild(createSvgElement('text', {
      x: pad.left - 6,
      y: y + 4,
      'text-anchor': 'end',
      'font-size': '10.5',
      fill: '#445961'
    }, String(Math.round(maxVal * frac))));
  }

  const slotW = plotW / Math.max(1, backtest.months.length);
  const barW = Math.max(7, Math.min(13, slotW * 0.36));

  backtest.months.forEach((m, i) => {
    const cx = pad.left + slotW * i + slotW / 2;
    const hFixed = (m.currentMonthM3 / maxVal) * plotH;
    const hDyn = (m.recommendedMonthM3 / maxVal) * plotH;

    const fixedRect = createSvgElement('rect', {
      x: cx - barW - 1,
      y: pad.top + plotH - hFixed,
      width: barW,
      height: Math.max(1, hFixed),
      rx: 2,
      fill: '#c47a18'
    });
    fixedRect.appendChild(createSvgElement('title', {}, `${m.labelEn}: ${Math.round(m.currentMonthM3)} m³ fixed`));
    svg.appendChild(fixedRect);

    const dynRect = createSvgElement('rect', {
      x: cx + 1,
      y: pad.top + plotH - hDyn,
      width: barW,
      height: Math.max(1, hDyn),
      rx: 2,
      fill: '#0e7a56'
    });
    dynRect.appendChild(createSvgElement('title', {}, `${m.labelEn}: ${Math.round(m.recommendedMonthM3)} m³ Mizan`));
    svg.appendChild(dynRect);

    const label = state.lang === 'ar' ? m.labelAr : m.labelEn;
    svg.appendChild(createSvgElement('text', {
      x: cx,
      y: height - 10,
      'text-anchor': 'middle',
      'font-size': state.lang === 'ar' ? '9.5' : '10.5',
      fill: '#10232a'
    }, label));
  });

  el.backtestChartWrap.replaceChildren(svg);
}

function renderScheduleAndKpis() {
  const f = state.farm;
  const zone = getZoneById(f.zoneId);
  const cultivar = getCultivarById(f.cultivarId);
  const schedule = buildWeeklySchedule(state.forecast, f);
  const backtest = runAnnualBacktest(state.archive, f);
  state.latestSchedule = schedule;
  state.latestBacktest = backtest;

  const today = schedule.days[0];
  const minUnit = t(state.lang, 'minUnit');
  const m3Unit = t(state.lang, 'm3Unit');
  const litersUnit = t(state.lang, 'litersUnit');

  el.kpiTodayValue.textContent = `${today.pumpMinutes} ${minUnit}`;
  el.kpiTodaySub.textContent = t(state.lang, 'kpiTodayDelta', { current: f.currentPumpMinutes });

  const savedM3 = Math.round(schedule.savedWeekM3 * 10) / 10;
  const savedPct = Math.round(schedule.savedWeekPct);
  el.kpiSavedValue.textContent = `${savedM3 >= 0 ? '+' : ''}${savedM3} ${m3Unit} (${savedPct}%)`;
  el.kpiSavedSub.textContent = savedM3 >= 0 ? t(state.lang, 'kpiSavedExtra') : t(state.lang, 'kpiNeedMore');

  const bandKey = schedule.leaching.salinityBand === 'optimal'
    ? 'bandOptimal'
    : schedule.leaching.salinityBand === 'elevated'
      ? 'bandElevated'
      : 'bandCritical';
  el.kpiYieldValue.textContent = t(state.lang, bandKey);
  el.kpiYieldSub.textContent = t(state.lang, 'kpiYieldSub', {
    ece: schedule.recommendedEcE.toFixed(1),
    yield: schedule.projectedYieldPct,
    cultivar: state.lang === 'ar' ? cultivar.nameAr : cultivar.nameEn
  });

  const avgEt0 = (schedule.days.reduce((s, d) => s + d.et0Mm, 0) / Math.max(1, schedule.days.length)).toFixed(1);
  const zoneName = state.lang === 'ar' ? zone.nameAr : zone.nameEn;
  el.advisoryBanner.className = 'notice-strip';
  if (schedule.leaching.salinityBand === 'critical') {
    el.advisoryBanner.classList.add('notice-critical');
    el.advisoryText.textContent = t(state.lang, 'advisoryCritical', { ec: f.waterEcDsM.toFixed(1) });
  } else if (savedM3 < 0) {
    el.advisoryBanner.classList.add('notice-elevated');
    el.advisoryText.textContent = t(state.lang, 'advisoryUnderIrrigating', {
      cur: f.currentPumpMinutes,
      rec: today.pumpMinutes
    });
  } else {
    el.advisoryText.textContent = t(state.lang, 'advisoryWinterSave', {
      zone: zoneName,
      et0: avgEt0,
      cur: f.currentPumpMinutes,
      rec: today.pumpMinutes,
      m3: savedM3
    });
  }

  el.scheduleTbody.replaceChildren();
  for (const d of schedule.days) {
    const tr = document.createElement('tr');
    if (d.isRainSkip) tr.className = 'row-rain';
    else if (d.isFlushDay) tr.className = 'row-flush';

    const cells = [
      d.date.slice(5),
      `${d.tempMaxC.toFixed(0)}°`,
      d.et0Mm.toFixed(1),
      d.rainMm.toFixed(1),
      `${Math.round(d.grossLitersPerTree)} ${litersUnit}`,
      `${d.pumpMinutes} ${minUnit}`
    ];

    for (let i = 0; i < cells.length; i += 1) {
      const td = document.createElement('td');
      if (i > 0) td.className = 'num';
      if (i === 5) {
        const strong = document.createElement('strong');
        strong.textContent = cells[i];
        td.appendChild(strong);
      } else {
        td.textContent = cells[i];
      }
      tr.appendChild(td);
    }

    const actionTd = document.createElement('td');
    const badge = document.createElement('span');
    if (d.isRainSkip) {
      badge.className = 'badge badge-rain';
      badge.textContent = t(state.lang, 'badgeRainSkip');
    } else if (d.isFlushDay) {
      badge.className = 'badge badge-flush';
      badge.textContent = t(state.lang, 'badgeFlush');
    } else {
      badge.className = 'badge badge-normal';
      badge.textContent = t(state.lang, 'badgeNormal');
    }
    actionTd.appendChild(badge);
    tr.appendChild(actionTd);
    el.scheduleTbody.appendChild(tr);
  }

  const waMsg = formatWhatsAppWorkerMessage({
    schedule,
    farm: f,
    zone,
    cultivar,
    workerLang: state.workerLang
  });
  el.whatsappPreview.dir = state.workerLang === 'en' ? 'ltr' : 'rtl';
  el.whatsappPreview.textContent = waMsg;
  el.whatsappSendLink.href = buildWhatsAppUrl(waMsg);

  el.backtestSubtitle.textContent = t(state.lang, 'backtestSubtitle', { cur: f.currentPumpMinutes });
  el.btSavedM3.textContent = `${Math.round(backtest.annualSavedM3).toLocaleString()} ${m3Unit} (${Math.round(backtest.annualSavedPct)}%)`;
  el.btDynamicM3.textContent = `${Math.round(backtest.annualRecommendedM3).toLocaleString()} ${m3Unit}`;
  el.btAvgDaily.textContent = `${Math.round(backtest.annualAvgLitersPerTree)} ${litersUnit}`;
  el.btRiskMonths.textContent = String(backtest.underIrrigatedMonths.length);
  renderBacktestChart(backtest);
  renderPilotContent();
}

function renderFieldLogs() {
  const logs = state.logs;
  const alert = detectEcRiseAlert(logs, state.farm.waterEcDsM);
  if (alert.triggered) {
    el.logSpikeAlert.hidden = false;
    el.logSpikeText.textContent = t(state.lang, 'logEcSpike', {
      latest: alert.latestEcDsM.toFixed(1),
      pct: alert.pctChange
    });
  } else {
    el.logSpikeAlert.hidden = true;
  }

  el.logTbody.replaceChildren();
  el.logEmptyMsg.hidden = logs.length > 0;

  for (const entry of logs) {
    const tr = document.createElement('tr');
    const c1 = document.createElement('td');
    c1.textContent = entry.date;
    const c2 = document.createElement('td');
    c2.className = 'num';
    c2.textContent = `${entry.ecDsM.toFixed(1)} dS/m`;
    const c3 = document.createElement('td');
    c3.className = 'num';
    c3.textContent = `${entry.pumpMinutes} ${t(state.lang, 'minUnit')}`;
    const c4 = document.createElement('td');
    c4.textContent = entry.note || '—';
    const c5 = document.createElement('td');
    c5.className = 'action-cell';
    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'btn btn-danger-outline';
    delBtn.textContent = t(state.lang, 'deleteLabel');
    delBtn.addEventListener('click', () => {
      state.logs = deleteFieldLog(entry.id);
      renderFieldLogs();
    });
    c5.appendChild(delBtn);

    tr.append(c1, c2, c3, c4, c5);
    el.logTbody.appendChild(tr);
  }
}

function buildCurrentPilotDraft() {
  const f = state.farm;
  const zone = getZoneById(f.zoneId);
  const cultivar = getCultivarById(f.cultivarId);
  const todayMin = state.latestSchedule?.days?.[0]?.pumpMinutes ?? '-';
  const annualSavedM3 = state.latestBacktest ? Math.round(state.latestBacktest.annualSavedM3) : '-';
  const annualSavedPct = state.latestBacktest ? Math.round(state.latestBacktest.annualSavedPct) : '-';

  return {
    timestamp: new Date().toISOString(),
    testerName: el.pilotName.value.trim() || 'Tester',
    role: el.pilotRole.value,
    clarityScore: Number(el.pilotClarity.value) || 5,
    wouldShare: el.pilotShare.value,
    quote: el.pilotQuote.value.trim(),
    snapshot: {
      zoneName: zone.nameEn,
      cultivarName: cultivar.nameEn,
      palmCount: f.palmCount,
      waterEcDsM: f.waterEcDsM.toFixed(1),
      todayMinutes: todayMin,
      currentPumpMinutes: f.currentPumpMinutes,
      annualSavedM3,
      annualSavedPct
    }
  };
}

function renderPilotContent() {
  const md = formatPilotReportMarkdown(buildCurrentPilotDraft());
  el.pilotMdPreview.textContent = md;
  el.pilotWaLink.href = buildWhatsAppUrl(md);

  el.pilotSavedTitle.textContent = t(state.lang, 'pilotSavedListTitle', { count: state.pilotReports.length });
  el.pilotSavedList.replaceChildren();
  el.pilotEmptyMsg.hidden = state.pilotReports.length > 0;
  for (const r of state.pilotReports) {
    const li = document.createElement('li');
    li.textContent = `${r.timestamp.slice(0, 10)} · ${r.testerName} (${r.role}) — ${r.clarityScore}/5 · ${r.snapshot?.zoneName || ''}`;
    el.pilotSavedList.appendChild(li);
  }
}

function setActiveTab(target) {
  state.activeTab = target;
  for (const b of el.tabButtons) {
    const active = b.dataset.tab === target;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', String(active));
  }
  el.panelBacktest.hidden = target !== 'backtest';
  el.panelBacktest.classList.toggle('active', target === 'backtest');
  el.panelLog.hidden = target !== 'log';
  el.panelLog.classList.toggle('active', target === 'log');
  el.panelPilot.hidden = target !== 'pilot';
  el.panelPilot.classList.toggle('active', target === 'pilot');
}

function renderAll() {
  applyTranslations();
  syncFormValues();
  renderWeatherBadge();
  renderScheduleAndKpis();
  renderFieldLogs();
}

async function refreshWeatherData() {
  const zone = getZoneById(state.farm.zoneId);
  const [forecastRes, archiveRes] = await Promise.all([
    fetchLiwaForecast(zone),
    fetchLiwaAnnualArchive(zone)
  ]);
  state.forecast = forecastRes.days;
  state.forecastSource = forecastRes.source;
  state.archive = archiveRes.months;
  state.archiveSource = archiveRes.source;
  renderWeatherBadge();
  renderScheduleAndKpis();
}

function updateFarm(patch) {
  state.farm = saveFarmProfile({ ...state.farm, ...patch });
  syncFormValues();
  renderScheduleAndKpis();
  renderFieldLogs();
}

function bindEvents() {
  el.langToggleBtn.addEventListener('click', () => {
    state.lang = state.lang === 'ar' ? 'en' : 'ar';
    saveUiLang(state.lang);
    renderAll();
  });

  el.toggleSetupBtn.addEventListener('click', () => {
    state.setupExpanded = !state.setupExpanded;
    syncRailVisibility();
  });

  el.pilotJumpBtn.addEventListener('click', () => {
    setActiveTab('pilot');
    renderPilotContent();
    el.evidenceSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.pilotName.focus();
  });

  el.zoneSelect.addEventListener('change', (e) => {
    const zone = getZoneById(e.target.value);
    const patch = { zoneId: zone.id };
    if (state.farm.useZoneBaseline) patch.waterEcDsM = zone.defaultEcDsM;
    updateFarm(patch);
    refreshWeatherData();
  });

  for (const btn of document.querySelectorAll('[data-ec-unit]')) {
    btn.addEventListener('click', () => {
      updateFarm({ ecUnit: btn.dataset.ecUnit });
    });
  }

  el.ecInput.addEventListener('change', (e) => {
    const raw = Number(e.target.value);
    const dsm = state.farm.ecUnit === 'ppm' ? ppmToDsM(raw) : raw;
    updateFarm({ waterEcDsM: dsm, useZoneBaseline: false });
  });

  el.useBaselineBtn.addEventListener('click', () => {
    const zone = getZoneById(state.farm.zoneId);
    updateFarm({ useZoneBaseline: true, waterEcDsM: zone.defaultEcDsM });
  });

  el.palmCountInput.addEventListener('change', (e) => {
    updateFarm({ palmCount: e.target.value });
  });

  el.treeAgeSelect.addEventListener('change', (e) => {
    updateFarm({ treeAge: e.target.value });
  });

  el.cultivarSelect.addEventListener('change', (e) => {
    updateFarm({ cultivarId: e.target.value });
  });

  el.irrigationSelect.addEventListener('change', (e) => {
    const method = IRRIGATION_METHODS[e.target.value] || IRRIGATION_METHODS.bubbler;
    updateFarm({ irrigationType: method.id, emitterFlowLph: method.defaultFlowLph });
  });

  el.flowInput.addEventListener('change', (e) => {
    updateFarm({ emitterFlowLph: e.target.value });
  });

  el.currentPumpInput.addEventListener('change', (e) => {
    updateFarm({ currentPumpMinutes: e.target.value });
  });

  for (const btn of document.querySelectorAll('[data-worker-lang]')) {
    btn.addEventListener('click', () => {
      state.workerLang = btn.dataset.workerLang;
      saveWorkerLang(state.workerLang);
      syncFormValues();
      renderScheduleAndKpis();
    });
  }

  el.whatsappCopyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(el.whatsappPreview.textContent || '');
      el.whatsappCopyBtn.textContent = t(state.lang, 'copiedBtn');
      setTimeout(() => {
        el.whatsappCopyBtn.textContent = t(state.lang, 'copyBtn');
      }, 1500);
    } catch {
      // Clipboard blocked in non-secure context; user can copy from preview
    }
  });

  for (let i = 0; i < el.tabButtons.length; i += 1) {
    const tabBtn = el.tabButtons[i];
    tabBtn.addEventListener('click', () => {
      setActiveTab(tabBtn.dataset.tab);
    });
    tabBtn.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const forward = state.lang === 'ar' ? e.key === 'ArrowLeft' : e.key === 'ArrowRight';
      const nextIdx = (i + (forward ? 1 : -1) + el.tabButtons.length) % el.tabButtons.length;
      const nextBtn = el.tabButtons[nextIdx];
      setActiveTab(nextBtn.dataset.tab);
      nextBtn.focus();
    });
  }

  el.logDate.value = new Date().toISOString().slice(0, 10);
  el.logEc.value = state.farm.waterEcDsM.toFixed(1);
  el.logPump.value = String(state.farm.currentPumpMinutes);

  el.logForm.addEventListener('submit', (e) => {
    e.preventDefault();
    state.logs = appendFieldLog({
      date: el.logDate.value,
      ecDsM: el.logEc.value,
      pumpMinutes: el.logPump.value,
      note: el.logNote.value
    });
    el.logNote.value = '';
    renderFieldLogs();
  });

  el.exportCsvBtn.addEventListener('click', () => {
    const csv = exportLogsCsv(state.logs);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mizan-al-nakhl-field-log-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  });

  for (const field of [el.pilotName, el.pilotRole, el.pilotClarity, el.pilotShare, el.pilotQuote]) {
    field.addEventListener('input', renderPilotContent);
    field.addEventListener('change', renderPilotContent);
  }

  el.pilotForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const res = savePilotReport(buildCurrentPilotDraft());
    state.pilotReports = res.list;
    renderPilotContent();
  });

  el.pilotCopyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(el.pilotMdPreview.textContent || '');
      el.pilotCopyBtn.textContent = t(state.lang, 'copiedBtn');
      setTimeout(() => {
        el.pilotCopyBtn.textContent = t(state.lang, 'pilotCopyMdBtn');
      }, 1500);
    } catch {
      // Ignore clipboard error
    }
  });

  el.pilotDownloadBtn.addEventListener('click', () => {
    const md = el.pilotMdPreview.textContent || '';
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mizan-pilot-report-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  });
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

bindEvents();
renderAll();
refreshWeatherData();
