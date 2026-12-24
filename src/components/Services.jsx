import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ClipboardList,
  Code2,
  Cloud,
  Factory,
  FileText,
  FlaskConical,
  Gamepad2,
  Globe2,
  Handshake,
  Headphones,
  HeartPulse,
  Landmark,
  Languages,
  LockKeyhole,
  MapPin,
  Pill,
  Scale,
  Send,
  ShieldCheck,
  Smartphone,
  Stamp,
  Timer,
  UsersRound,
  Video,
  Wrench,
} from 'lucide-react';
import { useI18n } from '../hooks/useI18n';
import { getServiceNavigation, serviceUi } from '../data/serviceContent';
import { getSimplePageMeta } from '../data/simplePages.js';
import {
  IT_ASSET_BASE,
  DOLMETSCHER_ASSET_BASE,
  BEEIDIGTE_ASSET_BASE,
  RECHT_ASSET_BASE,
  STANDESAMT_ASSET_BASE,
  WIRTSCHAFT_ASSET_BASE,
  BEGLAUBIGTE_ASSET_BASE,
  DOLMETSCHER_SHEET,
  DOLMETSCHER_SHEET_BY_LANG,
  BEEIDIGTE_DOLMETSCHER_SHEET,
  RECHT_SHEET,
  STANDESAMT_DOLMETSCHER_SHEET,
  WIRTSCHAFT_FINANZEN_SHEET,
  BEGLAUBIGTE_UEBERSETZUNG_SHEET,
  POINT_GRID_SHEETS,
  IT_SOFTWARE_SHEET,
  SERVICE_SHEET_TEXT_TRANSLATIONS,
  REQUEST_CARD_COPY,
} from '../content/services/sheets.jsx';

const SIDE_LABELS = {
  de: { interpreting: 'Dolmetschen', translation: 'Beglaubigte Übersetzungen', specialist: 'Fachübersetzung', faq: 'FAQ', close: 'Menü schließen' },
  en: { interpreting: 'Interpreting', translation: 'Certified translations', specialist: 'Specialist translation', faq: 'FAQ', close: 'Close menu' },
  ar: { interpreting: 'ترجمة فورية', translation: 'ترجمات معتمدة', specialist: 'ترجمة متخصصة', faq: 'الأسئلة الشائعة', close: 'إغلاق القائمة' },
  tr: { interpreting: 'Tercümanlık', translation: 'Yeminli çeviriler', specialist: 'Uzman çeviri', faq: 'SSS', close: 'Menüyü kapat' },
  ru: { interpreting: 'Устный перевод', translation: 'Заверенные переводы', specialist: 'Профильный перевод', faq: 'FAQ', close: 'Закрыть меню' },
  fr: { interpreting: 'Interprétation', translation: 'Traductions certifiées', specialist: 'Traduction spécialisée', faq: 'FAQ', close: 'Fermer le menu' },
  uk: { interpreting: 'Усний переклад', translation: 'Засвідчені переклади', specialist: 'Фаховий переклад', faq: 'FAQ', close: 'Закрити меню' },
};

const VISUAL_COPY = {
  de: {
    overview: 'Überblick',
    highlights: 'Wichtig für Sie',
    typical: 'Typische Inhalte',
    details: 'Aus dem Leistungsprofil',
    process: 'So läuft es ab',
    ctaSub: 'Kostenlos, unverbindlich und mit klarer Rückmeldung zum Ablauf.',
    request: 'Anfrage senden',
    requestText: 'Sprache, Unterlagen, Ort oder Termin kurz mitteilen.',
    review: 'Angebot erhalten',
    reviewText: 'Wir prüfen Umfang, Fachgebiet, Termin und Verfügbarkeit.',
    delivery: 'Umsetzung starten',
    deliveryText: 'Sie bestätigen das Angebot, wir organisieren Übersetzung oder Dolmetscher.',
    trustA: 'Fachlich geprüft',
    trustB: '190+ Sprachen',
    trustC: 'Deutschlandweit',
    interpretingLanguages: '190+ Sprachen',
    markLanguages: 'Sprachen',
    markQuality: 'Qualität',
  },
  en: {
    overview: 'Overview',
    highlights: 'What matters',
    typical: 'Typical content',
    details: 'Service profile',
    process: 'How it works',
    ctaSub: 'Free, non-binding and with a clear reply about the next steps.',
    request: 'Send request',
    requestText: 'Share language, documents, location or appointment details.',
    review: 'Receive quote',
    reviewText: 'We check scope, subject area, timing and availability.',
    delivery: 'Start service',
    deliveryText: 'You confirm the offer, we arrange the translation or interpreter.',
    trustA: 'Expert checked',
    trustB: '190+ languages',
    trustC: 'Across Germany',
    interpretingLanguages: '190+ languages',
    markLanguages: 'Languages',
    markQuality: 'Quality',
  },
  ar: {
    overview: 'نظرة عامة',
    highlights: 'الأهم لك',
    typical: 'محتوى نموذجي',
    details: 'ملف الخدمة',
    process: 'طريقة العمل',
    ctaSub: 'مجاني وغير ملزم مع رد واضح حول الخطوات التالية.',
    request: 'إرسال الطلب',
    requestText: 'أرسل اللغة والمستندات أو المكان أو تفاصيل الموعد باختصار.',
    review: 'استلام العرض',
    reviewText: 'نراجع النطاق والمجال والوقت والتوفر.',
    delivery: 'بدء التنفيذ',
    deliveryText: 'تؤكد العرض، ونحن ننظم الترجمة أو المترجم الفوري.',
    trustA: 'مراجعة تخصصية',
    trustB: '190+ لغة',
    trustC: 'في كل ألمانيا',
    interpretingLanguages: '190+ لغة',
    markLanguages: 'لغات',
    markQuality: 'جودة',
  },
  tr: {
    overview: 'Genel bakış',
    highlights: 'Sizin için önemli',
    typical: 'Tipik içerikler',
    details: 'Hizmet profili',
    process: 'Süreç',
    ctaSub: 'Ücretsiz, bağlayıcı değil ve sonraki adımlar net şekilde açıklanır.',
    request: 'Talep gönder',
    requestText: 'Dil, belge, yer veya randevu bilgilerini kısaca paylaşın.',
    review: 'Teklif alın',
    reviewText: 'Kapsamı, alanı, zamanı ve müsaitliği kontrol ederiz.',
    delivery: 'Hizmeti başlat',
    deliveryText: 'Teklifi onaylarsınız, biz çeviri veya tercümanı organize ederiz.',
    trustA: 'Uzman kontrolü',
    trustB: '190+ dil',
    trustC: 'Almanya genelinde',
    interpretingLanguages: '190+ dil',
    markLanguages: 'Dil',
    markQuality: 'Kalite',
  },
  ru: {
    overview: 'Обзор',
    highlights: 'Что важно',
    typical: 'Типичные материалы',
    details: 'Профиль услуги',
    process: 'Как это работает',
    ctaSub: 'Бесплатно, без обязательств и с понятным ответом о дальнейших шагах.',
    request: 'Отправить запрос',
    requestText: 'Кратко укажите язык, документы, место или детали встречи.',
    review: 'Получить предложение',
    reviewText: 'Мы проверяем объем, тематику, сроки и доступность.',
    delivery: 'Начать выполнение',
    deliveryText: 'Вы подтверждаете предложение, мы организуем перевод или устного переводчика.',
    trustA: 'Проверка экспертом',
    trustB: '190+ языков',
    trustC: 'По всей Германии',
    interpretingLanguages: '190+ языков',
    markLanguages: 'Языки',
    markQuality: 'Качество',
  },
  fr: {
    overview: 'Aperçu',
    highlights: 'L’essentiel',
    typical: 'Contenus typiques',
    details: 'Profil du service',
    process: 'Déroulement',
    ctaSub: 'Gratuit, sans engagement et avec un retour clair sur les prochaines étapes.',
    request: 'Envoyer la demande',
    requestText: 'Indiquez la langue, les documents, le lieu ou le rendez-vous.',
    review: 'Recevoir une offre',
    reviewText: 'Nous vérifions le volume, le domaine, le délai et la disponibilité.',
    delivery: 'Lancer le service',
    deliveryText: 'Vous confirmez l’offre, nous organisons la traduction ou l’interprète.',
    trustA: 'Contrôle expert',
    trustB: '190+ langues',
    trustC: 'Dans toute l’Allemagne',
    interpretingLanguages: '190+ langues',
    markLanguages: 'Langues',
    markQuality: 'Qualité',
  },
  uk: {
    overview: 'Огляд',
    highlights: 'Важливо для вас',
    typical: 'Типовий зміст',
    details: 'Профіль послуги',
    process: 'Як це працює',
    ctaSub: 'Безкоштовно, без зобов’язань і з чіткою відповіддю щодо наступних кроків.',
    request: 'Надіслати запит',
    requestText: 'Коротко вкажіть мову, документи, місце або деталі зустрічі.',
    review: 'Отримати пропозицію',
    reviewText: 'Ми перевіряємо обсяг, тематику, терміни та доступність.',
    delivery: 'Почати виконання',
    deliveryText: 'Ви підтверджуєте пропозицію, ми організовуємо переклад або усного перекладача.',
    trustA: 'Фахова перевірка',
    trustB: '190+ мов',
    trustC: 'По всій Німеччині',
    interpretingLanguages: '190+ мов',
    markLanguages: 'Мови',
    markQuality: 'Якість',
  },
};

const SERVICE_IMAGES = {
  interpreting: '/assets/service-scenes/male-interpreting-scene.webp',
  translation: '/assets/service-scenes/certified-translation-scene.webp',
  specialist: '/assets/service-scenes/specialist-translation-scene.webp',
};

const SERVICE_THEMES = {
  'dolmetschen-overview': { icon: Headphones, tone: 'navy' },
  simultandolmetscher: { icon: Languages, tone: 'navy' },
  verhandlungsdolmetscher: { icon: Handshake, tone: 'navy' },
  'video-telefondolmetscher': { icon: Video, tone: 'navy' },
  'beeidigte-dolmetscher': { icon: Stamp, tone: 'navy' },
  notardolmetscher: { icon: Landmark, tone: 'navy' },
  'standesamt-dolmetscher': { icon: Building2, tone: 'navy' },
  'beglaubigte-uebersetzungen': { icon: FileText, tone: 'red' },
  'wirtschaft-finanzen': { icon: BriefcaseBusiness, tone: 'gold' },
  recht: { icon: Scale, tone: 'red' },
  ingenieurwesen: { icon: Wrench, tone: 'blue' },
  'medizin-dental': { icon: HeartPulse, tone: 'green' },
  pharmazeutik: { icon: Pill, tone: 'green' },
  literatur: { icon: BookOpen, tone: 'gold' },
  'it-software': { icon: Code2, tone: 'blue' },
  'chemie-biowissenschaften': { icon: FlaskConical, tone: 'green' },
  'industrie-produktion': { icon: Factory, tone: 'blue' },
};

