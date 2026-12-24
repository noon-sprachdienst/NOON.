import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import {
  COMPANY,
  getCanonicalUrl,
  getOrganizationSchema,
  getPageSchema,
  getWebsiteSchema,
  LANGUAGE_HOME_META,
  LOCATIONS,
  PRICE_PAGES,
  SEO_PAGES,
  SEO_LANGUAGES,
  SITE_URL,
} from '../src/data/seoPages.js';
import { getServiceNavigation } from '../src/data/serviceContent.js';
import { CONTENT_UPDATED } from '../src/data/pageUpgrades.js';
import { getPageContent, specialistServiceId } from './page-content.mjs';
import { homeExtraMarkup, simpleExtraMarkup } from './staticMain.mjs';
import { isSimplePageIndexed, SIMPLE_PAGE_CTA, SIMPLE_PAGE_META } from '../src/data/simplePages.js';
import { LEGAL_INFO, LEGAL_PAGES } from '../src/data/legalInfo.js';

function isListHeadingText(text = '') {
  return /^(wir übersetzen|typische|dazu gehören|dazu gehoren|häufig|haufig|so läuft|so lauft|these|typical|we translate|nous traduisons|nous proposons|نترجم|تشمل|نموذجية|типичные|ми перекладаємо|çevirdiğimiz)/i.test(text.trim());
}

function isQuestionText(text = '') {
  return /[?؟]\s*$/.test(text.trim());
}

function getSpecialistGroups(paragraphs) {
  const segments = [];
  for (let index = 0; index < paragraphs.length; index += 1) {
    const text = paragraphs[index];
    const next = paragraphs[index + 1];
    const looksLikeHeading = isListHeadingText(text) || (text.length <= 85 && next && next.length <= 130 && !isQuestionText(text));
    if (!looksLikeHeading) continue;

    const items = [];
    for (let cursor = index + 1; cursor < paragraphs.length; cursor += 1) {
      const item = paragraphs[cursor];
      if (!item || isQuestionText(item)) break;
      if (item.length > 150) break;
      if (isListHeadingText(item) && items.length) break;
      items.push(item);
    }

    if (items.length >= 2) {
      segments.push({ title: text.replace(/:$/, ''), items: items.slice(0, 8) });
      index += items.length;
    }
  }
  return segments.slice(0, 8);
}

const SPECIALIST_HUB_LINK = {
  de: 'Alle Fachübersetzungen im Überblick',
  en: 'See all specialist translation services',
  ar: 'عرض جميع الترجمات المتخصصة',
  tr: 'Tüm uzman çevirileri görüntüle',
  ru: 'Все профильные переводы',
  fr: 'Voir toutes les traductions spécialisées',
  uk: 'Переглянути всі фахові переклади',
};

function specialistFallbackMarkup(page, activeService) {
  const paragraphs = (activeService.paragraphs || []).filter(Boolean);
  const longParagraphs = paragraphs.filter((item) => item.length > 125 && !isQuestionText(item));
  const groups = getSpecialistGroups(paragraphs);
  const questionIndex = paragraphs.findIndex(isQuestionText);
  const ctaAnswer = questionIndex >= 0 ? paragraphs[questionIndex + 1] : '';
  const ctaParagraph = questionIndex >= 0
    ? [paragraphs[questionIndex], ctaAnswer].filter(Boolean).join(' ')
    : (longParagraphs[longParagraphs.length - 1] || '');
  const intro = paragraphs[0] || page.intro;
  const competence = longParagraphs[1] && longParagraphs[1] !== intro ? longParagraphs[1] : '';
  const nationwideCandidate = [...longParagraphs].reverse().find((item) => (
    item !== intro && item !== competence && item !== ctaAnswer && item !== ctaParagraph
  ));
  const nationwide = nationwideCandidate || '';
  const servicesHref = page.lang === 'de' ? '/leistungen/' : `/${page.lang}/leistungen/`;
  const hubLinkLabel = SPECIALIST_HUB_LINK[page.lang] || SPECIALIST_HUB_LINK.de;

  const groupsHtml = groups
    .map((group) => `<section><h3>${escapeHtml(group.title)}</h3><ul>${group.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul></section>`)
    .join('');

  return `<main><article>
    <p>${escapeHtml(page.eyebrow)}</p>
    <h1>${escapeHtml(page.title)}</h1>
    <p>${escapeHtml(intro)}</p>
    ${competence ? `<p>${escapeHtml(competence)}</p>` : ''}
    ${groupsHtml}
    ${nationwide ? `<p>${escapeHtml(nationwide)}</p>` : ''}
    ${ctaParagraph ? `<p>${escapeHtml(ctaParagraph)}</p>` : ''}
    ${page.sectionsBelowPanel ? sectionsMarkup(page) : ''}
    <p><a href="${quoteHref(page.lang)}">${escapeHtml(page.cta || 'Kostenloses Angebot anfordern')}</a></p>
    <p><a href="${servicesHref}">${escapeHtml(hubLinkLabel)}</a></p>
  </article></main>`;
}

