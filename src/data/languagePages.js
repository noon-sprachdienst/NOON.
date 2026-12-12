// German landing pages per language ("Arabisch Übersetzer", "Türkisch Dolmetscher", …).
// They target German searches like "übersetzer arabisch" that no other page covers.
// Only facts confirmed by the client are used here: ermächtigte Übersetzer for every
// language, 2–3 working days standard, same-day express within ~4–5 hours, both
// directions (into and out of German), Farsi and Dari, the Arabic dialects listed.
// Sections are [heading, text, links?]; text lines starting with "• " render as a list.

import { LANGUAGE_EXTRA } from './landing/extras2.js';
import { UPDATED_PHASE1 } from './landing/phase1.js';

const HUB_PATH = '/de/sprachen';
const PARENT = { href: `${HUB_PATH}/`, label: 'Sprachen' };
const CTA = 'Kostenloses Angebot anfordern';

const DELIVERY = [
  'Wie lange dauert eine beglaubigte Übersetzung?',
  'Standard: 2–3 Werktage.\nExpress: am selben Tag, in der Regel innerhalb von 4–5 Stunden.\n\nSie erhalten die Übersetzung als PDF per E-Mail und auf Wunsch zusätzlich per Post.',
];

const PROCESS = [
  'So einfach geht’s',
  '1. Dokument senden – Foto oder Scan per WhatsApp, E-Mail oder Webformular.\n2. Festpreis erhalten – Sie bekommen vorab ein kostenloses Angebot.\n3. Übersetzung erhalten – als PDF und auf Wunsch per Post.',
  [{ href: '/preise/', label: 'Preise ansehen' }],
];

const LOCATIONS_SECTION = [
  'Unsere Standorte',
  'Osnabrück, Stuttgart, Berlin, Bielefeld, Mainz und Kiel – Termine vor Ort nach Vereinbarung. Unabhängig vom Wohnort können Sie Ihren Auftrag deutschlandweit komplett digital abwickeln.',
  [
    { href: '/de/standorte/osnabrueck/', label: 'Übersetzungsbüro Osnabrück' },
    { href: '/de/standorte/stuttgart/', label: 'Übersetzungsbüro Stuttgart' },
    { href: '/de/standorte/berlin/', label: 'Übersetzungsbüro Berlin' },
    { href: '/de/standorte/bielefeld/', label: 'Übersetzungsbüro Bielefeld' },
    { href: '/de/standorte/mainz/', label: 'Übersetzungsbüro Mainz' },
    { href: '/de/standorte/kiel/', label: 'Übersetzungsbüro Kiel' },
  ],
];

const faqAccepted = (language) => [
  'Wird die Übersetzung von deutschen Behörden anerkannt?',
  `Ja. Ihre ${language}-Übersetzung wird von einem ermächtigten Übersetzer angefertigt und beglaubigt. Sie wird von Behörden, Gerichten, Standesämtern und Hochschulen anerkannt.`,
];

const FAQ_ORIGINAL = [
  'Muss ich das Original schicken?',
  'Für das Angebot und meist auch für die Übersetzung reicht ein gut lesbares Foto oder ein Scan. Das Original benötigen wir nur in seltenen Ausnahmefällen.',
];

const FAQ_QUOTE = [
  'Wie schnell bekomme ich ein Angebot?',
  'In der Regel innerhalb weniger Stunden. Senden Sie uns einfach Ihr Dokument per WhatsApp, E-Mail oder Formular.',
];

function interpretingText(language, extra = '') {
  return `Unsere ${language}-Dolmetscher begleiten Sie zum Beispiel:\n• bei der Ausländerbehörde\n• beim Standesamt und bei Ihrer Trauung\n• beim Notar und vor Gericht\n• beim Arzt oder im Krankenhaus\n• bei Geschäftsterminen\n\n${extra}Wenn ein Termin vor Ort nicht möglich ist, dolmetschen wir auch per Video oder Telefon.`;
}

function languagePage({ slug, language, adjective, intro, description, documents, reverse, interpretingExtra = '', special, faqs, highlights, updated, metaTitle, title }) {
  return {
    path: `${HUB_PATH}/${slug}`,
    kind: 'service',
    serviceGroup: 'language',
    lang: 'de',
    group: `language-${slug}`,
    parent: PARENT,
    eyebrow: `${language} Übersetzer`,
    title: title || `${language} Übersetzer & Dolmetscher`,
    metaTitle: metaTitle || `${language} Übersetzer & Dolmetscher – beglaubigt | Noon Übersetzungsbüro`,
    description,
    intro,
    highlights: highlights || ['Ermächtigte Übersetzer', 'Festpreis vorab', 'Express am selben Tag'],
    sections: [
      [`Beglaubigte Übersetzungen ${language} – Deutsch`, `${documents}\n\n${reverse}`],
      DELIVERY,
      [`${language} Dolmetscher`, interpretingText(language, interpretingExtra)],
      special,
      PROCESS,
      LOCATIONS_SECTION,
    ],
    faqs: [faqAccepted(language), FAQ_ORIGINAL, ...faqs, FAQ_QUOTE],
    serviceType: `${adjective} Übersetzungen und Dolmetschen`,
    cta: CTA,
    ...(updated ? { updated } : {}),
  };
}

