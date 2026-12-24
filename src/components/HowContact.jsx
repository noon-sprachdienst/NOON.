import { useEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '../hooks/useI18n';
import { trackEvent } from '../lib/analytics';
import { CONTACT } from '../config/contact.js';
import QuoteFormFields from './QuoteFormFields.jsx';
import ContactCard from './ContactCard.jsx';
import { CmsProvider, CmsText } from './cms/Editable.jsx';
import { useFormConfig } from '../lib/formConfig.js';
import { DEFAULT_FORM_CONFIG } from '../data/formConfig.js';
import { buttonCss, deliveryOf, isFieldHidden, isFileAllowed, isHidden, OTHER_LANGUAGE, phoneHref, styleOf, textCss, textIn } from '../data/formSchema.js';
import { STORAGE_LIMITS, uploadToStorage } from '../lib/uploads.js';


const FORM_STATUS = {
  de: { sending: 'Wird gesendet ...', sent: 'Anfrage gesendet', error: 'Senden fehlgeschlagen. Bitte versuchen Sie es erneut oder senden Sie uns Ihr Dokument per WhatsApp.' },
  en: { sending: 'Sending ...', sent: 'Request sent', error: 'Could not send. Please try again or send us your document via WhatsApp.' },
  ar: { sending: 'جارٍ الإرسال ...', sent: 'تم إرسال الطلب', error: 'تعذر الإرسال. يرجى المحاولة مرة أخرى أو إرسال المستند عبر واتساب.' },
  tr: { sending: 'Gönderiliyor ...', sent: 'Talep gönderildi', error: 'Gönderilemedi. Lütfen tekrar deneyin veya belgenizi WhatsApp ile gönderin.' },
  ru: { sending: 'Отправка ...', sent: 'Запрос отправлен', error: 'Не удалось отправить. Попробуйте еще раз или отправьте документ через WhatsApp.' },
  fr: { sending: 'Envoi ...', sent: 'Demande envoyée', error: 'Envoi impossible. Veuillez réessayer ou nous envoyer votre document par WhatsApp.' },
  uk: { sending: 'Надсилання ...', sent: 'Запит надіслано', error: 'Не вдалося надіслати. Спробуйте ще раз або надішліть документ через WhatsApp.' },
};


const FORM_UPLOAD_ERROR = {
  de: {
    size: 'Die ausgewählten Dateien sind größer als 3 MB.',
    count: 'Bitte wählen Sie höchstens {n} Dateien aus.',
    mail: 'Für größere Anhänge senden Sie uns bitte direkt eine E-Mail.',
    action: 'Per E-Mail senden',
    driveTitle: 'Kein Problem – teilen Sie große Dateien einfach über Google Drive:',
    driveStep1: 'Öffnen Sie drive.google.com und laden Sie Ihre Dateien hoch.',
    driveStep2: 'Rechtsklick auf die Datei → „Teilen“ → auf „Jeder mit dem Link“ stellen.',
    driveStep3: 'Kopieren Sie den Link und fügen Sie ihn oben im Feld „Link zu großen Dateien“ ein.',
  },
  en: {
    size: 'The selected files exceed the 3 MB limit.',
    count: 'Please select no more than {n} files.',
    mail: 'For larger attachments, please send us an email directly.',
    action: 'Send by email',
    driveTitle: 'No problem — simply share large files via Google Drive:',
    driveStep1: 'Open drive.google.com and upload your files.',
    driveStep2: 'Right-click the file → “Share” → set it to “Anyone with the link”.',
    driveStep3: 'Copy the link and paste it into the “Link to large files” field above.',
  },
  ar: {
    size: '\u062d\u062c\u0645 \u0627\u0644\u0645\u0644\u0641\u0627\u062a \u0627\u0644\u0645\u062e\u062a\u0627\u0631\u0629 \u064a\u062a\u062c\u0627\u0648\u0632 \u0627\u0644\u062d\u062f \u0627\u0644\u0645\u0633\u0645\u0648\u062d \u0648\u0647\u0648 3 \u0645\u064a\u063a\u0627\u0628\u0627\u064a\u062a.',
    count: '\u064a\u0631\u062c\u0649 \u0627\u062e\u062a\u064a\u0627\u0631 {n} \u0645\u0644\u0641\u0627\u062a \u0643\u062d\u062f \u0623\u0642\u0635\u0649.',
    mail: '\u0644\u0625\u0631\u0633\u0627\u0644 \u0645\u0644\u0641\u0627\u062a \u0623\u0643\u0628\u0631\u060c \u064a\u0631\u062c\u0649 \u0645\u0631\u0627\u0633\u0644\u062a\u0646\u0627 \u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0628\u0631 \u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a.',
    action: '\u0625\u0631\u0633\u0627\u0644 \u0639\u0628\u0631 \u0627\u0644\u0628\u0631\u064a\u062f',
    driveTitle: '\u0644\u0627 \u0645\u0634\u0643\u0644\u0629 \u2014 \u0634\u0627\u0631\u0643 \u0627\u0644\u0645\u0644\u0641\u0627\u062a \u0627\u0644\u0643\u0628\u064a\u0631\u0629 \u0628\u0633\u0647\u0648\u0644\u0629 \u0639\u0628\u0631 Google Drive:',
    driveStep1: '\u0627\u0641\u062a\u062d drive.google.com \u0648\u0627\u0631\u0641\u0639 \u0645\u0644\u0641\u0627\u062a\u0643.',
    driveStep2: '\u0627\u0646\u0642\u0631 \u0628\u0632\u0631 \u0627\u0644\u0641\u0623\u0631\u0629 \u0627\u0644\u0623\u064a\u0645\u0646 \u0639\u0644\u0649 \u0627\u0644\u0645\u0644\u0641 \u2190 \u00ab\u0645\u0634\u0627\u0631\u0643\u0629\u00bb \u2190 \u0627\u062e\u062a\u0631 \u00ab\u0623\u064a \u0634\u062e\u0635 \u0644\u062f\u064a\u0647 \u0627\u0644\u0631\u0627\u0628\u0637\u00bb.',
    driveStep3: '\u0627\u0646\u0633\u062e \u0627\u0644\u0631\u0627\u0628\u0637 \u0648\u0627\u0644\u0635\u0642\u0647 \u0641\u064a \u0627\u0644\u062d\u0642\u0644 \u00ab\u0631\u0627\u0628\u0637 \u0627\u0644\u0645\u0644\u0641\u0627\u062a \u0627\u0644\u0643\u0628\u064a\u0631\u0629\u00bb \u0628\u0627\u0644\u0623\u0639\u0644\u0649.',
  },
  tr: {
    size: 'Secilen dosyalar 3 MB sinirini asiyor.',
    count: 'Lutfen en fazla {n} dosya secin.',
    mail: 'Daha buyuk ekler icin bize dogrudan e-posta gonderin.',
    action: 'E-posta ile gonder',
    driveTitle: 'Sorun degil — buyuk dosyalari Google Drive ile kolayca paylasin:',
    driveStep1: 'drive.google.com adresini acin ve dosyalarinizi yukleyin.',
    driveStep2: 'Dosyaya sag tiklayin → “Paylas” → “Baglantiya sahip herkes” olarak ayarlayin.',
    driveStep3: 'Baglantiyi kopyalayip yukaridaki “Buyuk dosya baglantisi” alanina yapistirin.',
  },
  ru: {
    size: '\u0412\u044b\u0431\u0440\u0430\u043d\u043d\u044b\u0435 \u0444\u0430\u0439\u043b\u044b \u043f\u0440\u0435\u0432\u044b\u0448\u0430\u044e\u0442 \u043b\u0438\u043c\u0438\u0442 3 \u041c\u0411.',
    count: '\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u043d\u0435 \u0431\u043e\u043b\u0435\u0435 {n} \u0444\u0430\u0439\u043b\u043e\u0432.',
    mail: '\u0414\u043b\u044f \u0431\u043e\u043b\u0435\u0435 \u043a\u0440\u0443\u043f\u043d\u044b\u0445 \u0432\u043b\u043e\u0436\u0435\u043d\u0438\u0439 \u043d\u0430\u043f\u0438\u0448\u0438\u0442\u0435 \u043d\u0430\u043c \u043d\u0430\u043f\u0440\u044f\u043c\u0443\u044e.',
    action: '\u041e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c \u043f\u043e e-mail',
    driveTitle: '\u041d\u0435 \u043f\u0440\u043e\u0431\u043b\u0435\u043c\u0430 \u2014 \u043f\u043e\u0434\u0435\u043b\u0438\u0442\u0435\u0441\u044c \u0431\u043e\u043b\u044c\u0448\u0438\u043c\u0438 \u0444\u0430\u0439\u043b\u0430\u043c\u0438 \u0447\u0435\u0440\u0435\u0437 Google Drive:',
    driveStep1: '\u041e\u0442\u043a\u0440\u043e\u0439\u0442\u0435 drive.google.com \u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0441\u0432\u043e\u0438 \u0444\u0430\u0439\u043b\u044b.',
    driveStep2: '\u041f\u0440\u0430\u0432\u044b\u0439 \u043a\u043b\u0438\u043a \u043f\u043e \u0444\u0430\u0439\u043b\u0443 \u2192 \u00ab\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0434\u043e\u0441\u0442\u0443\u043f\u00bb \u2192 \u0432\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u00ab\u0412\u0441\u0435, \u0443 \u043a\u043e\u0433\u043e \u0435\u0441\u0442\u044c \u0441\u0441\u044b\u043b\u043a\u0430\u00bb.',
    driveStep3: '\u0421\u043a\u043e\u043f\u0438\u0440\u0443\u0439\u0442\u0435 \u0441\u0441\u044b\u043b\u043a\u0443 \u0438 \u0432\u0441\u0442\u0430\u0432\u044c\u0442\u0435 \u0435\u0451 \u0432 \u043f\u043e\u043b\u0435 \u00ab\u0421\u0441\u044b\u043b\u043a\u0430 \u043d\u0430 \u0431\u043e\u043b\u044c\u0448\u0438\u0435 \u0444\u0430\u0439\u043b\u044b\u00bb \u0432\u044b\u0448\u0435.',
  },
  fr: {
    size: 'Les fichiers sélectionnés dépassent la limite de 3 Mo.',
    count: 'Veuillez sélectionner au maximum {n} fichiers.',
    mail: 'Pour les pièces jointes plus volumineuses, envoyez-nous directement un e-mail.',
    action: 'Envoyer par e-mail',
    driveTitle: 'Pas de problème — partagez vos fichiers volumineux via Google Drive :',
    driveStep1: 'Ouvrez drive.google.com et téléchargez vos fichiers.',
    driveStep2: 'Clic droit sur le fichier → « Partager » → réglez sur « Tous les utilisateurs disposant du lien ».',
    driveStep3: 'Copiez le lien et collez-le dans le champ « Lien vers les fichiers volumineux » ci-dessus.',
  },
  uk: {
    size: '\u0412\u0438\u0431\u0440\u0430\u043d\u0456 \u0444\u0430\u0439\u043b\u0438 \u043f\u0435\u0440\u0435\u0432\u0438\u0449\u0443\u044e\u0442\u044c \u043b\u0456\u043c\u0456\u0442 3 \u041c\u0411.',
    count: '\u0412\u0438\u0431\u0435\u0440\u0456\u0442\u044c \u043d\u0435 \u0431\u0456\u043b\u044c\u0448\u0435 {n} \u0444\u0430\u0439\u043b\u0456\u0432.',
    mail: '\u0414\u043b\u044f \u0431\u0456\u043b\u044c\u0448\u0438\u0445 \u0432\u043a\u043b\u0430\u0434\u0435\u043d\u044c \u043d\u0430\u0434\u0456\u0448\u043b\u0456\u0442\u044c \u043d\u0430\u043c e-mail.',
    action: '\u041d\u0430\u0434\u0456\u0441\u043b\u0430\u0442\u0438 e-mail',
    driveTitle: '\u041d\u0435 \u043f\u0440\u043e\u0431\u043b\u0435\u043c\u0430 \u2014 \u043f\u043e\u0434\u0456\u043b\u0456\u0442\u044c\u0441\u044f \u0432\u0435\u043b\u0438\u043a\u0438\u043c\u0438 \u0444\u0430\u0439\u043b\u0430\u043c\u0438 \u0447\u0435\u0440\u0435\u0437 Google Drive:',
    driveStep1: '\u0412\u0456\u0434\u043a\u0440\u0438\u0439\u0442\u0435 drive.google.com \u0456 \u0437\u0430\u0432\u0430\u043d\u0442\u0430\u0436\u0442\u0435 \u0441\u0432\u043e\u0457 \u0444\u0430\u0439\u043b\u0438.',
    driveStep2: '\u041f\u0440\u0430\u0432\u0438\u0439 \u043a\u043b\u0456\u043a \u043d\u0430 \u0444\u0430\u0439\u043b\u0456 \u2192 \u00ab\u041d\u0430\u0434\u0430\u0442\u0438 \u0434\u043e\u0441\u0442\u0443\u043f\u00bb \u2192 \u0432\u0438\u0431\u0435\u0440\u0456\u0442\u044c \u00ab\u0423\u0441\u0456, \u0445\u0442\u043e \u043c\u0430\u0454 \u043f\u043e\u0441\u0438\u043b\u0430\u043d\u043d\u044f\u00bb.',
    driveStep3: '\u0421\u043a\u043e\u043f\u0456\u044e\u0439\u0442\u0435 \u043f\u043e\u0441\u0438\u043b\u0430\u043d\u043d\u044f \u0442\u0430 \u0432\u0441\u0442\u0430\u0432\u0442\u0435 \u0439\u043e\u0433\u043e \u0432 \u043f\u043e\u043b\u0435 \u00ab\u041f\u043e\u0441\u0438\u043b\u0430\u043d\u043d\u044f \u043d\u0430 \u0432\u0435\u043b\u0438\u043a\u0456 \u0444\u0430\u0439\u043b\u0438\u00bb \u0432\u0438\u0449\u0435.',
  },
};

// Shown when the photo/file is still too large after shrinking: the real size and WhatsApp as the quick way out.
const FORM_UPLOAD_TOO_BIG = {
  de: { size: 'Ihr Foto bzw. Ihre Datei ist zu groß ({mb} MB, erlaubt sind maximal {max}).', whatsapp: 'Am schnellsten: Senden Sie das Foto direkt per WhatsApp.', whatsappAction: 'WhatsApp öffnen' },
  en: { size: 'Your photo or file is too large ({mb} MB, the maximum is {max}).', whatsapp: 'Fastest option: send the photo directly via WhatsApp.', whatsappAction: 'Open WhatsApp' },
  ar: { size: 'الصورة أو الملف كبير جدًا ({mb} ميغابايت، والحد الأقصى {max}).', whatsapp: 'الأسرع: أرسل الصورة مباشرة عبر واتساب.', whatsappAction: 'فتح واتساب' },
  tr: { size: 'Fotoğrafınız veya dosyanız çok büyük ({mb} MB, en fazla {max}).', whatsapp: 'En hızlısı: Fotoğrafı doğrudan WhatsApp ile gönderin.', whatsappAction: 'WhatsApp’ı aç' },
  ru: { size: 'Ваше фото или файл слишком велики ({mb} МБ, максимум {max}).', whatsapp: 'Быстрее всего: отправьте фото прямо в WhatsApp.', whatsappAction: 'Открыть WhatsApp' },
  fr: { size: 'Votre photo ou fichier est trop volumineux ({mb} Mo, maximum {max}).', whatsapp: 'Le plus rapide : envoyez la photo directement par WhatsApp.', whatsappAction: 'Ouvrir WhatsApp' },
  uk: { size: 'Ваше фото або файл завеликі ({mb} МБ, максимум {max}).', whatsapp: 'Найшвидше: надішліть фото прямо у WhatsApp.', whatsappAction: 'Відкрити WhatsApp' },
};


// A file whose type is not allowed in the CMS settings: say which file and what is allowed.
const FORM_UPLOAD_TYPE = {
  de: { text: 'Diese Datei kann nicht hochgeladen werden: {name}. Erlaubt sind: {types}.', types: { pdf: 'PDF', word: 'Word', images: 'Bilder (JPG, PNG, HEIC)' } },
  en: { text: 'This file cannot be uploaded: {name}. Allowed: {types}.', types: { pdf: 'PDF', word: 'Word', images: 'images (JPG, PNG, HEIC)' } },
  ar: { text: 'لا يمكن رفع هذا الملف: {name}. المسموح: {types}.', types: { pdf: 'PDF', word: 'Word', images: 'صور (JPG وPNG وHEIC)' } },
  tr: { text: 'Bu dosya yüklenemez: {name}. İzin verilenler: {types}.', types: { pdf: 'PDF', word: 'Word', images: 'görseller (JPG, PNG, HEIC)' } },
  ru: { text: 'Этот файл нельзя загрузить: {name}. Разрешено: {types}.', types: { pdf: 'PDF', word: 'Word', images: 'изображения (JPG, PNG, HEIC)' } },
  fr: { text: 'Ce fichier ne peut pas être envoyé : {name}. Autorisés : {types}.', types: { pdf: 'PDF', word: 'Word', images: 'images (JPG, PNG, HEIC)' } },
  uk: { text: 'Цей файл не можна завантажити: {name}. Дозволено: {types}.', types: { pdf: 'PDF', word: 'Word', images: 'зображення (JPG, PNG, HEIC)' } },
};

// Shown when the server refuses because of too many requests in a short time (anti-spam limit).
const FORM_BUSY = {
  de: 'Zu viele Anfragen in kurzer Zeit. Bitte warten Sie etwa zehn Minuten oder schreiben Sie uns direkt per WhatsApp.',
  en: 'Too many requests in a short time. Please wait about ten minutes or message us directly on WhatsApp.',
  ar: 'طلبات كثيرة في وقت قصير. يرجى الانتظار نحو عشر دقائق أو مراسلتنا مباشرة عبر واتساب.',
  tr: 'Kısa sürede çok fazla talep. Lütfen yaklaşık on dakika bekleyin veya bize doğrudan WhatsApp üzerinden yazın.',
  ru: 'Слишком много запросов за короткое время. Подождите около десяти минут или напишите нам в WhatsApp.',
  fr: 'Trop de demandes en peu de temps. Veuillez patienter une dizaine de minutes ou écrivez-nous directement sur WhatsApp.',
  uk: 'Забагато запитів за короткий час. Зачекайте близько десяти хвилин або напишіть нам у WhatsApp.',
};

const formatMb = (bytes, lang) => (bytes / (1024 * 1024)).toFixed(1).replace('.', lang === 'en' || lang === 'ar' ? '.' : ',');



const MAX_UPLOAD_BYTES = 3 * 1024 * 1024;

function getUploadError(files) {
  if (files.length > 6) return 'upload-count';
  if (files.reduce((total, file) => total + file.size, 0) > MAX_UPLOAD_BYTES) return 'upload-size';
  return '';
}

// Phone photos are often 3–5 MB. Scale them down to a readable size before sending,
// so they stay under the upload limit. Anything that cannot be decoded is sent as is.
const COMPRESSIBLE = /^image\/(jpeg|png|webp|heic|heif)$/i;
const MAX_IMAGE_SIDE = 2400;

async function shrinkImage(file) {
  if (!COMPRESSIBLE.test(file.type || '') || file.size < 600 * 1024) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_IMAGE_SIDE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close?.();
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85));
    if (!blob || blob.size >= file.size) return file;
    const name = file.name.replace(/\.[^.]+$/, '') + '.jpg';
    return new File([blob], name, { type: 'image/jpeg' });
  } catch {
    return file;
  }
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1] || '');
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}


