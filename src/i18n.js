const STRINGS = {
  en: {
    brandAr: 'ميزان النخل',
    brandEn: 'Mizan Al-Nakhl',
    subtitle: 'Al Dhafra Date-Palm Water & Salt Balance · Track 1 Environment',
    statusLive: 'Live Open-Meteo ET₀',
    statusCache: 'Cached Open-Meteo ET₀',
    statusFallback: 'Offline Liwa Baseline ET₀',
    langToggle: 'العربية',
    pilotBtn: 'Pilot Test Report',
    editFarmBtn: 'Edit Farm Setup',
    hideFarmBtn: 'Hide Setup',
    farmSetupTitle: 'Farm & Well Configuration',
    farmSetupHint: 'Calibrated to EAD Groundwater Atlas & ICBA UAE date-palm trials.',
    zoneLabel: 'Al Dhafra / Liwa Zone',
    ecUnitLabel: 'Salinity Unit',
    ecValueLabel: 'Well Water Salinity',
    ecEquivPpm: '= {val} ppm',
    ecEquivDsm: '= {val} dS/m',
    useBaselineBtn: 'Use EAD Baseline',
    palmCountLabel: 'Number of Date Palms',
    treeAgeLabel: 'Palm Maturity & Canopy',
    ageYoung: 'Young (12 m² canopy)',
    ageMedium: 'Medium (24 m² canopy)',
    ageMature: 'Mature (32 m² canopy)',
    cultivarLabel: 'Date Cultivar',
    irrigationLabel: 'Irrigation System',
    methodBubbler: 'Bubbler (85% eff.)',
    methodDrip: 'Drip (90% eff.)',
    methodFlood: 'Basin / Flood (65% eff.)',
    flowLabel: 'Flow Rate per Tree (L/hr)',
    currentPumpLabel: 'Current Fixed Timer (min/day)',
    currentEquiv: 'Currently pumping ~{liters} L/tree/day ({m3} m³/week)',
    kpiTodayLabel: "Today's Pump Target",
    kpiTodayDelta: 'vs. {current} min/day fixed timer',
    kpiSavedLabel: '7-Day Groundwater Saved',
    kpiSavedExtra: 'Over-irrigation avoided',
    kpiNeedMore: 'Under-irrigating (salt risk)',
    kpiYieldLabel: 'Root-Zone Salt & Yield',
    kpiYieldSub: 'Est. soil ECe {ece} dS/m · {yield}% {cultivar} yield',
    bandOptimal: 'Optimal Salinity',
    bandElevated: 'Elevated — Day 7 Flush Active',
    bandCritical: 'Critical South-Liwa Salinity',
    advisoryWinterSave: 'Winter ET₀ in {zone} averages ~{et0} mm/day (under 40% of June peak). Cutting pump time from {cur} to {rec} min/day saves {m3} m³ of fossil groundwater this week.',
    advisoryUnderIrrigating: 'Warning: your current {cur} min/day timer supplies less water than required for salt leaching ({rec} min/day needed). Increasing to the target prevents toxic salt buildup around palm roots.',
    advisoryCritical: 'Critical groundwater salinity ({ec} dS/m): weekly +20% salt-flush is scheduled on Day 7. Pair this schedule with palm-frond mulch, consider salt-tolerant Lulu/Barhi cultivars, or blend with low-salinity water.',
    scheduleTitle: '7-Day Irrigation & Leaching Schedule',
    colDay: 'Day',
    colTemp: 'Max °C',
    colEt0: 'ET₀ mm',
    colRain: 'Rain',
    colLiters: 'L / Palm',
    colMinutes: 'Pump Min',
    colAction: 'Mode',
    badgeFlush: 'Salt Flush +20%',
    badgeRainSkip: 'Rain Skip (0 min)',
    badgeNormal: 'ET₀ Target',
    whatsappTitle: '1-Tap Foreman Dispatch (WhatsApp)',
    whatsappSubtitle: 'Send exact daily pump minutes to your farm foreman — no app install required.',
    workerLangLabel: 'Worker Language',
    sendWhatsappBtn: 'Send on WhatsApp',
    copyBtn: 'Copy Message',
    copiedBtn: 'Copied!',
    tabBacktest: '12-Month Liwa Proof',
    tabLog: 'Weekly Field EC & Pump Log',
    tabPilot: 'Pilot Test Report (Milestone 3)',
    backtestTitle: '12-Month Real Liwa Climate Backtest',
    backtestSubtitle: 'Comparing your fixed timer ({cur} min/day) against weather- & salinity-adjusted irrigation across 365 days of Open-Meteo FAO-56 ET₀.',
    backtestAnnualSaved: 'Annual Groundwater Saved',
    backtestAnnualUse: 'Dynamic Annual Demand',
    backtestAvgDaily: 'Annual Avg / Palm',
    backtestRiskMonths: 'Summer Salt-Risk Months Avoided',
    legendFixed: 'Current Fixed Timer (m³/mo)',
    legendDynamic: 'Mizan Al-Nakhl Dynamic (m³/mo)',
    sourcesTitle: 'Scientific Grounding & Open Data Sources',
    sourcesText: 'EAD Groundwater Atlas of Abu Dhabi (7–22 dS/m Liwa gradient) · ICBA / EAD UAE Date-Palm Trials (130–210 L/tree/day benchmark) · FAO-29 Leaching & Maas-Hoffman Salinity Curves · Open-Meteo FAO-56 Penman-Monteith ET₀.',
    logTitle: 'Weekly Field EC & Pump Log',
    logSubtitle: 'Record weekly well EC/TDS meter readings and actual pump runtimes. Stored locally on your device.',
    logDateLabel: 'Date',
    logEcLabel: 'Measured Well EC (dS/m)',
    logPumpLabel: 'Actual Pump Minutes',
    logNoteLabel: 'Field Note (optional)',
    logNotePlaceholder: 'e.g. North block bubblers checked',
    logSaveBtn: 'Save Reading',
    logExportBtn: 'Export CSV',
    logEmpty: 'No field readings logged yet. Measure your well water with a handheld EC/TDS meter once a week and log it above to watch for salinity spikes.',
    logEcSpike: 'Alert: Latest logged salinity ({latest} dS/m) jumped {pct}% above your farm baseline. Inspect well blending or keep the Day-7 salt flush active.',
    deleteLabel: 'Delete',
    pilotTitle: 'Milestone 3 — Pilot Test Report',
    pilotDesc: 'Capture verifiable real-user test evidence inline (Dec 15 pass/fail gate). Auto-attaches your active Liwa farm calculations — zero backend needed.',
    pilotNameLabel: 'Tester Name or Initials',
    pilotNamePlaceholder: 'e.g. Rashid Al Mazrouei',
    pilotRoleLabel: 'Tester Role',
    roleOwner: 'Al Dhafra / Liwa Farm Owner',
    roleForeman: 'Farm Foreman / Pump Operator',
    roleResident: 'UAE Resident / Agriculture Contact',
    roleAdvisor: 'ADAFSA / Agronomist / Judge',
    pilotClarityLabel: 'Schedule & WhatsApp Clarity (1–5)',
    pilotShareLabel: 'Would you use or send the WhatsApp worker card on a real farm?',
    shareYes: 'Yes — immediately usable',
    shareMaybe: 'Maybe — with minor tweaks',
    shareNo: 'No',
    pilotQuoteLabel: 'Real Test Observation / Feedback',
    pilotQuotePlaceholder: 'What worked well, or what needed clarification?',
    pilotSaveBtn: 'Save Pilot Report',
    pilotCopyMdBtn: 'Copy Proof Markdown',
    pilotDownloadMdBtn: 'Download .md',
    pilotShareWaBtn: 'Share Proof via WhatsApp',
    pilotSavedListTitle: 'Saved Pilot Tests ({count})',
    pilotEmptyList: 'No pilot tests saved yet. Run through the schedule with a tester and save their report above.',
    minUnit: 'min',
    litersUnit: 'L',
    m3Unit: 'm³'
  },
  ar: {
    brandAr: 'ميزان النخل',
    brandEn: 'Mizan Al-Nakhl',
    subtitle: 'توازن المياه والملوحة لمزارع نخيل الظفرة · مسار البيئة',
    statusLive: 'بيانات ET₀ مباشرة (Open-Meteo)',
    statusCache: 'بيانات ET₀ مخزنة مؤقتاً',
    statusFallback: 'بيانات ليوا المرجعية (دون إنترنت)',
    langToggle: 'English',
    pilotBtn: 'تقرير التجربة الميدانية',
    editFarmBtn: 'تعديل بيانات المزرعة',
    hideFarmBtn: 'إخفاء الإعدادات',
    farmSetupTitle: 'بيانات المزرعة والبئر',
    farmSetupHint: 'معاير حسب أطلس المياه الجوفية (هيئة البيئة - أبوظبي) وتجارب إيكبا.',
    zoneLabel: 'منطقة الظفرة / ليوا',
    ecUnitLabel: 'وحدة الملوحة',
    ecValueLabel: 'ملوحة مياه البئر',
    ecEquivPpm: 'تعادل {val} جزء بالمليون',
    ecEquivDsm: 'تعادل {val} ديسيسيمنز/م',
    useBaselineBtn: 'استخدام معدل المنطقة',
    palmCountLabel: 'عدد أشجار النخيل',
    treeAgeLabel: 'عمر النخيل ومساحة الظل',
    ageYoung: 'فسائل / صغيرة (12 م²)',
    ageMedium: 'متوسطة (24 م²)',
    ageMature: 'مثمرة بالغة (32 م²)',
    cultivarLabel: 'صنف النخيل',
    irrigationLabel: 'نظام الري',
    methodBubbler: 'فقاعات / ببلر (كفاءة 85%)',
    methodDrip: 'تنقيط (كفاءة 90%)',
    methodFlood: 'أحواض / غمر (كفاءة 65%)',
    flowLabel: 'معدل تدفق الشجرة (لتر/ساعة)',
    currentPumpLabel: 'المؤقت الثابت الحالي (دقيقة/يوم)',
    currentEquiv: 'الضخ الحالي ~{liters} لتر/شجرة/يوم ({m3} م³/أسبوع)',
    kpiTodayLabel: 'تشغيل المضخة اليوم',
    kpiTodayDelta: 'مقابل {current} دقيقة/يوم حالياً',
    kpiSavedLabel: 'المياه الجوفية الموفرة (7 أيام)',
    kpiSavedExtra: 'تجنب الهدر الجوفي',
    kpiNeedMore: 'نقص ري (خطر تملح)',
    kpiYieldLabel: 'ملوحة الجذور والإنتاجية',
    kpiYieldSub: 'ملوحة التربة المتوقعة {ece} dS/m · {yield}% إنتاج {cultivar}',
    bandOptimal: 'ملوحة مثالية',
    bandElevated: 'مرتفعة — غسيل أملاح اليوم 7',
    bandCritical: 'ملوحة حرجة (جنوب ليوا)',
    advisoryWinterSave: 'متوسط البخر-نتح الشتوي في {zone} هو ~{et0} مم/يوم (أقل من 40% من ذروة يونيو). تقليل الضخ من {cur} إلى {rec} دقيقة/يوم يوفر {m3} م³ من المياه الجوفية هذا الأسبوع.',
    advisoryUnderIrrigating: 'تنبيه: المؤقت الحالي ({cur} دقيقة/يوم) أقل من حاجة الغسيل الملحي ({rec} دقيقة/يوم). الالتزام بالجدول يمنع تراكم الأملاح حول الجذور.',
    advisoryCritical: 'ملوحة بئر حرجة ({ec} dS/m): تم جدولة نبضة غسيل أملاح +20% في اليوم السابع. لحماية المحصول، أضف المهاد العضوي من سعف النخيل أو زرع أصنافاً أكثر تحملاً كاللولو والبرحي أو اخلط بمياه أقل ملوحة.',
    scheduleTitle: 'جدول الري وغسيل الأملاح لـ 7 أيام',
    colDay: 'اليوم',
    colTemp: 'العظمى °م',
    colEt0: 'ET₀ مم',
    colRain: 'مطر',
    colLiters: 'لتر / نخلة',
    colMinutes: 'دقائق الضخ',
    colAction: 'الحالة',
    badgeFlush: 'غسيل أملاح +20%',
    badgeRainSkip: 'توقف مطر (0 د)',
    badgeNormal: 'ضبط مناخي',
    whatsappTitle: 'بطاقة عامل المزرعة (واتساب)',
    whatsappSubtitle: 'أرسل دقائق تشغيل المضخة يومياً لعامل المزرعة مباشرة دون الحاجة لتثبيت تطبيق.',
    workerLangLabel: 'لغة رسالة العامل',
    sendWhatsappBtn: 'إرسال عبر واتساب',
    copyBtn: 'نسخ الرسالة',
    copiedBtn: 'تم النسخ!',
    tabBacktest: 'إثبات 12 شهراً (ليوا)',
    tabLog: 'سجل الملوحة والضخ الأسبوعي',
    tabPilot: 'تقرير التجربة الميدانية',
    backtestTitle: 'اختبار مناخ ليوا الفعلي لـ 12 شهراً',
    backtestSubtitle: 'مقارنة المؤقت الثابت ({cur} دقيقة/يوم) مع الري المعاير مناخياً وملحياً عبر 365 يوماً.',
    backtestAnnualSaved: 'الوفورات الجوفية السنوية',
    backtestAnnualUse: 'الاستهلاك الديناميكي السنوي',
    backtestAvgDaily: 'المتوسط السنوي / نخلة',
    backtestRiskMonths: 'أشهر نقص الغسيل التي تم تجنبها',
    legendFixed: 'المؤقت الثابت الحالي (م³/شهر)',
    legendDynamic: 'ميزان النخل الديناميكي (م³/شهر)',
    sourcesTitle: 'المرجعية العلمية ومصادر البيانات المفتوحة',
    sourcesText: 'أطلس المياه الجوفية لهيئة البيئة – أبوظبي (تدرج 7–22 dS/m) · تجارب إيكبا وهيئة البيئة لنخيل الإمارات (130–210 لتر/نخلة/يوم) · معادلات فاو-29 للغسيل الملحي وبيانات Open-Meteo FAO-56.',
    logTitle: 'سجل فحص الملوحة والضخ الأسبوعي',
    logSubtitle: 'سجل قراءات جهاز الملوحة ودقائق الضخ الفعلية أسبوعياً (محفوظة محلياً على جهازك).',
    logDateLabel: 'التاريخ',
    logEcLabel: 'ملوحة البئر المقاسة (dS/m)',
    logPumpLabel: 'دقائق الضخ الفعلية',
    logNoteLabel: 'ملاحظة ميدانية (اختياري)',
    logNotePlaceholder: 'مثال: فحص فلاتر الببلر في القطعة الشمالية',
    logSaveBtn: 'حفظ القراءة',
    logExportBtn: 'تصدير CSV',
    logEmpty: 'لا توجد قراءات مسجلة بعد. قس ملوحة البئر أسبوعياً وسجلها أعلاه لمراقبة أي ارتفاع مفاجئ.',
    logEcSpike: 'تنبيه: ارتفعت آخر قراءة ملوحة ({latest} dS/m) بنسبة {pct}% فوق معدل المزرعة. افحص البئر وحافظ على يوم غسيل الأملاح.',
    deleteLabel: 'حذف',
    pilotTitle: 'تقرير التجربة الميدانية (المرحلة 3)',
    pilotDesc: 'توثيق اختبار حقيقي مع المستخدمين (قبل 15 ديسمبر) مع إرفاق حسابات المزرعة تلقائياً دون خادم.',
    pilotNameLabel: 'اسم المختبر أو الأحرف الأولى',
    pilotNamePlaceholder: 'مثال: راشد المزروعي',
    pilotRoleLabel: 'صفة المختبر',
    roleOwner: 'مالك مزرعة في الظفرة / ليوا',
    roleForeman: 'مشرف مزرعة / عامل مضخة',
    roleResident: 'مقيم في الإمارات / مهتم بالزراعة',
    roleAdvisor: 'خبير زراعي / محكّم',
    pilotClarityLabel: 'وضوح الجدول ورسالة الواتساب (1–5)',
    pilotShareLabel: 'هل ستستخدم أو ترسل بطاقة الواتساب لمزرعة حقيقية؟',
    shareYes: 'نعم — جاهزة للاستخدام فوراً',
    shareMaybe: 'ربما — مع تعديلات بسيطة',
    shareNo: 'لا',
    pilotQuoteLabel: 'ملاحظات الاختبار الحقيقي',
    pilotQuotePlaceholder: 'ما الذي كان واضحاً أو احتاج توضيحاً أثناء التجربة؟',
    pilotSaveBtn: 'حفظ التقرير',
    pilotCopyMdBtn: 'نسخ التقرير (Markdown)',
    pilotDownloadMdBtn: 'تنزيل ملف .md',
    pilotShareWaBtn: 'مشاركة الإثبات عبر واتساب',
    pilotSavedListTitle: 'التقارير المحفوظة ({count})',
    pilotEmptyList: 'لا توجد تقارير تجارب محفوظة بعد. اختبر الجدول مع مستخدم حقيقي واحفظ التقرير أعلاه.',
    minUnit: 'د',
    litersUnit: 'لتر',
    m3Unit: 'م³'
  }
};