const LANGUAGE_PAGES_BASE = [
  languagePage({
    slug: 'arabisch',
    // Search Console, 90 days to Dec 2026: "übersetzungsbüro (deutsch) arabisch" ~750 impressions at 26-30,
    // "dolmetscher arabisch (deutsch)" ~620 at 33-44, "übersetzer arabisch" 177 at 19.6.
    metaTitle: 'Arabisch Übersetzer & Dolmetscher – Übersetzungsbüro | Noon',
    title: 'Übersetzungsbüro Arabisch–Deutsch: Übersetzer & Dolmetscher',
    language: 'Arabisch',
    adjective: 'Arabische',
    description: 'Übersetzungsbüro Arabisch–Deutsch: beglaubigte Übersetzungen ab 39 € durch ermächtigte Übersetzer und Arabisch-Dolmetscher für viele Dialekte ab 85 €/Std.',
    intro: 'Sie benötigen eine beglaubigte Übersetzung aus dem Arabischen oder einen Dolmetscher für einen wichtigen Termin? Wir übersetzen Ihre Dokumente durch ermächtigte Übersetzer – anerkannt von Behörden, Gerichten, Standesämtern und Hochschulen in ganz Deutschland.',
    documents: 'Wir übersetzen offizielle Dokumente aus allen arabischsprachigen Ländern, zum Beispiel:\n• Geburtsurkunde, Heiratsurkunde, Scheidungsurkunde, Sterbeurkunde\n• Familienbuch und Registerauszüge\n• Zeugnisse und Diplome für die Anerkennung in Deutschland\n• Führerschein für die Umschreibung\n• Führungszeugnis und Gerichtsurteile\n• Arbeitszeugnisse, Verträge und Vollmachten',
    reverse: 'Auch Übersetzungen vom Deutschen ins Arabische sind möglich – etwa für Unterlagen, die Sie in einem arabischen Land vorlegen möchten.',
    interpretingExtra: 'Arabisch ist nicht gleich Arabisch: Für ein gutes Gespräch kommt es auf den Dialekt an. Unsere Dolmetscher sprechen unter anderem syrisches, sudanesisches, libysches, marokkanisches, algerisches und ägyptisches Arabisch.\n\n',
    special: [
      'Arabische Namen richtig übertragen',
      'Arabische Namen lassen sich auf verschiedene Weise in lateinische Buchstaben übertragen – zum Beispiel Mohammed, Muhammad oder Mohamed. Damit Ihre Übersetzung zu Ihren anderen Unterlagen passt, übernehmen wir die Schreibweise aus Ihrem Reisepass oder Aufenthaltstitel. Schicken Sie uns dafür einfach eine Kopie mit.',
    ],
    faqs: [
      ['Übersetzen Sie Dokumente aus allen arabischen Ländern?', 'Ja, zum Beispiel aus Syrien, dem Irak, Ägypten, Marokko, Algerien, Tunesien, dem Sudan, Libyen, dem Libanon und allen weiteren arabischsprachigen Ländern.'],
      ['Kann ich einen Dolmetscher für einen bestimmten Dialekt anfragen?', 'Ja. Nennen Sie uns bei der Anfrage den gewünschten Dialekt, dann wählen wir den passenden Dolmetscher aus.'],
    ],
  }),
  languagePage({
    slug: 'englisch',
    language: 'Englisch',
    adjective: 'Englische',
    description: 'Beglaubigte Englisch-Übersetzungen durch ermächtigte Übersetzer – für Behörden, Hochschulen und Arbeitgeber. Festpreis vorab, Express am selben Tag.',
    intro: 'Ob Studium, Beruf oder Behörde: Wir übersetzen Ihre englischen Dokumente beglaubigt ins Deutsche – und Ihre deutschen Unterlagen ins Englische. Alle Übersetzungen werden von ermächtigten Übersetzern angefertigt.',
    documents: 'Wir übersetzen offizielle Dokumente aus allen englischsprachigen Ländern, zum Beispiel:\n• Zeugnisse, Diplome und Transcripts of Records\n• Arbeitszeugnisse und Referenzschreiben\n• Geburtsurkunde, Heiratsurkunde und Scheidungsurteil\n• Führerschein und Führungszeugnis\n• Verträge, Vollmachten und Gerichtsdokumente',
    reverse: 'Besonders häufig übersetzen wir auch vom Deutschen ins Englische – zum Beispiel Zeugnisse und Nachweise für eine Bewerbung, ein Studium oder ein Visum im Ausland.',
    special: [
      'Dokumente aus Großbritannien, den USA und anderen Ländern',
      'Englische Dokumente sehen je nach Herkunftsland sehr unterschiedlich aus – aus Großbritannien, den USA, Kanada, Australien, Indien oder Nigeria. Wir übersetzen sie so, dass Inhalt und Aufbau für deutsche Stellen nachvollziehbar sind. Ob Ihr Dokument zusätzlich eine Apostille aus dem Ausstellungsland benötigt, entscheidet die Stelle, bei der Sie es vorlegen.',
    ],
    faqs: [
      ['Übersetzen Sie auch vom Deutschen ins Englische?', 'Ja. Wir übersetzen in beide Richtungen, zum Beispiel Zeugnisse, Arbeitszeugnisse und Urkunden für eine Bewerbung oder ein Visum im Ausland.'],
    ],
  }),
  languagePage({
    slug: 'tuerkisch',
    language: 'Türkisch',
    adjective: 'Türkische',
    description: 'Beglaubigte Türkisch-Übersetzungen durch ermächtigte Übersetzer und Türkisch-Dolmetscher für Behörde, Standesamt und Gericht. Express am selben Tag.',
    intro: 'Sie benötigen eine beglaubigte Übersetzung aus dem Türkischen oder einen Türkisch-Dolmetscher? Wir übersetzen Ihre Dokumente durch ermächtigte Übersetzer – anerkannt von Behörden, Gerichten und Standesämtern in ganz Deutschland.',
    documents: 'Wir übersetzen offizielle türkische Dokumente, zum Beispiel:\n• Personenstandsregisterauszug (Nüfus kayıt örneği)\n• Geburtsurkunde, Heiratsurkunde und Scheidungsurteil\n• Zeugnisse und Diplome\n• Führerschein für die Umschreibung\n• Gerichtsurteile, Verträge und Vollmachten',
    reverse: 'Auch Übersetzungen vom Deutschen ins Türkische sind möglich – etwa für Unterlagen, die Sie in der Türkei vorlegen möchten.',
    special: [
      'Türkische Namen und Sonderzeichen',
      'Türkische Namen enthalten Buchstaben wie ç, ğ, ı, ö, ş und ü. Wir übernehmen die Schreibweise so, wie sie in Ihren Ausweisdokumenten steht, damit Ihre Übersetzung zu Ihren anderen Unterlagen passt. Ob Ihr Dokument zusätzlich eine Apostille benötigt, entscheidet die Stelle, bei der Sie es vorlegen.',
    ],
    faqs: [
      ['Übersetzen Sie auch vom Deutschen ins Türkische?', 'Ja. Wir übersetzen in beide Richtungen, zum Beispiel Urkunden und Zeugnisse für die Vorlage in der Türkei.'],
    ],
  }),
  languagePage({
    slug: 'franzoesisch',
    // Searched as "übersetzungsbüro französisch" (Search Console, Dec 2026).
    metaTitle: 'Französisch Übersetzer & Übersetzungsbüro – beglaubigt | Noon',
    language: 'Französisch',
    adjective: 'Französische',
    description: 'Beglaubigte Französisch-Übersetzungen durch ermächtigte Übersetzer – für Dokumente aus Frankreich, Belgien, Nord- und Westafrika. Express am selben Tag.',
    intro: 'Wir übersetzen Ihre französischen Dokumente beglaubigt ins Deutsche – und deutsche Unterlagen ins Französische. Alle Übersetzungen werden von ermächtigten Übersetzern angefertigt und von deutschen Behörden anerkannt.',
    documents: 'Wir übersetzen zum Beispiel:\n• Geburtsurkunde (acte de naissance), Heiratsurkunde und Scheidungsurteil\n• Zeugnisse, Diplome und Notenübersichten\n• Führerschein und Führungszeugnis\n• Arbeitsverträge und Arbeitszeugnisse\n• Gerichtsdokumente und Vollmachten',
    reverse: 'Auch Übersetzungen vom Deutschen ins Französische sind möglich – etwa für Unterlagen, die Sie in Frankreich, Belgien, der Schweiz oder einem anderen französischsprachigen Land vorlegen möchten.',
    special: [
      'Dokumente aus vielen Ländern',
      'Französisch ist Amtssprache in vielen Ländern – von Frankreich, Belgien und der Schweiz bis Marokko, Algerien, Tunesien, Senegal oder Kamerun. Dokumente aus dem Maghreb sind oft zweisprachig auf Französisch und Arabisch. Wir übersetzen beide Sprachen, sodass Sie für solche Unterlagen nur einen Ansprechpartner brauchen.',
    ],
    faqs: [
      ['Mein Dokument ist auf Französisch und Arabisch. Übersetzen Sie beides?', 'Ja. Zweisprachige Dokumente, etwa aus Marokko, Algerien oder Tunesien, übersetzen wir vollständig.'],
    ],
  }),
  languagePage({
    slug: 'ukrainisch',
    // Searched as "dolmetscher ukrainisch" (Search Console, Dec 2026).
    metaTitle: 'Ukrainisch Dolmetscher & Übersetzer – beglaubigt | Noon',
    language: 'Ukrainisch',
    adjective: 'Ukrainische',
    description: 'Beglaubigte Ukrainisch-Übersetzungen durch ermächtigte Übersetzer und Ukrainisch-Dolmetscher für Behörden in ganz Deutschland. Express am selben Tag.',
    intro: 'Sie benötigen eine beglaubigte Übersetzung aus dem Ukrainischen oder einen Dolmetscher für einen Behördentermin? Wir übersetzen Ihre Dokumente durch ermächtigte Übersetzer – anerkannt von Behörden, Gerichten und Hochschulen in ganz Deutschland.',
    documents: 'Wir übersetzen offizielle ukrainische Dokumente, zum Beispiel:\n• Geburtsurkunde, Heiratsurkunde und Scheidungsurkunde\n• Zeugnisse und Diplome für die Anerkennung in Deutschland\n• Führerschein\n• Arbeitsbuch und Arbeitsnachweise\n• Vollmachten, Verträge und Gerichtsdokumente',
    reverse: 'Auch Übersetzungen vom Deutschen ins Ukrainische sind möglich. Russischsprachige Dokumente übersetzen wir ebenfalls.',
    interpretingExtra: 'Ukrainisch-Dolmetscher werden besonders oft für Termine beim Jobcenter, bei der Ausländerbehörde, in Schulen und Kitas, beim Arzt und bei der Anmeldung einer Wohnung gebraucht. Viele unserer Dolmetscher sprechen Ukrainisch und Russisch, sodass auch Familien mit gemischten Sprachen gut verstanden werden. Für Gericht und Notar stellen wir auf Wunsch beeidigte Dolmetscher. Dolmetschen beginnt ab 85 € pro Stunde; den genauen Preis nennen wir vorab.\n\n',
    special: [
      'Namen aus dem Kyrillischen richtig übertragen',
      'Ukrainische Namen werden aus der kyrillischen Schrift in lateinische Buchstaben übertragen – und dabei gibt es oft mehrere Schreibweisen. Damit Ihre Übersetzung zu Ihren anderen Unterlagen passt, übernehmen wir die Schreibweise aus Ihrem Reisepass. Schicken Sie uns dafür einfach eine Kopie mit.',
    ],
    faqs: [
      ['Übersetzen Sie auch russischsprachige Dokumente?', 'Ja. Viele ukrainische Dokumente sind auf Russisch ausgestellt. Auch diese übersetzen wir beglaubigt.'],
      ['Was kostet ein Ukrainisch-Dolmetscher?', 'Dolmetschen beginnt ab 85 € pro Stunde. Den genauen Preis für Ihren Termin nennen wir vorab; kurze Gespräche sind oft per Video oder Telefon günstiger, weil keine Anfahrt anfällt.'],
    ],
  }),
  languagePage({
    slug: 'persisch',
    language: 'Persisch',
    adjective: 'Persische',
    description: 'Beglaubigte Übersetzungen aus dem Persischen (Farsi und Dari) durch ermächtigte Übersetzer und Dolmetscher. Festpreis vorab, Express am selben Tag.',
    intro: 'Wir übersetzen Ihre Dokumente aus dem Persischen beglaubigt ins Deutsche – sowohl iranisches Farsi als auch afghanisches Dari. Alle Übersetzungen werden von ermächtigten Übersetzern angefertigt.',
    documents: 'Wir übersetzen offizielle Dokumente aus dem Iran und aus Afghanistan, zum Beispiel:\n• Geburtsurkunde und Personalausweis (Shenasnameh, Tazkira)\n• Heiratsurkunde und Scheidungsurkunde\n• Zeugnisse und Diplome für die Anerkennung in Deutschland\n• Führerschein\n• Gerichtsdokumente, Verträge und Vollmachten',
    reverse: 'Auch Übersetzungen vom Deutschen ins Persische sind möglich.',
    interpretingExtra: 'Wir vermitteln Dolmetscher für Farsi und Dari.\n\n',
    special: [
      'Persischer Kalender und Namen',
      'Iranische und afghanische Dokumente verwenden häufig den persischen Sonnenkalender. Damit deutsche Stellen die Daten verstehen, geben wir in der Übersetzung auch das Datum nach dem gregorianischen Kalender an. Namen übertragen wir so, wie sie in Ihrem Reisepass oder Aufenthaltstitel stehen.',
    ],
    faqs: [
      ['Übersetzen Sie Farsi und Dari?', 'Ja. Wir übersetzen Dokumente aus dem Iran (Farsi) und aus Afghanistan (Dari) und vermitteln Dolmetscher für beide Varianten.'],
    ],
    highlights: ['Farsi und Dari', 'Ermächtigte Übersetzer', 'Express am selben Tag'],
  }),
  languagePage({
    slug: 'russisch',
    language: 'Russisch',
    adjective: 'Russische',
    description: 'Beglaubigte Russisch-Übersetzungen und Russisch-Dolmetscher – für Dokumente aus Russland, der Ukraine, Kasachstan und weiteren Ländern. Express möglich.',
    intro: 'Sie brauchen eine beglaubigte Übersetzung aus dem Russischen oder einen Russisch-Dolmetscher für einen Behördentermin? Wir übersetzen Ihre Dokumente durch ermächtigte Übersetzer – anerkannt von Behörden, Gerichten und Hochschulen in ganz Deutschland.',
    documents: 'Wir übersetzen russischsprachige Dokumente, zum Beispiel:\n• Geburtsurkunde, Heiratsurkunde und Scheidungsurkunde\n• Zeugnisse, Diplome und Notenübersichten für die Anerkennung in Deutschland\n• Arbeitsbuch und Arbeitsnachweise\n• Führerschein\n• Vollmachten, Verträge und Gerichtsdokumente',
    reverse: 'Auch Übersetzungen vom Deutschen ins Russische sind möglich – etwa für Unterlagen, die Sie in Russland, Kasachstan oder einem anderen russischsprachigen Land vorlegen möchten.',
    special: [
      'Dokumente aus vielen Ländern und Namen aus dem Kyrillischen',
      'Russischsprachige Urkunden stammen nicht nur aus Russland, sondern auch aus der Ukraine, Belarus, Kasachstan, Usbekistan, Kirgisistan, der Republik Moldau und weiteren Ländern. Wir übersetzen sie alle. Namen übertragen wir aus der kyrillischen Schrift so, wie sie in Ihrem Reisepass stehen – schicken Sie uns dafür einfach eine Kopie mit.',
      [{ href: '/de/sprachen/ukrainisch/', label: 'Ukrainisch Übersetzer' }],
    ],
    faqs: [
      ['Übersetzen Sie auch Dokumente aus Kasachstan und der Ukraine?', 'Ja. Russischsprachige Dokumente aus Kasachstan, der Ukraine, Belarus und anderen Ländern übersetzen wir beglaubigt.'],
    ],
  }),
  languagePage({
    slug: 'rumaenisch',
    language: 'Rumänisch',
    adjective: 'Rumänische',
    description: 'Beglaubigte Rumänisch-Übersetzungen durch ermächtigte Übersetzer – für Dokumente aus Rumänien und der Republik Moldau. Express am selben Tag.',
    intro: 'Wir übersetzen Ihre rumänischen Dokumente beglaubigt ins Deutsche – und deutsche Unterlagen ins Rumänische. Alle Übersetzungen werden von ermächtigten Übersetzern angefertigt und von deutschen Behörden anerkannt.',
    documents: 'Wir übersetzen zum Beispiel:\n• Geburtsurkunde (certificat de naștere) und Heiratsurkunde (certificat de căsătorie)\n• Zeugnisse und Diplome\n• Arbeitsverträge und Arbeitsnachweise\n• Gerichtsdokumente und Vollmachten\n• Dokumente aus Rumänien und der Republik Moldau',
    reverse: 'Auch Übersetzungen vom Deutschen ins Rumänische sind möglich – etwa für Unterlagen, die Sie in Rumänien vorlegen möchten.',
    special: [
      'Gut zu wissen für Dokumente aus der EU',
      'Für einige öffentliche Urkunden aus EU-Staaten gibt es mehrsprachige Formulare, mit denen in manchen Fällen keine Übersetzung nötig ist. Ob das für Ihr Dokument gilt, entscheidet die Stelle, bei der Sie es vorlegen. Fragen Sie im Zweifel dort nach – wenn eine Übersetzung verlangt wird, erstellen wir sie schnell und beglaubigt.',
    ],
    faqs: [
      ['Übersetzen Sie auch Dokumente aus der Republik Moldau?', 'Ja. Rumänischsprachige Dokumente aus der Republik Moldau übersetzen wir ebenfalls beglaubigt.'],
    ],
  }),
  // Added 29.10.2026 (plan v4, wave 2): languages Google suggests often next to
  // "beglaubigte übersetzung" / "übersetzer" and that had no page yet.
  languagePage({
    slug: 'polnisch',
    // Searched as "übersetzungsbüro polnisch (deutsch)" and "beglaubigte übersetzung polnisch deutsch" (Search Console, Dec 2026).
    metaTitle: 'Übersetzungsbüro Polnisch–Deutsch – beglaubigt ab 39 € | Noon',
    language: 'Polnisch',
    adjective: 'Polnische',
    description: 'Übersetzungsbüro für Polnisch: beglaubigte Übersetzungen Polnisch–Deutsch ab 39 € und Polnisch-Dolmetscher – Urkunden, Zeugnisse, Führerschein, KRS-Auszug.',
    intro: 'Polnisch gehört zu den meistgesprochenen Sprachen in Deutschland. Wir übersetzen polnische Urkunden, Zeugnisse und Arbeitsunterlagen beglaubigt ins Deutsche und deutsche Dokumente ins Polnische – durch ermächtigte Übersetzer, anerkannt von Behörden in Deutschland und Polen.',
    documents: 'Wir übersetzen zum Beispiel:\n• Geburts- und Heiratsurkunde (akt urodzenia, akt małżeństwa)\n• Scheidungsurteile und Gerichtsentscheidungen\n• Zeugnisse, Diplome und Berufsabschlüsse – etwa für Pflege und Handwerk\n• Arbeitsverträge, Arbeitsbescheinigungen und Unterlagen für das Kindergeld\n• Rentenbescheide (ZUS), Führerscheine und Fahrzeugpapiere',
    reverse: 'Auch vom Deutschen ins Polnische: zum Beispiel deutsche Urkunden, Arbeitszeugnisse, Rentenbescheide und Urteile für Behörden, Gerichte oder Arbeitgeber in Polen.',
    special: [
      'Mehrsprachige EU-Formulare',
      'Für Geburts-, Heirats- und Sterbeurkunden aus Polen gibt es mehrsprachige EU-Formulare, die eine Übersetzung in manchen Fällen ersetzen. Ob Ihre Stelle das Formular akzeptiert, entscheidet sie selbst. Eine Apostille ist innerhalb der EU für viele öffentliche Urkunden nicht mehr nötig.',
      [{ href: '/de/standorte/kiel/polnisch/', label: 'Polnisch Übersetzer Kiel' }, { href: '/de/apostille/', label: 'Apostille und Legalisation' }],
    ],
    faqs: [
      ['Übersetzen Sie Unterlagen für die Familienkasse?', 'Ja, polnische Bescheinigungen und Urkunden für Kindergeld und Familienleistungen übersetzen wir beglaubigt.'],
    ],
  }),
  languagePage({
    slug: 'spanisch',
    language: 'Spanisch',
    adjective: 'Spanische',
    description: 'Beglaubigte Spanisch-Übersetzungen und Spanisch-Dolmetscher: Urkunden aus Spanien und Lateinamerika, Diplome, Verträge – Spanisch–Deutsch in beide Richtungen.',
    intro: 'Ob Geburtsurkunde aus Kolumbien, Heiratsurkunde aus Spanien oder Diplom aus Mexiko: Wir übersetzen spanische Dokumente beglaubigt ins Deutsche und deutsche Dokumente ins Spanische – durch ermächtigte Übersetzer, für Behörden, Hochschulen und Gerichte.',
    documents: 'Wir übersetzen zum Beispiel:\n• Geburts- und Heiratsurkunden (partida/acta de nacimiento, certificado de matrimonio) aus Spanien und Lateinamerika\n• Diplome, Títulos und Notenübersichten für Anerkennung und Studium\n• Polizeiliche Führungszeugnisse (antecedentes penales) und Scheidungsurteile\n• Arbeitsverträge, Vollmachten und Firmendokumente\n• Führerscheine',
    reverse: 'Auch vom Deutschen ins Spanische: etwa Zeugnisse, Führungszeugnisse und Urkunden für Spanien, Mexiko, Argentinien, Kolumbien und andere Länder.',
    special: [
      'Spanien oder Lateinamerika?',
      'Spanische Urkunden aus der EU brauchen meist keine Apostille; für Dokumente aus Lateinamerika ist häufig eine Apostille des Ausstellungslandes nötig – wir übersetzen sie mit. Für Übersetzungen ins Spanische sagen Sie uns das Zielland, damit Begriffe und Schreibweisen passen.',
      [{ href: '/de/apostille/', label: 'Apostille und Legalisation' }, { href: '/de/diplom-uebersetzung/', label: 'Diplom übersetzen' }],
    ],
    faqs: [
      ['Übersetzen Sie Urkunden aus Lateinamerika?', 'Ja, aus allen spanischsprachigen Ländern – zum Beispiel Mexiko, Kolumbien, Argentinien, Peru, Venezuela und Kuba.'],
    ],
  }),
  languagePage({
    slug: 'italienisch',
    language: 'Italienisch',
    adjective: 'Italienische',
    description: 'Beglaubigte Italienisch-Übersetzungen und Italienisch-Dolmetscher: Urkunden, Vollmachten, Verträge und Diplome – Italienisch–Deutsch in beide Richtungen.',
    intro: 'Für Hochzeit, Erbschaft, Immobilienkauf, Studium oder Arbeit übersetzen wir italienische Dokumente beglaubigt ins Deutsche und deutsche Dokumente ins Italienische. Dazu stellen wir Italienisch-Dolmetscher für Notar, Standesamt, Gericht und Geschäftstermine.',
    documents: 'Wir übersetzen zum Beispiel:\n• Geburts- und Heiratsurkunden (estratto dell’atto di nascita, certificato di matrimonio)\n• Vollmachten (procura) für Erbschaft und Immobilien in Italien\n• Diplome (diploma di laurea) und Zeugnisse\n• Testamente, Erbscheine und Gerichtsentscheidungen\n• Verträge und Handelsregisterauszüge (visura camerale)',
    reverse: 'Auch vom Deutschen ins Italienische: zum Beispiel Vollmachten, Erbscheine, Urkunden und Firmendokumente für Notare, Gemeinden und Behörden in Italien.',
    special: [
      'Erbschaft und Immobilien in Italien',
      'Bei Erbschaften und Immobiliengeschäften in Italien werden deutsche Vollmachten, Erbscheine oder das Europäische Nachlasszeugnis häufig in beglaubigter Übersetzung verlangt. Wir übersetzen alle Unterlagen einheitlich und stellen für den Notartermin in Deutschland einen Italienisch-Dolmetscher.',
      [{ href: '/de/testament-uebersetzung/', label: 'Testament und Erbschein übersetzen' }, { href: '/de/standorte/berlin/italienisch/', label: 'Italienisch Dolmetscher Berlin' }],
    ],
    faqs: [
      ['Übersetzen Sie Vollmachten für einen Notar in Italien?', 'Ja, beglaubigt ins Italienische – häufig für Erbschaften und Immobilienverkäufe.'],
    ],
  }),
  languagePage({
    slug: 'griechisch',
    language: 'Griechisch',
    adjective: 'Griechische',
    description: 'Beglaubigte Griechisch-Übersetzungen und Griechisch-Dolmetscher: Urkunden, Familienregister, Diplome und Verträge – Griechisch–Deutsch in beide Richtungen.',
    intro: 'Viele griechische Familien leben seit Generationen in Deutschland und haben Behördenangelegenheiten in beiden Ländern. Wir übersetzen griechische Urkunden beglaubigt ins Deutsche und deutsche Dokumente ins Griechische – mit korrekter Übertragung der Namen aus dem griechischen Alphabet.',
    documents: 'Wir übersetzen zum Beispiel:\n• Geburts- und Heiratsurkunden, Familienregisterauszüge (πιστοποιητικό οικογενειακής κατάστασης)\n• Diplome und Zeugnisse (Ptychio) für Anerkennung und Bewerbung\n• Scheidungsurteile, Vollmachten und Testamente\n• Rentenunterlagen und Bescheinigungen\n• Führerscheine',
    reverse: 'Auch vom Deutschen ins Griechische: etwa Urkunden, Erbscheine, Vollmachten und Rentenbescheide für Behörden, Notare und Gemeinden in Griechenland oder Zypern.',
    special: [
      'Namen aus dem griechischen Alphabet',
      'Griechische Namen können unterschiedlich in lateinische Schrift übertragen werden. Wir übernehmen die Schreibweise aus Ihrem Pass oder Personalausweis und verwenden sie in allen Dokumenten einheitlich. Für Urkunden aus Griechenland und Zypern entfällt als EU-Staat für viele öffentliche Urkunden die Apostille.',
    ],
    faqs: [
      ['Übersetzen Sie auch Dokumente aus Zypern?', 'Ja, griechischsprachige Dokumente aus Zypern übersetzen wir ebenfalls beglaubigt.'],
    ],
  }),
  {
    ...languagePage({
    slug: 'serbisch-kroatisch-bosnisch',
    language: 'Serbisch, Kroatisch und Bosnisch',
    adjective: 'Serbische, kroatische und bosnische',
    description: 'Beglaubigte Übersetzungen Serbisch, Kroatisch und Bosnisch und Dolmetscher: Urkunden, Zeugnisse, Führerscheine – in lateinischer und kyrillischer Schrift.',
    intro: 'Serbisch, Kroatisch, Bosnisch und Montenegrinisch sind eng verwandt, haben aber eigene Standards – und Serbisch wird in kyrillischer und lateinischer Schrift geschrieben. Wir übersetzen Urkunden und Zeugnisse aus Serbien, Kroatien, Bosnien und Herzegowina und Montenegro beglaubigt ins Deutsche und deutsche Dokumente in die jeweilige Sprache.',
    documents: 'Wir übersetzen zum Beispiel:\n• Geburts- und Heiratsurkunden (izvod iz matične knjige rođenih/venčanih), auch internationale Auszüge\n• Staatsangehörigkeitsnachweise und Meldebescheinigungen\n• Zeugnisse, Diplome und Berufsabschlüsse für die Anerkennung\n• Führerscheine für die Umschreibung\n• Scheidungsurteile, Vollmachten und Rentenunterlagen',
    reverse: 'Auch vom Deutschen ins Serbische, Kroatische oder Bosnische – sagen Sie uns, in welchem Land das Dokument verwendet wird, damit Sprache und Schrift passen.',
    special: [
      'Welche Sprache für welches Land?',
      'Für Behörden in Kroatien übersetzen wir ins Kroatische, für Serbien ins Serbische (auf Wunsch in kyrillischer Schrift), für Bosnien und Herzegowina ins Bosnische, Kroatische oder Serbische – je nach Stelle. Urkunden aus Kroatien als EU-Staat brauchen meist keine Apostille, Urkunden aus Serbien und Bosnien und Herzegowina häufig schon.',
      [{ href: '/de/apostille/', label: 'Apostille und Legalisation' }],
    ],
    faqs: [
      ['Übersetzen Sie Dokumente in kyrillischer Schrift?', 'Ja, serbische Dokumente in kyrillischer und lateinischer Schrift.'],
    ],
    }),
    metaTitle: 'Serbisch, Kroatisch, Bosnisch Übersetzer – beglaubigt | Noon',
  },
  languagePage({
    slug: 'albanisch',
    language: 'Albanisch',
    adjective: 'Albanische',
    description: 'Beglaubigte Albanisch-Übersetzungen und Albanisch-Dolmetscher: Urkunden aus Albanien, Kosovo und Nordmazedonien, Zeugnisse und Führerscheine.',
    intro: 'Wir übersetzen albanische Dokumente aus Albanien, dem Kosovo und Nordmazedonien beglaubigt ins Deutsche und deutsche Dokumente ins Albanische – für Standesamt, Ausländerbehörde, Führerscheinstelle und Anerkennung. Dazu stellen wir Albanisch-Dolmetscher.',
    documents: 'Wir übersetzen zum Beispiel:\n• Geburts- und Heiratsurkunden (certifikatë lindjeje, certifikatë martese) und Familienzertifikate\n• Ledigkeitsbescheinigungen für die Heirat in Deutschland\n• Zeugnisse und Diplome für die Anerkennung\n• Führerscheine für die Umschreibung\n• Gerichtsentscheidungen und Vollmachten',
    reverse: 'Auch vom Deutschen ins Albanische: etwa Urkunden, Zeugnisse und Vollmachten für Behörden in Albanien, im Kosovo oder in Nordmazedonien.',
    special: [
      'Albanien, Kosovo oder Nordmazedonien',
      'Urkunden aus diesen Ländern sehen unterschiedlich aus und tragen oft zweisprachige Angaben. Ob eine Apostille oder eine andere Form der Echtheitsbestätigung nötig ist, hängt vom Ausstellungsland und von der Stelle ab, die das Dokument verlangt – wir übersetzen alle Vermerke mit.',
      [{ href: '/de/apostille/', label: 'Apostille und Legalisation' }],
    ],
    faqs: [
      ['Übersetzen Sie Dokumente aus dem Kosovo?', 'Ja, albanischsprachige Urkunden aus dem Kosovo – auch zweisprachige Albanisch/Serbisch.'],
    ],
  }),
  // SEO plan Nov 2026, phase 4: languages people search for without a page so far.
  languagePage({
    slug: 'kurdisch',
    updated: UPDATED_PHASE1,
    language: 'Kurdisch',
    adjective: 'Kurdische',
    description: 'Kurdisch Übersetzer und Dolmetscher für Kurmanci und Sorani: beglaubigte Übersetzungen von Dokumenten aus dem Irak, Syrien, der Türkei und dem Iran.',
    intro: 'Kurdisch ist nicht eine einzige Sprache für alle: Die meisten Kurdinnen und Kurden in Deutschland sprechen Kurmanci oder Sorani – je nach Herkunft aus der Türkei, Syrien, dem Irak oder dem Iran. Wir übersetzen kurdische Dokumente beglaubigt ins Deutsche und stellen Dolmetscher, die genau Ihre Variante sprechen.',
    documents: 'Wir übersetzen zum Beispiel:\n• Personenstandsurkunden und Ausweise aus der Region Kurdistan-Irak, oft zweisprachig Kurdisch und Arabisch\n• Geburts- und Heiratsurkunden, Familienregisterauszüge\n• Schul- und Universitätszeugnisse für die Anerkennung\n• Führerscheine für die Umschreibung\n• Gerichtsentscheidungen und Vollmachten',
    reverse: 'Auch vom Deutschen ins Kurdische – zum Beispiel Urkunden und Vollmachten für Behörden in der Region Kurdistan-Irak.',
    interpretingExtra: 'Unsere Kurdisch-Dolmetscher arbeiten in Kurmanci und Sorani. Viele sprechen zusätzlich Arabisch, Türkisch oder Persisch – hilfreich, wenn in einem Gespräch mehrere Sprachen gebraucht werden.\n\n',
    special: [
      'Kurmanci oder Sorani?',
      'Kurmanci wird vor allem von Kurdinnen und Kurden aus der Türkei, Syrien und dem Nordirak gesprochen und meist in lateinischer Schrift geschrieben. Sorani ist im Irak und im Iran verbreitet und wird in arabischer Schrift geschrieben. Für ein gutes Gespräch kommt es auf die richtige Variante an – sagen Sie uns bei der Anfrage, woher Ihre Gesprächspartner kommen.',
    ],
    faqs: [
      ['Übersetzen Sie Dokumente aus der Region Kurdistan-Irak?', 'Ja, auch zweisprachige Dokumente auf Kurdisch und Arabisch – vollständig in einer Übersetzung.'],
      ['Gibt es Dolmetscher für Kurmanci und Sorani?', 'Ja. Nennen Sie uns bei der Buchung die Variante, dann wählen wir die passende Person aus.'],
    ],
  }),
  languagePage({
    slug: 'bulgarisch',
    updated: UPDATED_PHASE1,
    language: 'Bulgarisch',
    adjective: 'Bulgarische',
    description: 'Bulgarisch Übersetzer und Dolmetscher: beglaubigte Übersetzungen Bulgarisch–Deutsch von Urkunden, Zeugnissen und Bescheinigungen – Festpreis vorab.',
    intro: 'Für Familien, Fachkräfte und Studierende aus Bulgarien übersetzen wir Urkunden, Zeugnisse und Bescheinigungen beglaubigt ins Deutsche – für Standesamt, Familienkasse, Arbeitgeber und Anerkennungsstellen. Deutsche Dokumente übersetzen wir für bulgarische Behörden ins Bulgarische.',
    documents: 'Wir übersetzen zum Beispiel:\n• Geburts- und Heiratsurkunden (удостоверение за раждане, удостоверение за граждански брак)\n• Bescheinigungen über den Familienstand und die Familienzusammensetzung\n• Schul- und Hochschulzeugnisse, Diplome mit Anlage\n• Berufsabschlüsse und Arbeitsbescheinigungen\n• Führerscheine, Urteile und Vollmachten',
    reverse: 'Auch vom Deutschen ins Bulgarische – zum Beispiel Geburtsurkunden in Deutschland geborener Kinder, Heiratsurkunden oder Bescheinigungen für bulgarische Behörden.',
    special: [
      'Kyrillische Namen in lateinischer Schrift',
      'Bulgarien überträgt kyrillische Namen nach einem eigenen amtlichen System in lateinische Buchstaben – aus Жеков wird zum Beispiel Zhekov. Deutsche Behörden kennen oft andere Schreibweisen. Wir übernehmen die Schreibweise aus Ihrem Reisepass oder Personalausweis, damit alle Unterlagen zusammenpassen.',
    ],
    faqs: [
      ['Brauchen bulgarische Urkunden eine Apostille?', 'Für viele öffentliche Urkunden aus EU-Staaten entfällt die Apostille. Ob eine deutsche Stelle eine Übersetzung oder ein mehrsprachiges EU-Formular verlangt, entscheidet sie selbst.'],
      ['Übersetzen Sie Unterlagen für das Kindergeld?', 'Ja, Urkunden und Bescheinigungen für die Familienkasse – beglaubigt und mit einheitlicher Namensschreibweise.'],
    ],
  }),
  languagePage({
    slug: 'chinesisch',
    updated: UPDATED_PHASE1,
    language: 'Chinesisch',
    adjective: 'Chinesische',
    description: 'Chinesisch Übersetzer und Dolmetscher: beglaubigte Übersetzungen Chinesisch–Deutsch von Urkunden, Notariatszertifikaten, Zeugnissen und Verträgen.',
    intro: 'Für Studierende, Fachkräfte, Familien und Unternehmen übersetzen wir chinesische Dokumente beglaubigt ins Deutsche und deutsche Dokumente ins Chinesische – in Kurzzeichen für die Volksrepublik China oder in Langzeichen für Taiwan und Hongkong.',
    documents: 'Wir übersetzen zum Beispiel:\n• Notariatszertifikate (公证书) über Geburt, Ehe, Familienstand oder Abschlüsse\n• Haushaltsregister (户口簿) und Ausweise\n• Abschlusszeugnisse, Studiennachweise und Notenübersichten\n• Arbeitsbescheinigungen und Führerscheine\n• Verträge, Handelsregisterauszüge und Vollmachten für Unternehmen',
    reverse: 'Auch vom Deutschen ins Chinesische – zum Beispiel Urkunden, Zeugnisse oder Gesellschaftsdokumente für Behörden und Geschäftspartner in China, Taiwan oder Hongkong.',
    special: [
      'Notariatszertifikate und Apostille',
      'Personenstand und Abschlüsse werden in China häufig durch Notariatszertifikate nachgewiesen, die manchmal schon eine englische Übersetzung enthalten. Für deutsche Behörden übersetzen wir das gesamte Zertifikat ins Deutsche. China ist seit November 2023 Mitglied des Haager Apostilleübereinkommens; ob Ihr Dokument eine Apostille braucht, sagt Ihnen die Stelle, bei der Sie es vorlegen.',
      [{ href: '/de/apostille/', label: 'Apostille und Legalisation' }],
    ],
    faqs: [
      ['Wie werden chinesische Namen geschrieben?', 'In Pinyin, so wie sie in Ihrem Reisepass stehen – damit alle Übersetzungen zu Ihren Ausweisdokumenten passen.'],
      ['Übersetzen Sie auch Dokumente aus Taiwan und Hongkong?', 'Ja, Dokumente in Langzeichen ebenso wie in Kurzzeichen.'],
    ],
  }),
  languagePage({
    slug: 'vietnamesisch',
    updated: UPDATED_PHASE1,
    language: 'Vietnamesisch',
    adjective: 'Vietnamesische',
    description: 'Vietnamesisch Übersetzer und Dolmetscher: beglaubigte Übersetzungen Vietnamesisch–Deutsch von Geburtsurkunden, Heiratsurkunden und Zeugnissen – Festpreis vorab.',
    intro: 'Die vietnamesische Gemeinschaft gehört seit Jahrzehnten zu Deutschland, und jedes Jahr kommen neue Auszubildende, Pflegekräfte und Studierende hinzu. Wir übersetzen vietnamesische Urkunden und Zeugnisse beglaubigt ins Deutsche, deutsche Dokumente ins Vietnamesische und stellen Vietnamesisch-Dolmetscher.',
    documents: 'Wir übersetzen zum Beispiel:\n• Geburtsurkunden (Giấy khai sinh) und Heiratsurkunden (Giấy chứng nhận kết hôn)\n• Bescheinigungen über den Familienstand (Giấy xác nhận tình trạng hôn nhân)\n• Schul-, Berufs- und Hochschulzeugnisse für Ausbildung, Pflege und Studium\n• Führerscheine und Strafregisterauszüge\n• Arbeitsverträge und Vollmachten',
    reverse: 'Auch vom Deutschen ins Vietnamesische – etwa Urkunden in Deutschland geborener Kinder oder Unterlagen für Behörden in Vietnam.',
    special: [
      'Vietnamesische Namen und Echtheitsprüfung',
      'Vietnamesische Namen enthalten viele Tonzeichen und werden mit dem Familiennamen zuerst geschrieben. Wir übernehmen Namen genau wie im Reisepass und übertragen die Reihenfolge eindeutig. Vietnam ist nicht Mitglied des Haager Apostilleübereinkommens; für vietnamesische Urkunden verlangen deutsche Stellen deshalb oft ein besonderes Verfahren zur Echtheitsprüfung über die deutsche Auslandsvertretung. Was in Ihrem Fall nötig ist, sagt Ihnen die Stelle, bei der Sie die Urkunde vorlegen.',
    ],
    faqs: [
      ['Übersetzen Sie Unterlagen für Pflegekräfte und Auszubildende?', 'Ja, Zeugnisse, Fächerübersichten und Praktikumsnachweise für Anerkennung, Visum und Ausbildungsbetrieb.'],
      ['Wie wird die Reihenfolge der Namen übertragen?', 'Wie im Reisepass; Familienname und Vornamen kennzeichnen wir eindeutig.'],
    ],
  }),
  languagePage({
    slug: 'tigrinya',
    updated: UPDATED_PHASE1,
    language: 'Tigrinya',
    adjective: 'Tigrinya',
    description: 'Tigrinya Übersetzer und Dolmetscher: beglaubigte Übersetzungen Tigrinya–Deutsch von Dokumenten aus Eritrea und Äthiopien, Dolmetscher für Behörde und Arzt.',
    intro: 'Tigrinya wird in Eritrea und in der Region Tigray in Äthiopien gesprochen und in der äthiopischen Schrift (Ge’ez) geschrieben. Für Menschen aus Eritrea und Äthiopien übersetzen wir Dokumente beglaubigt ins Deutsche und stellen Tigrinya-Dolmetscher für Behörden, Beratung, Gesundheit und Gericht.',
    documents: 'Wir übersetzen zum Beispiel:\n• Geburts- und Heiratsurkunden, Taufscheine und Bescheinigungen der Kirche\n• Ausweise und Bescheinigungen von Behörden\n• Schul- und Ausbildungszeugnisse\n• Führerscheine\n• Gerichtsentscheidungen und Vollmachten',
    reverse: 'Auch vom Deutschen ins Tigrinya – etwa Bescheide, Schreiben und Informationen, die Sie für Ihre Familie verständlich machen möchten.',
    interpretingExtra: 'Für Anhörungen, Beratungsgespräche und Arzttermine ist Vertrauen wichtig. Unsere Dolmetscher übertragen vollständig, neutral und vertraulich.\n\n',
    special: [
      'Dokumente aus Eritrea und Äthiopien',
      'Dokumente aus Eritrea und Äthiopien sind oft auf Tigrinya, Amharisch oder Englisch ausgestellt, teils mehrsprachig. Äthiopische Dokumente tragen häufig Daten nach dem äthiopischen Kalender, der vom gregorianischen abweicht – wir übertragen sie exakt wie im Original und ergänzen auf Wunsch das gregorianische Datum als Anmerkung. Welche Nachweise eine Behörde akzeptiert, wenn Originaldokumente fehlen, entscheidet die jeweilige Stelle.',
    ],
    faqs: [
      ['Übersetzen Sie auch Amharisch?', 'Auf Anfrage ja – senden Sie uns das Dokument, und wir nennen Ihnen Preis und Liefertermin.'],
      ['Gibt es Tigrinya-Dolmetscher per Video?', 'Ja, für kurze Gespräche auch per Video oder Telefon.'],
    ],
  }),
];