// `branch` (optional) is set on an office page: its own phone, address and WhatsApp
// replace the head-office details so calls from e.g. the Kiel page reach Kiel.
// `asPage` is set on /angebot, where this section is the whole page: its heading is the H1 and
// names the page (section.pageTitle) instead of the section.
export default function HowContact({ branch = null, asPage = false }) {
  const { t, lang } = useI18n();
  const phones = branch?.phone ? [branch.phone] : CONTACT.phones;
  const whatsappUrl = branch?.whatsappUrl || CONTACT.whatsappUrl;
  const [status, setStatus] = useState('idle');
  const [uploadBytes, setUploadBytes] = useState(0);
  const [uploadMax, setUploadMax] = useState(MAX_UPLOAD_BYTES);
  const [badFile, setBadFile] = useState('');
  const [serviceType, setServiceType] = useState('translation');
  const [startedAt] = useState(() => Date.now());
  const statusCopy = FORM_STATUS[lang] || FORM_STATUS.de;
  const uploadErrorCopy = FORM_UPLOAD_ERROR[lang] || FORM_UPLOAD_ERROR.de;
  const tooBigCopy = FORM_UPLOAD_TOO_BIG[lang] || FORM_UPLOAD_TOO_BIG.de;
  const config = useFormConfig();
  // Upload limits set in the admin, never above the technical maximum of the storage.
  const delivery = deliveryOf(config);
  const limits = { files: Math.min(delivery.maxFiles, STORAGE_LIMITS.files), perFile: Math.min(delivery.maxFileMb * 1024 * 1024, STORAGE_LIMITS.perFile) };
  // The Google Drive tip only makes sense while the Drive link field is shown.
  const driveShown = config.fields.some((field) => field.id === 'driveLink' && !isFieldHidden(config, field, lang));
  const [sourceLang, setSourceLang] = useState(config.defaultSource);
  const [targetLang, setTargetLang] = useState(config.defaultTarget);
  const done = config.confirmation;
  // Settings saved before a part was editable (section heading, steps, contact card) use the built-in texts.
  const cms = useMemo(() => ({
    config: { ...config, section: config.section || DEFAULT_FORM_CONFIG.section, contact: config.contact || DEFAULT_FORM_CONFIG.contact },
    lang,
    editing: false,
  }), [config, lang]);
  const section = cms.config.section;
  const steps = (config.steps?.length ? config.steps : DEFAULT_FORM_CONFIG.steps).filter((step) => !isHidden(config, `step:${step.id}`, lang));
  // Steps and the send button have their own markup; the other elements use <CmsText>.
  const shown = (key) => !isHidden(config, key, lang);
  const css = (key) => textCss(styleOf(config, key, lang));
  const btnCss = (key) => buttonCss(styleOf(config, key, lang));
  // Office pages show their own number; elsewhere the number set in the admin.
  const donePhone = branch?.phone || (done.phone ? { label: done.phone, href: phoneHref(done.phone) } : phones[0]);
  const withPhone = (text, Wrap) => text.split('{phone}').flatMap((part, i) => (i ? [<Wrap key={i} />, part] : [part]));

  // Settings published in the admin arrive after the first render: keep the preselected languages in step.
  useEffect(() => {
    setSourceLang(config.defaultSource);
    setTargetLang(config.defaultTarget);
  }, [config]);
  const doneRef = useRef(null);

  // After sending, the form is replaced by the confirmation card: bring it into view and
  // move focus to its heading so screen readers announce it.
  useEffect(() => {
    if (status !== 'sent' || !doneRef.current) return;
    const card = doneRef.current;
    const rect = card.getBoundingClientRect();
    if (rect.top < 80 || rect.bottom > window.innerHeight) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card.querySelector('h3')?.focus({ preventScroll: true });
  }, [status]);

  // The office e-mail always gets the German language name; "Other" sends what the visitor typed.
  const languageValue = (data, field, id) => (id === OTHER_LANGUAGE
    ? `Andere: ${String(data.get(`${field}Other`) || '').trim() || '-'}`
    : textIn(config.languages.find((language) => language.id === id)?.name, 'de') || id);

  // Fields added in the admin, sent by their id; the server only accepts ids it finds in the published settings.
  const customValues = (data) => Object.fromEntries(config.fields
    .filter((field) => !field.builtin && !isFieldHidden(config, field, lang) && (field.show === 'both' || field.show === serviceType))
    .map((field) => [field.id, field.type === 'checkbox' ? (data.get(field.id) ? 'yes' : '') : String(data.get(field.id) || '').trim()]));

  const startOver = () => {
    setSourceLang(config.defaultSource);
    setTargetLang(config.defaultTarget);
    setServiceType('translation');
    setStatus('idle');
  };

  const onFilesChange = (e) => {
    // Checked against the Firebase upload limits; the 3 MB fallback is only checked on submit.
    const chosen = [...e.currentTarget.files];
    const notAllowed = chosen.find((file) => !isFileAllowed(config, file.name));
    if (notAllowed) {
      setBadFile(notAllowed.name);
      return setStatus('upload-type');
    }
    const biggest = chosen.reduce((max, file) => Math.max(max, file.size), 0);
    if (chosen.length > limits.files) return setStatus('upload-count');
    if (biggest > limits.perFile) {
      setUploadBytes(biggest);
      setUploadMax(limits.perFile);
      return setStatus('upload-size');
    }
    return setStatus('idle');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const picked = data.getAll('files').filter((file) => file?.size);
    const notAllowed = picked.find((file) => !isFileAllowed(config, file.name));
    if (notAllowed) {
      setBadFile(notAllowed.name);
      setStatus('upload-type');
      return;
    }
    if (picked.length > limits.files) {
      setStatus('upload-count');
      return;
    }
    setStatus('sending');
    const files = await Promise.all(picked.map(shrinkImage));
    const biggest = files.reduce((max, file) => Math.max(max, file.size), 0);
    if (biggest > limits.perFile) {
      setUploadBytes(biggest);
      setUploadMax(limits.perFile);
      setStatus('upload-size');
      return;
    }
    trackEvent('cta_click', { action: 'quote_form_submit' });

    try {
      let uploads = null;
      if (files.length) {
        try {
          uploads = await uploadToStorage(files, { form: 'quote' });
        } catch (error) {
          if (error.code === 'file-type') {
            setBadFile(files.map((file) => file.name).join(', '));
            setStatus('upload-type');
            return;
          }
          if (error.status === 413) {
            setUploadBytes(biggest);
            setUploadMax(limits.perFile);
            setStatus('upload-size');
            return;
          }
          throw error;
        }
      }
      if (!uploads) {
        // Storage not available: attach the files to the request (3 MB, 6 files).
        const uploadError = getUploadError(files);
        setUploadBytes(files.reduce((total, file) => total + file.size, 0));
        setUploadMax(MAX_UPLOAD_BYTES);
        if (uploadError) {
          setStatus(uploadError);
          return;
        }
      }
      const payload = {
        firstName: data.get('firstName'),
        lastName: data.get('lastName'),
        email: data.get('email'),
        phone: data.get('phone'),
        sourceLanguage: languageValue(data, 'sourceLanguage', sourceLang),
        targetLanguage: languageValue(data, 'targetLanguage', targetLang),
        message: data.get('message'),
        driveLink: data.get('driveLink'),
        custom: customValues(data),
        website: data.get('website'),
        service: serviceType,
        language: lang,
        startedAt,
        uploads: uploads || [],
        files: uploads ? [] : await Promise.all(files.map(async (file) => ({
          name: file.name,
          type: file.type,
          content: await readFileAsBase64(file),
        }))),
      };
      const response = await fetch('/api/contact/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (response.status === 413) {
        setUploadMax(uploads ? limits.perFile : MAX_UPLOAD_BYTES);
        setStatus('upload-size');
        return;
      }
      if (response.status === 429) {
        setStatus('busy');
        return;
      }
      if (response.status === 400) {
        const result = await response.json().catch(() => ({}));
        if (result.code === 'file-type') {
          setBadFile(files.map((file) => file.name).join(', '));
          setStatus('upload-type');
          return;
        }
      }
      if (!response.ok) throw new Error('Delivery failed.');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <CmsProvider value={cms}>
    <section className="how-contact" id="contact" aria-labelledby="how-heading">
      <div className="wrap">
        <CmsText k="section.eyebrow" as="div" className="section-eyebrow" />
        {/* The heading stays for screen readers when hidden, because the section is labelled by it. */}
        <CmsText k="section.title" as={asPage ? 'h1' : 'h2'} id="how-heading" data-reveal="" keepForReaders
          map={asPage ? section.pageTitle || {} : undefined}
          fallback={asPage ? textIn(DEFAULT_FORM_CONFIG.section.pageTitle, lang) : ''} />
        <CmsText k="section.sub" as="p" className="section-sub" data-reveal="" style={{ '--ri': 1 }} />

        {/* Steps bar */}
        {shown('steps') && steps.length > 0 && (
        <nav className="steps-bar" aria-label={textIn(section.eyebrow, lang)} data-reveal="" style={{ '--ri': 0, '--steps': steps.length }}>
          {steps.map((step, i) => (
            <div key={step.id} className={`step${i === 0 ? ' active' : ''}`}>
              <div className="step-circle" aria-hidden="true">{String(i + 1).padStart(2, '0')}</div>
              <div className="step-label" style={css(`step:${step.id}`)}>{textIn(step.label, lang)}</div>
              <div className="step-desc">{textIn(step.desc, lang)}</div>
            </div>
          ))}
        </nav>
        )}

        {/* Contact + Form grid */}
        <div className="contact-grid">
          {/* Left — contact card (shared with the admin preview) */}
          <ContactCard branch={branch} lang={lang} />

          {/* Right — form card, replaced by the confirmation card once the request was sent */}
          {status === 'sent' ? (
            <div className="contact-card form-card form-done" ref={doneRef} role="status" aria-live="polite">
              <div className="form-done-check" aria-hidden="true">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              </div>
              <CmsText k="confirm.title" as="h3" tabIndex="-1" keepForReaders />
              <CmsText k="confirm.text" as="p" format={(text) => withPhone(text, () => <a href={donePhone.href} dir="ltr">{donePhone.label}</a>)} />
              <div className="form-done-actions">
                {/* tel: links are counted automatically as "phone" by the site analytics */}
                <CmsText k="confirm.call" as="a" className="btn btn-primary" href={donePhone.href}
                  format={(text) => withPhone(text, () => <span dir="ltr">{donePhone.label}</span>)} />
                <CmsText k="confirm.again" as="button" type="button" className="btn btn-secondary form-done-again" onClick={startOver} />
              </div>
            </div>
          ) : (
          <form
            className="contact-card form-card"
            onSubmit={handleSubmit}
            data-reveal=""
            style={{ '--ri': 1 }}
            aria-label={t('form.h3')}
          >
            <CmsText k="form.title" as="h3" fallback={t('form.h3')} />
            <CmsText k="form.sub" as="p" className="sub" fallback={t('form.sub')} />

            <QuoteFormFields
              config={config}
              lang={lang}
              service={serviceType}
              onService={setServiceType}
              sourceLang={sourceLang}
              onSourceLang={setSourceLang}
              targetLang={targetLang}
              onTargetLang={setTargetLang}
              onFilesChange={onFilesChange}
            />

            <input className="form-honeypot" type="text" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />

            {status === 'error' && <p className="form-feedback form-feedback--error" role="alert">{statusCopy.error}</p>}
            {status === 'upload-size' && (
              <div className="form-feedback form-feedback--error" role="alert">
                <p style={{ margin: 0 }}>{uploadBytes ? tooBigCopy.size.replace('{mb}', formatMb(uploadBytes, lang)).replace('{max}', `${Math.round(uploadMax / (1024 * 1024))} ${lang === 'ar' ? 'ميغابايت' : lang === 'fr' ? 'Mo' : lang === 'ru' || lang === 'uk' ? 'МБ' : 'MB'}`) : uploadErrorCopy.size}</p>
                <p style={{ margin: '8px 0 0' }}>
                  {tooBigCopy.whatsapp}
                  {' '}
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">{tooBigCopy.whatsappAction}</a>
                </p>
                {driveShown && (
                  <>
                    <p style={{ margin: '8px 0 4px', fontWeight: 600 }}>{uploadErrorCopy.driveTitle}</p>
                    <ol style={{ margin: 0, paddingInlineStart: 18, lineHeight: 1.55 }}>
                      <li>{uploadErrorCopy.driveStep1}</li>
                      <li>{uploadErrorCopy.driveStep2}</li>
                      <li>{uploadErrorCopy.driveStep3}</li>
                    </ol>
                  </>
                )}
                <p style={{ margin: '8px 0 0' }}>
                  {uploadErrorCopy.mail}
                  {' '}
                  <a href={`mailto:${CONTACT.email}`}>{uploadErrorCopy.action}</a>
                </p>
              </div>
            )}
            {status === 'upload-type' && (
              <p className="form-feedback form-feedback--error" role="alert">
                {(FORM_UPLOAD_TYPE[lang] || FORM_UPLOAD_TYPE.de).text
                  .replace('{name}', badFile)
                  .replace('{types}', delivery.fileTypes.map((type) => (FORM_UPLOAD_TYPE[lang] || FORM_UPLOAD_TYPE.de).types[type]).join(', '))}
              </p>
            )}
            {status === 'busy' && (
              <p className="form-feedback form-feedback--error" role="alert">
                {FORM_BUSY[lang] || FORM_BUSY.de}{' '}
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </p>
            )}
            {status === 'upload-count' && (
              <p className="form-feedback form-feedback--error" role="alert">
                {uploadErrorCopy.count.replace('{n}', limits.files)}
                {' '}
                {uploadErrorCopy.mail}
                {' '}
                <a href={`mailto:${CONTACT.email}`}>{uploadErrorCopy.action}</a>
              </p>
            )}
            <button type="submit" className="btn btn-primary" disabled={status === 'sending'} style={{ width: '100%', justifyContent: 'center', marginTop: 8, ...btnCss('submit') }}>
              {status === 'sending' ? statusCopy.sending : <><span style={css('submit')}>{textIn(config.texts.submit, lang) || t('form.submit')}</span> <span className="arrow">→</span></>}
            </button>
          </form>
          )}
        </div>
      </div>
    </section>
    </CmsProvider>
  );
}