export function t(lang, key, vars = {}) {
  const dict = STRINGS[lang] || STRINGS.en;
  let text = dict[key] ?? STRINGS.en[key] ?? key;
  for (const [k, v] of Object.entries(vars)) {
    text = text.replaceAll(`{${k}}`, String(v));
  }
  return text;
}

export function formatWhatsAppWorkerMessage({ schedule, farm, zone, cultivar, workerLang = 'ar' }) {
  const days = schedule?.days || [];
  const palmCount = farm?.palmCount ?? 100;
  const ec = Number(farm?.waterEcDsM ?? 10).toFixed(1);

  if (workerLang === 'ur') {
    const lines = [
      `🌴 *میزان النخل — ہفتہ وار پمپ شیڈول*`,
      `📍 علاقہ: ${zone.nameEn} | کھجور کے درخت: ${palmCount} (${cultivar.nameEn})`,
      `💧 پانی کی نمکیات: ${ec} dS/m`,
      ''
    ];
    for (const d of days) {
      if (d.isRainSkip) {
        lines.push(`🌧️ ${d.date}: بارش کی وجہ سے *پمپ بند* (0 منٹ)`);
      } else if (d.isFlushDay) {
        lines.push(`🧂 *${d.date}: ${d.pumpMinutes} منٹ* (نمک دھونے کا دن +20%)`);
      } else {
        lines.push(`• ${d.date}: *${d.pumpMinutes} منٹ* (${Math.round(d.grossLitersPerTree)} لیٹر/درخت)`);
      }
    }
    lines.push('', 'براہ کرم شیڈول کے مطابق ٹائمر سیٹ کریں اور کوئی تبدیلی ہو تو اطلاع دیں۔');
    return lines.join('\n');
  }

  if (workerLang === 'en') {
    const lines = [
      `🌴 *Mizan Al-Nakhl — 7-Day Pump Schedule*`,
      `📍 Zone: ${zone.nameEn} | Palms: ${palmCount} (${cultivar.nameEn})`,
      `💧 Well EC: ${ec} dS/m`,
      ''
    ];
    for (const d of days) {
      if (d.isRainSkip) {
        lines.push(`🌧️ ${d.date}: *0 min* (Rain skip)`);
      } else if (d.isFlushDay) {
        lines.push(`🧂 *${d.date}: ${d.pumpMinutes} min* (Weekly salt flush +20%)`);
      } else {
        lines.push(`• ${d.date}: *${d.pumpMinutes} min* (${Math.round(d.grossLitersPerTree)} L/palm)`);
      }
    }
    lines.push('', 'Please set the pump timer to the minutes above and report any emitter pressure drop.');
    return lines.join('\n');
  }

  const lines = [
    `🌴 *ميزان النخل — جدول تشغيل المضخة (7 أيام)*`,
    `📍 المنطقة: ${zone.nameAr} | النخيل: ${palmCount} (${cultivar.nameAr})`,
    `💧 ملوحة البئر: ${ec} dS/m`,
    ''
  ];
  for (const d of days) {
    if (d.isRainSkip) {
      lines.push(`🌧️ ${d.date}: *0 دقيقة* (إيقاف بسبب المطر)`);
    } else if (d.isFlushDay) {
      lines.push(`🧂 *${d.date}: ${d.pumpMinutes} دقيقة* (يوم غسيل الأملاح +20%)`);
    } else {
      lines.push(`• ${d.date}: *${d.pumpMinutes} دقيقة* (${Math.round(d.grossLitersPerTree)} لتر/نخلة)`);
    }
  }
  lines.push('', 'يرجى ضبط مؤقت المضخة حسب الدقائق أعلاه والإبلاغ عند أي انسداد في النقاطات.');
  return lines.join('\n');
}

export function buildWhatsAppUrl(text) {
  return `https://wa.me/?text=${encodeURIComponent(String(text || ''))}`;
}