const FEATURE_ICONS = [BadgeCheck, Globe2, Timer, ShieldCheck, UsersRound, ClipboardList];
const DETAIL_ICONS = [FileText, ShieldCheck, Globe2];
const RICH_SERVICE_IDS = new Set([
  'dolmetschen-overview',
  'fachuebersetzung-overview',
  'simultandolmetscher',
  'beeidigte-dolmetscher',
  'notardolmetscher',
  'standesamt-dolmetscher',
  'beglaubigte-uebersetzungen',
  'wirtschaft-finanzen',
  'recht',
  'ingenieurwesen',
  'medizin-dental',
  'pharmazeutik',
  'literatur',
  'it-software',
  'chemie-biowissenschaften',
]);
const RICH_GROUP_ICONS = [Code2, Smartphone, Gamepad2, ClipboardList, Cloud, LockKeyhole, BookOpen, FileText];
const RICH_LABELS = {
  de: {
    languagePairs: 'Häufige Sprachkombinationen',
    itProjects: 'Typische IT- & Softwareprojekte',
    internationalIt: 'Internationale Software- & IT-Projekte',
    nationwide: 'Deutschlandweit für Sie im Einsatz',
    industryProfile: 'Industrie, Produktion & Maschinenbau',
    serviceProfile: 'Leistungsprofil',
    qualityProfile: 'Qualität und Einsatz',
    processProfile: 'Ablauf und Anfrage',
    compactFields: ['Präzise Kommunikation', 'Fachlich geprüft', 'Schnelle Organisation', 'Persönliche Beratung'],
    industryFields: ['Maschinenbau', 'Automatisierung', 'Logistik', 'Qualitätsmanagement', 'Sicherheitsunterlagen', 'Exportdokumente'],
    pairs: ['Englisch–Deutsch', 'Französisch–Deutsch', 'Spanisch–Deutsch', 'Italienisch–Deutsch', 'Arabisch–Deutsch', 'Türkisch–Deutsch', 'Polnisch–Deutsch', 'Russisch–Deutsch'],
  },
  en: {
    languagePairs: 'Frequent language pairs',
    itProjects: 'Typical IT & software projects',
    internationalIt: 'International software & IT projects',
    nationwide: 'Available across Germany',
    industryProfile: 'Industry, production & mechanical engineering',
    serviceProfile: 'Service profile',
    qualityProfile: 'Quality and use',
    processProfile: 'Process and request',
    compactFields: ['Precise communication', 'Expert checked', 'Fast coordination', 'Personal advice'],
    industryFields: ['Mechanical engineering', 'Automation', 'Logistics', 'Quality management', 'Safety documents', 'Export documents'],
    pairs: ['English–German', 'French–German', 'Spanish–German', 'Italian–German', 'Arabic–German', 'Turkish–German', 'Polish–German', 'Russian–German'],
  },
  ar: {
    languagePairs: 'أزواج لغوية شائعة',
    itProjects: 'مشاريع تقنية وبرمجيات نموذجية',
    internationalIt: 'مشاريع برمجيات وتقنية دولية',
    nationwide: 'متاحون في كل ألمانيا',
    industryProfile: 'الصناعة والإنتاج والهندسة الميكانيكية',
    serviceProfile: 'ملف الخدمة',
    qualityProfile: 'الجودة والاستخدام',
    processProfile: 'الخطوات والطلب',
    compactFields: ['تواصل دقيق', 'مراجعة تخصصية', 'تنظيم سريع', 'استشارة شخصية'],
    industryFields: ['الهندسة الميكانيكية', 'الأتمتة', 'اللوجستيات', 'إدارة الجودة', 'وثائق السلامة', 'وثائق التصدير'],
    pairs: ['الإنجليزية–الألمانية', 'الفرنسية–الألمانية', 'الإسبانية–الألمانية', 'الإيطالية–الألمانية', 'العربية–الألمانية', 'التركية–الألمانية', 'البولندية–الألمانية', 'الروسية–الألمانية'],
  },
  tr: {
    languagePairs: 'Sık dil kombinasyonları',
    itProjects: 'Tipik BT ve yazılım projeleri',
    internationalIt: 'Uluslararası yazılım ve BT projeleri',
    nationwide: 'Almanya genelinde hizmet',
    industryProfile: 'Sanayi, üretim ve makine mühendisliği',
    serviceProfile: 'Hizmet profili',
    qualityProfile: 'Kalite ve kullanım',
    processProfile: 'Süreç ve talep',
    compactFields: ['Net iletişim', 'Uzman kontrolü', 'Hızlı organizasyon', 'Kişisel danışmanlık'],
    industryFields: ['Makine mühendisliği', 'Otomasyon', 'Lojistik', 'Kalite yönetimi', 'Güvenlik belgeleri', 'İhracat belgeleri'],
    pairs: ['İngilizce–Almanca', 'Fransızca–Almanca', 'İspanyolca–Almanca', 'İtalyanca–Almanca', 'Arapça–Almanca', 'Türkçe–Almanca', 'Lehçe–Almanca', 'Rusça–Almanca'],
  },
  ru: {
    languagePairs: 'Частые языковые пары',
    itProjects: 'Типичные IT- и software-проекты',
    internationalIt: 'Международные software- и IT-проекты',
    nationwide: 'Работаем по всей Германии',
    industryProfile: 'Промышленность, производство и машиностроение',
    serviceProfile: 'Профиль услуги',
    qualityProfile: 'Качество и применение',
    processProfile: 'Процесс и запрос',
    compactFields: ['Точная коммуникация', 'Проверка экспертом', 'Быстрая организация', 'Личная консультация'],
    industryFields: ['Машиностроение', 'Автоматизация', 'Логистика', 'Управление качеством', 'Документы по безопасности', 'Экспортные документы'],
    pairs: ['Английский–немецкий', 'Французский–немецкий', 'Испанский–немецкий', 'Итальянский–немецкий', 'Арабский–немецкий', 'Турецкий–немецкий', 'Польский–немецкий', 'Русский–немецкий'],
  },
  fr: {
    languagePairs: 'Combinaisons linguistiques fréquentes',
    itProjects: 'Projets IT et logiciels typiques',
    internationalIt: 'Projets logiciels et IT internationaux',
    nationwide: 'Disponible dans toute l’Allemagne',
    industryProfile: 'Industrie, production et construction mécanique',
    serviceProfile: 'Profil du service',
    qualityProfile: 'Qualité et utilisation',
    processProfile: 'Processus et demande',
    compactFields: ['Communication précise', 'Contrôle expert', 'Organisation rapide', 'Conseil personnel'],
    industryFields: ['Construction mécanique', 'Automatisation', 'Logistique', 'Gestion qualité', 'Documents de sécurité', 'Documents d’exportation'],
    pairs: ['Anglais–allemand', 'Français–allemand', 'Espagnol–allemand', 'Italien–allemand', 'Arabe–allemand', 'Turc–allemand', 'Polonais–allemand', 'Russe–allemand'],
  },
  uk: {
    languagePairs: 'Поширені мовні пари',
    itProjects: 'Типові IT- та software-проєкти',
    internationalIt: 'Міжнародні software- та IT-проєкти',
    nationwide: 'Працюємо по всій Німеччині',
    industryProfile: 'Промисловість, виробництво та машинобудування',
    serviceProfile: 'Профіль послуги',
    qualityProfile: 'Якість і застосування',
    processProfile: 'Процес і запит',
    compactFields: ['Точна комунікація', 'Фахова перевірка', 'Швидка організація', 'Особиста консультація'],
    industryFields: ['Машинобудування', 'Автоматизація', 'Логістика', 'Управління якістю', 'Документи з безпеки', 'Експортні документи'],
    pairs: ['Англійська–німецька', 'Французька–німецька', 'Іспанська–німецька', 'Італійська–німецька', 'Арабська–німецька', 'Турецька–німецька', 'Польська–німецька', 'Російська–німецька'],
  },
};

const TEXT_FIXES = [
  [/Pr\?senz/g, 'Präsenz'],
  [/\?ber/g, 'Über'],
  [/Gesch\?fts/g, 'Geschäfts'],
  [/Vertragsabschl\?sse/g, 'Vertragsabschlüsse'],
  [/Beh\?rden/g, 'Behörden'],
  [/Kaufvertr\?ge/g, 'Kaufverträge'],
  [/Ehevertr\?ge/g, 'Eheverträge'],
  [/Gesellschaftsgr\?ndungen/g, 'Gesellschaftsgründungen'],
  [/F\?hrerscheine/g, 'Führerscheine'],
  [/Beschl\?sse/g, 'Beschlüsse'],
  [/Eheschlie\?ungen/g, 'Eheschließungen'],
  [/Beh\?rdentermine/g, 'Behördentermine'],
  [/Anh\?rungen/g, 'Anhörungen'],
];

function normalizeText(text = '') {
  return TEXT_FIXES.reduce((value, [pattern, replacement]) => value.replace(pattern, replacement), String(text));
}

function shorten(text = '', max = 260) {
  const clean = normalizeText(text).replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const boundary = clean.lastIndexOf('.', max);
  return `${clean.slice(0, boundary > 130 ? boundary + 1 : max).trim()}…`;
}

function uniqueList(items) {
  return [...new Set(items.filter(Boolean).map((item) => normalizeText(item).replace(/\s+/g, ' ').trim()))];
}

function getVisualContent(active, copy) {
  const paragraphs = uniqueList(active?.paragraphs || [active?.text]);
  const longParagraphs = paragraphs.filter((item) => item.length > 105);
  const shortItems = paragraphs.filter((item) => item.length <= 105 && !item.includes('___'));
  const examples = uniqueList([...(active?.examples || []), ...shortItems]).slice(0, 6);
  const highlights = [
    active?.group === 'interpreting' ? copy.interpretingLanguages : copy.trustB,
    copy.trustA,
    copy.trustC,
  ];

  return {
    lead: shorten(longParagraphs[0] || active?.text || '', 390),
    detailParagraphs: longParagraphs.slice(1, 3).map((item) => shorten(item, 260)),
    examples: examples.length ? examples : highlights,
    highlights,
  };
}