const distDir = join(process.cwd(), 'dist');
const template = await readFile(join(distDir, 'index.html'), 'utf8');

// SEO pages render with the SeoLanding chunk (page content), which the app would only request after
// the main file has run. Preloading it lets the browser download both at the same time.
// The list comes from Vite's build manifest, which is removed afterwards (it is not needed online).
// The specialist pages also need the chunk of their illustrated panel.
let seoPreload = '';
let specialistPreload = '';
try {
  const manifest = JSON.parse(await readFile(join(distDir, '.vite', 'manifest.json'), 'utf8'));
  const preloadFor = (...keys) => {
    const files = new Set();
    const visit = (key) => {
      const item = manifest[key];
      if (!item || item.isEntry || files.has(item.file)) return;
      files.add(item.file);
      (item.imports || []).forEach(visit);
    };
    keys.forEach(visit);
    return [...files].filter((file) => !template.includes(file))
      .map((file) => `  <link rel="modulepreload" crossorigin href="/${file}">`).join('\n');
  };
  seoPreload = preloadFor('src/pages/SeoLanding.jsx');
  specialistPreload = preloadFor('src/pages/SeoLanding.jsx', 'src/components/Services.jsx');
} catch {
  // No manifest: the pages still work, just without the preload.
}
await rm(join(distDir, '.vite'), { recursive: true, force: true });

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function setTag(html, matcher, replacement) {
  return matcher.test(html) ? html.replace(matcher, replacement) : html.replace('</head>', `  ${replacement}\n</head>`);
}

const ALL_PAGES = [...SEO_PAGES, ...PRICE_PAGES];
const SEO_PAGE_SET = new Set(SEO_PAGES);

function localPath(lang, path) {
  return lang === 'de' ? path : `/${lang}${path}`;
}

function linkPath(path) {
  return path === '/' ? '/' : `${path.replace(/\/+$/, '')}/`;
}

function quoteHref(lang) {
  return `${linkPath(localPath(lang, '/angebot'))}#contact`;
}

function homePath(lang) {
  return lang === 'de' ? '/' : `/${lang}/`;
}

function pageAlternates(page) {
  if (!page?.group) return [];
  return ALL_PAGES
    .filter((item) => item.group === page.group)
    .map((item) => ({ lang: SEO_LANGUAGES[item.lang]?.html || item.lang, href: getCanonicalUrl(item.path) }));
}

// x-default = the German version of the same page (not one fixed page for the whole site).
function xDefaultFor(page) {
  const german = page?.group ? ALL_PAGES.find((item) => item.group === page.group && item.lang === 'de') : null;
  return getCanonicalUrl(german?.path || page.path);
}

