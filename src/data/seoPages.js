import { getServiceNavigation, serviceUi } from './serviceContent.js';

import { LANGUAGE_PAGES } from './languagePages.js';
import { applyPageSeo } from './pageTitles.js';
import { GOOGLE_PROFILES, googleProfileUrl } from '../config/contact.js';
import { DELIVERY_SECTION, DOCUMENT_LINKS, INTERPRETER_LINKS, LANGUAGE_LINKS, LANGUAGES_TEXT } from './contentLinks.js';
import { NEW_PAGES_DE, PAGE_UPGRADES } from './pageUpgrades.js';
import { CITY_HUBS, LANDING_PAGES, OFFICE_SECTIONS, REVIEW_QUOTES } from './landing/index.js';
import { FOREIGN_UPGRADES } from './landing/foreign.js';
import { DEEP_SECTIONS } from './landing/deepSections.js';
import { PHASE1, UPDATED_PHASE1 } from './landing/phase1.js';

export const SITE_URL = 'https://www.noon-sprachdienst.de';

export const COMPANY = {
  name: 'Noon Dolmetscher & Übersetzungsbüro',
  email: 'info@noon-sprachdienst.de',
  telephone: '+4916095627666',
  hours: 'Büros Montag bis Donnerstag 8–18 Uhr, Freitag 8–17 Uhr, Samstag 8–18 Uhr; Anfragen per Telefon, WhatsApp, E-Mail und Online-Formular rund um die Uhr, jeden Tag',
  foundingDate: '2019',
};

// Office hours, the same in every office and on the Google Business Profiles (03.12.2026;
// Saturday added 09.12.2026).
const OFFICE_HOURS = [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Saturday'],
    opens: '08:00',
    closes: '18:00',
  },
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Friday'],
    opens: '08:00',
    closes: '17:00',
  },
];

// Requests (phone, WhatsApp, e-mail, form) are taken around the clock, as the "Online operating
// hours" on the Google profiles. Schema.org puts these on ContactPoint.hoursAvailable.
const OPEN_24_7 = {
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  opens: '00:00',
  closes: '23:59',
};

// Confirmed starting prices, as structured data: AI assistants and search engines read them
// to answer "what does a certified translation cost" with Noon's own numbers.
const PRICE_OFFERS = [
  ['Beglaubigte Übersetzung', '/de/beglaubigte-uebersetzungen/', 39, 'pro Dokument'],
  ['Fachübersetzung', '/de/fachuebersetzungen/', 0.12, 'pro Wort'],
  ['Dolmetschen', '/de/dolmetschen/', 85, 'pro Stunde'],
].map(([name, path, minPrice, unitText]) => ({
  '@type': 'Offer',
  itemOffered: { '@type': 'Service', name, url: `https://www.noon-sprachdienst.de${path}` },
  priceSpecification: { '@type': 'PriceSpecification', minPrice, priceCurrency: 'EUR', unitText },
}));

export const SEO_LANGUAGES = {
  de: { html: 'de-DE', label: 'Deutsch', prefix: '/de' },
  en: { html: 'en', label: 'English', prefix: '/en' },
  ar: { html: 'ar', label: 'العربية', prefix: '/ar' },
  tr: { html: 'tr', label: 'Türkçe', prefix: '/tr' },
  ru: { html: 'ru', label: 'Русский', prefix: '/ru' },
  fr: { html: 'fr', label: 'Français', prefix: '/fr' },
  uk: { html: 'uk', label: 'Українська', prefix: '/uk' },
};

export const LANGUAGE_HOME_META = {
  de: {
    title: 'Übersetzungsbüro & Dolmetscher – beglaubigt, 190+ Sprachen | Noon',
    description: 'Beglaubigte Übersetzungen ab 39 € und Dolmetscher in 190+ Sprachen – rund um die Uhr online anfragen, Festpreis vorab, Express am selben Tag.',
    heading: 'Beglaubigte Übersetzungen & Dolmetschen in 190+ Sprachen',
    cta: 'Kostenloses Angebot anfordern',
  },
  en: {
    title: 'Translation Office – Certified Translations, 190+ Languages | Noon',
    description: 'Certified translations from €39 and interpreters in 190+ languages – request online 24/7, fixed price up front, same-day express. Across Germany.',
    heading: 'Certified translations & interpreting in 190+ languages',
    cta: 'Request a free quote',
  },
  ar: {
    title: 'نون للخدمات اللغوية — ترجمات معتمدة وترجمة فورية بأكثر من 190 لغة',
    description: 'ترجمات معتمدة من 39 € ومترجمون فوريون بأكثر من 190 لغة – اطلب أونلاين 24/7 كل يوم، سعر ثابت مسبقًا، وخدمة مستعجلة في نفس اليوم في كل ألمانيا.',
    heading: 'ترجمات معتمدة وترجمة فورية بأكثر من 190 لغة',
    cta: 'اطلب عرض سعر مجاني',
  },
  tr: {
    title: 'Noon Übersetzungsbüro – 190+ Dilde Yeminli Çeviri ve Tercümanlık',
    description: '39 €’dan başlayan yeminli çeviriler ve 190+ dilde tercümanlık – 7/24 online talep, önceden sabit fiyat, aynı gün ekspres. Tüm Almanya’da.',
    heading: '190+ dilde yeminli çeviri ve tercümanlık',
    cta: 'Ücretsiz teklif alın',
  },
  ru: {
    title: 'Бюро переводов – заверенные переводы, 190+ языков | Noon',
    description: 'Заверенные переводы от 39 € и устные переводчики на 190+ языках – заявки онлайн 24/7, фиксированная цена заранее, срочно в тот же день.',
    heading: 'Заверенные переводы и устный перевод на 190+ языках',
    cta: 'Запросить бесплатное предложение',
  },
  fr: {
    title: 'Bureau de traduction – traductions certifiées, 190+ langues | Noon',
    description: 'Traductions certifiées dès 39 € et interprètes en 190+ langues – demande en ligne 24h/24, 7j/7, prix fixe à l’avance, express le jour même.',
    heading: 'Traductions certifiées et interprétation en 190+ langues',
    cta: 'Demander un devis gratuit',
  },
  uk: {
    title: 'Бюро перекладів – засвідчені переклади, 190+ мов | Noon',
    description: 'Засвідчені переклади від 39 € та усні перекладачі 190+ мовами – заявки онлайн 24/7, фіксована ціна наперед, терміново в той самий день.',
    heading: 'Завірені переклади та усний переклад 190+ мовами',
    cta: 'Замовити безкоштовну пропозицію',
  },
};

export const LOCATIONS = [
  { slug: 'osnabrueck', city: 'Osnabrück', street: 'Rosenplatz 17', postalCode: '49074', image: 'osnabrueck.jpg', hq: true },
  { slug: 'stuttgart', city: 'Stuttgart', street: 'Friedrichstraße 15', postalCode: '70174', image: 'stuttgart.jpg' },
  { slug: 'berlin', city: 'Berlin', street: 'Potsdamer Str. 63', postalCode: '10785', image: 'berlin.jpg' },
  { slug: 'bielefeld', city: 'Bielefeld', street: 'Teichstraße 24', postalCode: '33615', image: 'bielefeld.jpg' },
  { slug: 'mainz', city: 'Mainz', street: 'Richard-Wagner-Straße 13', postalCode: '55118', image: 'mainz.jpg' },
  { slug: 'kiel', city: 'Kiel', street: 'Bothwellstraße 25', postalCode: '24143', image: 'kiel.jpg', phone: { href: 'tel:+4915567478943', label: '+49 15567 478943', e164: '+4915567478943' }, whatsappUrl: 'https://wa.me/4915567478943' },
  // Optional per branch: `whatsappUrl` sends WhatsApp buttons on that office page to the branch number.
];

const deFaqs = {
  certified: [
    ['Werden beglaubigte Übersetzungen von Behörden akzeptiert?', 'Ja. Unsere beglaubigten Übersetzungen werden von beeidigten Übersetzern erstellt und sind für Behörden, Standesämter, Gerichte, Hochschulen und Notariate geeignet.'],
    ['Kann ich Dokumente per WhatsApp senden?', 'Ja. Ein gut lesbares Foto oder ein Scan reicht meistens für die Angebotserstellung. Wir sagen Ihnen vorab, ob ein Original benötigt wird.'],
    ['Wie schnell ist eine beglaubigte Übersetzung fertig?', 'Viele Standarddokumente sind in wenigen Werktagen fertig. Für eilige Fälle prüfen wir Express-Bearbeitung innerhalb von 24 Stunden.'],
  ],
  interpreting: [
    ['Für welche Termine bieten Sie Dolmetscher an?', 'Wir organisieren Dolmetscher für Behörden, Standesamt, Notar, Gericht, Kliniken, Unternehmen, Konferenzen sowie Video- und Telefontermine.'],
    ['Welche Informationen benötigen Sie für eine Anfrage?', 'Wir benötigen Ort, Datum, Uhrzeit, Sprache, Thema des Termins und ob ein beeidigter Dolmetscher erforderlich ist.'],
    ['Sind kurzfristige Termine möglich?', 'Je nach Sprache und Ort prüfen wir kurzfristige Verfügbarkeit. Video- oder Telefondolmetschen kann bei sehr kurzfristigen Anfragen helfen.'],
  ],
  specialist: [
    ['Welche Fachgebiete übersetzen Sie?', 'Wir übersetzen Fachtexte aus Recht, Medizin, Dentalmedizin, Wirtschaft, Technik, Pharma, IT, Chemie, Biowissenschaften, Literatur und Industrie.'],
    ['Wie wird die Qualität gesichert?', 'Je nach Auftrag arbeiten wir mit Fachübersetzern, Terminologieprüfung und Vier-Augen-Prinzip.'],
    ['Wie wird der Preis berechnet?', 'Der Preis hängt von Fachgebiet, Umfang, Sprachkombination, Format und Lieferzeit ab. Sie erhalten vorab ein kostenloses Angebot.'],
  ],
};

const coreServicesDe = [
  {
    key: 'certified-translations',
    path: '/de/beglaubigte-uebersetzungen',
    kind: 'service',
    lang: 'de',
    group: 'certified-translations',
    eyebrow: 'Beglaubigte Übersetzungen',
    title: 'Beglaubigte Übersetzungen für Behörden, Gerichte und Standesämter.',
    description: 'Beglaubigte Übersetzungen von beeidigten Übersetzern: Urkunden, Zeugnisse, Führerscheine und amtliche Dokumente. Digital anfragen oder in sechs deutschen Städten abholen.',
    intro: 'Für offizielle Zwecke erhalten Sie eine vollständige, gestempelte Übersetzung von öffentlich bestellten und beeidigten Übersetzerinnen und Übersetzern. Senden Sie uns ein gut lesbares Foto oder einen Scan. Wir prüfen Ihre Unterlagen und erstellen ein transparentes Festpreisangebot.',
    highlights: ['Amtlich anerkannt', 'Express-Service möglich', 'PDF, Post oder Abholung'],
    sections: [
      ['Welche Dokumente übersetzen wir?', 'Wir übersetzen unter anderem Geburtsurkunden, Heiratsurkunden, Führerscheine, Zeugnisse, Diplome, Meldebescheinigungen, Gerichtsbeschlüsse, notarielle Unterlagen und weitere Dokumente für deutsche Behörden.'],
      ['Persönlich oder digital anfragen', 'Ihre Anfrage können Sie bequem per WhatsApp, E-Mail oder Webformular senden. Das Original wird nur benötigt, wenn die empfangende Stelle es ausdrücklich verlangt. Die fertige Übersetzung erhalten Sie digital, per Post oder zur Abholung in einem unserer Standorte.'],
      ['Beeidigte Fachkräfte und klare Abläufe', 'Wir informieren Sie vorab über Preis, Bearbeitungszeit und Lieferweg. Für eilige Fälle prüfen wir eine Express-Bearbeitung innerhalb von 24 Stunden.'],
    ],
    faqs: deFaqs.certified,
    serviceType: 'Beglaubigte Übersetzung',
    cta: 'Kostenloses Angebot anfordern',
  },
  {
    key: 'interpreting',
    path: '/de/dolmetschen',
    kind: 'service',
    lang: 'de',
    group: 'interpreting',
    eyebrow: 'Dolmetschen',
    title: 'Professionelle Dolmetscher für Termine in ganz Deutschland.',
    description: 'Dolmetscher für Behörden, Standesamt, Notar, Gerichte, Kliniken und Unternehmen. Vor Ort, per Video oder telefonisch in über 190 Sprachen.',
    intro: 'Ob Behördentermin, Trauung, notarielle Beurkundung oder Geschäftsgespräch: Wir vermitteln passende Dolmetscherinnen und Dolmetscher für Ihren Anlass und Ihre Sprachkombination.',
    highlights: ['Vor Ort oder online', 'Beeidigte Dolmetscher', 'Über 190 Sprachen'],
    sections: [
      ['Dolmetschen passend zu Ihrem Termin', 'Unser Netzwerk unterstützt Sie bei Terminen mit Behörden, Gerichten, Notariaten, Standesämtern, Kliniken und Unternehmen. Teilen Sie uns Ort, Datum, Sprache und Anlass mit.'],
      ['Auch kurzfristig erreichbar', 'Für viele Sprachen prüfen wir kurzfristige Verfügbarkeit. Video- und Telefondolmetschen sind eine flexible Lösung, wenn schnelle Unterstützung benötigt wird oder eine Anreise nicht sinnvoll ist.'],
      ['Spezialisierte Dolmetscharten', 'Wir organisieren Simultan-, Verhandlungs-, Video-, Telefon-, Standesamt-, Notar- und beeidigte Dolmetscher. Für Konferenzen planen wir auf Wunsch auch geeignete Teams und Technik.'],
    ],
    faqs: deFaqs.interpreting,
    serviceType: 'Dolmetschen',
    cta: 'Kostenlose Dolmetscheranfrage',
  },
  {
    key: 'specialist-translations',
    path: '/de/fachuebersetzungen',
    kind: 'service',
    lang: 'de',
    group: 'specialist-translations',
    eyebrow: 'Fachübersetzungen',
    title: 'Fachübersetzungen mit präziser Terminologie.',
    description: 'Professionelle Fachübersetzungen für Medizin, Recht, Wirtschaft, Technik, Pharma, IT, Chemie und Industrie. Terminologisch konsistent und fachlich geprüft.',
    intro: 'Fachtexte benötigen sprachliche Sicherheit und Verständnis für den jeweiligen Einsatzbereich. Unsere spezialisierten Übersetzer übertragen Terminologie, Ton und Inhalt verlässlich in die gewünschte Sprache.',
    highlights: ['Nach ISO 17100', 'Vier-Augen-Prinzip', '190+ Sprachen'],
    sections: [
      ['Fachwissen für anspruchsvolle Inhalte', 'Wir bearbeiten Texte aus Medizin und Dentalmedizin, Recht, Wirtschaft und Finanzen, Ingenieurwesen, Pharmazeutik, IT und Software, Chemie und Biowissenschaften sowie Industrie und Produktion.'],
      ['Passend für Zielgruppe und Einsatzbereich', 'Eine gute Fachübersetzung berücksichtigt Fachsprache, Normen, Zielgruppe und Verwendungszweck. Auf Wunsch erstellen wir Terminologielisten für wiederkehrende Inhalte und mehrsprachige Projekte.'],
      ['Kostenlose Anfrage mit klarer Einschätzung', 'Senden Sie uns Ihre Unterlagen oder eine kurze Projektbeschreibung. Sie erhalten Informationen zu Preis, Lieferzeit und Ablauf, bevor Sie sich entscheiden.'],
    ],
    faqs: deFaqs.specialist,
    serviceType: 'Fachübersetzung',
    cta: 'Kostenlose Fachübersetzungsanfrage',
  },
];