function getOfferHref(lang) {
  return lang === 'de' ? '/angebot/' : `/${lang}/angebot/`;
}

function getServiceImage(active) {
  return SERVICE_IMAGES[active?.group] || SERVICE_IMAGES.specialist;
}

function getServiceTheme(active) {
  return SERVICE_THEMES[active?.id] || SERVICE_THEMES[active?.group] || { icon: BadgeCheck, tone: 'navy' };
}

function buildGroupedItems(paragraphs, groups) {
  return groups.map(([titleIndex, start, end], index) => ({
    title: normalizeText(paragraphs[titleIndex] || ''),
    items: paragraphs.slice(start, end).map(normalizeText).filter(Boolean),
    Icon: RICH_GROUP_ICONS[index] || BadgeCheck,
  })).filter((group) => group.title);
}

function chunkItems(items, size = 4) {
  const chunks = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

function isListHeading(text = '') {
  return /^(wir übersetzen|typische|dazu gehören|häufig|so läuft|these|typical|we translate|nous traduisons|nous proposons|نترجم|تشمل|نموذجية|типичные|ми перекладаємо|çevirdiğimiz)/i.test(text.trim());
}

function isQuestionText(text = '') {
  return /[?؟]\s*$/.test(text.trim());
}

function getUsableShortItems(paragraphs, active, richLabels) {
  return uniqueList([
    ...(active?.examples || []),
    ...paragraphs.filter((item) => item.length <= 125 && !isListHeading(item) && !isQuestionText(item)),
    ...richLabels.compactFields,
  ]).slice(0, 18);
}

function buildGenericGroups(paragraphs, active, visualCopy, richLabels) {
  const shortItems = getUsableShortItems(paragraphs, active, richLabels);
  const titles = [
    visualCopy.typical,
    richLabels.serviceProfile,
    richLabels.qualityProfile,
    richLabels.processProfile,
  ];

  return chunkItems(shortItems, 4).slice(0, 4).map((items, index) => ({
    title: titles[index] || visualCopy.highlights,
    items,
    Icon: RICH_GROUP_ICONS[index] || BadgeCheck,
  })).filter((group) => group.items.length);
}

function getLongParagraphs(paragraphs) {
  return paragraphs.filter((item) => item.length > 125 && !isQuestionText(item));
}

function getCtaParagraph(paragraphs, visualCopy) {
  const questionIndex = paragraphs.findIndex(isQuestionText);
  if (questionIndex >= 0) {
    return [paragraphs[questionIndex], paragraphs[questionIndex + 1]]
      .filter(Boolean)
      .join(' ');
  }
  const longParagraphs = getLongParagraphs(paragraphs);
  return longParagraphs[longParagraphs.length - 1] || visualCopy.ctaSub;
}

function getContentSegments(active, visualCopy, lang = 'de') {
  const richLabels = RICH_LABELS[lang] || RICH_LABELS.de;
  const paragraphs = (active?.paragraphs || []).map(normalizeText);

  if (active?.id === 'it-software') {
    return buildGroupedItems(paragraphs, [
      [3, 4, 8],
      [8, 9, 12],
      [12, 13, 16],
      [16, 17, 20],
      [20, 21, 24],
      [24, 25, 28],
      [28, 29, 32],
      [32, 33, 36],
    ]);
  }

  if (active?.id === 'industrie-produktion') {
    return [
      { title: paragraphs[1] || visualCopy.typical, items: paragraphs.slice(2, 8), Icon: Factory },
      { title: visualCopy.highlights, items: richLabels.industryFields, Icon: Wrench },
    ];
  }

  const segments = [];
  for (let index = 0; index < paragraphs.length; index += 1) {
    const text = paragraphs[index];
    const next = paragraphs[index + 1];
    const looksLikeHeading = isListHeading(text) || (text.length <= 85 && next && next.length <= 130 && !isQuestionText(text));
    if (!looksLikeHeading) continue;

    const items = [];
    for (let cursor = index + 1; cursor < paragraphs.length; cursor += 1) {
      const item = paragraphs[cursor];
      if (!item || isQuestionText(item)) break;
      if (item.length > 150) break;
      if (isListHeading(item) && items.length) break;
      items.push(item);
    }

    if (items.length >= 2) {
      segments.push({
        title: text.replace(/:$/, ''),
        items: uniqueList(items).slice(0, 8),
        Icon: RICH_GROUP_ICONS[segments.length] || BadgeCheck,
      });
      index += items.length;
    }
  }

  if (segments.length) return segments.slice(0, 8);

  return chunkItems(getUsableShortItems(paragraphs, active, richLabels), 4).slice(0, 4).map((items, index) => ({
    title: [visualCopy.typical, richLabels.serviceProfile, richLabels.qualityProfile, richLabels.processProfile][index] || visualCopy.highlights,
    items,
    Icon: RICH_GROUP_ICONS[index] || BadgeCheck,
  }));
}

function getRichServiceData(active, visualCopy, lang = 'de') {
  if (!RICH_SERVICE_IDS.has(active?.id)) return null;

  const richLabels = RICH_LABELS[lang] || RICH_LABELS.de;
  const paragraphs = (active?.paragraphs || []).map(normalizeText);
  const isIt = active.id === 'it-software';
  const ctaText = normalizeText(active?.cta || visualCopy.request);

  if (isIt) {
    const groups = buildGroupedItems(paragraphs, [
      [3, 4, 8],
      [8, 9, 12],
      [12, 13, 16],
      [16, 17, 20],
      [20, 21, 24],
      [24, 25, 28],
      [28, 29, 32],
      [32, 33, 36],
    ]);

    return {
      title: normalizeText(active.label || active.title),
      introTitle: normalizeText(active.title),
      intro: paragraphs[0],
      competenceTitle: visualCopy.highlights,
      competence: paragraphs[1],
      groupsTitle: paragraphs[2] || visualCopy.typical,
      groups,
      sideCards: [
        {
          Icon: Smartphone,
          title: richLabels.itProjects,
          items: groups.slice(0, 6).map((group) => group.title),
        },
        {
          Icon: Globe2,
          title: richLabels.languagePairs,
          items: richLabels.pairs,
        },
      ],
      wideBlocks: [
        {
          Icon: Cloud,
          title: richLabels.internationalIt,
          text: paragraphs[1],
          checks: groups.slice(0, 8).map((group) => group.title),
        },
        {
          Icon: MapPin,
          title: richLabels.nationwide,
          text: paragraphs[36],
          checks: [visualCopy.trustC, visualCopy.trustA, visualCopy.trustB],
        },
      ],
      ctaText,
      ctaParagraph: paragraphs[37],
      footerTiles: groups.slice(0, 6),
    };
  }

  if (active.id === 'industrie-produktion') {
    const typicalItems = paragraphs.slice(2, 8).map(normalizeText).filter(Boolean);
    const groups = [
      {
        title: paragraphs[1] || visualCopy.typical,
        items: typicalItems,
        Icon: ClipboardList,
      },
      {
        title: visualCopy.highlights,
        items: richLabels.industryFields,
        Icon: Factory,
      },
    ];

    return {
      title: normalizeText(active.label || active.title),
      introTitle: normalizeText(active.title),
      intro: paragraphs[0],
      competenceTitle: visualCopy.highlights,
      competence: paragraphs[8],
      groupsTitle: paragraphs[1] || visualCopy.typical,
      groups,
      sideCards: [
        {
          Icon: Factory,
          title: visualCopy.typical,
          items: typicalItems.slice(0, 6),
        },
        {
          Icon: Globe2,
          title: richLabels.languagePairs,
          items: richLabels.pairs,
        },
      ],
      wideBlocks: [
        {
          Icon: Factory,
          title: richLabels.industryProfile,
          text: paragraphs[8],
          checks: richLabels.industryFields,
        },
        {
          Icon: MapPin,
          title: richLabels.nationwide,
          text: paragraphs[9],
          checks: [visualCopy.trustC, visualCopy.trustA, visualCopy.trustB],
        },
      ],
      ctaText,
      ctaParagraph: paragraphs[10],
      footerTiles: groups[0].items.slice(0, 6).map((item, index) => ({
        title: item,
        items: [visualCopy.trustA],
        Icon: RICH_GROUP_ICONS[index] || Factory,
      })),
    };
  }

  const activeTheme = getServiceTheme(active);
  const longParagraphs = getLongParagraphs(paragraphs);
  const groups = buildGenericGroups(paragraphs, active, visualCopy, richLabels);
  const shortItems = getUsableShortItems(paragraphs, active, richLabels);
  const wideParagraphs = longParagraphs.slice(2, 4);

  return {
    title: normalizeText(active.label || active.title),
    introTitle: normalizeText(active.title),
    intro: longParagraphs[0] || paragraphs[0] || active?.text || '',
    competenceTitle: visualCopy.highlights,
    competence: longParagraphs[1] || paragraphs[1] || visualCopy.ctaSub,
    groupsTitle: isListHeading(paragraphs[1]) ? paragraphs[1] : visualCopy.typical,
    groups,
    sideCards: [
      {
        Icon: activeTheme.icon || BadgeCheck,
        title: richLabels.serviceProfile,
        items: shortItems.slice(0, 6),
      },
      {
        Icon: Globe2,
        title: active?.group === 'interpreting' ? visualCopy.interpretingLanguages : richLabels.languagePairs,
        items: active?.group === 'interpreting' ? [visualCopy.trustC, visualCopy.trustA, visualCopy.ctaSub] : richLabels.pairs,
      },
    ],
    wideBlocks: [
      {
        Icon: activeTheme.icon || BadgeCheck,
        title: richLabels.qualityProfile,
        text: wideParagraphs[0] || longParagraphs[1] || visualCopy.ctaSub,
        checks: [visualCopy.trustA, visualCopy.trustB, visualCopy.trustC],
      },
      {
        Icon: MapPin,
        title: richLabels.nationwide,
        text: wideParagraphs[1] || longParagraphs[2] || longParagraphs[0] || visualCopy.ctaSub,
        checks: shortItems.slice(0, 4),
      },
    ],
    ctaText,
    ctaParagraph: getCtaParagraph(paragraphs, visualCopy),
    footerTiles: (groups.length ? groups.flatMap((group) => group.items) : shortItems).slice(0, 6).map((item, index) => ({
      title: item,
      items: [visualCopy.ctaSub],
      Icon: RICH_GROUP_ICONS[index] || BadgeCheck,
    })),
  };
}

function RichServicePanel({ active, visualCopy, lang }) {
  const rich = getRichServiceData(active, visualCopy, lang);
  if (!rich) return null;
  if (active?.id === 'it-software') {
    return <ItSoftwareSheet active={active} visualCopy={visualCopy} lang={lang} />;
  }
  if (active?.id === 'wirtschaft-finanzen') {
    return <WirtschaftFinanzenSheet active={active} visualCopy={visualCopy} lang={lang} />;
  }
  if (active?.id === 'recht') {
    return <RechtSheet active={active} visualCopy={visualCopy} lang={lang} />;
  }
  if (active?.id === 'beglaubigte-uebersetzungen') {
    return <BeglaubigteUebersetzungSheet active={active} visualCopy={visualCopy} lang={lang} />;
  }
  if (POINT_GRID_SHEETS[active?.id]) {
    return <PointGridSheet active={active} data={localizePointGridSheet(active, POINT_GRID_SHEETS[active.id], visualCopy, lang)} lang={lang} />;
  }
  if (active?.group === 'translation') {
    return <CertifiedTranslationSheet active={active} rich={rich} visualCopy={visualCopy} lang={lang} />;
  }
  if (active?.group === 'interpreting') {
    return <InterpretingSheet active={active} rich={rich} visualCopy={visualCopy} lang={lang} />;
  }
  return <SpecialistSheet active={active} rich={rich} visualCopy={visualCopy} lang={lang} />;
}

// The panel of one service on its own page (SeoLanding).
export function SpecialistPanel({ serviceId, lang }) {
  const active = getServiceNavigation(lang).find((item) => item.id === serviceId);
  return <RichServicePanel active={active} visualCopy={VISUAL_COPY[lang] || VISUAL_COPY.de} lang={lang} />;
}

function IconBubble({ icon: Icon }) {
  return (
    <span className="pdf-icon-bubble" aria-hidden="true">
      <Icon />
    </span>
  );
}

function ItAssetBubble({ asset, alt = '' }) {
  return (
    <span className="it-asset-bubble" aria-hidden={alt ? undefined : 'true'}>
      <img src={`${IT_ASSET_BASE}${asset}`} alt={alt} loading="lazy" />
    </span>
  );
}

function DolmetscherAsset({ asset, className = '', alt = '' }) {
  return (
    <span className={`dolm-asset ${className}`} aria-hidden={alt ? undefined : 'true'}>
      <img src={`${DOLMETSCHER_ASSET_BASE}${asset}`} alt={alt} loading="lazy" />
    </span>
  );
}

function BeeidigteAsset({ asset, className = '', alt = '' }) {
  return (
    <span className={`beeidigt-asset ${className}`} aria-hidden={alt ? undefined : 'true'}>
      <img src={`${BEEIDIGTE_ASSET_BASE}${asset}`} alt={alt} loading="lazy" />
    </span>
  );
}

function StandesamtAsset({ asset, className = '', alt = '' }) {
  return (
    <span className={`standesamt-asset ${className}`} aria-hidden={alt ? undefined : 'true'}>
      <img src={`${STANDESAMT_ASSET_BASE}${asset}`} alt={alt} loading="lazy" />
    </span>
  );
}

function WirtschaftAsset({ asset, className = '', alt = '' }) {
  return (
    <span className={`wirtschaft-asset ${className}`} aria-hidden={alt ? undefined : 'true'}>
      <img src={`${WIRTSCHAFT_ASSET_BASE}${asset}`} alt={alt} loading="lazy" />
    </span>
  );
}

function BeglaubigteAsset({ asset, className = '', alt = '' }) {
  return (
    <span className={`beglaubigte-asset ${className}`} aria-hidden={alt ? undefined : 'true'}>
      <img src={`${BEGLAUBIGTE_ASSET_BASE}${asset}`} alt={alt} loading="lazy" />
    </span>
  );
}

function PointGridAsset({ base, asset, className = '', alt = '' }) {
  return (
    <span className={`point-grid-asset ${className}`} aria-hidden={alt ? undefined : 'true'}>
      <img src={`${base}${asset}`} alt={alt} loading="lazy" />
    </span>
  );
}

function RequestCard({ lang = 'de', className = '' }) {
  const copy = REQUEST_CARD_COPY[lang] || REQUEST_CARD_COPY.de;

  return (
    <div className={`dolm-request-card ${className}`.trim()} aria-label={copy.title}>
      <span className="dolm-request-info">i</span>
      <div>
        <strong>{copy.title}</strong>
        <a href={getOfferHref(lang)}>{copy.translation}</a>
        <a href={getOfferHref(lang)}>{copy.interpreting}</a>
      </div>
    </div>
  );
}

function splitSentences(text = '', max = 3) {
  return String(text)
    .split(/(?<=[.!?؟])\s+/)
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, max);
}