const FOOTER_LABELS = {
  de: { home: 'Startseite', services: 'Leistungen', interpreting: 'Dolmetschen', specialist: 'Fachübersetzungen', cities: 'Standorte', languages: 'Sprachen' },
  en: { home: 'Home', services: 'Services', interpreting: 'Interpreting', specialist: 'Specialist translations', cities: 'Locations', languages: 'Languages' },
  ar: { home: 'الرئيسية', services: 'الخدمات', interpreting: 'الترجمة الفورية', specialist: 'الترجمات المتخصصة', cities: 'الفروع', languages: 'اللغات' },
  tr: { home: 'Ana sayfa', services: 'Hizmetler', interpreting: 'Tercümanlık', specialist: 'Uzmanlık çevirileri', cities: 'Şubeler', languages: 'Diller' },
  ru: { home: 'Главная', services: 'Услуги', interpreting: 'Устный перевод', specialist: 'Специализированные переводы', cities: 'Филиалы', languages: 'Языки' },
  fr: { home: 'Accueil', services: 'Services', interpreting: 'Interprétariat', specialist: 'Traductions spécialisées', cities: 'Agences', languages: 'Langues' },
  uk: { home: 'Головна', services: 'Послуги', interpreting: 'Усний переклад', specialist: 'Фахові переклади', cities: 'Філії', languages: 'Мови' },
};

function cleanLabel(text = '') {
  return String(text).replace(/\.$/, '');
}

function linkList(items) {
  return `<ul>${items.map(({ href, label }) => `<li><a href="${linkPath(href)}">${escapeHtml(cleanLabel(label))}</a></li>`).join('')}</ul>`;
}

// Plain crawlable link block appended to every prerendered page (inside #root,
// so React replaces it on mount). Uses <footer>, never <nav>: the loader in
// index.html waits for React's <nav> before hiding.
function siteLinksMarkup(lang) {
  const labels = FOOTER_LABELS[lang] || FOOTER_LABELS.de;
  const services = SEO_PAGES.filter((item) => item.lang === lang && item.kind === 'service');
  const translation = services.filter((item) => item.serviceGroup === 'translation');
  const interpreting = services.filter((item) => item.serviceGroup === 'interpreting');
  const specialist = services.filter((item) => item.serviceGroup === 'specialist');
  const pricing = PRICE_PAGES.find((item) => item.lang === lang);
  const cities = SEO_PAGES.filter((item) => item.lang === lang && item.kind === 'location');
  const simpleLink = (path) => ({ href: localPath(lang, path), label: (SIMPLE_PAGE_META[path][lang] || SIMPLE_PAGE_META[path].de).heading });
  const general = [
    { href: homePath(lang), label: labels.home },
    ...translation.map((item) => ({ href: item.path, label: item.title })),
    ...(pricing ? [{ href: pricing.path, label: pricing.eyebrow || pricing.title }] : []),
    { href: localPath(lang, '/leistungen'), label: labels.services },
    // The nav links these pages only after JavaScript runs; the static footer gives crawlers a plain link.
    ...['/fachuebersetzungen', '/angebot', '/termin', '/bewerbung'].map(simpleLink),
  ];
  const languages = Object.entries(SEO_LANGUAGES).map(([code, meta]) => ({ href: homePath(code), label: meta.label }));
  const languagePages = SEO_PAGES.filter((item) => item.lang === lang && item.serviceGroup === 'language');
  const documentPages = SEO_PAGES.filter((item) => item.lang === lang && item.serviceGroup === 'document');
  const guidePages = SEO_PAGES.filter((item) => item.lang === lang && item.serviceGroup === 'guide');
  return `<footer>`
    + `<h2>${escapeHtml(labels.services)}</h2>${linkList(general)}`
    + `<h2>${escapeHtml(labels.interpreting)}</h2>${linkList(interpreting.map((item) => ({ href: item.path, label: item.eyebrow || item.title })))}`
    + `<h2>${escapeHtml(labels.specialist)}</h2>${linkList(specialist.map((item) => ({ href: item.path, label: item.eyebrow || item.title })))}`
    + `<h2>${escapeHtml(labels.cities)}</h2>${linkList(cities.map((item) => ({ href: item.path, label: item.location?.city || item.eyebrow })))}`
    + (documentPages.length ? `<h2>Dokumente übersetzen</h2>${linkList(documentPages.map((item) => ({ href: item.path, label: item.eyebrow })))}` : '')
    + (languagePages.length ? `<h2>Übersetzer nach Sprache</h2>${linkList(languagePages.map((item) => ({ href: item.path, label: item.title })))}` : '')
    + (guidePages.length ? `<h2>Ratgeber</h2>${linkList(guidePages.map((item) => ({ href: item.path, label: item.title })))}` : '')
    + `<h2>${escapeHtml(labels.languages)}</h2>${linkList(languages)}`
    + `</footer>`;
}