const documentPagesDe = [
  {
    slug: 'fuehrerschein-uebersetzung',
    group: 'driving-license-translation',
    eyebrow: 'Führerschein Übersetzung',
    title: 'Führerschein übersetzen lassen: beglaubigte Übersetzung für die Umschreibung.',
    description: 'Beglaubigte Führerschein-Übersetzung für deutsche Behörden, Fahrerlaubnisstellen und Umschreibung. Kostenloses Festpreisangebot anfordern.',
    intro: 'Wenn ein ausländischer Führerschein für eine deutsche Behörde, Fahrerlaubnisstelle oder Umschreibung benötigt wird, muss die Übersetzung korrekt, vollständig und amtlich verwertbar sein. NOON prüft Ihr Dokument und erstellt ein transparentes Angebot.',
    highlights: ['Für Behörden', 'Viele Herkunftsländer', 'Digital anfragen'],
    sections: [
      ['Für welche Fälle ist die Übersetzung geeignet?', 'Die Übersetzung kann für Fahrerlaubnisstellen, Anerkennung, Umschreibung, Versicherungen oder weitere offizielle Zwecke benötigt werden. Wir prüfen, ob eine beglaubigte Übersetzung sinnvoll ist.'],
      ['Ablauf', 'Senden Sie ein Foto oder einen Scan des Führerscheins. Wir prüfen Sprache, Lesbarkeit und Umfang und nennen Ihnen Preis, Lieferzeit und Ausgabeform.'],
      ['Sprachen', 'Wir bearbeiten Führerscheine unter anderem aus dem Arabischen, Türkischen, Ukrainischen, Russischen, Englischen, Französischen und vielen weiteren Sprachen.'],
    ],
    faqs: [
      ['Reicht ein Foto des Führerscheins?', 'Für die Angebotserstellung reicht meistens ein gut lesbares Foto oder ein Scan.'],
      ['Ist die Übersetzung beglaubigt?', 'Ja, wenn eine beglaubigte Übersetzung beauftragt wird, erfolgt sie durch beeidigte Übersetzer.'],
    ],
    serviceType: 'Führerschein Übersetzung',
  },
  {
    slug: 'heiratsurkunde-uebersetzung',
    group: 'marriage-certificate-translation',
    eyebrow: 'Heiratsurkunde Übersetzung',
    title: 'Heiratsurkunde übersetzen lassen: beglaubigte Übersetzung für Standesamt und Behörden.',
    description: 'Beglaubigte Übersetzung von Heiratsurkunden für Standesamt, Behörden, Visum, Familienzusammenführung und offizielle Verfahren.',
    intro: 'Heiratsurkunden werden häufig für Standesämter, Ausländerbehörden, Visumverfahren, Familienzusammenführung oder Namensänderungen benötigt. Wir übersetzen Ihre Urkunde vollständig und nachvollziehbar für offizielle Zwecke.',
    highlights: ['Für Standesamt', 'Beeidigte Übersetzer', 'Express möglich'],
    sections: [
      ['Typische Verwendungszwecke', 'Die Übersetzung wird oft für Standesamt, Ausländerbehörde, Einbürgerung, Familienzusammenführung, Gerichte oder internationale Behörden benötigt.'],
      ['Was wir benötigen', 'Senden Sie eine gut lesbare Kopie oder ein Foto der gesamten Urkunde inklusive Stempel, Randvermerken und Rückseite, falls vorhanden.'],
      ['Klare Lieferung', 'Sie erhalten vorab ein Angebot mit Preis und Lieferzeit. Die fertige Übersetzung kann digital, per Post oder – nach Terminvereinbarung – zur Abholung an einem Standort bereitgestellt werden.'],
    ],
    faqs: [
      ['Muss die Heiratsurkunde vollständig übersetzt werden?', 'Ja, für offizielle Zwecke werden in der Regel alle sichtbaren Angaben, Stempel und Vermerke übersetzt.'],
      ['Kann ich die Urkunde per WhatsApp senden?', 'Ja, ein gut lesbares Foto reicht für die Angebotsprüfung meistens aus.'],
    ],
    serviceType: 'Heiratsurkunde Übersetzung',
  },
  {
    slug: 'geburtsurkunde-uebersetzung',
    group: 'birth-certificate-translation',
    eyebrow: 'Geburtsurkunde Übersetzung',
    title: 'Geburtsurkunde übersetzen lassen: beglaubigte Übersetzung für Standesamt, Einbürgerung und Behörden.',
    description: 'Beglaubigte Übersetzung von Geburtsurkunden für Behörden, Standesamt, Schule, Universität, Einbürgerung und Familienverfahren.',
    intro: 'Geburtsurkunden werden in Deutschland häufig für Behörden, Standesämter, Schulen, Universitäten, Einbürgerung oder Familienverfahren benötigt. Wir erstellen eine beglaubigte Übersetzung für Ihren konkreten Zweck.',
    highlights: ['Amtlich verwertbar', 'Viele Sprachen', 'Schnelle Prüfung'],
    sections: [
      ['Für Behörden und offizielle Verfahren', 'Wir übersetzen Geburtsurkunden mit allen relevanten Angaben, Stempeln und Randvermerken für den Einsatz bei deutschen Stellen.'],
      ['Einfach anfragen', 'Senden Sie die Urkunde digital. Wir prüfen Lesbarkeit, Sprache und Umfang und teilen Ihnen Preis und Lieferzeit mit.'],
      ['Auch für Familienunterlagen', 'Wenn mehrere Dokumente zusammen benötigt werden, zum Beispiel Heiratsurkunde, Geburtsurkunden und Meldeunterlagen, erstellen wir ein gemeinsames Angebot.'],
    ],
    faqs: [
      ['Welche Sprachen übersetzen Sie?', 'Wir bearbeiten Geburtsurkunden in über 190 Sprachen, darunter Arabisch, Türkisch, Ukrainisch, Russisch, Englisch und Französisch.'],
      ['Wie bekomme ich die fertige Übersetzung?', 'Je nach Bedarf digital, per Post oder nach Terminvereinbarung zur Abholung an einem Standort.'],
    ],
    serviceType: 'Geburtsurkunde Übersetzung',
  },
  {
    slug: 'zeugnis-uebersetzung',
    group: 'certificate-translation',
    eyebrow: 'Zeugnis Übersetzung',
    title: 'Zeugnisse und Diplome beglaubigt übersetzen lassen.',
    description: 'Beglaubigte Zeugnisübersetzung für Schule, Universität, Anerkennung, Bewerbung und Behörden. Fachgerecht und vollständig.',
    intro: 'Zeugnisse, Diplome, Schulunterlagen und akademische Nachweise müssen für Bewerbungen, Anerkennung, Schule oder Universität präzise übertragen werden. Wir achten auf Noten, Fächer, Stempel und institutionelle Angaben.',
    highlights: ['Schule & Uni', 'Anerkennung', 'Bewerbung'],
    sections: [
      ['Für Bildung und Anerkennung', 'Wir übersetzen Schulzeugnisse, Diplome, Abschlussurkunden, Transcripts, Studiennachweise und weitere Bildungsunterlagen.'],
      ['Fachlich präzise', 'Notensysteme, Fachbezeichnungen und institutionelle Angaben werden sorgfältig übertragen. Bei Bedarf prüfen wir Hinweise für den Zielzweck.'],
      ['Mehrere Dokumente zusammen', 'Wenn mehrere Zeugnisse oder Anlagen vorhanden sind, senden Sie alles gemeinsam. Sie erhalten ein transparentes Gesamtangebot.'],
    ],
    faqs: [
      ['Ist die Übersetzung für Universitäten geeignet?', 'Ja, sofern die Universität eine beglaubigte Übersetzung akzeptiert. Bitte teilen Sie uns die Zielstelle mit.'],
      ['Können mehrere Zeugnisse zusammen beauftragt werden?', 'Ja, mehrere Dokumente können gemeinsam geprüft und kalkuliert werden.'],
    ],
    serviceType: 'Zeugnis Übersetzung',
  },
  {
    slug: 'standesamt-dolmetscher',
    group: 'registry-office-interpreter',
    eyebrow: 'Standesamt-Dolmetscher',
    title: 'Dolmetscher für Standesamt und Trauung anfragen.',
    description: 'Standesamt-Dolmetscher für Eheschließung, Anmeldung der Ehe und offizielle Termine. Vor Ort, zuverlässig und passend zur Sprachkombination.',
    intro: 'Für Termine beim Standesamt ist eine klare und verlässliche Verdolmetschung besonders wichtig. Wir prüfen passende Dolmetscher für Anmeldung der Eheschließung, Trauung und weitere standesamtliche Termine.',
    highlights: ['Trauung', 'Anmeldung der Ehe', 'Viele Sprachen'],
    sections: [
      ['Wann wird ein Dolmetscher benötigt?', 'Ein Dolmetscher kann erforderlich sein, wenn eine beteiligte Person den Termin nicht ausreichend auf Deutsch versteht oder das Standesamt dies verlangt.'],
      ['Was wir für die Anfrage benötigen', 'Bitte senden Sie Stadt, Standesamt, Datum, Uhrzeit, Sprachkombination und ob eine beeidigte Person erforderlich ist.'],
      ['Auch mit Übersetzung von Unterlagen', 'Wenn zusätzlich Urkunden, Ehefähigkeitszeugnisse oder weitere Dokumente übersetzt werden müssen, können wir beides gemeinsam prüfen.'],
    ],
    faqs: [
      ['Kann der Dolmetscher kurzfristig organisiert werden?', 'Je nach Sprache, Stadt und Termin prüfen wir kurzfristige Verfügbarkeit.'],
      ['Bieten Sie auch Urkundenübersetzungen für das Standesamt an?', 'Ja, wir können auch die benötigten Dokumente beglaubigt übersetzen.'],
    ],
    serviceType: 'Standesamt-Dolmetscher',
  },
  {
    slug: 'notardolmetscher',
    group: 'notary-interpreter',
    eyebrow: 'Notardolmetscher',
    title: 'Dolmetscher für notarielle Termine.',
    description: 'Notardolmetscher für Kaufvertrag, Vollmacht, Ehevertrag, Gesellschaftsgründung und notarielle Beurkundung anfragen.',
    intro: 'Notarielle Termine erfordern hohe sprachliche Genauigkeit. Wir organisieren Dolmetscher für Beurkundungen, Vollmachten, Verträge, Gesellschaftsgründungen und weitere notarielle Vorgänge.',
    highlights: ['Notartermine', 'Verträge', 'Vertraulich'],
    sections: [
      ['Für welche Termine?', 'Typische Fälle sind Kaufverträge, Vollmachten, Eheverträge, Erklärungen, Unternehmensgründungen und weitere notarielle Beurkundungen.'],
      ['Informationen für die Anfrage', 'Bitte nennen Sie Notariat, Datum, Uhrzeit, Sprachkombination, Thema und ob Unterlagen vorab geprüft werden können.'],
      ['Genauigkeit und Vertraulichkeit', 'Bei rechtlich relevanten Terminen achten wir auf zuverlässige Kommunikation, Diskretion und passende fachliche Erfahrung.'],
    ],
    faqs: [
      ['Muss der Dolmetscher beeidigt sein?', 'Das hängt vom Notariat und Vorgang ab. Bitte klären Sie die Anforderung vorab oder teilen Sie uns die Vorgabe mit.'],
      ['Können Verträge vorher übersetzt werden?', 'Ja, Vertrags- oder Vollmachtstexte können separat als Fachübersetzung geprüft werden.'],
    ],
    serviceType: 'Notardolmetscher',
  },
  {
    slug: 'gerichtsdolmetscher',
    group: 'court-interpreter',
    eyebrow: 'Gerichtsdolmetscher',
    title: 'Dolmetscher für Gerichtstermine anfragen.',
    description: 'Beeidigte Gerichtsdolmetscher für alle Sprachen: Strafverfahren, Familien-, Zivil- und Verwaltungsgericht sowie Anwaltstermine – vor Ort oder per Video.',
    intro: 'Vor Gericht zählt jedes Wort. Noon Dolmetscher & Übersetzungsbüro stellt beeidigte Dolmetscher für alle Sprachen – für Verhandlungen, Anhörungen und Vernehmungen ebenso wie für die Vorbereitung mit Ihrer Anwältin oder Ihrem Anwalt. Gerichte, Kanzleien, Behörden und Privatpersonen können uns direkt anfragen.',
    highlights: ['Beeidigte Dolmetscher', 'Alle Sprachen', 'Vor Ort oder per Video'],
    sections: [
      ['Beeidigte Dolmetscher für alle Sprachen', 'Wird vor Gericht mit Personen verhandelt, die nicht ausreichend Deutsch sprechen, ist ein Dolmetscher hinzuzuziehen (§ 185 GVG). Unsere Gerichtsdolmetscher sind allgemein beeidigt und arbeiten in allen Sprachen – darunter Arabisch mit syrischem, sudanesischem, libyschem, marokkanischem, algerischem und ägyptischem Dialekt, Türkisch, Ukrainisch, Persisch (Farsi und Dari), Englisch, Französisch und Rumänisch.',
        [
          { href: '/de/sprachen/arabisch/', label: 'Arabisch' },
          { href: '/de/sprachen/tuerkisch/', label: 'Türkisch' },
          { href: '/de/sprachen/ukrainisch/', label: 'Ukrainisch' },
          { href: '/de/sprachen/persisch/', label: 'Persisch' },
          { href: '/de/sprachen/', label: 'Alle Sprachen' },
        ]],
      ['Für welche Verfahren und Termine?', 'Wir dolmetschen unter anderem bei:\n• Strafverfahren: Hauptverhandlung, Haftprüfung, Vernehmungen und Gespräche mit der Verteidigung\n• Familiengericht: Scheidung, Sorge- und Umgangsrecht, Unterhalt\n• Zivil- und Arbeitsgericht: Verhandlungen, Güte- und Vergleichstermine\n• Verwaltungsgericht: unter anderem Verfahren im Aufenthalts- und Asylrecht\n• Kanzlei und Notar: Mandantengespräche, Vorbereitung auf den Termin, Beurkundungen'],
      ['Lädt das Gericht den Dolmetscher – oder buche ich selbst?', 'Für die Verhandlung selbst lädt das Gericht den Dolmetscher in der Regel selbst. Gerichte und Staatsanwaltschaften können dafür direkt bei uns anfragen. Für alles rund um das Verfahren buchen Sie selbst – etwa das Gespräch mit Ihrer Anwältin oder Ihrem Anwalt, die Vorbereitung auf den Termin oder einen Notartermin. Wenn Sie unsicher sind, wer den Dolmetscher bestellt, fragen Sie beim Gericht oder Ihrer Kanzlei nach – wir helfen Ihnen gern weiter.'],
      ['So fragen Sie einen Gerichtsdolmetscher an', 'Bitte senden Sie uns:\n• Datum, Uhrzeit und voraussichtliche Dauer\n• Gericht oder Ort mit Adresse\n• Sprache und gegebenenfalls Dialekt\n• Art des Verfahrens und Aktenzeichen, falls vorhanden\n• ob eine beeidigte Person erforderlich ist\n\nSie erhalten zeitnah eine Bestätigung mit Festpreis. Ist ein Termin vor Ort nicht möglich, dolmetschen wir auch per Video oder Telefon, sofern das Gericht zustimmt.'],
      ['Juristische Übersetzungen', 'Urteile, Beschlüsse, Klageschriften, Verträge, Vollmachten und anwaltliche Schreiben übersetzen wir als Fachübersetzung oder als beglaubigte Übersetzung durch ermächtigte Übersetzer – für Gerichte, Behörden und Kanzleien. Standard: 2–3 Werktage, Express am selben Tag innerhalb von etwa 4–5 Stunden.',
        [
          { href: '/de/fachuebersetzungen/recht/', label: 'Fachübersetzungen Recht' },
          { href: '/de/beglaubigte-uebersetzungen/', label: 'Beglaubigte Übersetzungen' },
        ]],
      ['Gerichtsdolmetscher an unseren Standorten', 'Wir organisieren Dolmetscher für Gerichtstermine in Berlin, Stuttgart, Osnabrück, Bielefeld, Mainz und Kiel sowie deutschlandweit – vor Ort oder per Video.', [
        { href: '/de/standorte/berlin/', label: 'Dolmetscher Berlin' },
        { href: '/de/standorte/stuttgart/', label: 'Dolmetscher Stuttgart' },
        { href: '/de/standorte/osnabrueck/', label: 'Dolmetscher Osnabrück' },
        { href: '/de/standorte/bielefeld/', label: 'Dolmetscher Bielefeld' },
        { href: '/de/standorte/mainz/', label: 'Dolmetscher Mainz' },
        { href: '/de/standorte/kiel/', label: 'Dolmetscher Kiel' },
      ]],
    ],
    faqs: [
      ['Sind Ihre Gerichtsdolmetscher beeidigt?', 'Ja. Für Gerichtstermine setzen wir allgemein beeidigte Dolmetscher ein – in allen Sprachen.'],
      ['Wie kurzfristig bekomme ich einen Gerichtsdolmetscher?', 'Senden Sie uns die Termindaten so früh wie möglich. Kurzfristige Anfragen prüfen wir sofort; je nach Sprache und Ort ist auch ein Einsatz per Video oder Telefon möglich, sofern das Gericht zustimmt.'],
      ['Dolmetschen Sie auch Dialekte?', 'Ja. Bei Arabisch decken unsere Dolmetscher unter anderem den syrischen, sudanesischen, libyschen, marokkanischen, algerischen und ägyptischen Dialekt ab, bei Persisch Farsi und Dari. Nennen Sie uns den Dialekt bitte schon bei der Anfrage.'],
      ['Kann ich auch eine schriftliche Übersetzung beauftragen?', 'Ja. Urteile, Beschlüsse und weitere juristische Dokumente übersetzen wir als Fachübersetzung oder beglaubigte Übersetzung.'],
      ['Wer bezahlt den Dolmetscher?', 'Lädt das Gericht den Dolmetscher, rechnet er in der Regel mit dem Gericht ab. Buchen Sie selbst – etwa für ein Anwaltsgespräch –, erhalten Sie vorab einen Festpreis.'],
    ],
    serviceType: 'Gerichtsdolmetscher',
  },
].map((page) => ({
  ...page,
  path: `/de/${page.slug}`,
  kind: 'service',
  lang: 'de',
  cta: page.serviceType.includes('Dolmetscher') ? 'Kostenlose Dolmetscheranfrage' : 'Kostenloses Angebot anfordern',
}));

const documentI18n = {
  en: {
    prefix: '/en',
    slugs: {
      'driving-license-translation': 'driving-license-translation',
      'marriage-certificate-translation': 'marriage-certificate-translation',
      'birth-certificate-translation': 'birth-certificate-translation',
      'certificate-translation': 'diploma-certificate-translation',
      'registry-office-interpreter': 'registry-office-interpreter',
      'notary-interpreter': 'notary-interpreter',
      'court-interpreter': 'court-interpreter',
    },
    titles: {
      'driving-license-translation': ['Driving licence translation', 'Certified driving licence translations for German authorities.'],
      'marriage-certificate-translation': ['Marriage certificate translation', 'Certified marriage certificate translations for registry offices and authorities.'],
      'birth-certificate-translation': ['Birth certificate translation', 'Certified birth certificate translations for official use in Germany.'],
      'certificate-translation': ['Diploma and certificate translation', 'Certified translations of diplomas, school certificates and academic records.'],
      'registry-office-interpreter': ['Registry office interpreter', 'Interpreters for registry office appointments and marriage ceremonies.'],
      'notary-interpreter': ['Notary interpreter', 'Interpreters for notary appointments, contracts and powers of attorney.'],
      'court-interpreter': ['Court interpreter', 'Interpreters for court appointments and legal proceedings.'],
    },
    intro: 'Send us your document or appointment details. NOON checks the language, purpose and deadline, then prepares a clear quote before you decide.',
    sections: [['What we need', 'Please send a readable scan, photo or appointment information including city, date, language pair and purpose.'], ['How it works', 'We review the request, confirm price and delivery time, and organize the suitable translation or interpreter service.']],
    highlights: ['Official use', 'Fast quote', 'Personal support'],
    cta: 'Request a free quote',
    descTail: 'NOON supports customers in Germany personally, digitally and in several languages.',
    faq: [['Can I send documents online?', 'Yes. A readable scan or photo is usually enough for the quote.'], ['Do you support several languages?', 'Yes. NOON supports many common and less common language combinations.']],
  },
  ar: {
    prefix: '/ar',
    slugs: {
      'driving-license-translation': 'driving-license-translation',
      'marriage-certificate-translation': 'marriage-certificate-translation',
      'birth-certificate-translation': 'birth-certificate-translation',
      'certificate-translation': 'certificate-translation',
      'registry-office-interpreter': 'registry-office-interpreter',
      'notary-interpreter': 'notary-interpreter',
      'court-interpreter': 'court-interpreter',
    },
    titles: {
      'driving-license-translation': ['ترجمة رخصة القيادة', 'ترجمة معتمدة لرخص القيادة للجهات الألمانية.'],
      'marriage-certificate-translation': ['ترجمة شهادة الزواج', 'ترجمة معتمدة لشهادات الزواج للدوائر والجهات الرسمية.'],
      'birth-certificate-translation': ['ترجمة شهادة الميلاد', 'ترجمة معتمدة لشهادات الميلاد للاستخدام الرسمي في ألمانيا.'],
      'certificate-translation': ['ترجمة الشهادات الدراسية', 'ترجمة معتمدة للشهادات والدبلومات والسجلات الدراسية.'],
      'registry-office-interpreter': ['مترجم Standesamt', 'مترجمون لمواعيد Standesamt والزواج الرسمي.'],
      'notary-interpreter': ['مترجم كاتب العدل', 'مترجمون لمواعيد الكاتب العدل والعقود والوكالات.'],
      'court-interpreter': ['مترجم المحكمة', 'مترجمون لمواعيد المحاكم والإجراءات القانونية.'],
    },
    intro: 'أرسل لنا المستند أو بيانات الموعد. يراجع فريق NOON اللغة والغرض والمدة المطلوبة ثم يرسل عرضا واضحا قبل بدء العمل.',
    sections: [['ما نحتاجه', 'يرجى إرسال صورة أو ملف واضح، أو بيانات الموعد مثل المدينة والتاريخ واللغة والغرض.'], ['طريقة العمل', 'نراجع الطلب ونوضح السعر والمدة ثم ننظم خدمة الترجمة أو المترجم المناسب.']],
    highlights: ['استخدام رسمي', 'عرض سريع', 'دعم شخصي'],
    cta: 'اطلب عرضا مجانيا',
    descTail: 'يدعم NOON العملاء في ألمانيا شخصيا ورقميا وبعدة لغات.',
    faq: [['هل يمكن إرسال المستندات أونلاين؟', 'نعم، غالبا تكفي صورة أو نسخة واضحة لإعداد العرض.'], ['هل تدعمون لغات متعددة؟', 'نعم، يدعم NOON العديد من اللغات الشائعة والنادرة.']],
  },
  tr: {
    prefix: '/tr',
    slugs: {
      'driving-license-translation': 'ehliyet-tercumesi',
      'marriage-certificate-translation': 'evlilik-belgesi-tercumesi',
      'birth-certificate-translation': 'dogum-belgesi-tercumesi',
      'certificate-translation': 'diploma-sertifika-tercumesi',
      'registry-office-interpreter': 'nikah-dairesi-tercumani',
      'notary-interpreter': 'noter-tercumani',
      'court-interpreter': 'mahkeme-tercumani',
    },
    titles: {
      'driving-license-translation': ['Ehliyet tercümesi', 'Alman kurumları için yeminli ehliyet tercümesi.'],
      'marriage-certificate-translation': ['Evlilik belgesi tercümesi', 'Resmi kurumlar ve nikah dairesi için yeminli evlilik belgesi tercümesi.'],
      'birth-certificate-translation': ['Doğum belgesi tercümesi', 'Almanya’da resmi kullanım için yeminli doğum belgesi tercümesi.'],
      'certificate-translation': ['Diploma ve sertifika tercümesi', 'Diploma, okul belgesi ve akademik kayıtlar için yeminli tercüme.'],
      'registry-office-interpreter': ['Nikah dairesi tercümanı', 'Nikah dairesi randevuları ve resmi nikah için tercüman.'],
      'notary-interpreter': ['Noter tercümanı', 'Noter randevuları, sözleşmeler ve vekaletnameler için tercüman.'],
      'court-interpreter': ['Mahkeme tercümanı', 'Mahkeme randevuları ve hukuki işlemler için tercüman.'],
    },
    intro: 'Belgenizi veya randevu bilgilerinizi gönderin. NOON dili, kullanım amacını ve teslim süresini kontrol ederek net bir teklif hazırlar.',
    sections: [['Neye ihtiyacımız var?', 'Okunabilir bir tarama, fotoğraf veya şehir, tarih, dil çifti ve amaç bilgisi gönderin.'], ['Süreç', 'Talebi kontrol eder, fiyat ve teslim süresini onaylar, uygun çeviri veya tercüman hizmetini organize ederiz.']],
    highlights: ['Resmi kullanım', 'Hızlı teklif', 'Kişisel destek'],
    cta: 'Ücretsiz teklif iste',
    descTail: 'NOON, Almanya’daki müşterilere şahsen, dijital ve çok dilli destek sağlar.',
    faq: [['Belgeleri online gönderebilir miyim?', 'Evet. Teklif için çoğu zaman okunabilir bir tarama veya fotoğraf yeterlidir.'], ['Birden fazla dil destekleniyor mu?', 'Evet. NOON birçok yaygın ve nadir dil kombinasyonunu destekler.']],
  },
  ru: {
    prefix: '/ru',
    slugs: {
      'driving-license-translation': 'perevod-voditelskogo-udostovereniya',
      'marriage-certificate-translation': 'perevod-svidetelstva-o-brake',
      'birth-certificate-translation': 'perevod-svidetelstva-o-rozhdenii',
      'certificate-translation': 'perevod-diploma-i-attestata',
      'registry-office-interpreter': 'perevodchik-zags',
      'notary-interpreter': 'perevodchik-notarius',
      'court-interpreter': 'sudebnyj-perevodchik',
    },
    titles: {
      'driving-license-translation': ['Перевод водительского удостоверения', 'Заверенный перевод водительских прав для немецких ведомств.'],
      'marriage-certificate-translation': ['Перевод свидетельства о браке', 'Заверенный перевод свидетельства о браке для официальных целей.'],
      'birth-certificate-translation': ['Перевод свидетельства о рождении', 'Заверенный перевод свидетельства о рождении для Германии.'],
      'certificate-translation': ['Перевод дипломов и аттестатов', 'Заверенные переводы дипломов, аттестатов и учебных документов.'],
      'registry-office-interpreter': ['Переводчик для ЗАГСа', 'Устный переводчик для регистрации брака и встреч в Standesamt.'],
      'notary-interpreter': ['Переводчик у нотариуса', 'Переводчики для нотариальных встреч, договоров и доверенностей.'],
      'court-interpreter': ['Судебный переводчик', 'Переводчики для судебных заседаний и юридических процедур.'],
    },
    intro: 'Отправьте документ или данные встречи. NOON проверит язык, цель и срок, затем подготовит понятное предложение.',
    sections: [['Что нужно отправить', 'Пришлите читаемый скан, фото или данные встречи: город, дату, языковую пару и цель.'], ['Как проходит работа', 'Мы проверяем запрос, подтверждаем цену и срок и организуем подходящий перевод или устного переводчика.']],
    highlights: ['Официальное использование', 'Быстрое предложение', 'Личная поддержка'],
    cta: 'Отправить запрос',
    descTail: 'NOON поддерживает клиентов в Германии лично, онлайн и на нескольких языках.',
    faq: [['Можно отправить документы онлайн?', 'Да, для предложения обычно достаточно читаемого скана или фото.'], ['Поддерживаются разные языки?', 'Да, NOON работает со многими распространенными и редкими языковыми парами.']],
  },
  fr: {
    prefix: '/fr',
    slugs: {
      'driving-license-translation': 'traduction-permis-de-conduire',
      'marriage-certificate-translation': 'traduction-acte-de-mariage',
      'birth-certificate-translation': 'traduction-acte-de-naissance',
      'certificate-translation': 'traduction-diplome-certificat',
      'registry-office-interpreter': 'interprete-etat-civil',
      'notary-interpreter': 'interprete-notaire',
      'court-interpreter': 'interprete-tribunal',
    },
    titles: {
      'driving-license-translation': ['Traduction de permis de conduire', 'Traduction certifiée de permis de conduire pour les autorités allemandes.'],
      'marriage-certificate-translation': ['Traduction d’acte de mariage', 'Traduction certifiée d’acte de mariage pour usages officiels.'],
      'birth-certificate-translation': ['Traduction d’acte de naissance', 'Traduction certifiée d’acte de naissance pour l’Allemagne.'],
      'certificate-translation': ['Traduction de diplômes et certificats', 'Traductions certifiées de diplômes, certificats scolaires et dossiers académiques.'],
      'registry-office-interpreter': ['Interprète pour l’état civil', 'Interprètes pour rendez-vous à l’état civil et mariage officiel.'],
      'notary-interpreter': ['Interprète notarial', 'Interprètes pour rendez-vous chez le notaire, contrats et procurations.'],
      'court-interpreter': ['Interprète au tribunal', 'Interprètes pour audiences et procédures juridiques.'],
    },
    intro: 'Envoyez votre document ou les détails du rendez-vous. NOON vérifie la langue, l’objectif et le délai, puis prépare un devis clair.',
    sections: [['Ce dont nous avons besoin', 'Envoyez un scan lisible, une photo ou les informations du rendez-vous: ville, date, combinaison linguistique et objectif.'], ['Déroulement', 'Nous vérifions la demande, confirmons le prix et le délai, puis organisons la traduction ou l’interprète adapté.']],
    highlights: ['Usage officiel', 'Devis rapide', 'Conseil personnalisé'],
    cta: 'Demander un devis gratuit',
    descTail: 'NOON accompagne les clients en Allemagne personnellement, en ligne et en plusieurs langues.',
    faq: [['Puis-je envoyer les documents en ligne?', 'Oui, un scan ou une photo lisible suffit généralement pour le devis.'], ['Travaillez-vous dans plusieurs langues?', 'Oui, NOON prend en charge de nombreuses combinaisons linguistiques courantes et rares.']],
  },
  uk: {
    prefix: '/uk',
    slugs: {
      'driving-license-translation': 'pereklad-vodijskogo-posvidchennya',
      'marriage-certificate-translation': 'pereklad-svidotstva-pro-shlyub',
      'birth-certificate-translation': 'pereklad-svidotstva-pro-narodzhennya',
      'certificate-translation': 'pereklad-dyploma-svidotstva',
      'registry-office-interpreter': 'perekladach-standesamt',
      'notary-interpreter': 'perekladach-notarius',
      'court-interpreter': 'sudovyi-perekladach',
    },
    titles: {
      'driving-license-translation': ['Переклад водійського посвідчення', 'Засвідчений переклад водійських прав для німецьких органів.'],
      'marriage-certificate-translation': ['Переклад свідоцтва про шлюб', 'Засвідчений переклад свідоцтва про шлюб для офіційного використання.'],
      'birth-certificate-translation': ['Переклад свідоцтва про народження', 'Засвідчений переклад свідоцтва про народження для Німеччини.'],
      'certificate-translation': ['Переклад дипломів і сертифікатів', 'Засвідчені переклади дипломів, шкільних документів та академічних довідок.'],
      'registry-office-interpreter': ['Перекладач для Standesamt', 'Усний перекладач для реєстрації шлюбу та зустрічей у Standesamt.'],
      'notary-interpreter': ['Перекладач у нотаріуса', 'Перекладачі для нотаріальних зустрічей, договорів і доручень.'],
      'court-interpreter': ['Судовий перекладач', 'Перекладачі для судових засідань і юридичних процедур.'],
    },
    intro: 'Надішліть документ або дані зустрічі. NOON перевірить мову, мету та термін і підготує зрозумілу пропозицію.',
    sections: [['Що потрібно надіслати', 'Надішліть читабельний скан, фото або дані зустрічі: місто, дату, мовну пару та мету.'], ['Як це працює', 'Ми перевіряємо запит, підтверджуємо ціну й термін та організовуємо відповідний переклад або усного перекладача.']],
    highlights: ['Офіційне використання', 'Швидка пропозиція', 'Особиста підтримка'],
    cta: 'Надіслати запит',
    descTail: 'NOON підтримує клієнтів у Німеччині особисто, онлайн і кількома мовами.',
    faq: [['Чи можна надіслати документи онлайн?', 'Так, для пропозиції зазвичай достатньо читабельного скану або фото.'], ['Чи підтримуєте кілька мов?', 'Так, NOON підтримує багато поширених і рідкісних мовних пар.']],
  },
};