function translateServiceSheetText(text, lang = 'de', fallback = '') {
  if (lang === 'de' || !text) return text;
  const normalized = normalizeText(text);
  const translated = SERVICE_SHEET_TEXT_TRANSLATIONS[normalized];
  return translated?.[lang] || translated?.en || normalizeText(fallback) || normalized;
}

function localizeFeatures(active, fallbackFeatures = [], visualCopy, lang = 'de') {
  if (lang === 'de') return fallbackFeatures;
  return fallbackFeatures.map(([title, text, asset]) => [
    translateServiceSheetText(title, lang),
    translateServiceSheetText(text, lang),
    asset,
  ]);
}

function localizePointGridSheet(active, data, visualCopy, lang = 'de') {
  if (lang === 'de') return data;

  const paragraphs = (active?.paragraphs || []).map(normalizeText).filter(Boolean);
  let paragraphIndex = 0;
  const localizedRows = data.rows.map((row, index) => {
    const nextRow = { ...row };

    if (index === 0) {
      nextRow.title = normalizeText(active?.title || active?.label || translateServiceSheetText(row.title, lang));
    } else if (row.title) {
      nextRow.title = translateServiceSheetText(row.title, lang);
    }

    if (row.paragraphs?.length) {
      const available = paragraphs.slice(paragraphIndex, paragraphIndex + row.paragraphs.length);
      nextRow.paragraphs = row.paragraphs.map((text, itemIndex) => translateServiceSheetText(text, lang, available[itemIndex]));
      paragraphIndex += row.paragraphs.length;
    }

    if (row.lead) nextRow.lead = translateServiceSheetText(row.lead, lang);
    if (row.listTitle) nextRow.listTitle = translateServiceSheetText(row.listTitle, lang);
    if (row.items?.length) {
      nextRow.items = row.items.map((item) => translateServiceSheetText(item, lang));
    }
    return nextRow;
  });

  return {
    ...data,
    kicker: normalizeText(active?.kicker || data.kicker),
    title: normalizeText(active?.label || active?.title || data.title),
    sectionTitle: data.sectionTitle ? translateServiceSheetText(data.sectionTitle, lang) : data.sectionTitle,
    rows: localizedRows,
    features: localizeFeatures(active, data.features, visualCopy, lang),
  };
}

function RechtAsset({ asset, className = '', alt = '' }) {
  return (
    <span className={`recht-asset ${className}`} aria-hidden={alt ? undefined : 'true'}>
      <img src={`${RECHT_ASSET_BASE}${asset}`} alt={alt} loading="lazy" />
    </span>
  );
}