function fillRoot(html, markup, lang) {
  return html.replace('<div id="root"></div>', `<div id="root">${markup}${siteLinksMarkup(lang)}</div>`);
}

function sectionsMarkup(page) {
  const sections = page.sections
    .map(([title, text, links]) => `<section><h2>${escapeHtml(title)}</h2><p>${escapeHtml(text).replaceAll('\n', '<br>')}</p>${links?.length ? linkList(links) : ''}</section>`)
    .join('');
  const faqs = page.faqs?.length
    ? `<section><h2>${page.lang === 'de' ? 'Häufige Fragen' : 'FAQ'}</h2>${page.faqs.map(([question, answer]) => `<h3>${escapeHtml(question)}</h3><p>${escapeHtml(answer)}</p>`).join('')}</section>`
    : '';
  return `${sections}${faqs}`;
}

function fallbackMarkup(page) {
  const branch = page.kind === 'location' && page.location?.street ? page.location : null;
  const branchInfo = branch
    ? `<p>${escapeHtml(`${COMPANY.name}, ${branch.street}, ${branch.postalCode} ${branch.city}`)} · Tel. <a href="${(branch.phone?.href) || `tel:${COMPANY.telephone}`}">${escapeHtml(branch.phone?.label || '+49 160 956 27 666')}</a></p>`
    : '';
  return `<main><article><p>${escapeHtml(page.eyebrow)}</p><h1>${escapeHtml(page.title)}</h1><p>${escapeHtml(page.intro)}</p>${branchInfo}${sectionsMarkup(page)}<p><a href="${quoteHref(page.lang)}">${escapeHtml(page.cta || 'Kostenloses Angebot anfordern')}</a></p></article></main>`;
}

// index.html carries an old hand-written LocalBusiness (one Osnabrück address, open 24/7, all
// profiles in sameAs). Every prerendered page replaces it with the schema built from the data.
function setSchemas(html, schemas) {
  const withoutTemplate = html.replace(/\s*<!-- JSON-LD: LocalBusiness -->\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, '');
  if (withoutTemplate === html) throw new Error('index.html no longer has the LocalBusiness JSON-LD block that setSchemas replaces.');
  return withoutTemplate.replace('</head>', `${schemas.map((schema) => `  <script type="application/ld+json">${JSON.stringify(schema)}</script>`).join('\n')}\n</head>`);
}

function pageContentJson(page) {
  return JSON.stringify(getPageContent(page));
}

function renderPage(page) {
  const canonical = getCanonicalUrl(page.path);
  const schemas = [getOrganizationSchema(), getWebsiteSchema(), ...getPageSchema(page)];
  const alternates = pageAlternates(page);
  const htmlLang = SEO_LANGUAGES[page.lang]?.html || 'de-DE';
  const htmlDir = page.lang === 'ar' ? 'rtl' : 'ltr';
  let html = template;
  html = html.replace(/<html[^>]*>/, `<html lang="${htmlLang}" dir="${htmlDir}">`);
  html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page.metaTitle || page.title)}</title>`);
  html = setTag(html, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeHtml(page.description)}" />`);
  html = setTag(html, /<meta name="robots" content="[^"]*"\s*\/?>/, `<meta name="robots" content="index, follow" />`);
  html = setTag(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonical}" />`);
  html = setTag(html, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`);
  html = setTag(html, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeHtml(page.metaTitle || page.title)}" />`);
  html = setTag(html, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escapeHtml(page.description)}" />`);
  html = html.replace(/\s*<link rel="alternate" hrefLang="[^"]*" href="[^"]*"\s*\/?>/g, '');
  html = html.replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*"\s*\/?>/g, '');
  html = html.replace('</head>', `${alternates.map((item) => `  <link rel="alternate" hreflang="${item.lang}" href="${item.href}" />`).join('\n')}\n  <link rel="alternate" hreflang="x-default" href="${xDefaultFor(page)}" />\n</head>`);
  html = setSchemas(html, schemas);
  const activeService = page.kind === 'service' && page.serviceGroup === 'specialist'
    ? getServiceNavigation(page.lang).find((item) => item.id === page.serviceNavId)
    : null;
  const markup = activeService ? specialistFallbackMarkup(page, activeService) : fallbackMarkup(page);
  html = fillRoot(html, markup, page.lang);
  if (SEO_PAGE_SET.has(page)) {
    const preload = specialistServiceId(page) ? specialistPreload : seoPreload;
    if (preload) html = html.replace('</head>', `${preload}\n</head>`);
    html = html.replace('</body>', () => `<script type="application/json" id="page-content">${pageContentJson(page).replaceAll('<', '\\u003c')}</script>\n</body>`);
  }
  return html;
}