const localizedDocumentPages = Object.entries(documentI18n).flatMap(([lang, copy]) => (
  documentPagesDe.map((base) => {
    const [eyebrow, title] = copy.titles[base.group];
    return {
      path: `${copy.prefix}/${copy.slugs[base.group]}`,
      kind: 'service',
      lang,
      group: base.group,
      eyebrow,
      title,
      description: `${title} ${copy.descTail}`,
      intro: copy.intro,
      highlights: copy.highlights,
      sections: copy.sections,
      faqs: copy.faq,
      serviceType: eyebrow,
      cta: copy.cta,
    };
  })
));

const locationIntros = {
  osnabrueck: 'Unser Hauptstandort in Osnabrück unterstützt Privatkunden, Unternehmen und Einrichtungen bei beglaubigten Übersetzungen, Fachübersetzungen und der Organisation geeigneter Dolmetscher.',
  stuttgart: 'Unser Standort in Stuttgart ist Ihre Anlaufstelle für beglaubigte Übersetzungen, Fachübersetzungen und Dolmetschdienste für private, behördliche und geschäftliche Anliegen.',
  berlin: 'In Berlin unterstützen wir Sie bei amtlichen Übersetzungen, mehrsprachigen Unterlagen und der Vermittlung passender Dolmetscher für wichtige Termine.',
  bielefeld: 'Unser Standort in Bielefeld bietet persönliche Unterstützung für beglaubigte Dokumente, Fachtexte und Dolmetscheranfragen mit transparentem Ablauf.',
  mainz: 'In Mainz beraten wir Sie zu beglaubigten Übersetzungen, professionellen Fachübersetzungen und Dolmetschdiensten für Behörden, Unternehmen und private Termine.',
  kiel: 'Unser Standort in Kiel unterstützt Sie zuverlässig bei amtlich anerkannten Übersetzungen, Fachtexten und der Organisation von Dolmetschern.',
};