function PointGridSheet({ active, data, lang = 'de' }) {
  const featureCount = data.features?.length || 0;
  const grid = data.wordGrid || {};
  const tableCols = grid.columns || 2;
  const iconSpan = grid.iconSpan || 1;
  const copySpan = grid.copySpan || Math.max(tableCols - iconSpan, 1);
  const featureSpans = grid.featureSpans || [];
  const bottomCols = grid.featureColumns || tableCols || Math.min(Math.max(featureCount, 2), 4);
  const template = `repeat(${tableCols}, minmax(0, 1fr))`;

  return (
    <div className="point-grid-sheet" data-service-id={active.id}>
      <span className="point-grid-kicker">{data.kicker}</span>
      <h3>{data.title}</h3>

      <section className="point-grid-table" style={{ '--point-table-cols': template }} aria-label={`${data.title} Übersicht`}>
        {data.rows.map((row, index) => (
          <Fragment key={`${data.title}-${index}`}>
            <div className="point-grid-icon-cell" style={{ gridColumn: `span ${row.iconSpan || iconSpan}` }}>
              <PointGridAsset base={data.assetBase} asset={row.icon} />
            </div>
            <div className="point-grid-copy-cell" style={{ gridColumn: `span ${row.copySpan || copySpan}` }}>
              {row.title && <h4>{row.title}</h4>}
              {(row.paragraphs || []).map((text) => <p key={text}>{text}</p>)}
              {row.listTitle && <h4>{row.listTitle}</h4>}
              {row.lead && <p>{row.lead}</p>}
              {row.items?.length ? (
                <ul className={row.columns === 2 ? 'point-grid-list point-grid-list--two' : 'point-grid-list'}>
                  {row.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              ) : null}
              {(row.request || (data.request && index === 0)) && (
                <RequestCard lang={lang} className="point-grid-request-card" />
              )}
            </div>
          </Fragment>
        ))}
      </section>

      {data.sectionTitle && <h4 className="point-grid-section-title">{data.sectionTitle}</h4>}
      {data.features?.length ? (
        <section className="point-grid-card-grid" style={{ '--point-cols': bottomCols }} aria-label={`${data.title} Details`}>
          {data.features.map(([title, text, asset], index) => (
            <article className="point-grid-card" style={{ gridColumn: `span ${featureSpans[index] || 1}` }} key={title}>
              <PointGridAsset base={data.assetBase} asset={asset} />
              <strong>{title}</strong>
              <p>{text}</p>
            </article>
          ))}
        </section>
      ) : null}
    </div>
  );
}

function getLocalizedItSoftwareSheet(active, visualCopy, lang = 'de') {
  if (lang === 'de') return IT_SOFTWARE_SHEET;
  const paragraphs = (active?.paragraphs || []).map(normalizeText).filter(Boolean);
  return {
    ...IT_SOFTWARE_SHEET,
    title: normalizeText(active?.label || active?.title || IT_SOFTWARE_SHEET.title),
    sections: IT_SOFTWARE_SHEET.sections.map((section) => ({
      ...section,
      title: translateServiceSheetText(section.title, lang),
      lead: section.lead ? translateServiceSheetText(section.lead, lang) : section.lead,
      text: section.text ? translateServiceSheetText(section.text, lang, paragraphs[0]) : section.text,
      items: section.items?.map((item) => translateServiceSheetText(item, lang)),
    })),
    languageCard: {
      ...IT_SOFTWARE_SHEET.languageCard,
      title: translateServiceSheetText(IT_SOFTWARE_SHEET.languageCard.title, lang),
      items: IT_SOFTWARE_SHEET.languageCard.items.map((item) => translateServiceSheetText(item, lang)),
    },
    international: {
      ...IT_SOFTWARE_SHEET.international,
      title: translateServiceSheetText(IT_SOFTWARE_SHEET.international.title, lang),
      lead: translateServiceSheetText(IT_SOFTWARE_SHEET.international.lead, lang),
      items: IT_SOFTWARE_SHEET.international.items.map((item) => translateServiceSheetText(item, lang)),
    },
    workflow: IT_SOFTWARE_SHEET.workflow.map((text, index) => translateServiceSheetText(text, lang, paragraphs[index])),
    nationwide: {
      ...IT_SOFTWARE_SHEET.nationwide,
      title: translateServiceSheetText(IT_SOFTWARE_SHEET.nationwide.title, lang),
      text: translateServiceSheetText(IT_SOFTWARE_SHEET.nationwide.text, lang, paragraphs[36]),
    },
    cta: {
      ...IT_SOFTWARE_SHEET.cta,
      question: translateServiceSheetText(IT_SOFTWARE_SHEET.cta.question, lang),
      text: translateServiceSheetText(IT_SOFTWARE_SHEET.cta.text, lang, paragraphs[37]),
      button: normalizeText(active?.cta || visualCopy.request),
    },
    bottom: IT_SOFTWARE_SHEET.bottom.map(([title, text, asset]) => [
      translateServiceSheetText(title, lang),
      translateServiceSheetText(text, lang),
      asset,
    ]),
  };
}

function ItSoftwareSheet({ active, visualCopy, lang = 'de' }) {
  const data = getLocalizedItSoftwareSheet(active, visualCopy, lang);
  const [intro, apps, docs, competence] = data.sections;
  const renderList = (items, className = 'it-doc-list') => (
    <ul className={className}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );

  return (
    <div className="it-word-sheet" data-service-id={active.id}>
      <h3 className="it-word-title">{data.title}</h3>

      <section className="it-word-cell it-word-icon it-word-icon--intro">
        <ItAssetBubble asset={intro.asset} />
      </section>
      <section className="it-word-cell it-word-copy it-word-copy--intro">
        <h4>{intro.title}</h4>
        <p>{intro.text}</p>
      </section>

      <section className="it-word-cell it-word-icon it-word-icon--apps">
        <ItAssetBubble asset={apps.asset} />
      </section>
      <section className="it-word-cell it-word-copy it-word-copy--apps">
        <h4>{apps.title}</h4>
        {renderList(apps.items)}
      </section>

      <section className="it-word-cell it-word-icon it-word-icon--docs">
        <ItAssetBubble asset={docs.asset} />
      </section>
      <section className="it-word-cell it-word-copy it-word-copy--docs">
        <h4>{docs.title}</h4>
        <p>{docs.lead}</p>
        {renderList(docs.items)}
      </section>

      <section className="it-word-cell it-word-icon it-word-icon--languages">
        <ItAssetBubble asset={data.languageCard.asset} />
      </section>
      <section className="it-word-cell it-word-copy it-word-copy--languages">
        <h4>{data.languageCard.title}</h4>
        {renderList(data.languageCard.items)}
      </section>

      <section className="it-word-cell it-word-icon it-word-icon--competence">
        <ItAssetBubble asset={competence.asset} />
      </section>
      <section className="it-word-cell it-word-copy it-word-copy--competence">
        <h4>{competence.title}</h4>
        <p>{competence.lead}</p>
        {renderList(competence.items, 'it-doc-list it-doc-list--two-columns')}
      </section>

      <section className="it-word-cell it-word-icon it-word-icon--international">
        <ItAssetBubble asset={data.international.asset} />
      </section>
      <section className="it-word-cell it-word-copy it-word-copy--international">
        <h4>{data.international.title}</h4>
        <p>{data.international.lead}</p>
        <div className="it-word-checks">
          {data.international.items.map((item) => (
            <span className="it-word-check-item" key={item}>
              <span className="it-word-checkmark" aria-hidden="true">✓</span>
              <span className="it-word-check-text">{item}</span>
            </span>
          ))}
        </div>
      </section>

      <section className="it-word-cell it-word-copy it-word-copy--workflow">
        {data.workflow.map((text) => <p key={text}>{text}</p>)}
      </section>

      <section className="it-word-cell it-word-icon it-word-icon--nationwide">
        <ItAssetBubble asset={data.nationwide.asset} />
      </section>
      <section className="it-word-cell it-word-copy it-word-copy--nationwide">
        <h4>{data.nationwide.title}</h4>
        <p>{data.nationwide.text}</p>
      </section>

      <section className="it-word-cell it-word-icon it-word-icon--cta">
        <ItAssetBubble asset={data.cta.asset} />
      </section>
      <section className="it-word-cell it-word-copy it-word-copy--cta">
        <h4>{data.cta.question}</h4>
        <p>{data.cta.text}</p>
        <a href={getOfferHref(lang)} className="it-doc-btn">
          {data.cta.button} <ArrowRight aria-hidden="true" />
        </a>
      </section>

      <section className="it-word-bottom-strip">
        {data.bottom.map(([title, text, asset]) => (
          <article className="it-doc-bottom-tile" key={title}>
            <img src={`${IT_ASSET_BASE}${asset}`} alt="" loading="lazy" />
            <div>
              <strong>{title}</strong>
              <span>{text}</span>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

function SpecialistSheet({ active, rich, visualCopy, lang }) {
  const ActiveIcon = getServiceTheme(active).icon || BadgeCheck;
  const richLabels = RICH_LABELS[lang] || RICH_LABELS.de;
  const paragraphs = (active?.paragraphs || []).map(normalizeText);
  const longParagraphs = getLongParagraphs(paragraphs);
  const segments = getContentSegments(active, visualCopy, lang);
  const sideItems = (segments[0]?.items || rich.sideCards[0]?.items || []).slice(0, 7);
  const languagePairs = richLabels.pairs.slice(0, 8);
  const bottomTiles = (segments.flatMap((segment) => segment.items).length ? segments.flatMap((segment) => segment.items) : rich.footerTiles.map((tile) => tile.title)).slice(0, 6);

  return (
    <div className="pdf-service-sheet pdf-service-sheet--specialist" data-service-id={active.id}>
      <section className="pdf-top-grid">
        <div className="pdf-main-column">
          <h3>{rich.title}</h3>
          <div className="pdf-info-row">
            <IconBubble icon={ActiveIcon} />
            <div>
              <h4>{rich.introTitle}</h4>
              <p>{rich.intro}</p>
            </div>
          </div>
          <div className="pdf-info-row">
            <IconBubble icon={ShieldCheck} />
            <div>
              <h4>{rich.competenceTitle}</h4>
              <p>{rich.competence}</p>
            </div>
          </div>
          {longParagraphs[2] && (
            <div className="pdf-info-row">
              <IconBubble icon={MapPin} />
              <div>
                <h4>{richLabels.nationwide}</h4>
                <p>{longParagraphs[2]}</p>
              </div>
            </div>
          )}
        </div>

        <div className="pdf-side-stack">
          <article className="pdf-side-card">
            <IconBubble icon={ClipboardList} />
            <h4>{segments[0]?.title || visualCopy.typical}</h4>
            <ul>{sideItems.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
          <article className="pdf-side-card">
            <IconBubble icon={Globe2} />
            <h4>{richLabels.languagePairs}</h4>
            <ul>{languagePairs.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        </div>
      </section>

      <section className="pdf-topic-section" aria-labelledby={`${active.id}-typical`}>
        <div className="pdf-section-title">
          <IconBubble icon={segments[0]?.Icon || Cloud} />
          <h4 id={`${active.id}-typical`}>{rich.groupsTitle}</h4>
        </div>
        <div className="pdf-topic-grid">
          {segments.map(({ Icon, title, items }) => (
            <article className="pdf-topic-card" key={title}>
              <IconBubble icon={Icon} />
              <h5>{title}</h5>
              <ul>
                {items.slice(0, 4).map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="pdf-wide-card">
        <IconBubble icon={MapPin} />
        <div>
          <h4>{richLabels.nationwide}</h4>
          <p>{longParagraphs[longParagraphs.length - 2] || rich.wideBlocks[1]?.text || visualCopy.ctaSub}</p>
        </div>
      </section>

      <section className="pdf-cta-card">
        <IconBubble icon={HelpIcon(active)} />
        <div>
          <h4>{rich.ctaText}</h4>
          <p>{rich.ctaParagraph}</p>
        </div>
        <a href={getOfferHref(lang)} className="pdf-blue-btn">
          {rich.ctaText} <ArrowRight aria-hidden="true" />
        </a>
      </section>

      <div className="pdf-bottom-strip">
        {bottomTiles.map((item, index) => {
          const Icon = RICH_GROUP_ICONS[index] || BadgeCheck;
          return (
            <div className="pdf-bottom-tile" key={item}>
              <Icon aria-hidden="true" />
              <strong>{item}</strong>
              <span>{visualCopy.ctaSub}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RechtSheet({ active, visualCopy, lang = 'de' }) {
  const data = lang === 'de' ? RECHT_SHEET : (() => {
    const paragraphs = (active?.paragraphs || []).map(normalizeText).filter(Boolean);
    const examples = (active?.examples || []).map(normalizeText).filter(Boolean);
    return {
      ...RECHT_SHEET,
      kicker: normalizeText(active?.kicker || RECHT_SHEET.kicker),
      title: normalizeText(active?.label || active?.title || RECHT_SHEET.title),
      introTitle: normalizeText(active?.title || active?.label || RECHT_SHEET.introTitle),
      intro: RECHT_SHEET.intro.map((text, index) => translateServiceSheetText(text, lang, paragraphs[index])),
      documentsTitle: translateServiceSheetText(RECHT_SHEET.documentsTitle, lang),
      documents: RECHT_SHEET.documents.map((item, index) => translateServiceSheetText(item, lang, examples[index])),
      features: localizeFeatures(active, RECHT_SHEET.features, visualCopy, lang),
    };
  })();

  return (
    <div className="recht-word-sheet" data-service-id={active.id}>
      <div className="recht-word-title">
        <span>{data.kicker}</span>
        <h3>{data.title}</h3>
      </div>

      <div className="recht-word-icon recht-word-icon--intro">
        <RechtAsset asset="gericht.png" />
      </div>
      <section className="recht-word-copy recht-word-copy--intro" aria-label="Recht Fachübersetzungen">
        <div>
          <h4>{data.introTitle}</h4>
          {data.intro.map((text) => <p key={text}>{text}</p>)}
        </div>
        <RequestCard lang={lang} className="recht-request-card" />
      </section>

      <div className="recht-word-icon recht-word-icon--documents">
        <RechtAsset asset="dokument.png" />
      </div>
      <section className="recht-word-copy recht-word-copy--documents" aria-label="Typische Rechtsdokumente">
        <h4>{data.documentsTitle}</h4>
        <ul>
          {data.documents.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <section className="recht-word-bottom-strip" aria-label="Recht Vorteile">
        {data.features.map(([title, text, asset]) => (
          <article className="recht-word-bottom-tile" key={title}>
            <RechtAsset asset={asset} />
            <div>
              <strong>{title}</strong>
              <span>{text}</span>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

function HelpIcon(active) {
  if (active?.group === 'interpreting') return Headphones;
  if (active?.group === 'translation') return FileText;
  return BadgeCheck;
}

function DolmetschenReferenceSheet({ active, visualCopy, lang }) {
  const data = DOLMETSCHER_SHEET_BY_LANG[lang] || DOLMETSCHER_SHEET_BY_LANG.de;
  const kicker = normalizeText(data.kicker || active?.kicker || SIDE_LABELS[lang]?.specialist || DOLMETSCHER_SHEET.kicker);
  return (
    <div className="dolm-doc-sheet" data-service-id={active.id}>
      <span className="dolm-doc-kicker">{kicker}</span>
      <h3>{data.title}</h3>

      <section className="dolm-doc-table" aria-label="Dolmetschen Übersicht">
        <div className="dolm-doc-icon-cell dolm-doc-icon-cell--top">
          <DolmetscherAsset asset="mannschaft.png" />
        </div>
        <div className="dolm-doc-copy-cell">
          <p>{data.introRows[0].text}</p>
        </div>

        <div className="dolm-doc-icon-cell dolm-doc-icon-cell--wide">
          <DolmetscherAsset asset="platzhalter.png" />
        </div>
        <div className="dolm-doc-copy-cell dolm-doc-copy-cell--wide">
          <p>{data.introRows[1].text}</p>
          <p>{data.introRows[2].text}</p>
          <RequestCard lang={lang} />
        </div>

      </section>

      <h4 className="dolm-doc-process-title">{data.processTitle}</h4>

      <section className="dolm-doc-card-grid" aria-label="So geht die Dolmetscher Bestellung">
        {data.process.map(([step, title, text, asset]) => (
          <article className="dolm-doc-card dolm-doc-card--process" key={step}>
            <DolmetscherAsset asset={asset} />
            <span>{step}.</span>
            <strong>{title}</strong>
            <p>{text}</p>
          </article>
        ))}
      </section>

      <section className="dolm-doc-card-grid dolm-doc-card-grid--benefits" aria-label="Dolmetschen Vorteile">
        {data.benefits.map(([title, text, asset]) => (
          <article className="dolm-doc-card dolm-doc-card--benefit" key={title}>
            <DolmetscherAsset asset={asset} />
            <strong>{title}</strong>
            <p>{text}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

function WirtschaftFinanzenSheet({ active, visualCopy, lang = 'de' }) {
  const data = lang === 'de' ? WIRTSCHAFT_FINANZEN_SHEET : (() => {
    const paragraphs = (active?.paragraphs || []).map(normalizeText).filter(Boolean);
    return {
      ...WIRTSCHAFT_FINANZEN_SHEET,
      kicker: normalizeText(active?.kicker || WIRTSCHAFT_FINANZEN_SHEET.kicker),
      title: normalizeText(active?.label || active?.title || WIRTSCHAFT_FINANZEN_SHEET.title),
      introTitle: normalizeText(active?.title || active?.label || WIRTSCHAFT_FINANZEN_SHEET.introTitle),
      intro: translateServiceSheetText(WIRTSCHAFT_FINANZEN_SHEET.intro, lang, paragraphs[0] || active?.text),
      features: localizeFeatures(active, WIRTSCHAFT_FINANZEN_SHEET.features, visualCopy, lang),
    };
  })();

  return (
    <div className="wirtschaft-doc-sheet" data-service-id={active.id}>
      <span className="wirtschaft-doc-kicker">{data.kicker}</span>
      <h3>{data.title}</h3>

      <section className="wirtschaft-doc-table" aria-label="Wirtschaft und Finanzen Übersicht">
        <div className="wirtschaft-doc-icon-cell">
          <WirtschaftAsset asset="wirtschaft.png" />
        </div>
        <div className="wirtschaft-doc-copy-cell">
          <h4>{data.introTitle}</h4>
          <p>{data.intro}</p>
          <RequestCard lang={lang} className="wirtschaft-request-card" />
        </div>
      </section>

      <section className="wirtschaft-doc-card-grid" aria-label="Wirtschaft und Finanzen Vorteile">
        {data.features.map(([title, text, asset]) => (
          <article className="wirtschaft-doc-card" key={title}>
            <WirtschaftAsset asset={asset} />
            <strong>{title}</strong>
            <p>{text}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

function BeglaubigteUebersetzungSheet({ active, visualCopy, lang = 'de' }) {
  const data = lang === 'de' ? BEGLAUBIGTE_UEBERSETZUNG_SHEET : (() => {
    const paragraphs = (active?.paragraphs || []).map(normalizeText).filter(Boolean);
    const examples = (active?.examples || []).map(normalizeText).filter(Boolean);
    return {
      ...BEGLAUBIGTE_UEBERSETZUNG_SHEET,
      kicker: normalizeText(active?.kicker || BEGLAUBIGTE_UEBERSETZUNG_SHEET.kicker),
      title: normalizeText(active?.title || active?.label || BEGLAUBIGTE_UEBERSETZUNG_SHEET.title),
      introTitle: normalizeText(active?.title || active?.label || BEGLAUBIGTE_UEBERSETZUNG_SHEET.introTitle),
      intro: translateServiceSheetText(BEGLAUBIGTE_UEBERSETZUNG_SHEET.intro, lang, paragraphs[0] || active?.text),
      documentsTitle: translateServiceSheetText(BEGLAUBIGTE_UEBERSETZUNG_SHEET.documentsTitle, lang, paragraphs[1]),
      documentsLead: translateServiceSheetText(BEGLAUBIGTE_UEBERSETZUNG_SHEET.documentsLead, lang),
      documents: BEGLAUBIGTE_UEBERSETZUNG_SHEET.documents.map((item, index) => translateServiceSheetText(item, lang, examples[index] || paragraphs[index + 2])),
      languagesTitle: translateServiceSheetText(BEGLAUBIGTE_UEBERSETZUNG_SHEET.languagesTitle, lang, paragraphs[10]),
      languagesLead: translateServiceSheetText(BEGLAUBIGTE_UEBERSETZUNG_SHEET.languagesLead, lang),
      languages: BEGLAUBIGTE_UEBERSETZUNG_SHEET.languages.map((item, index) => translateServiceSheetText(item, lang, paragraphs[index + 11])),
      processTitle: translateServiceSheetText(BEGLAUBIGTE_UEBERSETZUNG_SHEET.processTitle, lang),
      process: BEGLAUBIGTE_UEBERSETZUNG_SHEET.process.map(([step, text, asset]) => [
        step,
        translateServiceSheetText(text, lang),
        asset,
      ]),
      benefits: localizeFeatures(active, BEGLAUBIGTE_UEBERSETZUNG_SHEET.benefits, visualCopy, lang),
    };
  })();

  return (
    <div className="beglaubigte-doc-sheet" data-service-id={active.id}>
      <span className="beglaubigte-doc-kicker">{data.kicker}</span>
      <h3>{data.title}</h3>

      <section className="beglaubigte-doc-table" aria-label="Beglaubigte Übersetzungen Übersicht">
        <div className="beglaubigte-doc-icon-cell beglaubigte-doc-icon-cell--intro">
          <BeglaubigteAsset asset="word-media/image1.png" />
        </div>
        <div className="beglaubigte-doc-copy-cell beglaubigte-doc-copy-cell--intro">
          <h4>{data.introTitle}</h4>
          <p>{data.intro}</p>
          <RequestCard lang={lang} className="beglaubigte-request-card" />
        </div>

        <div className="beglaubigte-doc-icon-cell beglaubigte-doc-icon-cell--documents">
          <BeglaubigteAsset asset="word-media/image3.png" />
        </div>
        <div className="beglaubigte-doc-copy-cell beglaubigte-doc-copy-cell--documents">
          <h4>{data.documentsTitle}</h4>
          <p>{data.documentsLead}</p>
          <ul>
            {data.documents.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>

        <div className="beglaubigte-doc-icon-cell beglaubigte-doc-icon-cell--languages">
          <BeglaubigteAsset asset="word-media/image4.png" />
        </div>
        <div className="beglaubigte-doc-copy-cell beglaubigte-doc-copy-cell--languages">
          <h4>{data.languagesTitle}</h4>
          <p>{data.languagesLead}</p>
          <ul>
            {data.languages.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <h4 className="beglaubigte-doc-process-title">{data.processTitle}</h4>
      <section className="beglaubigte-doc-process-grid" aria-label="Ablauf beglaubigte Übersetzung">
        {data.process.map(([step, text, asset]) => (
          <article className="beglaubigte-doc-process-card" key={step}>
            <BeglaubigteAsset asset={asset} />
            <strong>{step}</strong>
            <p>{text}</p>
          </article>
        ))}
      </section>

      <section className="beglaubigte-doc-card-grid" aria-label="Beglaubigte Übersetzung Vorteile">
        {data.benefits.map(([title, text, asset]) => (
          <article className="beglaubigte-doc-card" key={title}>
            <BeglaubigteAsset asset={asset} />
            <strong>{title}</strong>
            <p>{text}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

function BeeidigteDolmetscherSheet({ active, visualCopy, lang = 'de' }) {
  const data = lang === 'de' ? BEEIDIGTE_DOLMETSCHER_SHEET : (() => {
    const paragraphs = (active?.paragraphs || []).map(normalizeText).filter(Boolean);
    const parts = splitSentences(paragraphs[0], 2);
    return {
      ...BEEIDIGTE_DOLMETSCHER_SHEET,
      kicker: normalizeText(active?.kicker || BEEIDIGTE_DOLMETSCHER_SHEET.kicker),
      title: normalizeText(active?.label || active?.title || BEEIDIGTE_DOLMETSCHER_SHEET.title),
      introRows: [
        {
          ...BEEIDIGTE_DOLMETSCHER_SHEET.introRows[0],
          text: translateServiceSheetText(BEEIDIGTE_DOLMETSCHER_SHEET.introRows[0].text, lang, parts[0] || paragraphs[0]),
        },
        {
          ...BEEIDIGTE_DOLMETSCHER_SHEET.introRows[1],
          paragraphs: BEEIDIGTE_DOLMETSCHER_SHEET.introRows[1].paragraphs.map((text, index) => translateServiceSheetText(text, lang, index === 0 ? (parts[1] || paragraphs[1]) : paragraphs[1])),
        },
      ],
      features: localizeFeatures(active, BEEIDIGTE_DOLMETSCHER_SHEET.features, visualCopy, lang),
    };
  })();

  return (
    <div className="beeidigt-doc-sheet" data-service-id={active.id}>
      <span className="beeidigt-doc-kicker">{data.kicker}</span>
      <h3>{data.title}</h3>

      <section className="beeidigt-doc-table" aria-label="Beeidigte Dolmetscher Übersicht">
        <div className="beeidigt-doc-icon-cell beeidigt-doc-icon-cell--top">
          <BeeidigteAsset asset={data.introRows[0].asset} />
        </div>
        <div className="beeidigt-doc-copy-cell">
          <p>{data.introRows[0].text}</p>
        </div>

        <div className="beeidigt-doc-icon-cell beeidigt-doc-icon-cell--wide">
          <BeeidigteAsset asset={data.introRows[1].asset} />
        </div>
        <div className="beeidigt-doc-copy-cell beeidigt-doc-copy-cell--wide">
          {data.introRows[1].paragraphs.map((text) => <p key={text}>{text}</p>)}
          <RequestCard lang={lang} className="beeidigt-request-card" />
        </div>
      </section>

      <section className="beeidigt-doc-card-grid" aria-label="Beeidigte Dolmetscher Vorteile">
        {data.features.map(([title, text, asset]) => (
          <article className="beeidigt-doc-card" key={title}>
            <BeeidigteAsset asset={asset} />
            <strong>{title}</strong>
            <p>{text}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

function StandesamtDolmetscherSheet({ active, visualCopy, lang = 'de' }) {
  const data = lang === 'de' ? STANDESAMT_DOLMETSCHER_SHEET : (() => {
    const paragraphs = (active?.paragraphs || []).map(normalizeText).filter(Boolean);
    const parts = splitSentences(paragraphs[0], 3);
    return {
      ...STANDESAMT_DOLMETSCHER_SHEET,
      kicker: normalizeText(active?.kicker || STANDESAMT_DOLMETSCHER_SHEET.kicker),
      title: normalizeText(active?.label || active?.title || STANDESAMT_DOLMETSCHER_SHEET.title),
      introTitle: normalizeText(active?.title || active?.label || STANDESAMT_DOLMETSCHER_SHEET.introTitle),
      intro: translateServiceSheetText(STANDESAMT_DOLMETSCHER_SHEET.intro, lang, parts[0] || paragraphs[0]),
      details: STANDESAMT_DOLMETSCHER_SHEET.details.map((text, index) => translateServiceSheetText(text, lang, parts[index + 1] || paragraphs[index + 1])),
    };
  })();

  return (
    <div className="standesamt-doc-sheet" data-service-id={active.id}>
      <span className="standesamt-doc-kicker">{data.kicker}</span>
      <h3>{data.title}</h3>

      <section className="standesamt-doc-table" aria-label="Standesamt Dolmetscher Übersicht">
        <div className="standesamt-doc-icon-cell standesamt-doc-icon-cell--top">
          <StandesamtAsset asset="eheringe.png" />
        </div>
        <div className="standesamt-doc-copy-cell">
          <h4>{data.introTitle}</h4>
          <p>{data.intro}</p>
        </div>

        <div className="standesamt-doc-icon-cell standesamt-doc-icon-cell--wide">
          <StandesamtAsset asset="regierung.png" />
        </div>
        <div className="standesamt-doc-copy-cell standesamt-doc-copy-cell--wide">
          {data.details.map((text) => <p key={text}>{text}</p>)}
          <RequestCard lang={lang} className="standesamt-request-card" />
        </div>
      </section>
    </div>
  );
}

function InterpretingSheet({ active, rich, visualCopy, lang }) {
  const ActiveIcon = getServiceTheme(active).icon || Headphones;
  const richLabels = RICH_LABELS[lang] || RICH_LABELS.de;
  const paragraphs = (active?.paragraphs || []).map(normalizeText);
  const longParagraphs = getLongParagraphs(paragraphs);
  const details = getUsableShortItems(paragraphs, active, richLabels).slice(0, 6);
  const isOverview = active.id === 'dolmetschen-overview';
  const steps = [
    [visualCopy.request, visualCopy.requestText, Send],
    [visualCopy.review, visualCopy.reviewText, ClipboardList],
    [visualCopy.delivery, visualCopy.deliveryText, UsersRound],
  ];

  if (isOverview) {
    return <DolmetschenReferenceSheet active={active} visualCopy={visualCopy} lang={lang} />;
  }
  if (active.id === 'beeidigte-dolmetscher') {
    return <BeeidigteDolmetscherSheet active={active} visualCopy={visualCopy} lang={lang} />;
  }
  if (active.id === 'standesamt-dolmetscher') {
    return <StandesamtDolmetscherSheet active={active} visualCopy={visualCopy} lang={lang} />;
  }

  return (
    <div className="pdf-service-sheet pdf-service-sheet--interpreting" data-service-id={active.id}>
      <section className="pdf-interpreter-hero">
        <div className="pdf-main-column">
          <h3>{rich.title}</h3>
          {(isOverview ? longParagraphs.slice(0, 3) : [rich.intro, rich.competence, rich.ctaParagraph]).filter(Boolean).map((text, index) => {
            const Icon = [ActiveIcon, MapPin, Globe2][index] || BadgeCheck;
            const title = [rich.introTitle, richLabels.nationwide, richLabels.serviceProfile][index] || visualCopy.details;
            return (
              <div className="pdf-info-row" key={`${title}-${index}`}>
                <IconBubble icon={Icon} />
                <div>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </div>
              </div>
            );
          })}
        </div>
        <figure className="pdf-interpreter-visual pdf-visual-placeholder" aria-hidden="true">
          <span />
        </figure>
      </section>

      <div className="pdf-benefit-strip">
        {[visualCopy.interpretingLanguages, visualCopy.trustA, richLabels.serviceProfile, visualCopy.trustC].map((item, index) => {
          const Icon = [Globe2, UsersRound, Landmark, Video][index] || BadgeCheck;
          return (
            <div className="pdf-benefit-item" key={item}>
              <Icon aria-hidden="true" />
              <strong>{item}</strong>
              <span>{details[index] || visualCopy.ctaSub}</span>
            </div>
          );
        })}
      </div>

      <section className="pdf-process-board">
        <h4>{visualCopy.process}</h4>
        <div className="pdf-process-grid">
          {steps.map(([title, text, Icon], index) => (
            <article className="pdf-process-card" key={title}>
              <b>{index + 1}</b>
              <Icon aria-hidden="true" />
              <h5>{title}</h5>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pdf-cta-card">
        <IconBubble icon={HelpIcon(active)} />
        <div>
          <h4>{rich.ctaText}</h4>
          <p>{rich.ctaParagraph}</p>
        </div>
        <a href={getOfferHref(lang)} className="pdf-blue-btn">
          {rich.ctaText} <ArrowRight aria-hidden="true" />
        </a>
      </section>
    </div>
  );
}

function CertifiedTranslationSheet({ active, rich, visualCopy, lang }) {
  const richLabels = RICH_LABELS[lang] || RICH_LABELS.de;
  const paragraphs = (active?.paragraphs || []).map(normalizeText);
  const documents = paragraphs.slice(2, 9).filter(Boolean);
  const languagePairs = paragraphs.slice(11, 28).filter((item) => item && item.length < 60);
  const processText = paragraphs.slice(29, 33).filter(Boolean);
  const processSteps = processText.length ? processText : [
    visualCopy.requestText,
    visualCopy.reviewText,
    visualCopy.deliveryText,
  ];

  return (
    <div className="pdf-service-sheet pdf-service-sheet--translation" data-service-id={active.id}>
      <section className="pdf-top-grid">
        <div className="pdf-main-column">
          <h3>{rich.title}</h3>
          <div className="pdf-info-row">
            <IconBubble icon={FileText} />
            <div>
              <h4>{rich.introTitle}</h4>
              <p>{rich.intro}</p>
            </div>
          </div>
          <div className="pdf-info-row">
            <IconBubble icon={ShieldCheck} />
            <div>
              <h4>{rich.competenceTitle}</h4>
              <p>{rich.competence}</p>
            </div>
          </div>
        </div>
        <div className="pdf-side-stack">
          <article className="pdf-side-card">
            <IconBubble icon={ClipboardList} />
            <h4>{paragraphs[1] || visualCopy.typical}</h4>
            <ul>{documents.slice(0, 7).map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
          <article className="pdf-side-card">
            <IconBubble icon={Globe2} />
            <h4>{richLabels.languagePairs}</h4>
            <ul>{(languagePairs.length ? languagePairs : richLabels.pairs).slice(0, 8).map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        </div>
      </section>

      <section className="pdf-certified-process">
        <h4>{visualCopy.process}</h4>
        <div className="pdf-certified-grid">
          {processSteps.slice(0, 6).map((item, index) => {
            const Icon = [FileText, Send, ClipboardList, Stamp, CheckCircle2, ShieldCheck][index] || BadgeCheck;
            return (
              <article className="pdf-certified-step" key={`${item}-${index}`}>
                <b>{index + 1}</b>
                <Icon aria-hidden="true" />
                <p>{item.replace(/^\d+\.\s*/, '')}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="pdf-cta-card">
        <IconBubble icon={Stamp} />
        <div>
          <h4>{rich.ctaText}</h4>
          <p>{getCtaParagraph(paragraphs, visualCopy)}</p>
        </div>
        <a href={getOfferHref(lang)} className="pdf-blue-btn">
          {rich.ctaText} <ArrowRight aria-hidden="true" />
        </a>
      </section>
    </div>
  );
}

export default function Services({ initialActiveId } = {}) {
  const { lang } = useI18n();
  const navItems = useMemo(() => getServiceNavigation(lang), [lang]);
  const interpretingItems = navItems.filter((item) => item.group === 'interpreting');
  const translationItem = navItems.find((item) => item.group === 'translation');
  const specialtyItems = navItems.filter((item) => item.group === 'specialist');
  const ui = serviceUi[lang] || serviceUi.de;
  const side = SIDE_LABELS[lang] || SIDE_LABELS.de;
  const visualCopy = VISUAL_COPY[lang] || VISUAL_COPY.de;
  const specialtyOverview = useMemo(() => ({
    id: 'fachuebersetzung-overview',
    group: 'specialist',
    label: side.specialist,
    title: ui.title.replace(/\.$/, ''),
    kicker: ui.kicker,
    text: ui.sub,
    paragraphs: [
      ui.sub,
      visualCopy.ctaSub,
      ...specialtyItems.slice(0, 9).map((item) => item.label),
    ],
    examples: specialtyItems.slice(0, 6).map((item) => item.label),
    cta: visualCopy.request,
  }), [side.specialist, specialtyItems, ui.kicker, ui.sub, ui.title, visualCopy.ctaSub, visualCopy.request]);
  const [activeId, setActiveId] = useState(initialActiveId || navItems[0]?.id);
  const sectionRef = useRef(null);
  const [drawerAvailable, setDrawerAvailable] = useState(false);
  const active = activeId === specialtyOverview.id ? specialtyOverview : navItems.find((item) => item.id === activeId) || navItems[0];
  const activeVisual = getVisualContent(active, visualCopy);
  const activeCta = normalizeText(active?.cta || visualCopy.request);
  const activeImage = getServiceImage(active);
  const activeTheme = getServiceTheme(active);
  const ActiveThemeIcon = activeTheme.icon;
  const richService = getRichServiceData(active, visualCopy, lang);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const steps = [
    [visualCopy.request, visualCopy.requestText, Send],
    [visualCopy.review, visualCopy.reviewText, ClipboardList],
    [visualCopy.delivery, visualCopy.deliveryText, CheckCircle2],
  ];

  useEffect(() => {
    setActiveId(initialActiveId || navItems[0]?.id);
    setSidebarOpen(false);
  }, [initialActiveId, lang, navItems]);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof window === 'undefined') {
      setDrawerAvailable(false);
      return undefined;
    }

    let frame = 0;
    const updateAvailability = () => {
      cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const rect = node.getBoundingClientRect();
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
        setDrawerAvailable(rect.top < viewportHeight - 72 && rect.bottom > 72);
      });
    };

    updateAvailability();
    window.addEventListener('scroll', updateAvailability, { passive: true });
    window.addEventListener('resize', updateAvailability);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateAvailability);
      window.removeEventListener('resize', updateAvailability);
    };
  }, []);

  return (
    <section className="services" id="services" aria-labelledby="services-heading">
      <div className="container">
        <div className="specialties" id="fachuebersetzungen" ref={sectionRef}>
          <div className="section-head specialties-head">
            <h1 data-reveal="">{getSimplePageMeta('/leistungen', lang).heading}</h1>
            <p data-reveal="" style={{ '--ri': 1 }}>
              {ui.sub}
            </p>
          </div>

          <button
            type="button"
            className={`specialty-drawer-toggle specialty-drawer-toggle--services${lang === 'ar' ? ' is-rtl' : ''}${drawerAvailable || sidebarOpen ? ' is-visible' : ''}`}
            onClick={() => setSidebarOpen(true)}
            aria-expanded={sidebarOpen}
            aria-controls="leistungen-point-menu"
            aria-label={side.specialist}
          >
            <span className="specialty-drawer-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>

          <div className="specialty-layout" data-reveal="" style={{ '--ri': 0 }}>
            <aside
              id="leistungen-point-menu"
              className={`specialty-sidebar${lang === 'ar' ? ' is-rtl' : ''}${sidebarOpen ? ' is-open' : ''}`}
              aria-label="Fachübersetzungen Navigation"
            >
              <button
                type="button"
                className="specialty-drawer-close"
                onClick={() => setSidebarOpen(false)}
                aria-label={side.close}
              >
                ×
              </button>
              <button
                type="button"
                className={`specialty-side-row specialty-side-row--strong${active?.id === interpretingItems[0]?.id ? ' active' : ''}`}
                onClick={() => {
                  setActiveId(interpretingItems[0]?.id);
                  setSidebarOpen(false);
                }}
                aria-pressed={active?.id === interpretingItems[0]?.id}
              >
                {side.interpreting} <span aria-hidden="true">›</span>
              </button>

              {interpretingItems.length > 1 && (
                <div className="specialty-side-subnav">
                  {interpretingItems.slice(1).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`specialty-side-row specialty-side-row--sub${item.id === 'standesamt-dolmetscher' ? ' specialty-side-row--strong' : ''}${active?.id === item.id ? ' active' : ''}`}
                      onClick={() => {
                        setActiveId(item.id);
                        setSidebarOpen(false);
                      }}
                      aria-pressed={active?.id === item.id}
                    >
                      {item.label} <span aria-hidden="true">›</span>
                    </button>
                  ))}
                </div>
              )}

              <button
                type="button"
                className={`specialty-side-row specialty-side-row--strong${active?.id === translationItem?.id ? ' active' : ''}`}
                onClick={() => {
                  setActiveId(translationItem?.id);
                  setSidebarOpen(false);
                }}
                aria-pressed={active?.id === translationItem?.id}
              >
                {side.translation} <span aria-hidden="true">›</span>
              </button>

              <button
                type="button"
                className={`specialty-side-row specialty-side-row--active specialty-side-row--strong${active?.id === specialtyOverview.id ? ' active' : ''}`}
                onClick={() => {
                  setActiveId(specialtyOverview.id);
                  setSidebarOpen(false);
                }}
                aria-pressed={active?.id === specialtyOverview.id}
              >
                {side.specialist} <span aria-hidden="true">›</span>
              </button>

              <div className="specialty-side-subnav">
                {specialtyItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`specialty-side-row specialty-side-row--sub${active?.id === item.id ? ' active' : ''}`}
                    onClick={() => {
                      setActiveId(item.id);
                      setSidebarOpen(false);
                    }}
                    aria-pressed={active?.id === item.id}
                  >
                    {item.label} <span aria-hidden="true">›</span>
                  </button>
                ))}
              </div>

              <a href="/#faq" className="specialty-side-row specialty-side-row--strong">
                {side.faq} <span aria-hidden="true">›</span>
              </a>
            </aside>
            <button
              type="button"
              className={`specialty-drawer-backdrop${sidebarOpen ? ' is-open' : ''}`}
              onClick={() => setSidebarOpen(false)}
              aria-label={side.close}
            />

            <article
              className={`service-visual-panel${richService ? ' service-visual-panel--rich' : ''}`}
              data-active-service={active?.id}
              aria-live="polite"
            >
              {richService ? (
                <RichServicePanel active={active} visualCopy={visualCopy} lang={lang} />
              ) : (
              <>
                <div className="service-visual-hero">
                <div className="service-visual-copy">
                  <span className="service-visual-kicker">{normalizeText(active?.kicker || visualCopy.overview)}</span>
                  <h3>{normalizeText(active?.title)}</h3>
                  <p>{activeVisual.lead}</p>
                </div>
                <figure className={`service-visual-art service-visual-art--${activeTheme.tone}`} aria-hidden="true">
                  <div className="service-topic-card">
                    <div className="service-topic-mark">
                      <ActiveThemeIcon />
                    </div>
                    <span>{normalizeText(active?.label || active?.kicker || visualCopy.overview)}</span>
                    <strong>{normalizeText(active?.title)}</strong>
                    <p>{activeVisual.examples[0] || activeVisual.highlights[0]}</p>
                    <div className="service-topic-metrics">
                      {activeVisual.highlights.map((item) => (
                        <small key={item}>{item}</small>
                      ))}
                    </div>
                  </div>
                  <div className="service-visual-illustration">
                    <img src={activeImage} alt="" loading="lazy" decoding="async" />
                  </div>
                </figure>
              </div>

              <div className="service-info-grid">
                <section className="service-info-card service-info-card--list">
                  <span className="service-info-label">{visualCopy.typical}</span>
                  <ul>
                    {activeVisual.examples.map((item, index) => {
                      const Icon = FEATURE_ICONS[index] || CheckCircle2;
                      return (
                        <li key={item}>
                          <span className="service-info-icon" aria-hidden="true">
                            <Icon />
                          </span>
                          <span>{item}</span>
                        </li>
                      );
                    })}
                  </ul>
                </section>

                <section className="service-info-card">
                  <span className="service-info-label">{visualCopy.details}</span>
                  <div className="service-detail-list">
                    {(activeVisual.detailParagraphs.length ? activeVisual.detailParagraphs : [visualCopy.ctaSub]).map((paragraph, index) => {
                      const Icon = DETAIL_ICONS[index] || FileText;
                      return (
                        <div className="service-detail-item" key={paragraph}>
                          <Icon aria-hidden="true" />
                          <p>{paragraph}</p>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>

              <section className="service-process-card">
                <span className="service-info-label">{visualCopy.process}</span>
                <div className="service-process-steps">
                  {steps.map(([title, text, Icon], index) => (
                    <div className="service-process-step" key={title}>
                      <div className="service-process-body">
                        <b>{String(index + 1).padStart(2, '0')}</b>
                        <Icon aria-hidden="true" />
                        <strong>{title}</strong>
                        <p>{text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <div className="service-visual-cta">
                <div>
                  <strong>{activeCta}</strong>
                  <span>{visualCopy.ctaSub}</span>
                </div>
                <a href={getOfferHref(lang)} className="service-green-btn">
                  {activeCta} <ArrowRight aria-hidden="true" />
                </a>
              </div>
              </>
              )}
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}