const prerenderPages = [...SEO_PAGES];
const languageHomePages = Object.entries(SEO_LANGUAGES)
  .filter(([code]) => code !== 'de')
  .map(([code, meta]) => ({ code, path: `/${code}`, meta }));
const pricingPages = PRICE_PAGES;

const simplePages = Object.entries(SEO_LANGUAGES).flatMap(([lang]) => (
  Object.entries(SIMPLE_PAGE_META).map(([path, metaByLang]) => ({
    lang,
    path: lang === 'de' ? path : `/${lang}${path}`,
    indexed: isSimplePageIndexed(path, lang),
    ...(metaByLang[lang] || metaByLang.de),
  }))
));

for (const page of prerenderPages) {
  const target = join(distDir, page.path.slice(1), 'index.html');
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, renderPage(page), 'utf8');
  const contentTarget = join(distDir, 'page-content', `${page.path.slice(1)}.json`);
  await mkdir(dirname(contentTarget), { recursive: true });
  await writeFile(contentTarget, pageContentJson(page), 'utf8');
}

for (const page of pricingPages) {
  const target = join(distDir, page.path.slice(1), 'index.html');
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, renderPage(page), 'utf8');
}

function renderSimplePage(page) {
  const canonical = getCanonicalUrl(page.path);
  const htmlLang = SEO_LANGUAGES[page.lang]?.html || 'de-DE';
  const htmlDir = page.lang === 'ar' ? 'rtl' : 'ltr';
  const basePath = page.path.replace(/^\/(de|en|ar|tr|ru|fr|uk)/, '');
  const alternates = Object.entries(SEO_LANGUAGES).filter(([lang]) => isSimplePageIndexed(basePath, lang)).map(([lang, meta]) => (
    `  <link rel="alternate" hreflang="${meta.html}" href="${getCanonicalUrl(lang === 'de' ? basePath : `/${lang}${basePath}`)}" />`
  ));
  let html = template;
  html = html.replace(/<html[^>]*>/, `<html lang="${htmlLang}" dir="${htmlDir}">`);
  html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`);
  html = setTag(html, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeHtml(page.description)}" />`);
  html = setTag(html, /<meta name="robots" content="[^"]*"\s*\/?>/, `<meta name="robots" content="${page.indexed ? 'index' : 'noindex'}, follow" />`);
  html = setTag(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonical}" />`);
  html = setTag(html, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`);
  html = setTag(html, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeHtml(page.title)}" />`);
  html = setTag(html, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escapeHtml(page.description)}" />`);
  html = html.replace(/\s*<link rel="alternate" hrefLang="[^"]*" href="[^"]*"\s*\/?>/g, '');
  html = html.replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*"\s*\/?>/g, '');
  html = html.replace('</head>', `${alternates.join('\n')}\n  <link rel="alternate" hreflang="x-default" href="${getCanonicalUrl(basePath)}" />\n</head>`);
  html = setSchemas(html, [getOrganizationSchema(), getWebsiteSchema()]);
  html = fillRoot(html, `<main><article><h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.text)}</p>${simpleExtraMarkup(basePath, page.lang)}<p><a href="${quoteHref(page.lang)}">${escapeHtml(SIMPLE_PAGE_CTA[page.lang] || SIMPLE_PAGE_CTA.de)}</a></p></article></main>`, page.lang);
  return html;
}