// Own copy for offices whose page should not share the generic location text.
// Only client-confirmed facts (ermächtigte Übersetzer, 2–3 Werktage, Express 4–5 Stunden,
// Termine vor Ort nach Vereinbarung) plus publicly known authorities of the city.
const locationDetails = {
  berlin: {
    description: 'Übersetzungsbüro Berlin: beglaubigte Übersetzungen ab 39 € für LEA, Standesamt und Gericht, Express am selben Tag, 24/7 online anfragen – plus Dolmetscher.',
    intro: 'Noon Dolmetscher & Übersetzungsbüro in Berlin: beglaubigte Übersetzungen durch ermächtigte Übersetzer und Dolmetscher für Termine beim Landesamt für Einwanderung, beim Standesamt, vor Gericht und beim Notar – in der Potsdamer Straße 63 nach Terminvereinbarung oder komplett digital.',
    highlights: ['Ermächtigte Übersetzer', 'Express am selben Tag', 'Termine nach Vereinbarung'],
    sections: [
      ['Übersetzungsbüro in Berlin-Tiergarten', 'Sie finden uns in der Potsdamer Straße 63, 10785 Berlin – im Ortsteil Tiergarten des Bezirks Mitte. Termine vor Ort bieten wir nach vorheriger Vereinbarung an, damit Ihre Unterlagen und Ihre Sprachkombination vorbereitet sind. Die meisten Berliner Kundinnen und Kunden senden ihre Dokumente einfach digital per WhatsApp, E-Mail oder Webformular und erhalten die beglaubigte Übersetzung als PDF und auf Wunsch per Post.'],
      ['Für ganz Berlin und das Umland', 'Wir übersetzen für Kundinnen und Kunden aus allen Berliner Bezirken – aus Mitte, Kreuzberg, Neukölln, Schöneberg, Charlottenburg, Wedding, Moabit, Spandau, Steglitz, Tempelhof, Lichtenberg, Marzahn und Pankow – und aus dem Berliner Umland, etwa aus Potsdam, Falkensee, Oranienburg, Bernau und Königs Wusterhausen. Für die meisten ist der digitale Weg der schnellste: Dokument fotografieren oder scannen, per WhatsApp, E-Mail oder Online-Formular senden, Festpreis erhalten. Die beglaubigte Übersetzung kommt als PDF und im Original per Post, ein Besuch im Büro ist nicht nötig. Wer lieber persönlich vorbeikommt, vereinbart einfach einen Termin in der Potsdamer Straße 63.'],
      ['Behördenwegweiser Berlin: welche Stelle braucht welche Übersetzung?', 'Welche Unterlagen eine Stelle verlangt und ob eine beglaubigte Übersetzung nötig ist, entscheidet immer die jeweilige Behörde. Die Übersicht zeigt, womit Kundinnen und Kunden aus Berlin am häufigsten zu uns kommen:\n\n• Landesamt für Einwanderung (LEA): Für Aufenthaltstitel, Niederlassungserlaubnis, Blaue Karte und Familiennachzug werden ausländische Urkunden meist mit beglaubigter Übersetzung verlangt – etwa Geburts- und Heiratsurkunden, Scheidungsurteile, Abschlusszeugnisse oder Führungszeugnisse aus dem Herkunftsland.\n• Einbürgerung: Auch für den Antrag auf Einbürgerung werden fremdsprachige Urkunden und Nachweise in der Regel übersetzt eingereicht.\n• Standesämter der Berliner Bezirke: Für die Anmeldung der Eheschließung braucht das Standesamt in der Regel Geburtsurkunden, Ledigkeits- oder Ehefähigkeitsnachweise und gegebenenfalls Scheidungsurteile. Auch bei der Beurkundung einer Geburt oder bei Namensfragen werden ausländische Urkunden übersetzt vorgelegt.\n• Bürgerämter: Bei der Anmeldung des Wohnsitzes oder bei Angaben zum Familienstand kann eine übersetzte Heirats- oder Geburtsurkunde gefragt sein.\n• Fahrerlaubnisbehörde: Wer einen ausländischen Führerschein umschreiben lassen möchte, legt häufig eine beglaubigte Übersetzung des Führerscheins vor.\n• Berliner Gerichte: In Familien-, Zivil- und Strafverfahren werden fremdsprachige Urkunden, Urteile und Verträge übersetzt eingereicht. Für mündliche Verhandlungen vermitteln wir beeidigte Dolmetscher.\n• Jobcenter, Agentur für Arbeit und Familienkasse: Für Anträge werden Zeugnisse, Arbeitsnachweise, Geburtsurkunden und Bescheide aus dem Ausland häufig in deutscher Übersetzung verlangt.\n• Hochschulen und Anerkennungsstellen: Für die Bewerbung an Berliner Universitäten und Hochschulen und für die Anerkennung ausländischer Berufs- und Hochschulabschlüsse werden Zeugnisse, Diplome und Notenübersichten übersetzt eingereicht.\n• Notare: Für Beurkundungen mit ausländischen Vollmachten, Urkunden oder Verträgen verlangen Notare oft eine beglaubigte Übersetzung.\n\nTipp: Senden Sie uns das Merkblatt oder die Liste der Stelle mit. Dann sehen wir sofort, welche Seiten übersetzt werden müssen, und Sie erhalten vorab einen Festpreis nur für das, was wirklich gebraucht wird.',
        [...DOCUMENT_LINKS, { href: '/de/beglaubigte-uebersetzungen/', label: 'Beglaubigte Übersetzungen im Überblick' }]],
      ['Ermächtigt, beeidigt, vereidigt – was bedeutet das?', 'Wer in Berlin nach einem „vereidigten Übersetzer“ oder einem „beeidigten Dolmetscher“ sucht, meint fast immer dasselbe: eine Person, die von einem deutschen Gericht für ihre Sprache zugelassen ist. Je nach Bundesland heißen Übersetzer ermächtigt, beeidigt oder öffentlich bestellt; Dolmetscher werden allgemein beeidigt oder vereidigt.\n\n• Beglaubigte Übersetzungen fertigen bei Noon in Deutschland ermächtigte Übersetzer an. Mit Stempel und Bestätigungsvermerk werden sie in der Regel bundesweit verwendet – in Berlin genauso wie in anderen Bundesländern.\n• Für Gerichtsverhandlungen, Anhörungen und Beurkundungen vermitteln wir beeidigte Dolmetscher.\n• Für Gespräche ohne amtlichen Charakter, etwa beim Arzt oder im Unternehmen, reicht oft ein erfahrener Dolmetscher ohne Beeidigung – das spart Kosten.\n\nOb eine Stelle eine beglaubigte Übersetzung oder einen beeidigten Dolmetscher verlangt, entscheidet diese Stelle. Wir sagen Ihnen vorab, was für Ihren Fall üblich ist.',
        [{ href: '/de/standorte/berlin/gerichtsdolmetscher/', label: 'Gerichtsdolmetscher Berlin' }, { href: '/de/standorte/berlin/beglaubigte-uebersetzung/', label: 'Beglaubigte Übersetzung Berlin' }]],
      ['Dolmetscher in Berlin: Behörde, Standesamt, Gericht und Notar', 'Wir organisieren Dolmetscher für Ihren Termin in Berlin:\n• Vorsprache beim Landesamt für Einwanderung oder beim Jobcenter\n• Anmeldung der Eheschließung und Trauung im Standesamt\n• Verhandlungen und Anhörungen an Berliner Gerichten – auf Wunsch mit beeidigten Dolmetschern\n• Beurkundungen beim Notar, etwa Kaufverträge und Vollmachten\n• Arzt- und Kliniktermine sowie Geschäftsgespräche\n\nBitte nennen Sie uns Datum, Uhrzeit, Ort, Sprache und Anlass. Wenn ein Termin vor Ort nicht möglich ist, dolmetschen wir auch per Video oder Telefon.',
        INTERPRETER_LINKS],
      ['Übersetzungen für Unternehmen, Start-ups und Veranstaltungen', 'Berlin ist Hauptstadt, Start-up-Standort und Messeplatz. Für Unternehmen, Gründerinnen und Gründer, Verbände und Organisationen übersetzen wir Verträge, Gesellschaftsunterlagen, Handelsregisterauszüge, Websites, Präsentationen und Geschäftskorrespondenz. Für Bewerbungen und Arbeitgeber übersetzen wir Arbeitszeugnisse, Arbeitsverträge und Qualifikationsnachweise ausländischer Fachkräfte – auf Wunsch beglaubigt.\n\nUnsere Übersetzungsprozesse orientieren sich am ISO-17100-Standard; für einheitliche Fachbegriffe arbeiten wir mit Terminologie und Translation-Memory-Werkzeugen. Für Konferenzen, Messen, Delegationsbesuche und Verhandlungen vermitteln wir Dolmetscher vor Ort, per Video oder Telefon.',
        [{ href: '/de/standorte/berlin/fachuebersetzungen/', label: 'Fachübersetzungen Berlin' }, { href: '/de/standorte/berlin/konferenzdolmetscher/', label: 'Konferenzdolmetscher Berlin' }]],
      ['Diese Dokumente übersetzen wir in Berlin am häufigsten', 'Diese Unterlagen übersetzen wir für Kundinnen und Kunden aus Berlin besonders häufig – jeweils vollständig, mit Stempeln, Siegeln und Vermerken:\n\n• Geburtsurkunden und Heiratsurkunden für Standesamt, Landesamt für Einwanderung und Einbürgerung\n• Scheidungsurteile, Ledigkeitsbescheinigungen und Ehefähigkeitszeugnisse für die Anmeldung der Eheschließung\n• Schul- und Hochschulzeugnisse, Diplome und Notenübersichten für Anerkennung, Studium und Bewerbung\n• Führerscheine für die Umschreibung bei der Fahrerlaubnisbehörde\n• Arbeitszeugnisse, Arbeitsverträge und Rentenbescheide für Arbeitgeber, Jobcenter und Rentenversicherung\n• Führungszeugnisse, Meldebescheinigungen, Vollmachten und Handelsregisterauszüge\n\nAuch deutsche Dokumente übersetzen wir in andere Sprachen – etwa für Behörden im Ausland. Bei Urkunden mit Apostille oder Legalisation übersetzen wir diese Vermerke mit. Ob Ihr Dokument eine Apostille braucht, entscheidet die Stelle, bei der Sie es vorlegen.'],
      ['Sprachen, die in Berlin besonders gefragt sind', `Berlin ist eine der vielsprachigsten Städte Europas. Besonders oft übersetzen und dolmetschen wir hier Türkisch, Arabisch, Ukrainisch, Russisch, Polnisch, Persisch und Dari, Kurdisch, Vietnamesisch, Serbisch, Kroatisch und Bosnisch sowie Englisch, Französisch, Spanisch und Italienisch.\n\nViele Menschen aus der Ukraine, die seit 2022 in Berlin leben, brauchen Übersetzungen für Aufenthalt, Jobcenter, Anerkennung des Berufsabschlusses und Führerschein – dafür haben wir eine eigene Seite für Ukrainisch in Berlin. Für Türkisch und Arabisch gibt es ebenfalls eigene Berliner Seiten.\n\n${LANGUAGES_TEXT}`,
        [{ href: '/de/standorte/berlin/ukrainisch/', label: 'Ukrainisch Übersetzer Berlin' }, { href: '/de/standorte/berlin/tuerkisch/', label: 'Türkisch Übersetzer Berlin' }, { href: '/de/standorte/berlin/arabisch/', label: 'Arabisch Übersetzer Berlin' }, ...LANGUAGE_LINKS]],
      ['Preise und Lieferzeit in Berlin', '• Beglaubigte Übersetzung von Standarddokumenten wie Geburts- oder Heiratsurkunde: ab 39 € pro Dokument\n• Fachübersetzungen für Recht, Medizin, Wirtschaft und Technik: ab 0,12 € pro Wort\n• Dolmetschen vor Ort, per Video oder Telefon: ab 85 € pro Stunde\n• Lieferzeit: in der Regel 2–3 Werktage, im Express am selben Tag – meist innerhalb von 4–5 Stunden\n\nDen genauen Festpreis nennen wir Ihnen vorab, kostenlos und unverbindlich, sobald wir Ihr Dokument gesehen haben. Anfragen nehmen wir rund um die Uhr an – per Telefon, WhatsApp, E-Mail und Online-Formular, jeden Tag. Die fertige Übersetzung erhalten Sie als PDF und auf Wunsch per Post, oder Sie holen sie nach Terminvereinbarung in der Potsdamer Straße 63 ab.',
        [{ href: '/preise/', label: 'Alle Preise ansehen' }, { href: '/de/express-uebersetzung/', label: 'Express-Übersetzung' }]],
      ['Türkçe · العربية · Українською', 'Türkçe: Noon Berlin, Potsdamer Straße 63 adresinde yeminli tercüme ve tercümanlık hizmeti sunar. Doğum ve evlilik belgesi, diploma ve ehliyet gibi belgelerinizi Almanya\'da yetkili tercümanlar onaylı olarak çevirir. Belgenizin fotoğrafını WhatsApp, e-posta veya form ile gönderin, önceden sabit fiyat alın. Talepler 7/24 alınır, ofis ziyaretleri randevu iledir.\n\nبالعربية: يقدّم مكتب نون في برلين (Potsdamer Straße 63) ترجمات معتمدة وخدمات الترجمة الفورية. يترجم مترجمون معتمدون في ألمانيا وثائقكم مثل شهادات الميلاد والزواج والشهادات الدراسية ورخص القيادة ترجمةً معتمدة. أرسلوا صورة المستند عبر واتساب أو البريد الإلكتروني أو النموذج الإلكتروني واحصلوا على سعر ثابت مسبقًا. نستقبل الطلبات على مدار الساعة، وزيارة المكتب بموعد مسبق.\n\nУкраїнською: Noon у Берліні (Potsdamer Straße 63) виконує засвідчені переклади та надає послуги усних перекладачів. Свідоцтва про народження і шлюб, дипломи, посвідчення водія та інші документи перекладають уповноважені в Німеччині перекладачі. Надішліть фото документа через WhatsApp, e-mail або онлайн-форму та заздалегідь отримайте фіксовану ціну. Заявки приймаємо цілодобово, візит до офісу — за попереднім записом.'],
      DELIVERY_SECTION,
      ['Das sagen Kundinnen und Kunden aus Berlin', 'Unser Berliner Standort ist bei Google mit 5,0 von 5 Sternen bewertet (20 Bewertungen, Stand Oktober 2026). In den Rezensionen werden vor allem die schnelle Bearbeitung, die freundliche und zuverlässige Kommunikation und die zügige Lieferung der beglaubigten Übersetzung hervorgehoben.'],
    ],
    faqs: [
      ['Werden Ihre Übersetzungen vom Landesamt für Einwanderung und von Berliner Standesämtern anerkannt?', 'Ja. Unsere beglaubigten Übersetzungen werden von in Deutschland ermächtigten Übersetzern angefertigt und sind für Behörden, Standesämter, Gerichte und Hochschulen in Berlin und bundesweit geeignet.'],
      ['Kann ich in Berlin persönlich vorbeikommen?', 'Ja, nach vorheriger Terminvereinbarung in der Potsdamer Straße 63, 10785 Berlin. Bitte kommen Sie nicht ohne Termin, da das Büro nicht durchgehend besetzt ist.'],
      ['Wie schnell erhalte ich meine beglaubigte Übersetzung in Berlin?', 'In der Regel innerhalb von 2–3 Werktagen. Im Express-Service ist die Übersetzung am selben Tag fertig, meist innerhalb von 4–5 Stunden.'],
      ['Was kostet eine beglaubigte Übersetzung in Berlin?', 'Standarddokumente wie Geburts- oder Heiratsurkunden übersetzen wir beglaubigt ab 39 € pro Dokument. Den genauen Festpreis nennen wir Ihnen vorab und kostenlos, sobald wir Ihr Dokument gesehen haben.'],
      ['Was kostet ein Dolmetscher in Berlin?', 'Dolmetschen vor Ort, per Video oder Telefon bieten wir ab 85 € pro Stunde an. Nennen Sie uns Datum, Uhrzeit, Ort, Sprache und Anlass – Sie erhalten vorab einen Festpreis.'],
      ['Ist ein vereidigter Übersetzer dasselbe wie ein ermächtigter Übersetzer?', 'Im Alltag ja. Je nach Bundesland heißen gerichtlich zugelassene Übersetzer ermächtigt, beeidigt oder öffentlich bestellt. Unsere beglaubigten Übersetzungen fertigen in Deutschland ermächtigte Übersetzer an.'],
      ['Brauche ich für die Eheschließung im Standesamt einen Dolmetscher?', 'Wenn eine der beteiligten Personen nicht ausreichend Deutsch versteht, verlangt das Standesamt in der Regel einen Dolmetscher. Welche Anforderungen gelten, erfahren Sie bei Ihrem Standesamt – wir organisieren den passenden Dolmetscher für Anmeldung und Trauung.'],
      ['Übersetzen Sie ukrainische Dokumente für Berliner Behörden?', 'Ja. Wir übersetzen ukrainische Geburts- und Heiratsurkunden, Diplome, Arbeitsbücher und Führerscheine beglaubigt ins Deutsche – etwa für das Landesamt für Einwanderung, das Jobcenter oder die Anerkennung des Berufsabschlusses.'],
      ['Kann ich auch samstags ins Büro kommen?', 'Ja. Unser Büro ist montags bis donnerstags von 8 bis 18 Uhr, freitags von 8 bis 17 Uhr und samstags von 8 bis 18 Uhr besetzt – Besuche bitte nur nach Terminvereinbarung. Anfragen per Telefon, WhatsApp, E-Mail und Formular nehmen wir rund um die Uhr an.'],
      ['Gilt eine beglaubigte Übersetzung von Noon auch außerhalb von Berlin?', 'Unsere beglaubigten Übersetzungen fertigen in Deutschland ermächtigte Übersetzer an. Sie werden deshalb in der Regel bundesweit verwendet; ob eine Stelle die Übersetzung annimmt, entscheidet diese Stelle.'],
      ['Übersetzen Sie auch Apostillen und Legalisationsvermerke?', 'Ja. Apostillen, Legalisationsvermerke, Stempel und Siegel übersetzen wir vollständig mit. Ob Ihr Dokument eine Apostille braucht, erfahren Sie bei der Stelle, bei der Sie es vorlegen.'],
      ['Kann ich Dokumente auch digital senden?', 'Ja. Ein gut lesbares Foto oder ein Scan per WhatsApp, E-Mail oder Formular reicht für das Angebot und meist auch für die Übersetzung.'],
    ],
  },
  stuttgart: {
    description: 'Übersetzungsbüro Stuttgart: beglaubigte Übersetzungen ab 39 € für Behörden, Standesamt und Gericht, Express möglich, 24/7 online anfragen – plus Dolmetscher.',
    intro: 'Noon Dolmetscher & Übersetzungsbüro in Stuttgart: beglaubigte Übersetzungen durch ermächtigte Übersetzer und Dolmetscher für Termine bei Ausländerbehörde, Standesamt, Gericht und Notar – in der Friedrichstraße 15 nach Terminvereinbarung oder komplett digital.',
    highlights: ['Ermächtigte Übersetzer', 'Express am selben Tag', 'Termine nach Vereinbarung'],
    sections: [
      ['Übersetzungsbüro in Stuttgart-Mitte', 'Sie finden uns in der Friedrichstraße 15, 70174 Stuttgart. Termine vor Ort bieten wir nach vorheriger Vereinbarung an, damit Ihre Unterlagen und Ihre Sprachkombination vorbereitet sind. Kundinnen und Kunden aus Stuttgart und der Region – etwa Esslingen, Ludwigsburg, Böblingen, Sindelfingen und Waiblingen – senden ihre Dokumente meist digital per WhatsApp, E-Mail oder Webformular.'],
      ['Für Stuttgart und die ganze Region', 'Neben Stuttgart selbst betreuen wir viele Kundinnen und Kunden aus der Region: aus Esslingen, Ludwigsburg, Böblingen, Sindelfingen, Waiblingen, Fellbach, Leonberg, Göppingen, Reutlingen, Tübingen und Heilbronn. Für sie ist der digitale Weg meist der schnellste – Dokument fotografieren oder scannen, per WhatsApp, E-Mail oder Online-Formular senden, Festpreis erhalten. Die beglaubigte Übersetzung kommt als PDF und im Original per Post, ein Besuch im Büro ist nicht nötig. Wer lieber persönlich vorbeikommt, vereinbart einfach einen Termin in der Friedrichstraße 15.'],
      ['Behördenwegweiser Stuttgart: welche Stelle braucht welche Übersetzung?', 'Welche Unterlagen eine Stelle verlangt und ob eine beglaubigte Übersetzung nötig ist, entscheidet immer die jeweilige Behörde. Die Übersicht zeigt, womit Kundinnen und Kunden aus Stuttgart am häufigsten zu uns kommen:\n\n• Ausländerbehörde der Landeshauptstadt Stuttgart: Für Aufenthaltstitel, Niederlassungserlaubnis, Familiennachzug und Einbürgerung werden ausländische Urkunden meist mit beglaubigter Übersetzung verlangt – etwa Geburts- und Heiratsurkunden, Scheidungsurteile, Abschlusszeugnisse oder Führungszeugnisse aus dem Herkunftsland.\n• Standesämter in Stuttgart: Für die Anmeldung der Eheschließung braucht das Standesamt in der Regel Geburtsurkunden, Ledigkeits- oder Ehefähigkeitsnachweise und gegebenenfalls Scheidungsurteile. Auch bei der Beurkundung einer Geburt oder bei Namensfragen werden ausländische Urkunden übersetzt vorgelegt.\n• Bürgerbüros: Bei der Anmeldung des Wohnsitzes oder bei Angaben zum Familienstand kann eine übersetzte Heirats- oder Geburtsurkunde gefragt sein.\n• Führerscheinstelle: Wer einen ausländischen Führerschein umschreiben lassen möchte, legt häufig eine beglaubigte Übersetzung des Führerscheins vor.\n• Amtsgericht und Landgericht Stuttgart: In Familien-, Zivil- und Strafverfahren werden fremdsprachige Urkunden, Urteile und Verträge übersetzt eingereicht. Für mündliche Verhandlungen vermitteln wir beeidigte Dolmetscher.\n• Jobcenter und Agentur für Arbeit: Für Anträge und die Arbeitsvermittlung werden Zeugnisse, Arbeitsnachweise und Bescheide aus dem Ausland häufig in deutscher Übersetzung verlangt.\n• Regierungspräsidium Stuttgart, Hochschulen und Anerkennungsstellen: Für die Anerkennung ausländischer Berufs- und Hochschulabschlüsse und für die Bewerbung an Universität oder Hochschule werden Zeugnisse, Diplome und Notenübersichten übersetzt eingereicht.\n• Notare: Für Beurkundungen mit ausländischen Vollmachten, Urkunden oder Verträgen verlangen Notare oft eine beglaubigte Übersetzung.\n\nTipp: Senden Sie uns das Merkblatt oder die Liste der Stelle mit. Dann sehen wir sofort, welche Seiten übersetzt werden müssen, und Sie erhalten vorab einen Festpreis nur für das, was wirklich gebraucht wird.',
        [...DOCUMENT_LINKS, { href: '/de/beglaubigte-uebersetzungen/', label: 'Beglaubigte Übersetzungen im Überblick' }]],
      ['Übersetzungen für Beruf und Unternehmen', 'Für Bewerbungen und Arbeitgeber in der Region Stuttgart übersetzen wir Arbeitszeugnisse, Referenzschreiben, Arbeitsverträge und Qualifikationsnachweise – auf Wunsch beglaubigt. Unternehmen unterstützen wir mit Fachübersetzungen von Verträgen, technischen Unterlagen und Geschäftskorrespondenz.\n\nDie Region Stuttgart ist stark von Fahrzeugbau, Maschinenbau, Zulieferern und international tätigen Mittelständlern geprägt. Für solche Unternehmen übersetzen wir zum Beispiel Lieferverträge, Bedienungsanleitungen, Datenblätter, Zertifikate und Unterlagen für ausländische Fachkräfte. Unsere Übersetzungsprozesse orientieren sich am ISO-17100-Standard; für einheitliche Fachbegriffe arbeiten wir mit Terminologie und Translation-Memory-Werkzeugen. Bei Gesprächen mit Geschäftspartnern, Schulungen oder Betriebsversammlungen vermitteln wir Dolmetscher vor Ort oder per Video.',
        [{ href: '/de/fachuebersetzungen/', label: 'Fachübersetzungen im Überblick' }]],
      ['Dolmetscher in Stuttgart: Behörde, Standesamt, Gericht und Notar', 'Wir organisieren Dolmetscher für Ihren Termin in Stuttgart und Umgebung:\n• Vorsprache bei der Ausländerbehörde oder beim Jobcenter\n• Anmeldung der Eheschließung und Trauung im Standesamt\n• Verhandlungen und Anhörungen an Stuttgarter Gerichten – auf Wunsch mit beeidigten Dolmetschern\n• Beurkundungen beim Notar, etwa Kaufverträge und Vollmachten\n• Arzt- und Kliniktermine sowie Geschäftsgespräche\n\nBitte nennen Sie uns Datum, Uhrzeit, Ort, Sprache und Anlass. Wenn ein Termin vor Ort nicht möglich ist, dolmetschen wir auch per Video oder Telefon.',
        INTERPRETER_LINKS],
      ['Diese Dokumente übersetzen wir in Stuttgart am häufigsten', 'Diese Unterlagen übersetzen wir für Kundinnen und Kunden aus Stuttgart und der Region besonders häufig – jeweils vollständig, mit Stempeln, Siegeln und Vermerken:\n\n• Geburtsurkunden und Heiratsurkunden für Standesamt, Ausländerbehörde und Einbürgerung\n• Scheidungsurteile, Ledigkeitsbescheinigungen und Ehefähigkeitszeugnisse für die Anmeldung der Eheschließung\n• Schul- und Hochschulzeugnisse, Diplome und Notenübersichten für Anerkennung, Studium und Bewerbung\n• Führerscheine für die Umschreibung bei der Führerscheinstelle\n• Arbeitszeugnisse, Arbeitsverträge und Rentenbescheide für Arbeitgeber, Jobcenter und Rentenversicherung\n• Führungszeugnisse, Meldebescheinigungen und Vollmachten\n\nBei Urkunden mit Apostille oder Legalisation übersetzen wir diese Vermerke mit. Ob Ihr Dokument eine Apostille braucht, entscheidet die Stelle, bei der Sie es vorlegen.'],
      ['Sprachen, die in Stuttgart besonders gefragt sind', `In Stuttgart und der Region leben viele Menschen mit Wurzeln in der Türkei, in Griechenland, Italien, Kroatien, Bosnien, Serbien, Rumänien, Polen, Syrien, der Ukraine und vielen weiteren Ländern. Entsprechend breit sind die Sprachkombinationen, die wir für Stuttgart übersetzen und dolmetschen – von Türkisch und Griechisch über Italienisch und Kroatisch bis zu Arabisch und Ukrainisch.\n\n${LANGUAGES_TEXT}`, LANGUAGE_LINKS],
      ['Preise und Lieferzeit in Stuttgart', '• Beglaubigte Übersetzung von Standarddokumenten wie Geburts- oder Heiratsurkunde: ab 39 € pro Dokument\n• Fachübersetzungen für Recht, Medizin, Wirtschaft und Technik: ab 0,12 € pro Wort\n• Dolmetschen vor Ort, per Video oder Telefon: ab 85 € pro Stunde\n• Lieferzeit: in der Regel 2–3 Werktage, im Express am selben Tag – meist innerhalb von 4–5 Stunden\n\nDen genauen Festpreis nennen wir Ihnen vorab, kostenlos und unverbindlich, sobald wir Ihr Dokument gesehen haben. Anfragen nehmen wir rund um die Uhr an – per Telefon, WhatsApp, E-Mail und Online-Formular, jeden Tag. Die fertige Übersetzung erhalten Sie als PDF und auf Wunsch per Post, oder Sie holen sie nach Terminvereinbarung in der Friedrichstraße 15 ab.',
        [{ href: '/preise/', label: 'Alle Preise ansehen' }, { href: '/de/express-uebersetzung/', label: 'Express-Übersetzung' }]],
      ['Türkçe · العربية · Українською', 'Türkçe: Noon Stuttgart, Friedrichstraße 15 adresinde onaylı tercüme ve tercümanlık hizmeti sunar. Doğum ve evlilik belgesi, diploma ve ehliyet gibi belgelerinizi Almanya\'da yetkili tercümanlar onaylı olarak çevirir. Belgenizin fotoğrafını WhatsApp, e-posta veya form ile gönderin, önceden sabit fiyat alın. Talepler 7/24 alınır, ofis ziyaretleri randevu iledir.\n\nبالعربية: يقدّم مكتب نون في شتوتغارت (Friedrichstraße 15) ترجمات معتمدة وخدمات الترجمة الفورية. يترجم مترجمون معتمدون في ألمانيا وثائقكم مثل شهادات الميلاد والزواج والشهادات الدراسية ورخص القيادة ترجمةً معتمدة. أرسلوا صورة المستند عبر واتساب أو البريد الإلكتروني أو النموذج الإلكتروني واحصلوا على سعر ثابت مسبقًا. نستقبل الطلبات على مدار الساعة، وزيارة المكتب بموعد مسبق.\n\nУкраїнською: Noon у Штутгарті (Friedrichstraße 15) виконує засвідчені переклади та надає послуги усних перекладачів. Свідоцтва про народження і шлюб, дипломи, посвідчення водія та інші документи перекладають уповноважені в Німеччині перекладачі. Надішліть фото документа через WhatsApp, e-mail або онлайн-форму та заздалегідь отримайте фіксовану ціну. Заявки приймаємо цілодобово, візит до офісу — за попереднім записом.'],
      DELIVERY_SECTION,
      ['Das sagen Kundinnen und Kunden aus Stuttgart', 'Unser Stuttgarter Standort ist bei Google mit 5,0 von 5 Sternen bewertet (28 Bewertungen, Stand Oktober 2026). In den Rezensionen werden vor allem die schnelle Bearbeitung innerhalb weniger Tage, die freundliche Kommunikation und die unkomplizierte Abwicklung per WhatsApp hervorgehoben – zum Beispiel bei der beglaubigten Übersetzung eines englischen Arbeitszeugnisses ins Deutsche.'],
    ],
    faqs: [
      ['Werden Ihre Übersetzungen von Stuttgarter Behörden anerkannt?', 'Ja. Unsere beglaubigten Übersetzungen werden von in Deutschland ermächtigten Übersetzern angefertigt und sind für Ausländerbehörde, Standesamt, Regierungspräsidium, Gerichte und Hochschulen in Stuttgart und bundesweit geeignet.'],
      ['Kann ich in Stuttgart persönlich vorbeikommen?', 'Ja, nach vorheriger Terminvereinbarung in der Friedrichstraße 15, 70174 Stuttgart. Bitte kommen Sie nicht ohne Termin, da das Büro nicht durchgehend besetzt ist.'],
      ['Wie schnell erhalte ich meine beglaubigte Übersetzung in Stuttgart?', 'In der Regel innerhalb von 2–3 Werktagen. Im Express-Service ist die Übersetzung am selben Tag fertig, meist innerhalb von 4–5 Stunden.'],
      ['Übersetzen Sie auch Zeugnisse für die Anerkennung ausländischer Abschlüsse?', 'Ja. Wir übersetzen Schul- und Hochschulzeugnisse, Diplome und Berufsnachweise beglaubigt. Welche Unterlagen die Anerkennungsstelle verlangt, steht in deren Merkblatt – senden Sie es uns gern mit.'],
      ['Was kostet eine beglaubigte Übersetzung in Stuttgart?', 'Standarddokumente wie Geburts- oder Heiratsurkunden übersetzen wir beglaubigt ab 39 € pro Dokument. Den genauen Festpreis nennen wir Ihnen vorab und kostenlos, sobald wir Ihr Dokument gesehen haben.'],
      ['Was kostet ein Dolmetscher in Stuttgart?', 'Dolmetschen vor Ort, per Video oder Telefon bieten wir ab 85 € pro Stunde an. Nennen Sie uns Datum, Uhrzeit, Ort, Sprache und Anlass – Sie erhalten vorab einen Festpreis.'],
      ['Braucht das Standesamt Stuttgart eine beglaubigte Übersetzung?', 'Fremdsprachige Urkunden für die Anmeldung der Eheschließung oder die Beurkundung einer Geburt verlangen Standesämter in der Regel mit beglaubigter Übersetzung. Welche Dokumente im Einzelfall nötig sind, legt Ihr Standesamt fest.'],
      ['Kann ich meine Übersetzung in Stuttgart abholen?', 'Ja, nach Terminvereinbarung in der Friedrichstraße 15. Alternativ erhalten Sie die Übersetzung als PDF per E-Mail und das Original mit Stempel per Post.'],
      ['Kann ich auch abends oder am Wochenende anfragen?', 'Ja. Anfragen nehmen wir rund um die Uhr an – jeden Tag, per Telefon, WhatsApp, E-Mail oder Online-Formular. Die Bearbeitung dauert in der Regel 2–3 Werktage, im Express ist die Übersetzung am selben Tag fertig.'],
      ['Gilt eine beglaubigte Übersetzung von Noon auch außerhalb von Baden-Württemberg?', 'Unsere beglaubigten Übersetzungen fertigen in Deutschland ermächtigte Übersetzer an. Sie werden deshalb in der Regel bundesweit verwendet; ob eine Stelle die Übersetzung annimmt, entscheidet diese Stelle.'],
      ['Übersetzen Sie auch technische Unterlagen für Unternehmen in Stuttgart?', 'Ja. Für Unternehmen aus Stuttgart und der Region übersetzen wir Verträge, Bedienungsanleitungen, Datenblätter, Zertifikate und Geschäftskorrespondenz – ab 0,12 € pro Wort, mit einheitlicher Terminologie. Für größere Projekte stimmen wir Liefertermin und Ablauf vorab mit Ihnen ab.'],
      ['Übersetzen Sie auch Apostillen und Legalisationsvermerke?', 'Ja. Apostillen, Legalisationsvermerke, Stempel und Siegel übersetzen wir vollständig mit. Ob Ihr Dokument eine Apostille braucht, erfahren Sie bei der Stelle, bei der Sie es vorlegen.'],
      ['Kann ich Dokumente auch digital senden?', 'Ja. Ein gut lesbares Foto oder ein Scan per WhatsApp, E-Mail oder Formular reicht für das Angebot und meist auch für die Übersetzung.'],
    ],
  },
  osnabrueck: {
    description: 'Übersetzungsbüro Osnabrück, Hauptsitz Rosenplatz 17: beglaubigte Übersetzungen ab 39 €, Express am selben Tag, 24/7 online anfragen – plus Dolmetscher.',
    intro: 'Am Rosenplatz 17 in Osnabrück hat Noon Dolmetscher & Übersetzungsbüro seinen Hauptsitz. Von hier aus betreuen wir Kundinnen und Kunden aus Osnabrück, dem Landkreis und dem Münsterland mit beglaubigten Übersetzungen durch ermächtigte Übersetzer und mit Dolmetschern für Behörde, Standesamt, Gericht und Notar.',
    highlights: ['Hauptsitz Osnabrück', 'Ermächtigte Übersetzer', 'Express am selben Tag'],
    sections: [
      ['Unser Hauptsitz am Rosenplatz', 'Sie finden uns am Rosenplatz 17, 49074 Osnabrück. Damit Ihre Unterlagen und Ihre Sprachkombination vorbereitet sind, vereinbaren Sie bitte vorab einen Termin oder rufen Sie kurz an. Sie können Ihre Dokumente aber auch einfach digital per WhatsApp, E-Mail oder Webformular senden und erhalten die beglaubigte Übersetzung als PDF und auf Wunsch per Post.'],
      ['Beglaubigte Übersetzungen für Osnabrücker Behörden', 'Wir übersetzen Ihre Unterlagen so, wie Stellen in Osnabrück und im Landkreis sie üblicherweise verlangen:\n• Ausländerbehörde der Stadt oder des Landkreises Osnabrück: Urkunden und Nachweise für Aufenthaltstitel, Familiennachzug und Einbürgerung\n• Standesamt: Geburts- und Heiratsurkunden, Ledigkeitsbescheinigungen und Scheidungsurteile für die Anmeldung der Eheschließung oder die Geburtsbeurkundung\n• Führerscheinstelle: Übersetzung ausländischer Führerscheine für die Umschreibung\n• Universität und Hochschule Osnabrück sowie Anerkennungsstellen: Schulzeugnisse, Diplome und Fächer- und Notenübersichten\n• Amtsgericht und Landgericht Osnabrück sowie Notare: Urteile, Beschlüsse, Verträge und Vollmachten\n\nWelche Dokumente im Einzelfall nötig sind, legt die jeweilige Behörde fest. Senden Sie uns gern deren Liste – wir nennen Ihnen vorab einen Festpreis.',
        [...DOCUMENT_LINKS, { href: '/de/beglaubigte-uebersetzungen/', label: 'Beglaubigte Übersetzungen im Überblick' }]],
      ['Dolmetscher in Osnabrück und Umgebung', 'Wir organisieren Dolmetscher für Ihren Termin in Osnabrück und der Region:\n• Vorsprache bei der Ausländerbehörde oder beim Jobcenter\n• Anmeldung der Eheschließung und Trauung im Standesamt\n• Verhandlungen am Amts- oder Landgericht – auf Wunsch mit beeidigten Dolmetschern\n• Beurkundungen beim Notar, etwa Kaufverträge und Vollmachten\n• Arzt- und Kliniktermine sowie Geschäftsgespräche\n\nBitte nennen Sie uns Datum, Uhrzeit, Ort, Sprache und Anlass. Wenn ein Termin vor Ort nicht möglich ist, dolmetschen wir auch per Video oder Telefon.',
        INTERPRETER_LINKS],
      ['Für die ganze Region', 'Vom Hauptsitz in Osnabrück betreuen wir auch Georgsmarienhütte, Melle, Bramsche, Bad Iburg und das Tecklenburger Land sowie das Emsland und das Münsterland. Für diese Orte läuft der Auftrag bequem digital – ein Besuch in Osnabrück ist nicht nötig.',
        [
          { href: '/de/standorte/ibbenbueren/', label: 'Übersetzungsbüro Ibbenbüren' },
          { href: '/de/standorte/rheine/', label: 'Übersetzungsbüro Rheine' },
          { href: '/de/standorte/lingen/', label: 'Übersetzungsbüro Lingen' },
          { href: '/de/standorte/bielefeld/', label: 'Übersetzungsbüro Bielefeld' },
        ]],
      ['Sprachen, die in Osnabrück besonders gefragt sind', LANGUAGES_TEXT, LANGUAGE_LINKS],
      DELIVERY_SECTION,
      ['Das sagen Kundinnen und Kunden aus Osnabrück', 'Unser Hauptsitz in Osnabrück ist bei Google mit 5,0 von 5 Sternen bewertet (92 Bewertungen, Stand Oktober 2026). Damit ist Osnabrück unser am häufigsten bewerteter Standort.'],
    ],
    faqs: [
      ['Werden Ihre Übersetzungen von Osnabrücker Behörden anerkannt?', 'Ja. Unsere beglaubigten Übersetzungen werden von in Deutschland ermächtigten Übersetzern angefertigt und sind für Ausländerbehörden, Standesämter, Gerichte und Hochschulen in Osnabrück und bundesweit geeignet.'],
      ['Kann ich am Rosenplatz persönlich vorbeikommen?', 'Ja. Bitte vereinbaren Sie vorab einen Termin oder rufen Sie kurz an, damit wir Ihre Unterlagen vorbereiten können.'],
      ['Wie schnell erhalte ich meine beglaubigte Übersetzung in Osnabrück?', 'In der Regel innerhalb von 2–3 Werktagen. Im Express-Service ist die Übersetzung am selben Tag fertig, meist innerhalb von 4–5 Stunden.'],
      ['Betreuen Sie auch Kunden aus dem Landkreis Osnabrück und dem Emsland?', 'Ja. Kundinnen und Kunden aus dem Landkreis, dem Emsland und dem Münsterland senden ihre Dokumente digital und erhalten die Übersetzung per E-Mail und auf Wunsch per Post.'],
      ['Kann ich Dokumente auch digital senden?', 'Ja. Ein gut lesbares Foto oder ein Scan per WhatsApp, E-Mail oder Formular reicht für das Angebot und meist auch für die Übersetzung.'],
    ],
  },
  kiel: {
    description: 'Übersetzungsbüro Kiel, Bothwellstraße 25: beglaubigte Übersetzungen ab 39 € für Ausländerbehörde und Standesamt, 24/7 online anfragen – plus Dolmetscher.',
    intro: 'Noon Dolmetscher & Übersetzungsbüro in Kiel: beglaubigte Übersetzungen durch ermächtigte Übersetzer und Dolmetscher für Termine bei Ausländerbehörde, Standesamt, Gericht und Notar – in der Bothwellstraße 25 in Kiel-Gaarden, mit eigener Kieler Telefon- und WhatsApp-Nummer.',
    highlights: ['Eigene Kieler Nummer', 'Ermächtigte Übersetzer', 'Express am selben Tag'],
    sections: [
      ['Unser Büro in Kiel-Gaarden', 'Sie finden uns in der Bothwellstraße 25, 24143 Kiel. Damit Ihre Unterlagen und Ihre Sprachkombination vorbereitet sind, vereinbaren Sie bitte vorab einen Termin – am schnellsten über unsere Kieler Nummer +49 15567 478943, telefonisch oder per WhatsApp. Ihre Dokumente können Sie auch digital per WhatsApp, E-Mail oder Webformular senden.'],
      ['Beglaubigte Übersetzungen für Kieler Behörden', 'Wir übersetzen Ihre Unterlagen so, wie Kieler Stellen sie üblicherweise verlangen:\n• Ausländerbehörde der Landeshauptstadt Kiel: Urkunden und Nachweise für Aufenthaltstitel, Familiennachzug und Einbürgerung\n• Standesamt Kiel: Geburts- und Heiratsurkunden, Ledigkeitsbescheinigungen und Scheidungsurteile für die Anmeldung der Eheschließung oder die Geburtsbeurkundung\n• Führerscheinstelle: Übersetzung ausländischer Führerscheine für die Umschreibung\n• Christian-Albrechts-Universität, Fachhochschule Kiel und Anerkennungsstellen: Schulzeugnisse, Diplome und Fächer- und Notenübersichten\n• Amtsgericht und Landgericht Kiel sowie Notare: Urteile, Beschlüsse, Verträge und Vollmachten\n\nWelche Dokumente im Einzelfall nötig sind, legt die jeweilige Behörde fest. Senden Sie uns gern deren Liste – wir nennen Ihnen vorab einen Festpreis.',
        [...DOCUMENT_LINKS, { href: '/de/beglaubigte-uebersetzungen/', label: 'Beglaubigte Übersetzungen im Überblick' }]],
      ['Dolmetscher in Kiel und Schleswig-Holstein', 'Wir organisieren Dolmetscher für Ihren Termin in Kiel und Umgebung:\n• Vorsprache bei der Ausländerbehörde oder beim Jobcenter\n• Anmeldung der Eheschließung und Trauung im Standesamt\n• Verhandlungen am Amts- oder Landgericht – auf Wunsch mit beeidigten Dolmetschern\n• Beurkundungen beim Notar, etwa Kaufverträge und Vollmachten\n• Arzt- und Kliniktermine sowie Geschäftsgespräche\n\nAuch für Neumünster, Rendsburg, Eckernförde und Plön sind wir da. Wenn ein Termin vor Ort nicht möglich ist, dolmetschen wir per Video oder Telefon.',
        INTERPRETER_LINKS],
      ['Sprachen, die in Kiel besonders gefragt sind', LANGUAGES_TEXT, LANGUAGE_LINKS],
      DELIVERY_SECTION,
      ['Das sagen Kundinnen und Kunden aus Kiel', 'Unser Kieler Standort ist bei Google mit 4,8 von 5 Sternen bewertet (40 Bewertungen, Stand Oktober 2026). In den Rezensionen werden vor allem der freundliche Kundenservice, die unkomplizierte Beratung und die schnelle, zuverlässige Übersetzung hervorgehoben.'],
    ],
    faqs: [
      ['Werden Ihre Übersetzungen von Kieler Behörden anerkannt?', 'Ja. Unsere beglaubigten Übersetzungen werden von in Deutschland ermächtigten Übersetzern angefertigt und sind für Ausländerbehörde, Standesamt, Gerichte und Hochschulen in Kiel und bundesweit geeignet.'],
      ['Wie erreiche ich das Kieler Büro?', 'Über unsere Kieler Nummer +49 15567 478943 – telefonisch oder per WhatsApp. Für einen Besuch in der Bothwellstraße 25 vereinbaren Sie bitte vorab einen Termin.'],
      ['Wie schnell erhalte ich meine beglaubigte Übersetzung in Kiel?', 'In der Regel innerhalb von 2–3 Werktagen. Im Express-Service ist die Übersetzung am selben Tag fertig, meist innerhalb von 4–5 Stunden.'],
      ['Betreuen Sie auch Kunden außerhalb von Kiel?', 'Ja. Kundinnen und Kunden aus ganz Schleswig-Holstein, etwa aus Neumünster, Rendsburg, Eckernförde und Plön, senden ihre Dokumente digital und erhalten die Übersetzung per E-Mail und auf Wunsch per Post.'],
      ['Kann ich Dokumente auch digital senden?', 'Ja. Ein gut lesbares Foto oder ein Scan per WhatsApp, E-Mail oder Formular reicht für das Angebot und meist auch für die Übersetzung.'],
    ],
  },
  bielefeld: {
    description: 'Übersetzungsbüro Bielefeld, Teichstraße 24: beglaubigte Übersetzungen ab 39 € für Ausländerbehörde und Standesamt, 24/7 online anfragen – plus Dolmetscher.',
    intro: 'Noon Dolmetscher & Übersetzungsbüro in Bielefeld: beglaubigte Übersetzungen durch ermächtigte Übersetzer und Dolmetscher für Termine bei Ausländerbehörde, Standesamt, Gericht und Notar – in der Teichstraße 24 nach Terminvereinbarung oder komplett digital, für Bielefeld und ganz Ostwestfalen-Lippe.',
    highlights: ['Büro in Bielefeld-Mitte', 'Ermächtigte Übersetzer', 'Express am selben Tag'],
    sections: [
      ['Unser Büro in Bielefeld', 'Sie finden uns in der Teichstraße 24, 33615 Bielefeld. Damit Ihre Unterlagen und Ihre Sprachkombination vorbereitet sind, vereinbaren Sie bitte vorab einen Termin oder rufen Sie kurz an. Ihre Dokumente können Sie auch digital per WhatsApp, E-Mail oder Webformular senden und erhalten die beglaubigte Übersetzung als PDF und auf Wunsch per Post.'],
      ['Beglaubigte Übersetzungen für Bielefelder Behörden', 'Wir übersetzen Ihre Unterlagen so, wie Stellen in Bielefeld und der Region sie üblicherweise verlangen:\n• Ausländerbehörde der Stadt Bielefeld: Urkunden und Nachweise für Aufenthaltstitel, Familiennachzug und Einbürgerung\n• Standesamt Bielefeld: Geburts- und Heiratsurkunden, Ledigkeitsbescheinigungen und Scheidungsurteile für die Anmeldung der Eheschließung oder die Geburtsbeurkundung\n• Führerscheinstelle: Übersetzung ausländischer Führerscheine für die Umschreibung\n• Universität Bielefeld, Hochschule Bielefeld und Anerkennungsstellen: Schulzeugnisse, Diplome und Fächer- und Notenübersichten\n• Amtsgericht und Landgericht Bielefeld sowie Notare: Urteile, Beschlüsse, Verträge und Vollmachten\n\nWelche Dokumente im Einzelfall nötig sind, legt die jeweilige Behörde fest. Senden Sie uns gern deren Liste – wir nennen Ihnen vorab einen Festpreis.',
        [...DOCUMENT_LINKS, { href: '/de/beglaubigte-uebersetzungen/', label: 'Beglaubigte Übersetzungen im Überblick' }]],
      ['Dolmetscher in Bielefeld und Ostwestfalen-Lippe', 'Wir organisieren Dolmetscher für Ihren Termin in Bielefeld und der Region:\n• Vorsprache bei der Ausländerbehörde oder beim Jobcenter\n• Anmeldung der Eheschließung und Trauung im Standesamt\n• Verhandlungen am Amts- oder Landgericht – auf Wunsch mit beeidigten Dolmetschern\n• Beurkundungen beim Notar, etwa Kaufverträge und Vollmachten\n• Arzt- und Kliniktermine sowie Geschäftsgespräche\n\nBitte nennen Sie uns Datum, Uhrzeit, Ort, Sprache und Anlass. Wenn ein Termin vor Ort nicht möglich ist, dolmetschen wir auch per Video oder Telefon.',
        INTERPRETER_LINKS],
      ['Für ganz Ostwestfalen-Lippe', 'Von Bielefeld aus betreuen wir auch Gütersloh, Herford, Bad Salzuflen, Detmold, Bünde und Paderborn. Für diese Orte läuft der Auftrag bequem digital – ein Besuch in Bielefeld ist nicht nötig.',
        [
          { href: '/de/standorte/osnabrueck/', label: 'Übersetzungsbüro Osnabrück' },
          { href: '/de/standorte/dortmund/', label: 'Übersetzungen Dortmund' },
          { href: '/de/standorte/hannover/', label: 'Übersetzungsbüro Hannover' },
        ]],
      ['Sprachen, die in Bielefeld besonders gefragt sind', LANGUAGES_TEXT, LANGUAGE_LINKS],
      DELIVERY_SECTION,
      ['Das sagen Kundinnen und Kunden aus Bielefeld', 'Unser Bielefelder Standort ist bei Google mit 5,0 von 5 Sternen bewertet (36 Bewertungen, Stand Oktober 2026).'],
    ],
    faqs: [
      ['Werden Ihre Übersetzungen von Bielefelder Behörden anerkannt?', 'Ja. Unsere beglaubigten Übersetzungen werden von in Deutschland ermächtigten Übersetzern angefertigt und sind für Ausländerbehörde, Standesamt, Gerichte und Hochschulen in Bielefeld und bundesweit geeignet.'],
      ['Kann ich in der Teichstraße persönlich vorbeikommen?', 'Ja. Bitte vereinbaren Sie vorab einen Termin oder rufen Sie kurz an, damit wir Ihre Unterlagen vorbereiten können.'],
      ['Wie schnell erhalte ich meine beglaubigte Übersetzung in Bielefeld?', 'In der Regel innerhalb von 2–3 Werktagen. Im Express-Service ist die Übersetzung am selben Tag fertig, meist innerhalb von 4–5 Stunden.'],
      ['Betreuen Sie auch Gütersloh, Herford und Paderborn?', 'Ja. Kundinnen und Kunden aus ganz Ostwestfalen-Lippe senden ihre Dokumente digital und erhalten die Übersetzung per E-Mail und auf Wunsch per Post.'],
      ['Kann ich Dokumente auch digital senden?', 'Ja. Ein gut lesbares Foto oder ein Scan per WhatsApp, E-Mail oder Formular reicht für das Angebot und meist auch für die Übersetzung.'],
    ],
  },
  mainz: {
    description: 'Übersetzungsbüro Mainz: beglaubigte Übersetzungen ab 39 € für Ausländerbehörde und Standesamt, 24/7 online anfragen, Dolmetscher für Mainz und Wiesbaden.',
    intro: 'Noon Dolmetscher & Übersetzungsbüro in der Landeshauptstadt Mainz: beglaubigte Übersetzungen durch ermächtigte Übersetzer und Dolmetscher für Termine bei Ausländerbehörde, Standesamt, Gericht und Notar – in der Richard-Wagner-Straße 13 nach Terminvereinbarung oder komplett digital, für Mainz, Wiesbaden und das Rhein-Main-Gebiet.',
    highlights: ['Büro in Mainz', 'Ermächtigte Übersetzer', 'Express am selben Tag'],
    sections: [
      ['Unser Büro in Mainz', 'Sie finden uns in der Richard-Wagner-Straße 13, 55118 Mainz. Damit Ihre Unterlagen und Ihre Sprachkombination vorbereitet sind, vereinbaren Sie bitte vorab einen Termin oder rufen Sie kurz an. Ihre Dokumente können Sie auch digital per WhatsApp, E-Mail oder Webformular senden und erhalten die beglaubigte Übersetzung als PDF und auf Wunsch per Post.'],
      ['Beglaubigte Übersetzungen für Mainzer Behörden', 'Wir übersetzen Ihre Unterlagen so, wie Stellen in Mainz und Rheinland-Pfalz sie üblicherweise verlangen:\n• Ausländerbehörde der Stadt Mainz: Urkunden und Nachweise für Aufenthaltstitel, Familiennachzug und Einbürgerung\n• Standesamt Mainz: Geburts- und Heiratsurkunden, Ledigkeitsbescheinigungen und Scheidungsurteile für die Anmeldung der Eheschließung oder die Geburtsbeurkundung\n• Führerscheinstelle: Übersetzung ausländischer Führerscheine für die Umschreibung\n• Johannes Gutenberg-Universität, Hochschule Mainz und Anerkennungsstellen: Schulzeugnisse, Diplome und Fächer- und Notenübersichten\n• Amtsgericht und Landgericht Mainz sowie Notare: Urteile, Beschlüsse, Verträge und Vollmachten\n\nWelche Dokumente im Einzelfall nötig sind, legt die jeweilige Behörde fest. Senden Sie uns gern deren Liste – wir nennen Ihnen vorab einen Festpreis.',
        [...DOCUMENT_LINKS, { href: '/de/beglaubigte-uebersetzungen/', label: 'Beglaubigte Übersetzungen im Überblick' }]],
      ['Dolmetscher in Mainz und dem Rhein-Main-Gebiet', 'Wir organisieren Dolmetscher für Ihren Termin in Mainz und Umgebung:\n• Vorsprache bei der Ausländerbehörde oder beim Jobcenter\n• Anmeldung der Eheschließung und Trauung im Standesamt\n• Verhandlungen am Amts- oder Landgericht – auf Wunsch mit beeidigten Dolmetschern\n• Beurkundungen beim Notar, etwa Kaufverträge und Vollmachten\n• Arzt- und Kliniktermine sowie Geschäftsgespräche\n\nBitte nennen Sie uns Datum, Uhrzeit, Ort, Sprache und Anlass. Wenn ein Termin vor Ort nicht möglich ist, dolmetschen wir auch per Video oder Telefon.',
        INTERPRETER_LINKS],
      ['Für Mainz, Wiesbaden und Rheinhessen', 'Von Mainz aus betreuen wir auch Wiesbaden, Rüsselsheim, Ingelheim, Bingen, Bad Kreuznach und Alzey sowie Frankfurt am Main. Für diese Orte läuft der Auftrag bequem digital – ein Besuch in Mainz ist nicht nötig.',
        [
          { href: '/de/standorte/frankfurt-am-main/', label: 'Übersetzungsbüro Frankfurt' },
          { href: '/de/standorte/stuttgart/', label: 'Übersetzungsbüro Stuttgart' },
        ]],
      ['Sprachen, die in Mainz besonders gefragt sind', LANGUAGES_TEXT, LANGUAGE_LINKS],
      DELIVERY_SECTION,
      ['Das sagen Kundinnen und Kunden aus Mainz', 'Unser Mainzer Standort ist bei Google mit 4,7 von 5 Sternen bewertet (27 Bewertungen, Stand Oktober 2026).'],
    ],
    faqs: [
      ['Werden Ihre Übersetzungen von Mainzer Behörden anerkannt?', 'Ja. Unsere beglaubigten Übersetzungen werden von in Deutschland ermächtigten Übersetzern angefertigt und sind für Ausländerbehörde, Standesamt, Gerichte und Hochschulen in Mainz und bundesweit geeignet.'],
      ['Kann ich in der Richard-Wagner-Straße persönlich vorbeikommen?', 'Ja. Bitte vereinbaren Sie vorab einen Termin oder rufen Sie kurz an, damit wir Ihre Unterlagen vorbereiten können.'],
      ['Wie schnell erhalte ich meine beglaubigte Übersetzung in Mainz?', 'In der Regel innerhalb von 2–3 Werktagen. Im Express-Service ist die Übersetzung am selben Tag fertig, meist innerhalb von 4–5 Stunden.'],
      ['Betreuen Sie auch Wiesbaden und Frankfurt?', 'Ja. Kundinnen und Kunden aus dem gesamten Rhein-Main-Gebiet senden ihre Dokumente digital und erhalten die Übersetzung per E-Mail und auf Wunsch per Post.'],
      ['Kann ich Dokumente auch digital senden?', 'Ja. Ein gut lesbares Foto oder ein Scan per WhatsApp, E-Mail oder Formular reicht für das Angebot und meist auch für die Übersetzung.'],
    ],
  },
};