// Plan v4 language pages get one more own section (before "So einfach geht’s") and FAQs.
for (const page of LANGUAGE_PAGES_BASE) {
  const extra = LANGUAGE_EXTRA[page.path];
  if (!extra) continue;
  const at = page.sections.indexOf(PROCESS);
  page.sections = [...page.sections.slice(0, at), extra.section, ...page.sections.slice(at)];
  page.faqs = [...page.faqs.slice(0, -1), ...extra.faqs, page.faqs.at(-1)];
}

const hubLinks = LANGUAGE_PAGES_BASE.map((page) => ({ href: `${page.path}/`, label: page.title }));

const LANGUAGE_HUB = {
  path: HUB_PATH,
  kind: 'service',
  serviceGroup: 'language',
  lang: 'de',
  group: 'language-hub',
  eyebrow: 'Sprachen',
  title: 'Übersetzungsbüro für alle Sprachen',
  metaTitle: 'Übersetzungsbüro für alle Sprachen – 190+ Sprachen | Noon Übersetzungsbüro',
  description: 'Übersetzungsbüro für alle Sprachen: beglaubigte Übersetzungen und Dolmetscher in über 190 Sprachen. Festpreis vorab, Express am selben Tag.',
  intro: 'Ob Arabisch, Türkisch, Englisch oder eine seltene Sprache: Wir übersetzen Ihre Dokumente in über 190 Sprachen beglaubigt ins Deutsche und aus dem Deutschen – durch ermächtigte Übersetzer, anerkannt von Behörden, Gerichten und Hochschulen.',
  highlights: ['190+ Sprachen', 'Ermächtigte Übersetzer', 'Express am selben Tag'],
  sections: [
    ['Häufig angefragte Sprachen', 'Für diese Sprachen erhalten wir besonders viele Anfragen:', hubLinks],
    ['Alle weiteren Sprachen', 'Ihre Sprache ist nicht dabei? Wir übersetzen und dolmetschen in über 190 Sprachen – für jede Sprache arbeiten wir mit ermächtigten Übersetzern. Senden Sie uns Ihr Dokument, und wir erstellen Ihnen ein kostenloses Angebot.'],
    ['Beglaubigte Übersetzungen in beide Richtungen', 'Wir übersetzen in die deutsche Sprache und aus der deutschen Sprache – zum Beispiel Urkunden für das Standesamt, Zeugnisse für die Anerkennung in Deutschland oder Unterlagen für eine Bewerbung im Ausland.'],
    DELIVERY,
    ['Dolmetscher für jede Sprache', 'Wir vermitteln Dolmetscher für Termine bei Behörden, beim Standesamt, beim Notar, vor Gericht, beim Arzt und für Geschäftstermine. Wenn ein Termin vor Ort nicht möglich ist, dolmetschen wir auch per Video oder Telefon.'],
    PROCESS,
    LOCATIONS_SECTION,
  ],
  faqs: [
    ['Übersetzen Sie wirklich alle Sprachen?', 'Wir übersetzen und dolmetschen in über 190 Sprachen. Nennen Sie uns einfach Ihre Sprache – wir erstellen Ihnen ein kostenloses Angebot.'],
    ['Werden die Übersetzungen von Behörden anerkannt?', 'Ja. Die Übersetzungen werden von ermächtigten Übersetzern angefertigt und beglaubigt und von Behörden, Gerichten, Standesämtern und Hochschulen anerkannt.'],
    FAQ_ORIGINAL,
    FAQ_QUOTE,
  ],
  serviceType: 'Übersetzungen und Dolmetschen in über 190 Sprachen',
  cta: CTA,
};

export const LANGUAGE_HUB_PATH = HUB_PATH;
// Language pages added in plan v4, wave 2, and SEO plan Nov 2026, phase 4
// (checked by scripts/audit-landing-pages.mjs).
export const NEW_LANGUAGE_PATHS = [
  'polnisch', 'spanisch', 'italienisch', 'griechisch', 'serbisch-kroatisch-bosnisch', 'albanisch',
  'kurdisch', 'bulgarisch', 'chinesisch', 'vietnamesisch', 'tigrinya',
].map((slug) => `${HUB_PATH}/${slug}`);
export const LANGUAGE_PAGES = [LANGUAGE_HUB, ...LANGUAGE_PAGES_BASE];