for (const page of simplePages) {
  const target = join(distDir, page.path.slice(1), 'index.html');
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, renderSimplePage(page), 'utf8');
}

function languageHomeMarkup(meta, lang) {
  const services = SEO_PAGES.filter((item) => item.lang === lang && item.kind === 'service');
  const hubs = ['translation', 'specialist', 'interpreting', 'language']
    .map((group) => services.find((item) => item.serviceGroup === group && item.path.split('/').length === 3))
    .filter(Boolean);
  const pricing = PRICE_PAGES.find((item) => item.lang === lang);
  const sections = [...hubs, ...(pricing ? [pricing] : [])]
    .map((item) => `<section><h2><a href="${linkPath(item.path)}">${escapeHtml(cleanLabel(item.title))}</a></h2><p>${escapeHtml(item.description)}</p></section>`)
    .join('');
  return `<main><article><h1>${escapeHtml(meta.heading)}</h1><p>${escapeHtml(meta.description)}</p>${sections}${lang === 'de' ? homeExtraMarkup() : ''}<p><a href="${quoteHref(lang)}">${escapeHtml(meta.cta)}</a></p></article></main>`;
}

function renderLanguageHome(page) {
  const canonical = getCanonicalUrl(page.path);
  const meta = LANGUAGE_HOME_META[page.code] || LANGUAGE_HOME_META.de;
  let html = template;
  html = html.replace(/<html[^>]*>/, `<html lang="${page.meta.html}" dir="${page.code === 'ar' ? 'rtl' : 'ltr'}">`);
  html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`);
  html = setTag(html, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeHtml(meta.description)}" />`);
  html = setTag(html, /<meta name="robots" content="[^"]*"\s*\/?>/, `<meta name="robots" content="index, follow" />`);
  html = setTag(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonical}" />`);
  html = setTag(html, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`);
  html = setTag(html, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeHtml(meta.title)}" />`);
  html = setTag(html, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escapeHtml(meta.description)}" />`);
  html = html.replace(/\s*<link rel="alternate" hrefLang="[^"]*" href="[^"]*"\s*\/?>/g, '');
  html = html.replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*"\s*\/?>/g, '');
  const alternates = Object.entries(SEO_LANGUAGES).map(([code, meta]) => (
    `  <link rel="alternate" hreflang="${meta.html}" href="${getCanonicalUrl(code === 'de' ? '/' : `/${code}`)}" />`
  ));
  html = html.replace('</head>', `${alternates.join('\n')}\n  <link rel="alternate" hreflang="x-default" href="${getCanonicalUrl('/')}" />\n</head>`);
  // The hero map exists on the home pages only, so only they preload it.
  html = html.replace('</head>', '  <link rel="preload" as="image" href="/assets/world-map-hero.webp" fetchpriority="high" />\n</head>');
  html = setSchemas(html, [getOrganizationSchema(), getWebsiteSchema()]);
  html = fillRoot(html, languageHomeMarkup(meta, page.code), page.code);
  return html;
}

for (const page of languageHomePages) {
  const target = join(distDir, page.path.slice(1), 'index.html');
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, renderLanguageHome(page), 'utf8');
}

// Legal pages: real URLs for the footer links, noindex and outside the sitemap.
function legalMarkup(key) {
  const i = LEGAL_INFO;
  if (key === 'impressum') {
    return `<main><article><h1>Impressum</h1><h2>Angaben gemäß § 5 DDG</h2><p>${escapeHtml(i.company)}<br>Inhaber: ${escapeHtml(i.owner)}<br>${escapeHtml(i.street)}<br>${escapeHtml(i.postalCity)}<br>${escapeHtml(i.country)}</p>`
      + `<h2>Kontakt</h2><p>Mobil: ${escapeHtml(i.phone)}<br>E-Mail: ${escapeHtml(i.email)}</p>`
      + `<h2>Umsatzsteuer-ID</h2><p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: ${escapeHtml(i.vatId)}</p>`
      + `<h2>Weitere Standorte</h2><p>${i.offices.map(escapeHtml).join('<br>')}</p></article></main>`;
  }
  const heading = key === 'datenschutz' ? 'Datenschutzerklärung' : 'Allgemeine Geschäftsbedingungen';
  return `<main><article><h1>${heading}</h1><p>${escapeHtml(LEGAL_PAGES[`/${key}`].description)}</p><p><a href="/impressum/">Impressum</a> · <a href="/datenschutz/">Datenschutz</a> · <a href="/agb/">AGB</a></p></article></main>`;
}