const locationPages = LOCATIONS.map((location) => ({
  path: `/de/standorte/${location.slug}`,
  kind: 'location',
  lang: 'de',
  group: `location-${location.slug}`,
  location,
  eyebrow: `Übersetzungsbüro ${location.city}`,
  // H1 leads with "Übersetzungsbüro <Stadt>": the main office query (Search Console, Dec 2026).
  title: `Übersetzungsbüro ${location.city}: beglaubigte Übersetzungen und Dolmetscher.`,
  description: `NOON. Sprachdienst in ${location.city}: beglaubigte Übersetzungen, Fachübersetzungen und Dolmetscher. ${location.street}, ${location.postalCode} ${location.city}.`,
  intro: locationIntros[location.slug],
  highlights: ['Beglaubigte Übersetzungen', 'Dolmetschdienste', 'Persönlich erreichbar'],
  sections: [
    [`Übersetzungsbüro in ${location.city}`, `Besuchen Sie uns nach vorheriger Terminvereinbarung in der ${location.street}, ${location.postalCode} ${location.city}. Alternativ senden Sie Ihre Unterlagen digital per WhatsApp, E-Mail oder Webformular.`],
    ['Beglaubigte Übersetzungen für offizielle Zwecke', 'Wir bearbeiten Urkunden, Zeugnisse, Führerscheine und weitere Dokumente für Behörden, Standesämter, Gerichte, Hochschulen und Notariate. Sie erhalten vorab ein transparentes Angebot.'],
    [`Dolmetscher in ${location.city} anfragen`, `Für Behördentermine, Trauungen, notarielle Angelegenheiten, medizinische Termine und Geschäftsgespräche prüfen wir passende Dolmetscher in ${location.city} und Umgebung.`],
  ],
  faqs: [
    [`Kann ich in ${location.city} persönlich vorbeikommen?`, 'Bitte vereinbaren Sie vorab einen Termin, damit wir Ihre Unterlagen und Sprachkombination passend vorbereiten können.'],
    ['Kann ich Dokumente auch digital senden?', 'Ja, Sie können Dokumente per WhatsApp, E-Mail oder Formular senden und erhalten vorab ein Angebot.'],
  ],
  cta: 'Kostenloses Angebot anfordern',
  ...locationDetails[location.slug],
})).map((page) => {
  // Plan v4: links to the office's sub-pages and extra sections, right after the intro section.
  const extra = OFFICE_SECTIONS[page.location.slug];
  const quotes = REVIEW_QUOTES[page.location.slug];
  let sections = extra ? [page.sections[0], ...extra, ...page.sections.slice(1)] : page.sections;
  if (quotes) {
    const at = sections.findIndex(([heading]) => heading.startsWith('Das sagen Kundinnen und Kunden'));
    sections = at >= 0
      ? sections.map((section, i) => (i === at ? [section[0], `${section[1]}\n\n${quotes.join('\n\n')}`, ...section.slice(2)] : section))
      : [...sections, [`Das sagen Kundinnen und Kunden aus ${page.location.city}`, quotes.join('\n\n')]];
  }
  return extra || quotes ? { ...page, updated: '2026-10-29', sections } : page;
});

// Service-area cities: places we serve digitally/deutschlandweit but do NOT
// have a physical office in. These pages deliberately carry NO street address
// and NO opening hours — only honest "areaServed" signals — so we never
// fabricate a local NAP that would harm SEO and mislead visitors.
export const SERVICE_AREAS = [
  { slug: 'hamburg', city: 'Hamburg', region: 'Hamburg' },
  { slug: 'koeln', city: 'Köln', region: 'Nordrhein-Westfalen' },
  { slug: 'muenchen', city: 'München', region: 'Bayern' },
  { slug: 'frankfurt-am-main', city: 'Frankfurt am Main', region: 'Hessen' },
  { slug: 'duesseldorf', city: 'Düsseldorf', region: 'Nordrhein-Westfalen' },
  { slug: 'dortmund', city: 'Dortmund', region: 'Nordrhein-Westfalen' },
  { slug: 'essen', city: 'Essen', region: 'Nordrhein-Westfalen' },
  { slug: 'bochum', city: 'Bochum', region: 'Nordrhein-Westfalen' },
  { slug: 'wuppertal', city: 'Wuppertal', region: 'Nordrhein-Westfalen' },
  { slug: 'bremen', city: 'Bremen', region: 'Bremen' },
  { slug: 'hannover', city: 'Hannover', region: 'Niedersachsen' },
  { slug: 'leipzig', city: 'Leipzig', region: 'Sachsen' },
  { slug: 'dresden', city: 'Dresden', region: 'Sachsen' },
  { slug: 'nuernberg', city: 'Nürnberg', region: 'Bayern' },
  { slug: 'braunschweig', city: 'Braunschweig', region: 'Niedersachsen' },
  { slug: 'oldenburg', city: 'Oldenburg', region: 'Niedersachsen' },
  { slug: 'rheine', city: 'Rheine', region: 'Nordrhein-Westfalen' },
  { slug: 'lingen', city: 'Lingen', region: 'Niedersachsen' },
  { slug: 'ibbenbueren', city: 'Ibbenbüren', region: 'Nordrhein-Westfalen' },
  { slug: 'wiesbaden', city: 'Wiesbaden', region: 'Hessen' },
];

const serviceAreaPages = SERVICE_AREAS.map(({ slug, city, region }) => ({
  path: `/de/standorte/${slug}`,
  kind: 'location',
  serviceArea: true,
  lang: 'de',
  group: `service-area-${slug}`,
  location: { slug, city, region, serviceArea: true },
  eyebrow: `Übersetzungsbüro ${city}`,
  title: `Beglaubigte Übersetzungen und Dolmetschen in ${city}.`,
  description: `NOON. Sprachdienst für ${city}: beglaubigte Übersetzungen, Fachübersetzungen und Dolmetscher-Vermittlung in ${region} – digital, schnell und deutschlandweit.`,
  intro: `NOON. Sprachdienst unterstützt Privatpersonen, Unternehmen und Behörden in ${city} (${region}) bei beglaubigten Übersetzungen, Fachübersetzungen und der Vermittlung geeigneter Dolmetscher – vollständig digital abgewickelt und deutschlandweit zuverlässig.`,
  highlights: ['Beglaubigte Übersetzungen', 'Digitale Abwicklung', 'Dolmetscher-Vermittlung'],
  sections: [
    [`Beglaubigte Übersetzungen für ${city}`, `Für ${city} und Umgebung erstellen wir beglaubigte Übersetzungen von Urkunden, Zeugnissen, Führerscheinen und weiteren Dokumenten. Senden Sie uns Ihre Unterlagen einfach per WhatsApp, E-Mail oder über unser Webformular – Sie erhalten vorab ein transparentes Festpreisangebot.`],
    [`Fachübersetzungen in ${region}`, `Ob Recht, Medizin, Wirtschaft oder Technik: Wir übersetzen Fachtexte für Kunden in ${city} und ganz ${region} nach dem Vier-Augen-Prinzip. Die fertige Übersetzung erhalten Sie digital und auf Wunsch zusätzlich per Post.`],
    [`Dolmetscher in ${city} anfragen`, `Für Termine bei Behörden, Standesamt, Notar, Gericht oder in der Klinik vermitteln wir passende Dolmetscher in ${city} und Umgebung. Auch Video- und Telefondolmetschen sind kurzfristig möglich.`],
  ],
  faqs: [
    [`Bietet NOON auch beglaubigte Übersetzungen für ${city} an?`, `Ja. Wir betreuen ${city} deutschlandweit digital: Sie senden Ihre Dokumente online und erhalten die beglaubigte Übersetzung per Post sowie als PDF.`],
    [`Muss ich für einen Auftrag nach ${city} kommen?`, 'Nein. Der gesamte Ablauf – von der Anfrage bis zur Lieferung – funktioniert bequem online. Ein persönlicher Besuch ist nicht erforderlich.'],
    ['Wie schnell erhalte ich mein Angebot?', 'In der Regel erhalten Sie innerhalb weniger Stunden ein kostenloses Festpreisangebot. Für eilige Dokumente prüfen wir eine Express-Bearbeitung.'],
  ],
  cta: 'Kostenloses Angebot anfordern',
}));

const locationI18n = {
  en: { prefix: '/en/locations', label: 'Translation office', title: 'Certified translations and interpreting in {city}.', intro: 'NOON supports private customers, companies and institutions in {city} with certified translations, specialist translations and interpreter requests.', services: 'Services in {city}', local: 'Local support', sections: [['Digital or personal request', 'Send documents by WhatsApp, email or the form. For in-person support, please arrange an appointment first.'], ['Translations and interpreting', 'We support official documents, specialist texts, authorities, registry offices, notaries, clinics and business appointments.']], highlights: ['Local branch', 'Digital requests', 'Personal support'], cta: 'Request a free quote', faq: [['Can I send documents online?', 'Yes. You can send readable scans or photos by WhatsApp, email or form.'], ['Do I need an appointment?', 'For in-person support, please arrange an appointment first.']] },
  ar: { prefix: '/ar/locations', label: 'مكتب ترجمة', title: 'ترجمات معتمدة وترجمة فورية في {city}.', intro: 'يدعم NOON العملاء والأفراد والشركات في {city} بالترجمات المعتمدة والمتخصصة وطلبات المترجمين الفوريين.', services: 'الخدمات في {city}', local: 'دعم محلي', sections: [['طلب رقمي أو شخصي', 'يمكنك إرسال المستندات عبر واتساب أو البريد أو النموذج. للحضور الشخصي يرجى حجز موعد مسبق.'], ['ترجمة ومستندات ومواعيد', 'ندعم الوثائق الرسمية والنصوص المتخصصة ومواعيد الدوائر وStandesamt والكاتب العدل والعيادات والشركات.']], highlights: ['فرع محلي', 'طلبات رقمية', 'دعم شخصي'], cta: 'اطلب عرضا مجانيا', faq: [['هل يمكن إرسال المستندات أونلاين؟', 'نعم، يمكن إرسال صور أو ملفات واضحة عبر واتساب أو البريد أو النموذج.'], ['هل أحتاج إلى موعد؟', 'للحضور الشخصي يرجى حجز موعد مسبق.']] },
  tr: { prefix: '/tr/subeler', label: 'Çeviri bürosu', title: '{city} yeminli çeviri ve tercümanlık.', intro: 'NOON, {city} şehrinde özel müşterilere, şirketlere ve kurumlara yeminli çeviri, uzmanlık çevirisi ve tercüman taleplerinde destek verir.', services: '{city} hizmetleri', local: 'Yerel destek', sections: [['Dijital veya şahsen talep', 'Belgeleri WhatsApp, e-posta veya form ile gönderebilirsiniz. Şahsen destek için lütfen önceden randevu alın.'], ['Çeviri ve tercümanlık', 'Resmi belgeler, uzmanlık metinleri, kurumlar, nikah dairesi, noter, klinik ve iş görüşmeleri için destek sağlıyoruz.']], highlights: ['Yerel şube', 'Dijital talep', 'Kişisel destek'], cta: 'Ücretsiz teklif iste', faq: [['Belgeleri online gönderebilir miyim?', 'Evet, okunabilir fotoğraf veya taramaları WhatsApp, e-posta veya form ile gönderebilirsiniz.'], ['Randevu gerekli mi?', 'Şahsen destek için lütfen önceden randevu alın.']] },
  ru: { prefix: '/ru/filialy', label: 'Бюро переводов', title: 'Заверенные переводы и устный перевод в {city}.', intro: 'NOON поддерживает частных клиентов, компании и учреждения в {city}: заверенные переводы, специализированные переводы и устные переводчики.', services: 'Услуги в {city}', local: 'Местная поддержка', sections: [['Онлайн или лично', 'Отправьте документы через WhatsApp, email или форму. Для личного визита сначала согласуйте встречу.'], ['Переводы и устные переводчики', 'Мы поддерживаем официальные документы, специализированные тексты, ведомства, Standesamt, нотариусов, клиники и деловые встречи.']], highlights: ['Местный филиал', 'Онлайн-запрос', 'Личная поддержка'], cta: 'Отправить запрос', faq: [['Можно отправить документы онлайн?', 'Да, читаемые сканы или фото можно отправить через WhatsApp, email или форму.'], ['Нужна ли запись?', 'Для личного визита, пожалуйста, заранее согласуйте встречу.']] },
  fr: { prefix: '/fr/agences', label: 'Bureau de traduction', title: 'Traductions certifiées et interprétariat à {city}.', intro: 'NOON accompagne les particuliers, entreprises et institutions à {city} pour les traductions certifiées, spécialisées et demandes d’interprètes.', services: 'Services à {city}', local: 'Accompagnement local', sections: [['Demande en ligne ou sur place', 'Envoyez vos documents par WhatsApp, e-mail ou formulaire. Pour une visite sur place, prenez rendez-vous à l’avance.'], ['Traduction et interprétariat', 'Nous accompagnons les documents officiels, textes spécialisés, administrations, état civil, notaires, cliniques et rendez-vous professionnels.']], highlights: ['Agence locale', 'Demande numérique', 'Conseil personnalisé'], cta: 'Demander un devis gratuit', faq: [['Puis-je envoyer les documents en ligne?', 'Oui, vous pouvez envoyer des scans ou photos lisibles par WhatsApp, e-mail ou formulaire.'], ['Faut-il prendre rendez-vous?', 'Pour une visite sur place, veuillez prendre rendez-vous à l’avance.']] },
  uk: { prefix: '/uk/filiji', label: 'Бюро перекладів', title: 'Засвідчені переклади та усний переклад у {city}.', intro: 'NOON підтримує приватних клієнтів, компанії та установи в {city}: засвідчені переклади, спеціалізовані переклади та усні перекладачі.', services: 'Послуги в {city}', local: 'Місцева підтримка', sections: [['Онлайн або особисто', 'Надішліть документи через WhatsApp, email або форму. Для особистого візиту спочатку узгодьте зустріч.'], ['Письмовий та усний переклад', 'Ми підтримуємо офіційні документи, спеціалізовані тексти, установи, Standesamt, нотаріусів, клініки та ділові зустрічі.']], highlights: ['Місцева філія', 'Онлайн-запит', 'Особиста підтримка'], cta: 'Надіслати запит', faq: [['Чи можна надіслати документи онлайн?', 'Так, читабельні скани або фото можна надіслати через WhatsApp, email або форму.'], ['Чи потрібен запис?', 'Для особистого візиту, будь ласка, заздалегідь узгодьте зустріч.']] },
};

function withCity(text, city) {
  return text.replaceAll('{city}', city);
}

const localizedLocationPages = Object.entries(locationI18n).flatMap(([lang, copy]) => (
  LOCATIONS.map((location) => ({
    path: `${copy.prefix}/${location.slug}`,
    kind: 'location',
    lang,
    group: `location-${location.slug}`,
    location,
    eyebrow: `${copy.label} ${location.city}`,
    title: withCity(copy.title, location.city),
    description: `${withCity(copy.title, location.city)} ${location.street}, ${location.postalCode} ${location.city}.`,
    intro: withCity(copy.intro, location.city),
    highlights: copy.highlights,
    sections: [
      [withCity(copy.local, location.city), `${location.street}, ${location.postalCode} ${location.city}. ${withCity(copy.sections[0][1], location.city)}`],
      [withCity(copy.services, location.city), withCity(copy.sections[1][1], location.city)],
    ],
    faqs: copy.faq,
    cta: copy.cta,
  }))
));

// Localized copy for the 19 service-area cities (no physical office). Mirrors
// the shape of locationI18n but the wording is digital/deutschlandweit and
// never implies an in-person address. {city} and {region} are placeholders.
const serviceAreaI18n = {
  en: {
    prefix: '/en/locations',
    label: 'Translation service',
    title: 'Certified translations and interpreting for {city}.',
    desc: 'Translation office for {city}: certified translations, specialist translations and interpreters in {region} – online and across Germany.',
    intro: 'NOON supports private clients, companies and authorities in {city} ({region}) with certified translations, specialist translations and interpreter arrangements — handled fully online and reliably across Germany.',
    highlights: ['Certified translations', 'Fully online process', 'Interpreter arrangement'],
    sections: [
      ['Certified translations for {city}', 'For {city} and the surrounding area we produce certified translations of certificates, diplomas, driving licences and other documents. Send your files by WhatsApp, email or our web form and receive a transparent fixed-price quote in advance.'],
      ['Interpreters and specialist texts', 'We arrange suitable interpreters in {city} for appointments at authorities, registry offices, notaries, courts and clinics — video and phone interpreting are also available at short notice. Specialist translations are produced using the four-eyes principle.'],
    ],
    faq: [
      ['Do I have to come to {city} in person?', 'No. The whole process — from request to delivery — works conveniently online. Certified translations are sent by post and as a PDF.'],
      ['How fast do I get a quote?', 'You usually receive a free fixed-price quote within a few hours. For urgent documents we check express handling.'],
    ],
    cta: 'Request a free quote',
  },
  ar: {
    prefix: '/ar/locations',
    label: 'خدمة ترجمة',
    title: 'ترجمات معتمدة وترجمة فورية في {city}.',
    desc: 'خدمة NOON اللغوية لـ {city}: ترجمات معتمدة ومتخصصة وتوفير مترجمين فوريين في {region} — رقمياً وبسرعة وفي جميع أنحاء ألمانيا.',
    intro: 'يدعم NOON الأفراد والشركات والجهات الرسمية في {city} ({region}) بالترجمات المعتمدة والمتخصصة وتوفير مترجمين فوريين — بمعالجة رقمية بالكامل وبموثوقية في جميع أنحاء ألمانيا.',
    highlights: ['ترجمات معتمدة', 'إجراء رقمي بالكامل', 'توفير مترجمين فوريين'],
    sections: [
      ['ترجمات معتمدة لـ {city}', 'لـ {city} وما حولها نُعِدّ ترجمات معتمدة للشهادات والوثائق ورخص القيادة وغيرها. أرسل مستنداتك عبر واتساب أو البريد الإلكتروني أو النموذج واحصل مسبقاً على عرض سعر ثابت وشفاف.'],
      ['مترجمون فوريون ونصوص متخصصة', 'نوفّر مترجمين فوريين مناسبين في {city} لمواعيد الدوائر والزواج والكاتب العدل والمحاكم والعيادات — كما تتوفر الترجمة عبر الفيديو والهاتف بسرعة. تُنجَز الترجمات المتخصصة وفق مبدأ التدقيق المزدوج.'],
    ],
    faq: [
      ['هل يجب أن أحضر إلى {city} شخصياً؟', 'لا. تتم العملية بالكامل عبر الإنترنت من الطلب حتى التسليم، وتُرسَل الترجمة المعتمدة بالبريد وكملف PDF.'],
      ['ما مدى سرعة حصولي على العرض؟', 'عادةً تحصل على عرض سعر مجاني خلال ساعات قليلة. وللمستندات العاجلة نتحقق من المعالجة السريعة.'],
    ],
    cta: 'اطلب عرضاً مجانياً',
  },
  tr: {
    prefix: '/tr/subeler',
    label: 'Çeviri hizmeti',
    title: '{city} için yeminli çeviri ve tercümanlık.',
    desc: '{city} için NOON dil hizmeti: {region} bölgesinde yeminli çeviri, uzmanlık çevirisi ve tercüman temini — dijital, hızlı ve Almanya genelinde.',
    intro: 'NOON, {city} ({region}) bölgesindeki özel müşterilere, şirketlere ve kurumlara yeminli çeviri, uzmanlık çevirisi ve tercüman temininde destek verir — tamamen dijital olarak ve Almanya genelinde güvenilir şekilde.',
    highlights: ['Yeminli çeviriler', 'Tamamen dijital süreç', 'Tercüman temini'],
    sections: [
      ['{city} için yeminli çeviriler', '{city} ve çevresi için belge, diploma, ehliyet ve diğer evrakların yeminli çevirilerini hazırlıyoruz. Belgelerinizi WhatsApp, e-posta veya form ile gönderin, önceden şeffaf sabit fiyat teklifi alın.'],
      ['Tercüman ve uzmanlık metinleri', '{city} içinde resmî daire, nikah dairesi, noter, mahkeme ve klinik randevuları için uygun tercüman temin ediyoruz — video ve telefon tercümesi de kısa sürede mümkündür. Uzmanlık çevirileri dört göz ilkesiyle hazırlanır.'],
    ],
    faq: [
      ['{city} şehrine şahsen gelmem gerekir mi?', 'Hayır. Talepten teslimata kadar tüm süreç çevrimiçi işler. Yeminli çeviri posta ile ve PDF olarak gönderilir.'],
      ['Teklifi ne kadar sürede alırım?', 'Genellikle birkaç saat içinde ücretsiz sabit fiyat teklifi alırsınız. Acil belgeler için ekspres işlem imkânını kontrol ederiz.'],
    ],
    cta: 'Ücretsiz teklif iste',
  },
  ru: {
    prefix: '/ru/filialy',
    label: 'Переводческая услуга',
    title: 'Заверенные переводы и устный перевод для {city}.',
    desc: 'Языковая служба NOON для {city}: заверенные и специализированные переводы и подбор переводчиков в {region} — онлайн, быстро и по всей Германии.',
    intro: 'NOON поддерживает частных клиентов, компании и учреждения в {city} ({region}): заверенные переводы, специализированные переводы и подбор устных переводчиков — полностью онлайн и надёжно по всей Германии.',
    highlights: ['Заверенные переводы', 'Полностью онлайн', 'Подбор переводчиков'],
    sections: [
      ['Заверенные переводы для {city}', 'Для {city} и окрестностей мы выполняем заверенные переводы свидетельств, дипломов, водительских удостоверений и других документов. Отправьте файлы через WhatsApp, email или форму и заранее получите прозрачное фиксированное предложение.'],
      ['Устные переводчики и специализированные тексты', 'Мы подбираем подходящих устных переводчиков в {city} для визитов в ведомства, загс, к нотариусу, в суд и клинику — видео- и телефонный перевод также доступны в короткие сроки. Специализированные переводы выполняются по принципу «четырёх глаз».'],
    ],
    faq: [
      ['Нужно ли лично приезжать в {city}?', 'Нет. Весь процесс — от запроса до доставки — проходит онлайн. Заверенный перевод отправляется почтой и в виде PDF.'],
      ['Как быстро я получу предложение?', 'Обычно вы получаете бесплатное фиксированное предложение в течение нескольких часов. Для срочных документов проверяем экспресс-обработку.'],
    ],
    cta: 'Отправить запрос',
  },
  fr: {
    prefix: '/fr/agences',
    label: 'Service de traduction',
    title: 'Traductions certifiées et interprétariat pour {city}.',
    desc: 'Service linguistique NOON pour {city} : traductions certifiées, traductions spécialisées et mise à disposition d’interprètes en {region} — en ligne, rapide et partout en Allemagne.',
    intro: 'NOON accompagne les particuliers, les entreprises et les administrations à {city} ({region}) pour les traductions certifiées, les traductions spécialisées et la mise à disposition d’interprètes — entièrement en ligne et de manière fiable partout en Allemagne.',
    highlights: ['Traductions certifiées', 'Traitement 100 % en ligne', 'Mise à disposition d’interprètes'],
    sections: [
      ['Traductions certifiées pour {city}', 'Pour {city} et ses environs, nous réalisons des traductions certifiées d’actes, de diplômes, de permis de conduire et d’autres documents. Envoyez vos fichiers par WhatsApp, e-mail ou formulaire et recevez à l’avance un devis à prix fixe transparent.'],
      ['Interprètes et textes spécialisés', 'Nous mettons à disposition des interprètes adaptés à {city} pour les rendez-vous auprès des administrations, de l’état civil, des notaires, des tribunaux et des cliniques — l’interprétariat par vidéo et téléphone est aussi possible à court terme. Les traductions spécialisées sont réalisées selon le principe des quatre yeux.'],
    ],
    faq: [
      ['Dois-je me rendre à {city} en personne ?', 'Non. Tout le processus, de la demande à la livraison, se fait en ligne. La traduction certifiée est envoyée par courrier et en PDF.'],
      ['Sous quel délai ai-je un devis ?', 'Vous recevez généralement un devis gratuit à prix fixe en quelques heures. Pour les documents urgents, nous étudions un traitement express.'],
    ],
    cta: 'Demander un devis gratuit',
  },
  uk: {
    prefix: '/uk/filiji',
    label: 'Перекладацька послуга',
    title: 'Засвідчені переклади та усний переклад для {city}.',
    desc: 'Мовна служба NOON для {city}: засвідчені та спеціалізовані переклади й підбір перекладачів у {region} — онлайн, швидко та по всій Німеччині.',
    intro: 'NOON підтримує приватних клієнтів, компанії та установи в {city} ({region}): засвідчені переклади, спеціалізовані переклади та підбір усних перекладачів — повністю онлайн і надійно по всій Німеччині.',
    highlights: ['Засвідчені переклади', 'Повністю онлайн', 'Підбір перекладачів'],
    sections: [
      ['Засвідчені переклади для {city}', 'Для {city} та околиць ми виконуємо засвідчені переклади свідоцтв, дипломів, посвідчень водія та інших документів. Надішліть файли через WhatsApp, email або форму та заздалегідь отримайте прозору фіксовану пропозицію.'],
      ['Усні перекладачі та спеціалізовані тексти', 'Ми підбираємо відповідних усних перекладачів у {city} для візитів до установ, РАЦСу, нотаріуса, суду та клініки — відео- та телефонний переклад також доступні найближчим часом. Спеціалізовані переклади виконуються за принципом «чотирьох очей».'],
    ],
    faq: [
      ['Чи потрібно особисто приїжджати до {city}?', 'Ні. Увесь процес — від запиту до доставки — відбувається онлайн. Засвідчений переклад надсилається поштою та у форматі PDF.'],
      ['Як швидко я отримаю пропозицію?', 'Зазвичай ви отримуєте безкоштовну фіксовану пропозицію протягом кількох годин. Для термінових документів перевіряємо експрес-обробку.'],
    ],
    cta: 'Надіслати запит',
  },
};

function withArea(text, city, region) {
  return text.replaceAll('{city}', city).replaceAll('{region}', region);
}

// Only English gets a dedicated service-area page alongside German. The other
// five languages (ar, tr, ru, fr, uk) would multiply these no-office template
// pages 19 cities x 5 languages = 95 near-duplicate pages, which is what
// triggered Google's "Crawled - currently not indexed" flag for this page
// group. Real office locations (localizedLocationPages below) keep every
// language since that content is genuinely unique per office.
const SERVICE_AREA_LANGUAGES = ['en'];

const localizedServiceAreaPages = Object.entries(serviceAreaI18n)
  .filter(([lang]) => SERVICE_AREA_LANGUAGES.includes(lang))
  .flatMap(([lang, copy]) => (
  SERVICE_AREAS.map(({ slug, city, region }) => ({
    path: `${copy.prefix}/${slug}`,
    kind: 'location',
    serviceArea: true,
    lang,
    group: `service-area-${slug}`,
    location: { slug, city, region, serviceArea: true },
    eyebrow: `${copy.label} ${city}`,
    title: withArea(copy.title, city, region),
    description: withArea(copy.desc, city, region),
    intro: withArea(copy.intro, city, region),
    highlights: copy.highlights,
    sections: copy.sections.map(([heading, body]) => [withArea(heading, city, region), withArea(body, city, region)]),
    faqs: copy.faq.map(([question, answer]) => [withArea(question, city, region), withArea(answer, city, region)]),
    cta: copy.cta,
  }))
));