for (const [path, page] of Object.entries(LEGAL_PAGES)) {
  const canonical = getCanonicalUrl(path);
  let html = template;
  html = html.replace(/<html[^>]*>/, '<html lang="de-DE" dir="ltr">');
  html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`);
  html = setTag(html, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeHtml(page.description)}" />`);
  html = setTag(html, /<meta name="robots" content="[^"]*"\s*\/?>/, '<meta name="robots" content="noindex, follow" />');
  html = setTag(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonical}" />`);
  html = setTag(html, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`);
  html = html.replace(/\s*<link rel="alternate" hrefLang="[^"]*" href="[^"]*"\s*\/?>/g, '');
  html = html.replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*"\s*\/?>/g, '');
  html = fillRoot(html, legalMarkup(page.key), 'de');
  const target = join(distDir, path.slice(1), 'index.html');
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html, 'utf8');
}

// /admin is rewritten to this untouched shell so it never shows homepage fallback text.
await writeFile(join(distDir, 'app-shell.html'), template, 'utf8');
await writeFile(join(distDir, 'index.html'), renderLanguageHome({ code: 'de', path: '/', meta: SEO_LANGUAGES.de }), 'utf8');

const sitemapEntries = [
  { path: '/', lang: 'de' },
  ...languageHomePages.map((page) => ({ path: page.path, lang: page.code })),
  ...simplePages.filter((page) => page.indexed),
  ...pricingPages,
  ...SEO_PAGES,
// lastmod is the newer of the page's own date and CONTENT_UPDATED: page.updated alone
// hid later content edits (e.g. Berlin, 12.12.2026). ISO dates compare as strings.
].map(({ path, lang }) => {
  const dates = [SEO_PAGES.find((page) => page.path === path)?.updated, CONTENT_UPDATED[path]].filter(Boolean).sort();
  return { path, lang, updated: dates.at(-1) };
});
const urlset = (entries) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map(({ path, updated }) => `  <url><loc>${getCanonicalUrl(path)}</loc>${updated ? `<lastmod>${updated}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
// sitemap.xml stays the complete list (robots.txt, Search Console, Bing and the deploy checks
// read it). The per-language files and their index are submitted in Search Console as well,
// so its page-indexing report can be filtered by language.
await writeFile(join(distDir, 'sitemap.xml'), urlset(sitemapEntries), 'utf8');
const sitemapLangs = Object.keys(SEO_LANGUAGES).filter((code) => sitemapEntries.some((entry) => entry.lang === code));
for (const code of sitemapLangs) {
  await writeFile(join(distDir, `sitemap-${code}.xml`), urlset(sitemapEntries.filter((entry) => entry.lang === code)), 'utf8');
}
const unassigned = sitemapEntries.filter((entry) => !sitemapLangs.includes(entry.lang));
if (unassigned.length) throw new Error(`Sitemap pages without a known language: ${unassigned.map((entry) => entry.path).join(', ')}`);
await writeFile(join(distDir, 'sitemap-index.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapLangs.map((code) => `  <sitemap><loc>${SITE_URL}/sitemap-${code}.xml</loc></sitemap>`).join('\n')}
</sitemapindex>
`, 'utf8');

// /llms.txt (llmstxt.org): a short Markdown summary for AI assistants (ChatGPT, Copilot,
// Perplexity, Gemini). Built from the same data as the pages, so offices and links stay current.
function llmsLink(path) {
  const page = [...SEO_PAGES, ...PRICE_PAGES].find((item) => item.path === path);
  if (!page) throw new Error(`llms.txt links a page that does not exist: ${path}`);
  return `- [${cleanLabel(page.metaTitle || page.title).replace(/\s*\|\s*Noon[^|]*$/, '')}](${getCanonicalUrl(path)}): ${page.description}`;
}
const llmsGuides = SEO_PAGES.filter((page) => page.lang === 'de' && page.serviceGroup === 'guide' && page.path !== '/de/ratgeber');
const llmsTxt = `# ${COMPANY.name}

> Übersetzungsbüro und Dolmetscherdienst in Deutschland (seit ${COMPANY.foundingDate}): beglaubigte Übersetzungen durch ermächtigte Übersetzer, Fachübersetzungen und Dolmetscher für Behörde, Standesamt, Notar, Gericht und Arzt – in alle gängigen Sprachen, bundesweit digital und in ${LOCATIONS.length} eigenen Büros.

## Fakten

- Beglaubigte Übersetzung ab 39 € pro Dokument, Festpreis vorab.
- Dolmetschen ab 85 € pro Stunde, vor Ort, per Video oder Telefon.
- Fachübersetzung ab 0,12 € pro Wort (Recht, Medizin, Wirtschaft, Technik, IT).
- Lieferung in 2–3 Werktagen; Express am selben Tag in etwa 4–5 Stunden.
- Bestellung online: Foto oder Scan per WhatsApp, E-Mail oder Formular; Übersetzung als PDF und auf Wunsch per Post.
- Kontakt: ${COMPANY.email}, ${COMPANY.telephone} (${COMPANY.hours}).
- Welche Übersetzung anerkannt wird, entscheidet die jeweilige Behörde.

## Büros

${LOCATIONS.map((location) => `- [${location.city}](${getCanonicalUrl(`/de/standorte/${location.slug}`)}): ${location.street}, ${location.postalCode} ${location.city}`).join('\n')}

Für weitere Städte arbeiten wir digital; persönliche Termine nach Vereinbarung.

## Leistungen

${['/de/beglaubigte-uebersetzungen', '/de/dolmetschen', '/de/fachuebersetzungen', '/de/sprachen', '/preise'].map(llmsLink).join('\n')}
- [Kostenloses Angebot anfordern](${getCanonicalUrl('/angebot')})

## Ratgeber

${llmsGuides.map((page) => llmsLink(page.path)).join('\n')}

## Andere Sprachen

${PRICE_PAGES.filter((page) => page.lang !== 'de').map((page) => `- [${SEO_LANGUAGES[page.lang].label}](${getCanonicalUrl(`/${page.lang}`)})`).join('\n')}
`;
await writeFile(join(distDir, 'llms.txt'), llmsTxt, 'utf8');

let notFoundHtml = template;
notFoundHtml = notFoundHtml.replace(/<html[^>]*>/, '<html lang="de-DE" dir="ltr">');
notFoundHtml = setTag(notFoundHtml, /<title>[\s\S]*?<\/title>/, '<title>Seite nicht gefunden (404) | Noon Übersetzungsbüro</title>');
notFoundHtml = setTag(notFoundHtml, /<meta name="description" content="[^"]*"\s*\/?>/, '<meta name="description" content="Die angeforderte Seite existiert nicht oder wurde verschoben." />');
notFoundHtml = setTag(notFoundHtml, /<meta name="robots" content="[^"]*"\s*\/?>/, '<meta name="robots" content="noindex, follow" />');
notFoundHtml = notFoundHtml.replace(/\s*<link rel="canonical" href="[^"]*"\s*\/?>/, '');
notFoundHtml = notFoundHtml.replace('<div id="root"></div>', '<div id="root"><main><article><h1>Seite nicht gefunden</h1><p>Die angeforderte Seite existiert nicht oder wurde verschoben.</p><p><a href="/">Zur Startseite</a></p></article></main></div>');
await writeFile(join(distDir, '404.html'), notFoundHtml, 'utf8');

console.log(`Generated ${prerenderPages.length} SEO pages, ${pricingPages.length} pricing pages, ${simplePages.length} application pages, ${languageHomePages.length} language home pages, sitemap.xml, and 404.html for ${COMPANY.name}.`);