const multilingualBase = {
  en: {
    certified: {
      path: '/en/certified-translations',
      group: 'certified-translations',
      eyebrow: 'Certified translations',
      title: 'Certified translations for German authorities and official use.',
      description: 'Certified translations of certificates, licences, diplomas and official documents by sworn translators in Germany.',
      intro: 'Send us a clear scan or photo of your document. NOON checks the language, purpose and delivery needs, then prepares a transparent fixed-price quote.',
      sections: [['Official documents', 'We translate birth certificates, marriage certificates, driving licences, diplomas, court documents and other official records.'], ['Digital or personal service', 'You can send documents by WhatsApp, email or the website form. Finished translations can be delivered digitally, by post or collected at a branch.']],
      highlights: ['Sworn translators', 'Official use', 'Fast quote'],
      serviceType: 'Certified translation',
      cta: 'Request a free quote',
    },
    interpreting: {
      path: '/en/interpreting',
      group: 'interpreting',
      eyebrow: 'Interpreting',
      title: 'Professional interpreters for appointments across Germany.',
      description: 'Interpreters for authorities, registry offices, notaries, courts, clinics and companies, on site, by video or by phone.',
      intro: 'We help organize qualified interpreters for official, medical, legal and business appointments in Germany.',
      sections: [['For important appointments', 'Tell us the city, date, time, language pair and topic. We check suitable interpreter availability.'], ['Flexible formats', 'On-site, video and telephone interpreting are available depending on the language and appointment type.']],
      highlights: ['On site or online', '190+ languages', 'Fast support'],
      serviceType: 'Interpreting',
      cta: 'Request an interpreter',
    },
    specialist: {
      path: '/en/specialist-translations',
      group: 'specialist-translations',
      eyebrow: 'Specialist translations',
      title: 'Specialist translations with precise terminology.',
      description: 'Professional specialist translations for medicine, law, finance, engineering, pharma, IT, chemistry and industry.',
      intro: 'Specialist texts require language accuracy and subject knowledge. Our translators adapt terminology, tone and content to the target use.',
      sections: [['Fields of expertise', 'We translate specialist content for law, medicine and dentistry, finance, engineering, pharma, IT, chemistry, life sciences and industry.'], ['Clear project process', 'Send your files or project description and receive information about price, delivery time and workflow.']],
      highlights: ['ISO 17100-aligned', 'Terminology', '190+ languages'],
      serviceType: 'Specialist translation',
      cta: 'Request a free specialist quote',
    },
  },
  ar: {
    certified: {
      path: '/ar/translated-certified-documents',
      group: 'certified-translations',
      eyebrow: 'ترجمات معتمدة',
      title: 'ترجمات معتمدة للدوائر والجهات الرسمية في ألمانيا.',
      description: 'ترجمة معتمدة للوثائق والشهادات ورخص القيادة والمستندات الرسمية من مترجمين محلفين في ألمانيا.',
      intro: 'أرسل لنا صورة واضحة أو ملفا للمستند. نراجع اللغة والغرض والمدة المطلوبة ثم نرسل لك عرض سعر واضحا.',
      sections: [['وثائق رسمية', 'نترجم شهادات الميلاد والزواج ورخص القيادة والشهادات الدراسية والمستندات القضائية وغيرها من الوثائق الرسمية.'], ['خدمة رقمية أو شخصية', 'يمكنك إرسال المستندات عبر واتساب أو البريد أو النموذج، واستلام الترجمة رقميا أو بالبريد أو من أحد الفروع.']],
      highlights: ['مترجمون محلفون', 'للجهات الرسمية', 'عرض سريع'],
      serviceType: 'ترجمة معتمدة',
      cta: 'اطلب عرضا مجانيا',
    },
    interpreting: {
      path: '/ar/interpreting-services',
      group: 'interpreting',
      eyebrow: 'ترجمة فورية',
      title: 'مترجمون فوريون للمواعيد المهمة في ألمانيا.',
      description: 'مترجمون فوريون للدوائر الحكومية، Standesamt، الكاتب العدل، المحاكم، العيادات والشركات.',
      intro: 'نساعدك في تنظيم مترجم فوري مناسب للمواعيد الرسمية والطبية والقانونية والتجارية في ألمانيا.',
      sections: [['للمواعيد المهمة', 'أرسل المدينة والتاريخ والوقت واللغة وموضوع الموعد، وسنراجع توفر مترجم مناسب.'], ['حضوري أو عن بعد', 'نوفر الترجمة حضوريا أو عبر الفيديو أو الهاتف حسب اللغة ونوع الموعد.']],
      highlights: ['حضوري أو أونلاين', 'أكثر من 190 لغة', 'دعم سريع'],
      serviceType: 'ترجمة فورية',
      cta: 'اطلب مترجما فوريا',
    },
    specialist: {
      path: '/ar/specialist-translations',
      group: 'specialist-translations',
      eyebrow: 'ترجمات متخصصة',
      title: 'ترجمات متخصصة بدقة اصطلاحية.',
      description: 'ترجمات متخصصة للطب والقانون والمال والهندسة والصيدلة وتقنية المعلومات والكيمياء والصناعة.',
      intro: 'النصوص المتخصصة تحتاج إلى دقة لغوية ومعرفة بالمجال. ينقل مترجمونا المصطلحات والنبرة والمحتوى بما يناسب الغرض النهائي.',
      sections: [['مجالات تخصص', 'نترجم في القانون والطب وطب الأسنان والمال والهندسة والصيدلة وتقنية المعلومات والكيمياء وعلوم الحياة والصناعة.'], ['عملية واضحة', 'أرسل الملفات أو وصف المشروع لتحصل على معلومات السعر والمدة وآلية العمل.']],
      highlights: ['وفق ISO 17100', 'مصطلحات دقيقة', '190+ لغة'],
      serviceType: 'ترجمة متخصصة',
      cta: 'اطلب عرضا مجانيا',
    },
  },
  tr: {
    certified: {
      path: '/tr/yeminli-tercume',
      group: 'certified-translations',
      eyebrow: 'Yeminli çeviri',
      title: 'Alman kurumları için yeminli belge çevirileri.',
      description: 'Belgeler, sertifikalar, ehliyetler ve resmi evraklar için Almanya’da yeminli çeviri hizmeti.',
      intro: 'Belgenizin net bir fotoğrafını veya taramasını gönderin. NOON dili, kullanım amacını ve teslim süresini kontrol ederek size net bir teklif sunar.',
      sections: [['Resmi belgeler', 'Doğum belgesi, evlilik belgesi, ehliyet, diploma, mahkeme evrakları ve diğer resmi belgeleri çeviriyoruz.'], ['Dijital veya şahsen', 'Belgeleri WhatsApp, e-posta veya form ile gönderebilirsiniz. Teslimat dijital, posta veya şubeden olabilir.']],
      highlights: ['Yeminli çevirmenler', 'Resmi kullanım', 'Hızlı teklif'],
      serviceType: 'Yeminli çeviri',
      cta: 'Ücretsiz teklif iste',
    },
    interpreting: {
      path: '/tr/tercumanlik',
      group: 'interpreting',
      eyebrow: 'Tercümanlık',
      title: 'Almanya genelinde randevular için profesyonel tercümanlar.',
      description: 'Resmi kurumlar, nikah dairesi, noter, mahkeme, klinik ve şirketler için tercümanlık.',
      intro: 'Resmi, tıbbi, hukuki ve ticari randevular için uygun tercüman organize etmenize yardımcı oluyoruz.',
      sections: [['Önemli randevular', 'Şehir, tarih, saat, dil çifti ve konu bilgisini gönderin; uygun tercüman müsaitliğini kontrol edelim.'], ['Esnek formatlar', 'Dile ve randevu türüne göre yüz yüze, video veya telefon tercümanlığı mümkündür.']],
      highlights: ['Yerinde veya online', '190+ dil', 'Hızlı destek'],
      serviceType: 'Tercümanlık',
      cta: 'Ücretsiz tercüman talebi',
    },
    specialist: {
      path: '/tr/uzmanlik-cevirileri',
      group: 'specialist-translations',
      eyebrow: 'Uzmanlık çevirileri',
      title: 'Terminolojisi doğru uzmanlık çevirileri.',
      description: 'Tıp, hukuk, finans, mühendislik, ilaç, IT, kimya ve endüstri için profesyonel uzmanlık çevirileri.',
      intro: 'Uzmanlık metinleri dil doğruluğu ve alan bilgisi gerektirir. Çevirmenlerimiz terminolojiyi ve içeriği kullanım amacına göre aktarır.',
      sections: [['Uzmanlık alanları', 'Hukuk, tıp, diş hekimliği, finans, mühendislik, ilaç, IT, kimya, yaşam bilimleri ve endüstri metinleri çeviriyoruz.'], ['Net proje süreci', 'Dosyalarınızı veya proje açıklamasını gönderin; fiyat, teslim süresi ve süreç bilgisi alın.']],
      highlights: ['ISO 17100’e göre', 'Terminoloji', '190+ dil'],
      serviceType: 'Uzmanlık çevirisi',
      cta: 'Ücretsiz teklif iste',
    },
  },
};

const extraLangs = {
  ru: ['Сертифицированные переводы для официального использования в Германии.', 'Устный перевод для важных встреч в Германии.', 'Специализированные переводы с точной терминологией.'],
  fr: ['Traductions certifiées pour les autorités et usages officiels en Allemagne.', 'Interprètes professionnels pour rendez-vous importants en Allemagne.', 'Traductions spécialisées avec terminologie précise.'],
  uk: ['Засвідчені переклади для офіційного використання в Німеччині.', 'Усний переклад для важливих зустрічей у Німеччині.', 'Спеціалізовані переклади з точною термінологією.'],
};

const extraLangDescriptionTail = {
  ru: 'NOON поддерживает клиентов в Германии лично, онлайн и на нескольких языках.',
  fr: 'NOON accompagne les clients en Allemagne personnellement, en ligne et en plusieurs langues.',
  uk: 'NOON підтримує клієнтів у Німеччині особисто, онлайн і кількома мовами.',
};

const extraLangPaths = {
  ru: ['/ru/zaverennye-perevody', '/ru/ustnyj-perevod', '/ru/specializirovannye-perevody'],
  fr: ['/fr/traductions-certifiees', '/fr/interpretariat', '/fr/traductions-specialisees'],
  uk: ['/uk/zasvidcheni-pereklady', '/uk/usnyi-pereklad', '/uk/spetsializovani-pereklady'],
};

const multilingualPages = [
  ...Object.entries(multilingualBase).flatMap(([lang, pages]) => (
    Object.values(pages).map((page) => ({ ...page, lang }))
  )),
  ...Object.entries(extraLangs).flatMap(([lang, titles]) => {
    const keys = ['certified-translations', 'interpreting', 'specialist-translations'];
    const eyebrows = {
      ru: ['Заверенные переводы', 'Устный перевод', 'Специализированные переводы'],
      fr: ['Traductions certifiées', 'Interprétariat', 'Traductions spécialisées'],
      uk: ['Засвідчені переклади', 'Усний переклад', 'Спеціалізовані переклади'],
    }[lang];
    return keys.map((group, index) => ({
      path: extraLangPaths[lang][index],
      group,
      lang,
      kind: 'service',
      eyebrow: eyebrows[index],
      title: titles[index],
      description: `${titles[index]} ${extraLangDescriptionTail[lang]}`,
      intro: `${titles[index]} Senden Sie Ihre Anfrage mit Dokumenten, Termin oder Projektbeschreibung. Wir prüfen Preis, Lieferzeit und passende Umsetzung.`,
      highlights: index === 1 ? ['Vor Ort oder online', '190+ Sprachen', 'Schnelle Anfrage'] : ['190+ Sprachen', 'Fachlich geprüft', 'Kostenlose Anfrage'],
      sections: [
        ['Service', 'NOON unterstützt private, behördliche und geschäftliche Anliegen mit klaren Abläufen, persönlicher Beratung und mehrsprachigem Team.'],
        ['Anfrage', 'Senden Sie Unterlagen oder Termindaten digital. Sie erhalten vorab eine Einschätzung zu Preis, Lieferzeit und Ablauf.'],
      ],
      serviceType: eyebrows[index],
      cta: lang === 'fr' ? 'Demander un devis gratuit' : lang === 'uk' ? 'Надіслати запит' : 'Отправить запрос',
    }));
  }),
].map((page) => ({
  kind: 'service',
  highlights: ['190+ Sprachen', 'Kostenlose Anfrage', 'Persönliche Beratung'],
  faqs: [],
  ...page,
}));

const servicePathBases = {
  de: { interpreting: '/de/dolmetschen', translation: '/de/beglaubigte-uebersetzungen', specialist: '/de/fachuebersetzungen' },
  en: { interpreting: '/en/interpreting', translation: '/en/certified-translations', specialist: '/en/specialist-translations' },
  ar: { interpreting: '/ar/interpreting-services', translation: '/ar/translated-certified-documents', specialist: '/ar/specialist-translations' },
  tr: { interpreting: '/tr/tercumanlik', translation: '/tr/yeminli-tercume', specialist: '/tr/uzmanlik-cevirileri' },
  ru: { interpreting: '/ru/ustnyj-perevod', translation: '/ru/zaverennye-perevody', specialist: '/ru/specializirovannye-perevody' },
  fr: { interpreting: '/fr/interpretariat', translation: '/fr/traductions-certifiees', specialist: '/fr/traductions-specialisees' },
  uk: { interpreting: '/uk/usnyi-pereklad', translation: '/uk/zasvidcheni-pereklady', specialist: '/uk/spetsializovani-pereklady' },
};

const serviceSlugMap = {
  de: {
    simultandolmetscher: 'simultandolmetscher',
    verhandlungsdolmetscher: 'verhandlungsdolmetscher',
    'video-telefondolmetscher': 'video-und-telefondolmetscher',
    'beeidigte-dolmetscher': 'beeidigte-dolmetscher',
    notardolmetscher: 'notardolmetscher',
    'standesamt-dolmetscher': 'standesamt-dolmetscher',
    'wirtschaft-finanzen': 'wirtschaft-finanzen',
    recht: 'recht',
    ingenieurwesen: 'ingenieurwesen',
    'medizin-dental': 'medizinische-dentalmedizin',
    pharmazeutik: 'pharmazeutik',
    literatur: 'literatur',
    'it-software': 'it-software',
    'chemie-biowissenschaften': 'chemie-biowissenschaften',
    'industrie-produktion': 'industrie-produktion',
  },
  en: {
    simultandolmetscher: 'simultaneous-interpreters',
    verhandlungsdolmetscher: 'negotiation-interpreters',
    'video-telefondolmetscher': 'video-telephone-interpreters',
    'beeidigte-dolmetscher': 'sworn-interpreters',
    notardolmetscher: 'notary-interpreters',
    'standesamt-dolmetscher': 'registry-office-interpreters',
    'wirtschaft-finanzen': 'business-finance',
    recht: 'legal',
    ingenieurwesen: 'engineering',
    'medizin-dental': 'medical-dental',
    pharmazeutik: 'pharmaceuticals',
    literatur: 'literature',
    'it-software': 'it-software',
    'chemie-biowissenschaften': 'chemistry-life-sciences',
    'industrie-produktion': 'industry-production',
  },
  ar: {
    simultandolmetscher: 'simultaneous-interpreters',
    verhandlungsdolmetscher: 'negotiation-interpreters',
    'video-telefondolmetscher': 'video-telephone-interpreters',
    'beeidigte-dolmetscher': 'sworn-interpreters',
    notardolmetscher: 'notary-interpreters',
    'standesamt-dolmetscher': 'registry-office-interpreters',
    'wirtschaft-finanzen': 'business-finance',
    recht: 'legal',
    ingenieurwesen: 'engineering',
    'medizin-dental': 'medical-dental',
    pharmazeutik: 'pharmaceuticals',
    literatur: 'literature',
    'it-software': 'it-software',
    'chemie-biowissenschaften': 'chemistry-life-sciences',
    'industrie-produktion': 'industry-production',
  },
  tr: {
    simultandolmetscher: 'simultane-tercumanlar',
    verhandlungsdolmetscher: 'muzakere-tercumanlari',
    'video-telefondolmetscher': 'video-telefon-tercumanlari',
    'beeidigte-dolmetscher': 'yeminli-tercumanlar',
    notardolmetscher: 'noter-tercumanlari',
    'standesamt-dolmetscher': 'nikah-dairesi-tercumanlari',
    'wirtschaft-finanzen': 'ekonomi-finans',
    recht: 'hukuk',
    ingenieurwesen: 'muhendislik',
    'medizin-dental': 'tip-dis-hekimligi',
    pharmazeutik: 'farmasotik',
    literatur: 'edebiyat',
    'it-software': 'bt-yazilim',
    'chemie-biowissenschaften': 'kimya-yasam-bilimleri',
    'industrie-produktion': 'sanayi-uretim',
  },
  ru: {
    simultandolmetscher: 'sinhronnye-perevodchiki',
    verhandlungsdolmetscher: 'perevodchiki-dlya-peregovorov',
    'video-telefondolmetscher': 'video-telefonnye-perevodchiki',
    'beeidigte-dolmetscher': 'prisyazhnye-ustnye-perevodchiki',
    notardolmetscher: 'notarialnye-perevodchiki',
    'standesamt-dolmetscher': 'perevodchiki-dlya-zagsa',
    'wirtschaft-finanzen': 'biznes-finansy',
    recht: 'pravo',
    ingenieurwesen: 'inzhiniring',
    'medizin-dental': 'medicina-stomatologiya',
    pharmazeutik: 'farmacevtika',
    literatur: 'literatura',
    'it-software': 'it-po',
    'chemie-biowissenschaften': 'himiya-bionauki',
    'industrie-produktion': 'promyshlennost-proizvodstvo',
  },
  fr: {
    simultandolmetscher: 'interpretes-simultanes',
    verhandlungsdolmetscher: 'interpretes-negociation',
    'video-telefondolmetscher': 'interpretes-video-telephone',
    'beeidigte-dolmetscher': 'interpretes-assermentes',
    notardolmetscher: 'interpretes-notaire',
    'standesamt-dolmetscher': 'interpretes-etat-civil',
    'wirtschaft-finanzen': 'economie-finance',
    recht: 'droit',
    ingenieurwesen: 'ingenierie',
    'medizin-dental': 'medecine-dentaire',
    pharmazeutik: 'pharmaceutique',
    literatur: 'litterature',
    'it-software': 'it-logiciels',
    'chemie-biowissenschaften': 'chimie-sciences-vivant',
    'industrie-produktion': 'industrie-production',
  },
  uk: {
    simultandolmetscher: 'synhronni-perekladachi',
    verhandlungsdolmetscher: 'perekladachi-dlya-peregovoriv',
    'video-telefondolmetscher': 'video-telefonni-perekladachi',
    'beeidigte-dolmetscher': 'prysyazhni-usni-perekladachi',
    notardolmetscher: 'notarialni-perekladachi',
    'standesamt-dolmetscher': 'perekladachi-dlya-ratsu',
    'wirtschaft-finanzen': 'biznes-finansy',
    recht: 'pravo',
    ingenieurwesen: 'inzheneriya',
    'medizin-dental': 'medytsyna-stomatologiya',
    pharmazeutik: 'farmatsevtyka',
    literatur: 'literatura',
    'it-software': 'it-pz',
    'chemie-biowissenschaften': 'himiya-bionauky',
    'industrie-produktion': 'promyslovist-vyrobnytstvo',
  },
};

const serviceHeadings = {
  de: ['Details', 'Ablauf', 'Anfrage'],
  en: ['Details', 'Process', 'Request'],
  ar: ['التفاصيل', 'طريقة العمل', 'الطلب'],
  tr: ['Detaylar', 'Süreç', 'Talep'],
  ru: ['Подробности', 'Процесс', 'Запрос'],
  fr: ['Détails', 'Processus', 'Demande'],
  uk: ['Деталі', 'Процес', 'Запит'],
};

const serviceFallbackHighlights = {
  de: ['Kostenlose Anfrage', 'Persönliche Beratung', 'Mehrsprachiges Team'],
  en: ['Free request', 'Personal advice', 'Multilingual team'],
  ar: ['طلب مجاني', 'استشارة شخصية', 'فريق متعدد اللغات'],
  tr: ['Ücretsiz talep', 'Kişisel danışmanlık', 'Çok dilli ekip'],
  ru: ['Бесплатный запрос', 'Личная консультация', 'Многоязычная команда'],
  fr: ['Demande gratuite', 'Conseil personnalisé', 'Équipe multilingue'],
  uk: ['Безкоштовний запит', 'Особиста консультація', 'Багатомовна команда'],
};

const serviceSectionLabels = {
  de: { overview: 'Leistungsdetails', useCases: 'Typische Einsatzbereiche', quality: 'Qualität und Sprachen', process: 'Ablauf und Anfrage' },
  en: { overview: 'Service details', useCases: 'Typical use cases', quality: 'Quality and languages', process: 'Process and request' },
  ar: { overview: 'تفاصيل الخدمة', useCases: 'الاستخدامات الشائعة', quality: 'الجودة واللغات', process: 'طريقة العمل والطلب' },
  tr: { overview: 'Hizmet detayları', useCases: 'Tipik kullanım alanları', quality: 'Kalite ve diller', process: 'Süreç ve talep' },
  ru: { overview: 'Описание услуги', useCases: 'Типичные случаи', quality: 'Качество и языки', process: 'Процесс и запрос' },
  fr: { overview: 'Détails du service', useCases: 'Cas d’utilisation typiques', quality: 'Qualité et langues', process: 'Processus et demande' },
  uk: { overview: 'Деталі послуги', useCases: 'Типові випадки', quality: 'Якість і мови', process: 'Процес і запит' },
};

function getServicePath(lang, item) {
  const base = servicePathBases[lang]?.[item.group] || servicePathBases.de[item.group];
  if (item.id === 'dolmetschen-overview' || item.id === 'beglaubigte-uebersetzungen') return base;
  const slug = serviceSlugMap[lang]?.[item.id] || serviceSlugMap.de[item.id] || item.id;
  return `${base}/${slug}`;
}

function joinParagraphs(items) {
  return items.filter(Boolean).join('\n\n');
}

function buildServiceSections(lang, item, paragraphs) {
  const labels = serviceSectionLabels[lang] || serviceSectionLabels.de;
  const rest = paragraphs.slice(1).filter(Boolean);

  if (rest.length <= 3) {
    const headings = serviceHeadings[lang] || serviceHeadings.de;
    return rest.map((paragraph, index) => [headings[index] || labels.overview, paragraph]);
  }

  if (item.id === 'beglaubigte-uebersetzungen') {
    return [
      [labels.overview, joinParagraphs(rest.slice(0, 1))],
      [labels.useCases, joinParagraphs(rest.slice(1, 8))],
      [labels.quality, joinParagraphs(rest.slice(8, 28))],
      [labels.process, joinParagraphs(rest.slice(28))],
    ].filter(([, text]) => text);
  }

  if (rest.length > 8) {
    const midpoint = Math.ceil(rest.length / 2);
    return [
      [labels.overview, joinParagraphs(rest.slice(0, 2))],
      [labels.useCases, joinParagraphs(rest.slice(2, midpoint))],
      [labels.quality, joinParagraphs(rest.slice(midpoint, -2))],
      [labels.process, joinParagraphs(rest.slice(-2))],
    ].filter(([, text]) => text);
  }

  return [
    [labels.overview, joinParagraphs(rest.slice(0, 2))],
    [labels.useCases, joinParagraphs(rest.slice(2, -1))],
    [labels.process, joinParagraphs(rest.slice(-1))],
  ].filter(([, text]) => text);
}

// Search snippets show about 155 characters: end at the last full sentence or clause
// that fits instead of cutting a word in half.
function metaDescription(text, max = 155) {
  const clean = String(text).replace(/\s+/g, ' ').replace(/\.\s*\./g, '.').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const sentence = cut.lastIndexOf('. ');
  if (sentence > 80) return cut.slice(0, sentence + 1);
  const clause = Math.max(cut.lastIndexOf(', '), cut.lastIndexOf(' – '), cut.lastIndexOf('، '));
  if (clause > 80) return `${cut.slice(0, clause)}.`;
  return `${cut.slice(0, cut.lastIndexOf(' '))} …`;
}

function toServiceSeoPage(lang, item) {
  const paragraphs = item.paragraphs?.length ? item.paragraphs : [item.text].filter(Boolean);
  return {
    path: getServicePath(lang, item),
    kind: 'service',
    lang,
    group: item.id,
    serviceNavId: item.id,
    serviceGroup: item.group,
    eyebrow: item.label,
    title: item.title,
    metaTitle: `${item.label} | NOON. Sprachdienst`,
    description: metaDescription(`${item.title}. ${paragraphs[0] || ''}`),
    intro: paragraphs[0] || item.title,
    highlights: (item.examples?.length ? item.examples : serviceFallbackHighlights[lang] || serviceFallbackHighlights.de).slice(0, 3),
    sections: buildServiceSections(lang, item, paragraphs),
    faqs: [],
    serviceType: item.label,
    cta: item.cta,
  };
}

// H1 of the overview page: ui.title is also the short heading of the services section on the
// home page, so the searched phrase "Fachübersetzung" gets its own H1 here (Search Console, Dec 2026).
const SPECIALIST_OVERVIEW_H1 = {
  de: 'Fachübersetzung: professionelle Fachübersetzungen für Recht, Medizin, Wirtschaft und Technik.',
};

function makeSpecialistOverviewPage(lang) {
  const ui = serviceUi[lang] || serviceUi.de;
  const specialistItems = getServiceNavigation(lang).filter((item) => item.group === 'specialist');
  return {
    path: servicePathBases[lang]?.specialist || servicePathBases.de.specialist,
    kind: 'service',
    lang,
    group: 'fachuebersetzungen',
    serviceNavId: 'fachuebersetzungen',
    serviceGroup: 'specialist',
    eyebrow: ui.kicker,
    title: SPECIALIST_OVERVIEW_H1[lang] || ui.title,
    metaTitle: `${ui.title.replace(/\.$/, '')} | NOON. Sprachdienst`,
    description: ui.sub,
    intro: ui.sub,
    highlights: (serviceFallbackHighlights[lang] || serviceFallbackHighlights.de),
    sections: specialistItems.slice(0, 6).map((item) => [item.label, item.paragraphs?.[0] || item.text || item.title]),
    faqs: [],
    serviceType: ui.kicker,
    cta: lang === 'de' ? 'Kostenlose Fachübersetzungsanfrage' : (serviceFallbackHighlights[lang] || serviceFallbackHighlights.de)[0],
  };
}

const generatedServicePages = Object.keys(SEO_LANGUAGES).flatMap((lang) => {
  const pages = getServiceNavigation(lang).map((item) => toServiceSeoPage(lang, item));
  return [
    makeSpecialistOverviewPage(lang),
    ...pages.filter((page) => page.serviceNavId !== 'wirtschaft-finanzen' || page.path !== servicePathBases[lang]?.specialist),
  ];
});

const servicePages = generatedServicePages;

export const PRICE_PAGE = {
  path: '/preise',
  kind: 'service',
  lang: 'de',
  group: 'pricing',
  eyebrow: 'Preise',
  title: 'Startpreise für Übersetzungen und Dolmetschen.',
  metaTitle: 'Preise für Übersetzung und Dolmetschen | NOON. Sprachdienst',
  description: 'Startpreise für beglaubigte Übersetzungen, Fachübersetzungen und Dolmetschen. Kostenloses Festpreisangebot für Ihren individuellen Auftrag anfordern.',
  intro: 'Die angezeigten Preise sind Einstiegspreise für Standardfälle. Der genaue Preis hängt von Dokumenttyp, Umfang, Sprachkombination und gewünschter Lieferzeit ab. Sie erhalten vorab ein kostenloses und transparentes Angebot.',
  highlights: ['Kostenlose Anfrage', 'Transparente Kalkulation', 'Festpreis vor Auftrag'],
  sections: [
    ['Beglaubigte Übersetzungen', 'Standarddokumente beginnen ab 39 Euro pro Dokument. Senden Sie ein Foto oder einen Scan, damit wir Aufwand, Lieferzeit und Preis für Ihre Unterlagen verbindlich einschätzen können.'],
    ['Fachübersetzungen', 'Fachtexte beginnen ab 0,12 Euro pro Wort. Der endgültige Preis richtet sich nach Fachgebiet, Umfang, Sprachkombination und gewünschter Bearbeitungszeit.'],
    ['Dolmetschen', 'Dolmetschdienste beginnen ab 85 Euro pro Stunde. Für ein passendes Angebot benötigen wir Termin, Ort, Sprachkombination und Anlass.'],
  ],
  faqs: [
    ['Sind die Preise verbindlich?', 'Die angezeigten Preise sind Startpreise. Vor Auftrag erhalten Sie ein individuelles Festpreisangebot.'],
    ['Kostet die Anfrage etwas?', 'Nein, die Angebotserstellung ist kostenlos.'],
  ],
  serviceType: 'Sprachdienstleistungen',
  cta: 'Kostenloses Angebot anfordern',
};

const pricePageCopies = {
  en: {
    path: '/en/pricing',
    eyebrow: 'Pricing',
    title: 'Starting prices for translations and interpreting.',
    description: 'Starting prices for certified translations, specialist translations and interpreting. Request a free fixed-price quote for your project.',
    intro: 'The prices shown are starting prices for standard cases. Your exact fixed price depends on document type, length, language pair and delivery time.',
    sections: [
      ['Certified translations', 'Standard documents start from 39 euro per document. Send a scan or photo so we can confirm scope, delivery time and price.'],
      ['Specialist translations', 'Specialist texts start from 0.12 euro per word. The final price depends on subject area, volume, language pair and deadline.'],
      ['Interpreting', 'Interpreting starts from 85 euro per hour. For a precise offer, we need date, location, language pair and appointment type.'],
    ],
    cta: 'Request a free quote',
  },
  ar: {
    path: '/ar/pricing',
    eyebrow: 'الأسعار',
    title: 'أسعار مبدئية للترجمة والترجمة الفورية.',
    description: 'أسعار مبدئية للترجمات المعتمدة والمتخصصة والترجمة الفورية. اطلب عرض سعر ثابت ومجاني حسب طلبك.',
    intro: 'الأسعار المعروضة هي أسعار بداية للحالات القياسية. السعر النهائي يعتمد على نوع الوثيقة والحجم واللغة ووقت التسليم.',
    sections: [
      ['ترجمات معتمدة', 'تبدأ المستندات القياسية من 39 يورو لكل وثيقة. أرسل صورة أو ملفا واضحا لنراجع السعر والمدة.'],
      ['ترجمات متخصصة', 'تبدأ النصوص المتخصصة من 0,12 يورو لكل كلمة. السعر النهائي يعتمد على المجال والحجم واللغة والموعد المطلوب.'],
      ['ترجمة فورية', 'تبدأ خدمات الترجمة الفورية من 85 يورو في الساعة. نحتاج إلى التاريخ والمكان واللغة ونوع الموعد.'],
    ],
    cta: 'اطلب عرضا مجانيا',
  },
  tr: {
    path: '/tr/fiyatlar',
    eyebrow: 'Fiyatlar',
    title: 'Çeviri ve tercümanlık için başlangıç fiyatları.',
    description: 'Yeminli çeviri, uzmanlık çevirisi ve tercümanlık için başlangıç fiyatları. Ücretsiz sabit fiyat teklifi isteyin.',
    intro: 'Gösterilen fiyatlar standart durumlar için başlangıç fiyatlarıdır. Kesin fiyat belge türüne, hacme, dil çiftine ve teslim süresine bağlıdır.',
    sections: [
      ['Yeminli çeviriler', 'Standart belgeler belge başına 39 eurodan başlar. Kapsam, süre ve fiyatı netleştirmek için fotoğraf veya tarama gönderin.'],
      ['Uzmanlık çevirileri', 'Uzman metinler kelime başına 0,12 eurodan başlar. Fiyat alan, hacim, dil çifti ve teslim süresine göre belirlenir.'],
      ['Tercümanlık', 'Tercümanlık saat başına 85 eurodan başlar. Net teklif için tarih, yer, dil çifti ve randevu türü gerekir.'],
    ],
    cta: 'Ücretsiz teklif iste',
  },
  ru: {
    path: '/ru/ceny',
    eyebrow: 'Цены',
    title: 'Стартовые цены на письменный и устный перевод.',
    description: 'Стартовые цены на заверенные переводы, специализированные переводы и услуги устных переводчиков. Запросите бесплатный фиксированный расчёт.',
    intro: 'Указанные цены являются стартовыми для стандартных случаев. Точная цена зависит от типа документа, объёма, языковой пары и срока.',
    sections: [
      ['Заверенные переводы', 'Стандартные документы начинаются от 39 евро за документ. Отправьте фото или скан для оценки объёма, срока и цены.'],
      ['Специализированные переводы', 'Специализированные тексты начинаются от 0,12 евро за слово. Цена зависит от тематики, объёма, языковой пары и срока.'],
      ['Устный перевод', 'Устный перевод начинается от 85 евро в час. Для точного предложения нужны дата, место, языковая пара и тип встречи.'],
    ],
    cta: 'Запросить расчёт',
  },
  fr: {
    path: '/fr/tarifs',
    eyebrow: 'Tarifs',
    title: 'Prix de départ pour traductions et interprétariat.',
    description: 'Prix de départ pour traductions certifiées, traductions spécialisées et interprétariat. Demandez un devis fixe gratuit.',
    intro: 'Les prix affichés sont des prix de départ pour les cas standards. Le prix exact dépend du type de document, du volume, de la paire de langues et du délai.',
    sections: [
      ['Traductions certifiées', 'Les documents standards commencent à 39 euros par document. Envoyez une photo ou un scan pour confirmer le prix et le délai.'],
      ['Traductions spécialisées', 'Les textes spécialisés commencent à 0,12 euro par mot. Le prix dépend du domaine, du volume, de la paire de langues et du délai.'],
      ['Interprétariat', 'L’interprétariat commence à 85 euros par heure. Pour une offre précise, indiquez date, lieu, langues et type de rendez-vous.'],
    ],
    cta: 'Demander un devis gratuit',
  },
  uk: {
    path: '/uk/tsiny',
    eyebrow: 'Ціни',
    title: 'Стартові ціни на письмовий та усний переклад.',
    description: 'Стартові ціни на засвідчені переклади, спеціалізовані переклади та усний переклад. Запросіть безкоштовну фіксовану пропозицію.',
    intro: 'Показані ціни є стартовими для стандартних випадків. Точна ціна залежить від типу документа, обсягу, мовної пари та терміну.',
    sections: [
      ['Засвідчені переклади', 'Стандартні документи починаються від 39 євро за документ. Надішліть фото або скан для оцінки ціни та терміну.'],
      ['Спеціалізовані переклади', 'Спеціалізовані тексти починаються від 0,12 євро за слово. Ціна залежить від галузі, обсягу, мовної пари та терміну.'],
      ['Усний переклад', 'Усний переклад починається від 85 євро за годину. Для точної пропозиції потрібні дата, місце, мовна пара та тип зустрічі.'],
    ],
    cta: 'Запросити пропозицію',
  },
};

export const PRICE_PAGES = [
  PRICE_PAGE,
  ...Object.entries(pricePageCopies).map(([lang, copy]) => ({
    ...PRICE_PAGE,
    ...copy,
    lang,
    group: 'pricing',
    metaTitle: `${copy.eyebrow} | NOON. Sprachdienst`,
    serviceType: copy.eyebrow,
    highlights: PRICE_PAGE.highlights,
    faqs: [],
  })),
].map((page) => applyPageSeo(page));

export function getPricingPage(path) {
  const normalized = path.replace(/\/+$/, '') || '/';
  return PRICE_PAGES.find((page) => page.path === normalized || (normalized === '/pricing' && page.lang === 'en'));
}

export function getPricingPathForLanguage(lang) {
  return PRICE_PAGES.find((page) => page.lang === lang)?.path || '/preise';
}

// Standesamt- and Notardolmetscher already exist under /de/dolmetschen/, so only
// the pages without a duplicate are published (client confirmed beeidigte
// court interpreters for all languages, so Gerichtsdolmetscher is live).
const HELD_DOCUMENT_PAGES = ['standesamt-dolmetscher', 'notardolmetscher'];
const DOCUMENT_DELIVERY = ['Wie schnell ist die Übersetzung fertig?', 'In der Regel in 2–3 Werktagen. Mit Express am selben Tag – meist innerhalb von 4–5 Stunden. Sie erhalten die Übersetzung als PDF per E-Mail und auf Wunsch zusätzlich per Post.'];
const publishedDocumentPages = documentPagesDe
  .filter((page) => !HELD_DOCUMENT_PAGES.includes(page.slug))
  .map((page) => {
    const isInterpreting = page.slug === 'gerichtsdolmetscher';
    return {
      ...page,
      serviceGroup: 'document',
      parent: isInterpreting
        ? { href: '/de/dolmetschen/', label: 'Dolmetschen' }
        : { href: '/de/beglaubigte-uebersetzungen/', label: 'Beglaubigte Übersetzungen' },
      sections: isInterpreting ? page.sections : [...page.sections, DOCUMENT_DELIVERY],
    };
  });

// SEO plan Nov 2026, phase 1: extra sections go before the page's closing section, FAQs at the end.
function withCityHub(page) {
  const hub = CITY_HUBS[page.path];
  if (!hub) return page;
  return {
    ...page,
    metaTitle: hub.metaTitle || page.metaTitle,
    description: hub.description || page.description,
    sections: [page.sections[0], ...hub.sections, ...page.sections.slice(1)],
    updated: UPDATED_PHASE1,
  };
}

// German city titles (pageTitles.js) and the lists on the language and guide hubs also
// changed with the November 2026 plan, so their sitemap date moves with it.
function withNovemberPlanDate(page) {
  const changed = (page.kind === 'location' && page.lang === 'de') || page.path === '/de/sprachen' || page.path === '/de/ratgeber';
  return changed ? { ...page, updated: UPDATED_PHASE1 } : page;
}

function withPhase1(page) {
  const extra = PHASE1[page.path];
  if (!extra) return page;
  const sections = page.sections.length > 1
    ? [...page.sections.slice(0, -1), ...(extra.sections || []), page.sections.at(-1)]
    : [...page.sections, ...(extra.sections || [])];
  return { ...page, sections, faqs: [...(page.faqs || []), ...(extra.faqs || [])], updated: UPDATED_PHASE1 };
}

export const SEO_PAGES = [...servicePages, ...locationPages, ...serviceAreaPages, ...localizedServiceAreaPages, ...localizedLocationPages, ...LANGUAGE_PAGES, ...publishedDocumentPages, ...NEW_PAGES_DE, ...LANDING_PAGES]
  .map((page) => (PAGE_UPGRADES[page.path] ? { ...page, ...PAGE_UPGRADES[page.path] } : page))
  .map((page) => (FOREIGN_UPGRADES[page.path] ? { ...page, ...FOREIGN_UPGRADES[page.path], updated: '2026-10-29' } : page))
  .map((page) => (DEEP_SECTIONS[page.path] ? { ...page, sections: [...page.sections, DEEP_SECTIONS[page.path]], updated: '2026-10-30' } : page))
  .map(withPhase1)
  .map(withCityHub)
  .map(withNovemberPlanDate)
  .map((page, _index, pages) => applyPageSeo(page, pages));
export const SEO_PATHS = SEO_PAGES.map((page) => page.path);

export function getSeoPage(path) {
  const normalized = path.replace(/\/+$/, '') || '/';
  return SEO_PAGES.find((page) => page.path === normalized);
}

export function getCanonicalUrl(path) {
  return `${SITE_URL}${path === '/' ? '/' : `${path}/`}`;
}

export function getLanguageAlternates(page) {
  if (!page?.group) return [];
  return SEO_PAGES
    .filter((item) => item.group === page.group)
    .map((item) => ({ lang: SEO_LANGUAGES[item.lang]?.html || item.lang, href: getCanonicalUrl(item.path) }));
}

export function getSeoPathForLanguage(path, lang) {
  const page = getSeoPage(path);
  if (!page?.group) return null;
  return SEO_PAGES.find((item) => item.group === page.group && item.lang === lang)?.path || null;
}

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${SITE_URL}/#organization`,
    name: COMPANY.name,
    url: SITE_URL,
    email: COMPANY.email,
    telephone: COMPANY.telephone,
    foundingDate: COMPANY.foundingDate,
    areaServed: 'DE',
    // availableLanguage is not a property of Organization; schema.org has it on ContactPoint.
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: COMPANY.telephone,
      email: COMPANY.email,
      contactType: 'customer service',
      areaServed: 'DE',
      hoursAvailable: OPEN_24_7,
      availableLanguage: ['German', 'English', 'Arabic', 'Turkish', 'Russian', 'French', 'Ukrainian'],
    },
    address: LOCATIONS.map((location) => ({
      '@type': 'PostalAddress',
      streetAddress: location.street,
      postalCode: location.postalCode,
      addressLocality: location.city,
      addressCountry: 'DE',
    })),
    makesOffer: PRICE_OFFERS,
    sameAs: Object.keys(GOOGLE_PROFILES).map(googleProfileUrl),
  };
}

export function getWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: COMPANY.name,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'de-DE',
  };
}

export function getPageSchema(page) {
  const inLanguage = SEO_LANGUAGES[page.lang]?.html || 'de-DE';
  const common = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${getCanonicalUrl(page.path)}#webpage`,
    url: getCanonicalUrl(page.path),
    name: page.title,
    description: page.description,
    inLanguage,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: page.lang === 'de' ? 'Startseite' : 'Home', item: `${SITE_URL}/` },
      page.parent
        ? { '@type': 'ListItem', position: 2, name: page.parent.label, item: `${SITE_URL}${page.parent.href}` }
        : { '@type': 'ListItem', position: 2, name: page.kind === 'location' ? 'Standorte' : 'Leistungen', item: page.kind === 'location' ? `${SITE_URL}/#branches` : `${SITE_URL}/leistungen` },
      { '@type': 'ListItem', position: 3, name: page.eyebrow, item: getCanonicalUrl(page.path) },
    ],
  };

  const faqSchema = page.faqs?.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faqs.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  } : null;

  if (page.kind === 'location' && page.serviceArea) {
    // Service-area city: no physical office. A ProfessionalService (a LocalBusiness) without an
    // address is invalid, so the page describes a Service of the organisation for that city.
    return [common, breadcrumb, faqSchema, {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${getCanonicalUrl(page.path)}#servicearea`,
      name: `${COMPANY.name} — ${page.location.city}`,
      url: getCanonicalUrl(page.path),
      serviceType: page.serviceType || 'Übersetzung und Dolmetschen',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: { '@type': 'City', name: page.location.city },
      availableChannel: {
        '@type': 'ServiceChannel',
        serviceUrl: `${SITE_URL}/angebot/`,
        availableLanguage: ['de', 'en', 'ar', 'tr', 'ru', 'fr', 'uk'],
      },
    }].filter(Boolean);
  }

  if (page.kind === 'location') {
    return [common, breadcrumb, faqSchema, {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      '@id': `${getCanonicalUrl(page.path)}#branch`,
      name: `${COMPANY.name} ${page.location.city}`,
      url: getCanonicalUrl(page.path),
      email: COMPANY.email,
      // Branch-specific number (must match that branch's Google Business Profile).
      telephone: page.location.phone?.e164 || COMPANY.telephone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: page.location.street,
        postalCode: page.location.postalCode,
        addressLocality: page.location.city,
        addressCountry: 'DE',
      },
      openingHoursSpecification: OFFICE_HOURS,
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: page.location.phone?.e164 || COMPANY.telephone,
        contactType: 'customer service',
        hoursAvailable: OPEN_24_7,
      },
      ...(googleProfileUrl(page.location.slug) ? { sameAs: [googleProfileUrl(page.location.slug)] } : {}),
      parentOrganization: { '@id': `${SITE_URL}/#organization` },
    }].filter(Boolean);
  }

  if (page.group === 'pricing') {
    return [common, breadcrumb, {
      '@context': 'https://schema.org',
      '@type': 'OfferCatalog',
      name: page.title,
      url: getCanonicalUrl(page.path),
      itemListElement: [
        {
          '@type': 'Offer',
          name: page.sections[0]?.[0] || 'Certified translations',
          priceCurrency: 'EUR',
          price: '39',
          availability: 'https://schema.org/InStock',
          itemOffered: { '@type': 'Service', name: page.sections[0]?.[0] || 'Certified translations', provider: { '@id': `${SITE_URL}/#organization` } },
        },
        {
          '@type': 'Offer',
          name: page.sections[1]?.[0] || 'Specialist translations',
          priceCurrency: 'EUR',
          price: '0.12',
          availability: 'https://schema.org/InStock',
          itemOffered: { '@type': 'Service', name: page.sections[1]?.[0] || 'Specialist translations', provider: { '@id': `${SITE_URL}/#organization` } },
        },
        {
          '@type': 'Offer',
          name: page.sections[2]?.[0] || 'Interpreting',
          priceCurrency: 'EUR',
          price: '85',
          availability: 'https://schema.org/InStock',
          itemOffered: { '@type': 'Service', name: page.sections[2]?.[0] || 'Interpreting', provider: { '@id': `${SITE_URL}/#organization` } },
        },
      ],
    }].filter(Boolean);
  }

  return [common, breadcrumb, faqSchema, {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.serviceType,
    description: page.description,
    // City sub-pages: the service is provided by that office and aimed at that city.
    provider: { '@id': page.branchSlug ? `${getCanonicalUrl(`/de/standorte/${page.branchSlug}`)}#branch` : `${SITE_URL}/#organization` },
    areaServed: page.areaCity ? { '@type': 'City', name: page.areaCity } : 'DE',
    serviceType: page.serviceType,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      url: getCanonicalUrl(page.path),
      eligibleRegion: { '@type': 'Country', name: 'Germany' },
    },
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: `${SITE_URL}/angebot/`,
      availableLanguage: ['de', 'en', 'ar', 'tr', 'ru', 'fr', 'uk'],
    },
  }].filter(Boolean);
}
