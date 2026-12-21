// More content for the Arabic, Turkish, Russian and Ukrainian office pages of Berlin and
// Stuttgart (Search Console, 20.12.2026: 2.9 % CTR against 0.4 % for German pages, but only
// 310–440 words). Topics are the ones competitors answer and we did not: which authority
// wants what, apostille order, sworn vs. notarised, how to check a translator.
// Merged into PHASE1 (phase1.js), which inserts sections before the closing section.
// Authority facts checked on 20.12.2026 at service.berlin.de, stuttgart.de and
// landgericht-stuttgart.justiz-bw.de. Keep them general: the authority decides.
const de = (path, label) => ({ href: `/de/${path}/`, label: `${label} (DE)` });

const APOSTILLE = de('apostille', 'Apostille und Legalisation');
const COSTS = de('beglaubigte-uebersetzung-kosten', 'Was kostet eine beglaubigte Übersetzung?');
const NOTARY = de('notar-oder-beglaubigte-uebersetzung', 'Notar oder beglaubigte Übersetzung?');
const LICENCE = de('ratgeber/fuehrerschein-umschreiben', 'Führerschein umschreiben');
const MARRIAGE = de('ratgeber/heiraten-in-deutschland-als-auslaender', 'Heiraten in Deutschland');
const CITIZENSHIP = de('ratgeber/einbuergerung-dokumente', 'Einbürgerung: Dokumente');
const RECOGNITION = de('ratgeber/anerkennung-auslaendischer-abschluesse', 'Anerkennung ausländischer Abschlüsse');
const WHO_PAYS = de('ratgeber/wer-bezahlt-die-uebersetzung', 'Wer bezahlt die Übersetzung?');
const REUNIFICATION = de('ratgeber/familiennachzug-dokumente', 'Familiennachzug: Dokumente');
const ARABIC_BIRTH = de('ratgeber/arabische-geburtsurkunde-uebersetzen', 'Arabische Geburtsurkunde übersetzen');

export const FOREIGN_OFFICE_EXTRA = {
  '/tr/subeler/berlin': {
    sections: [
      ['Berlin’de hangi kurum hangi çeviriyi ister?', '• Standesamt (oturduğunuz ilçe): nikâh başvurusu için doğum belgesi, bekârlık belgesi ve varsa kesinleşmiş boşanma kararı\n• Landesamt für Einwanderung (LEA): oturum izni, aile birleşimi ve Alman vatandaşlığı için nüfus, evlilik ve boşanma belgeleri\n• Fahrerlaubnisbehörde (LABO): ehliyet değişimi; Berlin, Almanca veya İngilizce düzenlenmemiş ehliyetler için çeviri ister\n• Mahkeme ve noter: vekaletname, veraset belgesi, boşanma ve velayet kararları\n• Üniversite ve denklik (Anerkennung) kurumları: diploma, transkript ve ustalık belgesi\n\nHangi belgenin gerektiğine ilgili kurum karar verir. Size verilen belge listesini bize de gönderin: yalnızca gerçekten istenen sayfalar için fiyat veririz.', [LICENCE, MARRIAGE, CITIZENSHIP]],
      ['Önce apostil mi, önce çeviri mi?', 'Doğru sıra genellikle şöyledir: önce belgenin aslına apostil alınır, sonra belge ve apostil birlikte çevrilir. Türkiye’de düzenlenen belgelerin apostili Türkiye’de alınır.\n\nBerlin’de düzenlenip Türkiye’de kullanılacak belgelerde yetkili yer belgeye göre değişir:\n• Standesamt ve diğer idari belgeler: Landesamt für Bürger- und Ordnungsangelegenheiten (LABO)\n• noter belgeleri: Landgericht Berlin II, Littenstraße\n• mahkeme kararları: kararı veren mahkeme\n\nApostili biz vermiyoruz, ama belgenizle birlikte çeviriyoruz.', [APOSTILLE]],
      ['Formül A ve Formül B için çeviri gerekir mi?', 'Türkiye’den alınan çok dilli uluslararası doğum (Formül A) ve evlenme (Formül B) kayıt örneklerinde Almanca başlıklar da bulunur. Bu yüzden birçok durumda ayrıca çeviri istenmez. Belgede yalnızca Türkçe yazılmış bir not varsa veya kurum tam nüfus kayıt örneğini istiyorsa çeviri gerekebilir. Sipariş vermeden önce kuruma sorun; gereksiz bir çeviri için ödeme yapmanızı istemeyiz.'],
      ['Yeminli tercüme nasıl anlaşılır?', 'Almanya’da yeminli tercümeyi noter değil, mahkemece yetkilendirilmiş tercüman onaylar. Çevirinin sonunda doğruluk ve eksiksizlik beyanı, tercümanın mührü ve imzası bulunur. Eyalete göre “ermächtigt”, “beeidigt” veya “öffentlich bestellt” denir; anlamı aynıdır. Tercümanları Alman adalet idarelerinin resmî veri tabanı justiz-dolmetscher.de üzerinden adıyla kontrol edebilirsiniz.', [NOTARY]],
      ['Kreuzberg, Neukölln, Wedding ve bütün Berlin için', 'Ofisimiz Tiergarten’de, Potsdamer Straße üzerindedir. Kreuzberg, Neukölln, Wedding, Schöneberg, Spandau ve Reinickendorf’tan müşterilerimiz belgelerini çoğunlukla telefonla fotoğraflayıp gönderir; böylece yol ve bekleme olmadan sipariş verirler. Şahsen gelmek isterseniz önceden randevu alın.'],
    ],
    faqs: [
      ['Fiyat neye göre değişir?', 'Sayfa sayısına, metnin uzunluğuna, el yazısı veya zor okunan bölümlere ve teslim süresine göre. Birden fazla belgeniz varsa hepsini birlikte gönderin; toplam fiyatı tek seferde bildiririz.'],
      ['Çeviriyi Türk konsolosluğunda kullanabilir miyim?', 'Konsolosluklar kendi tercüman listeleriyle çalışabilir. Bu yüzden çeviriyi yaptırmadan önce konsolosluğa hangi tercümanları kabul ettiğini sorun. Alman makamları için bu liste gerekmez.'],
      ['Berlin’de sözlü tercüman saatlik ne kadar?', 'Sözlü tercüme saatlik 85 €’dan başlar. Tarih, yer, süre ve konuyu yazın; sabit fiyatı önceden bildiririz.'],
      ['Çeviri masrafını Jobcenter öder mi?', 'Bazı durumlarda, örneğin işe başlamak için gerekiyorsa, Jobcenter masrafı üstlenebilir; otomatik bir hak değildir. Sipariş vermeden önce sorun ve yazılı teklifimizi gösterin.'],
    ],
  },

  '/tr/subeler/stuttgart': {
    sections: [
      ['Stuttgart’ta konsolosluk için mi, Alman makamı için mi?', 'Siparişten önce çevirinin nerede kullanılacağını netleştirin, çünkü kurallar farklıdır:\n• Alman makamları (Standesamt, Ausländerbehörde, mahkeme): genellikle Almanya’da yetkilendirilmiş bir tercümanın çevirisi gerekir. Stuttgart Belediyesi de nikâh başvurusunda bunu ister.\n• Türkiye Cumhuriyeti Stuttgart Başkonsolosluğu: konsolosluk kendi yeminli tercüman listesini yayımlar. Hangi çevirileri kabul ettiğini randevudan önce konsolosluğa sorun.\n• Türkiye’deki bir kurum: çevirinin Almanya’da mı, Türkiye’de mi yapılması gerektiğini o kuruma danışın.\n\nEmin değilseniz belgeyi ve kurumun yazısını bize gönderin; siparişten önce neyin gerektiğini birlikte netleştirelim.', [MARRIAGE]],
      ['Baden-Württemberg’de apostil nereden alınır?', 'Stuttgart’ta düzenlenmiş ve yurt dışında kullanılacak belgelerde:\n• Landgericht Stuttgart: kendi bölgesindeki mahkeme ve noter belgeleri\n• Regierungspräsidium Stuttgart: Standesamt ve belediye gibi idari makamların belgeleri\n\nSüre ve ücret için kurumun sayfasına bakın ve birkaç hafta önceden başvurun. Apostil belgenin aslına konur; çeviriyi ondan sonra yaptırın ki apostil de çevrilsin.', [APOSTILLE]],
      ['Yeminli tercüman kimdir, noter onayı gerekir mi?', 'Yeminli tercüman, bir Alman mahkemesi veya adalet idaresi tarafından yetkilendirilmiş kişidir. Çeviriyi kendi mührü ve imzasıyla onaylar; Türkiye’deki gibi ayrıca noter onayı genellikle gerekmez. Yetki tercümanın kendisine aittir, büroya değil. Mühürdeki adı justiz-dolmetscher.de adresindeki resmî listede arayabilirsiniz.', [NOTARY]],
      ['Meslek, ustalık ve denklik belgeleri', 'Stuttgart bölgesinde otomotiv, makine ve sağlık alanında çalışmak isteyenler için diploma, transkript, kalfalık ve ustalık belgesi, SGK hizmet dökümü ve iş referansları çeviriyoruz. Denklik başvurusunda kurumun belge listesi belirleyicidir; listeyi gönderirseniz yalnızca istenen belgeleri çeviririz. Düşük gelirli başvuru sahipleri için bazı destekler vardır; bunlara genellikle masraf oluşmadan önce başvurmak gerekir.', [RECOGNITION, WHO_PAYS]],
    ],
    faqs: [
      ['Konsolosluk çeviri yapıyor mu?', 'Bunu doğrudan konsolosluğa sorun. Stuttgart Başkonsolosluğu yeminli tercümanların bir listesini yayımlar; işlemler randevu ile yapılır.'],
      ['Türk ehliyetimi Stuttgart’ta değiştirirken çeviri gerekir mi?', 'Stuttgart Führerscheinstelle, AB dışı ehliyetler için ehliyetin çevirisini ister. Hangi çevirinin kabul edildiğini ve sınav gerekip gerekmediğini Führerscheinstelle bildirir.'],
      ['Stuttgart’ta sözlü tercüman saatlik ne kadar?', 'Saatlik 85 €’dan başlar. Kısa görüşmeler için telefon veya görüntülü tercüme de mümkündür; sabit fiyatı önceden alırsınız.'],
      ['Yazım hatası fark edersem ne yapmalıyım?', 'Bize hemen yazın. En iyisi, siparişle birlikte pasaportunuzun fotoğrafını da göndermenizdir; böylece isimler baştan doğru yazılır.'],
    ],
  },

  '/ar/locations/berlin': {
    sections: [
      ['أي دائرة في برلين تطلب أي ترجمة؟', '• دائرة الهجرة في برلين (LEA): شهادات الميلاد والزواج والطلاق وبيان القيد العائلي للإقامة ولمّ الشمل والتجنّس\n• السجل المدني (Standesamt): وثائق الزواج في الحي الذي تسكنون فيه، ووثائق تسجيل المولود في الحي الذي وُلد فيه\n• دائرة رخص القيادة (LABO): تطلب برلين ترجمة كل رخصة غير صادرة بالألمانية أو الإنجليزية\n• المحاكم وكتّاب العدل: الأحكام والوكالات ووثائق الميراث\n• الجامعات وجهات معادلة الشهادات: الشهادة مع كشف العلامات كاملاً\n\nالجهة نفسها هي التي تقرر ما هو مطلوب. أرسلوا لنا القائمة أو الرسالة التي وصلتكم، فنحسب السعر للصفحات المطلوبة فقط.', [REUNIFICATION, LICENCE, CITIZENSHIP]],
      ['كيف أعرف أن المترجم محلف؟', 'المترجم المحلف في ألمانيا شخص خوّلته محكمة أو إدارة قضائية ألمانية. تجدون في نهاية الترجمة إقراراً بصحتها واكتمالها، مع ختم المترجم وتوقيعه. وتختلف التسمية من ولاية إلى أخرى (ermächtigt أو beeidigt أو öffentlich bestellt)، لكن المعنى واحد. ويمكنكم البحث عن اسم المترجم في قاعدة البيانات الرسمية للقضاء الألماني justiz-dolmetscher.de. أما ختم الكاتب العدل فليس بديلاً عن الترجمة المحلفة.', [NOTARY]],
      ['التصديق أولاً أم الترجمة أولاً؟', 'القاعدة العامة: يُصدَّق الأصل أولاً، ثم تُترجم الوثيقة مع جميع أختام التصديق. بعض الدول العربية تستخدم الأبوستيل، وبعضها يحتاج إلى تصديق عبر السفارة الألمانية، وقد تختلف القواعد من بلد إلى آخر. لذلك اسألوا الدائرة قبل البدء إن كانت تشترط التصديق.\n\nوإذا كنتم تحتاجون وثيقة صادرة في برلين للاستخدام في الخارج:\n• وثائق السجل المدني والدوائر الإدارية: LABO\n• وثائق كتّاب العدل: Landgericht Berlin II في Littenstraße\n• الأحكام القضائية: المحكمة التي أصدرت الحكم', [APOSTILLE, ARABIC_BIRTH]],
      ['كتابة الأسماء بالحروف اللاتينية', 'قد يُكتب الاسم العربي الواحد بعدة طرق لاتينية، مثل Mohammed وMuhammad. واختلاف الكتابة بين جواز السفر وشهادة الميلاد والإقامة من أكثر الأسباب شيوعاً للأسئلة عند الدوائر. أرسلوا لنا صورة جواز السفر أو الإقامة مع الوثيقة، لنكتب الأسماء بالطريقة نفسها في كل الترجمات.'],
      ['من نويكولن وفيدينغ إلى شبانداو', 'نترجم لعملاء من جميع أحياء برلين، مثل نويكولن وكرويتسبرغ وفيدينغ وموابيت وشبانداو. مكتبنا نفسه في حي تيرغارتن. ومن لا يريد التنقل يرسل صورة واضحة للوثيقة ويستلم الترجمة بصيغة PDF والأصل المختوم بالبريد.'],
    ],
    faqs: [
      ['ما الذي يحدد سعر الترجمة؟', 'عدد الصفحات وطول النص ووضوح الخط وسرعة التسليم. إذا كانت لديكم عدة وثائق فأرسلوها معاً لتحصلوا على سعر إجمالي واحد.'],
      ['هل تُقبل ترجمة أُنجزت في بلدي؟', 'غالباً تطلب الدوائر الألمانية ترجمة من مترجم مخوَّل في ألمانيا. اسألوا الدائرة قبل أن تدفعوا ثمن ترجمة في الخارج.'],
      ['هل أحتاج إلى إرسال الوثيقة الأصلية؟', 'لا، تكفي عادةً صورة واضحة أو نسخة ممسوحة ضوئياً تظهر فيها كل الأطراف والأختام والوجه الخلفي.'],
      ['هل يدفع الجوب سنتر تكاليف الترجمة؟', 'في بعض الحالات، مثلاً إذا كانت الترجمة ضرورية لبدء عمل، لكنه ليس حقاً تلقائياً. قدّموا عرض السعر المكتوب واحصلوا على الموافقة قبل أن تطلبوا الترجمة.'],
    ],
  },

  '/ar/locations/stuttgart': {
    sections: [
      ['الزواج وتسجيل المواليد في شتوتغارت', 'تشترط مدينة شتوتغارت عند طلب عقد الزواج أن تكون الوثائق الأجنبية مترجمة إلى الألمانية على يد مترجم محلف داخل ألمانيا، وأن تُقدَّم الأصول كاملة. وتنصح المدينة بالتواصل المبكر مع السجل المدني إذا كان أحد الزوجين لا يحمل الجنسية الألمانية، لأنكم تحصلون هناك على قائمة تناسب حالتكم.\n\nالوثائق التي تصلنا غالباً لهذا الغرض:\n• شهادة الميلاد وبيان القيد الفردي أو العائلي\n• شهادة العزوبية\n• حكم الطلاق أو شهادة وفاة الزوج السابق\n• وثيقة الزواج عند تسجيل مولود', [MARRIAGE, ARABIC_BIRTH]],
      ['تبديل رخصة القيادة: ما الذي تطلبه شتوتغارت؟', 'يطلب مكتب رخص القيادة (Führerscheinstelle) للرخص الصادرة خارج الاتحاد الأوروبي الرخصة الأصلية مع ترجمتها، إضافة إلى الهوية وإثبات التسجيل وصورة بيومترية. المكتب هو الذي يقرر أي ترجمة يقبلها، وهل تحتاجون إلى اختبار نظري وعملي. اسألوا مبكراً، لأن القيادة بالرخصة الأجنبية محددة المدة بعد الانتقال إلى ألمانيا.', [LICENCE]],
      ['ما الفرق بين الترجمة المحلفة وختم الكاتب العدل؟', 'في عدد من البلدان العربية يمرّ توثيق الترجمة عبر مكتب رسمي أو كاتب عدل. في ألمانيا يكفي عادةً ختم المترجم المخوَّل وتوقيعه، ولا حاجة إلى كاتب عدل إضافي. والتخويل يخص المترجم نفسه لا المكتب، ويمكن التحقق منه بالاسم في القاعدة الرسمية justiz-dolmetscher.de.', [NOTARY]],
      ['وثائق من شتوتغارت للاستخدام في الخارج', 'إذا كانت الجهة في الخارج تطلب تصديقاً على وثيقة ألمانية، فالجهة المختصة في المنطقة هي:\n• Landgericht Stuttgart لوثائق المحاكم وكتّاب العدل في دائرته\n• Regierungspräsidium Stuttgart لوثائق السجل المدني والإدارات\n\nخذوا التصديق على الأصل أولاً، ثم أرسلوا لنا الوثيقة كاملة لنترجم التصديق معها إلى العربية.', [APOSTILLE]],
    ],
    faqs: [
      ['كم سعر ساعة المترجم الفوري في شتوتغارت؟', 'ابتداءً من 85 يورو للساعة. وللمحادثات القصيرة يمكن الاتفاق على ترجمة عبر الهاتف أو الفيديو، ويصلكم السعر الثابت مسبقاً.'],
      ['هل تترجمون شهادات الأطباء والمهندسين للمعادلة؟', 'نعم، الشهادة وكشف العلامات وشهادات الخبرة. أرسلوا قائمة جهة المعادلة معها حتى لا تُترجم وثائق غير مطلوبة.'],
      ['أسكن خارج شتوتغارت، هل يمكنني الطلب؟', 'نعم. نخدم عملاء من روتلينغن وتوبنغن وهايلبرون وغوبينغن وكل المنطقة عبر الإنترنت، وتصل الترجمة الأصلية بالبريد.'],
    ],
  },

  '/ru/filialy/berlin': {
    sections: [
      ['Какое ведомство в Берлине требует какой перевод', '• Landesamt für Einwanderung (LEA): свидетельства о рождении, браке и разводе для вида на жительство, воссоединения семьи и гражданства\n• Standesamt: документы для брака – в районе, где вы живёте, для регистрации ребёнка – в районе, где он родился\n• Fahrerlaubnisbehörde (LABO): перевод водительского удостоверения, если оно выдано не на немецком и не на английском языке\n• суды и нотариусы: решения, доверенности, документы о наследстве\n• вузы и органы признания: диплом вместе с приложением и оценками\n\nСписок документов определяет само ведомство. Пришлите нам его письмо или памятку – мы посчитаем только то, что действительно нужно перевести.', [REUNIFICATION, LICENCE, CITIZENSHIP]],
      ['Присяжный или нотариальный перевод: в чём разница', 'В России, Казахстане и ряде других стран перевод делает переводчик, а нотариус заверяет его подпись. В Германии всё иначе: перевод заверяет сам присяжный переводчик, которого уполномочил немецкий суд. Он подтверждает полноту и правильность, ставит печать и подпись. Поэтому нотариальный перевод, сделанный на родине, немецкие ведомства часто не принимают. Прежде чем платить за него, уточните требования в ведомстве.', [NOTARY]],
      ['Как проверить присяжного переводчика', 'Посмотрите на заверительную надпись в конце перевода: там указаны имя переводчика и печать. По имени его можно найти в официальной базе органов юстиции justiz-dolmetscher.de. В разных землях используются слова «ermächtigt», «beeidigt» или «öffentlich bestellt» – речь об одном и том же допуске. Полномочия получает человек, а не бюро.'],
      ['Апостиль: до перевода или после', 'Как правило, сначала апостиль ставят на оригинал в стране, где выдан документ, а затем переводят документ вместе с апостилем. Для берлинских документов, которые нужны за границей, действует такое разделение:\n• документы Standesamt и других ведомств – LABO\n• нотариальные документы – Landgericht Berlin II на Littenstraße\n• судебные решения – суд, который их вынес\n\nНужен ли апостиль именно вам, решает принимающая сторона.', [APOSTILLE]],
      ['Для всех районов Берлина', 'К нам обращаются клиенты из Марцана, Лихтенберга, Шарлоттенбурга, Шпандау, Панкова и других районов, а также из Потсдама. Офис находится в Тиргартене; чтобы заказать перевод, приезжать не нужно – достаточно чёткого фото всех страниц.'],
    ],
    faqs: [
      ['Сколько стоит час устного переводчика в Берлине?', 'От 85 € в час. Сообщите дату, место, язык и повод – фиксированную цену вы узнаете заранее.'],
      ['От чего зависит цена письменного перевода?', 'От числа страниц, объёма текста, рукописных записей и срочности. Несколько документов лучше прислать вместе: вы сразу получите общую сумму.'],
      ['Как вы пишете имена?', 'Так, как в загранпаспорте или виде на жительство. Пришлите его фото вместе с документом, чтобы написание совпадало во всех переводах. Если Standesamt требует транслитерацию по норме ISO 9, мы пишем имена по ней.'],
      ['Может ли Jobcenter оплатить перевод?', 'В отдельных случаях, например если перевод нужен для выхода на работу. Автоматического права нет: покажите наше письменное предложение и закажите перевод только после согласия.'],
    ],
  },

  '/ru/filialy/stuttgart': {
    sections: [
      ['Что требуют ведомства Штутгарта', '• Standesamt: при подаче заявления на брак иностранные документы нужны с переводом присяжного переводчика, допущенного в Германии, и в оригинале\n• Führerscheinstelle: водительское удостоверение не из ЕС подают вместе с переводом; какой перевод подходит и нужны ли экзамены, решает ведомство\n• Ausländerbehörde: документы о семейном положении, образовании и отсутствии судимости\n• суд и нотариус: доверенности, решения, документы о наследстве\n\nЕсли один из супругов не гражданин Германии, город советует обратиться в Standesamt заранее: там выдадут список именно для вашей ситуации.', [MARRIAGE, LICENCE]],
      ['Что значит «присяжный переводчик» в Германии', 'Это переводчик, которого допустил немецкий суд или орган юстиции. Его печать и подпись делают перевод заверенным (beglaubigte Übersetzung), дополнительный нотариус обычно не нужен. Допуск действует не только в Баден-Вюртемберге: такие переводы, как правило, используют по всей Германии. Имя с печати можно проверить на сайте justiz-dolmetscher.de.', [NOTARY]],
      ['Трудовая книжка и пенсия: как подготовить документы', '• сфотографируйте все заполненные страницы, включая обложку и вкладыши\n• приложите справки о стаже и зарплате и другие документы, которые запрашивает пенсионный фонд\n• пришлите письмо Deutsche Rentenversicherung: из него видно, нужен полный перевод или выдержки\n• проверьте, чтобы были видны печати и даты\n\nЧем чётче фото, тем точнее можно перевести старые записи от руки.'],
      ['Апостиль в Штутгарте', 'Для немецких документов, которые нужны за рубежом:\n• Landgericht Stuttgart – документы судов и нотариусов своего округа\n• Regierungspräsidium Stuttgart – документы Standesamt и других административных органов\n\nЗаложите на это несколько недель. Сначала апостиль на оригинал, потом перевод – тогда апостиль будет переведён вместе с документом.', [APOSTILLE]],
    ],
    faqs: [
      ['Чем обычный перевод отличается от присяжного?', 'Обычный перевод подходит для понимания текста, например для переписки. Для ведомства, суда или вуза, как правило, нужен заверенный перевод с печатью присяжного переводчика.'],
      ['Примут ли перевод, сделанный в России или Казахстане?', 'Часто нет: например, Standesamt Штутгарта требует переводчика, допущенного в Германии. Уточните это до заказа.'],
      ['Пишете ли вы имена по норме ISO 9?', 'Да, если этого требует ведомство, например Standesamt. Написание может отличаться от загранпаспорта: Щербаков – Shcherbakov в паспорте и Ŝerbakov по ISO 9. Пришлите фото паспорта и письмо ведомства.'],
      ['Сколько стоит устный переводчик?', 'От 85 € в час; для коротких разговоров возможен перевод по телефону или видео. Цену сообщаем заранее.'],
    ],
  },

  '/uk/filiji/berlin': {
    sections: [
      ['Яке відомство в Берліні вимагає який переклад', '• Landesamt für Einwanderung (LEA): свідоцтва про народження, шлюб і розлучення для посвідки на проживання та громадянства\n• Standesamt: документи для шлюбу – у районі, де ви живете, для реєстрації дитини – у районі, де вона народилася\n• Fahrerlaubnisbehörde (LABO): переклад посвідчення водія, якщо воно видане не німецькою й не англійською\n• Jobcenter і роботодавець: дипломи, трудова книжка, довідки\n• органи визнання та університети: диплом разом із додатком\n\nПерелік документів визначає саме відомство. Надішліть нам його лист або пам’ятку – порахуємо лише те, що справді потрібно перекласти.', [LICENCE, RECOGNITION, MARRIAGE]],
      ['Присяжний чи нотаріальний переклад', 'В Україні звичним є переклад, на якому нотаріус засвідчує підпис перекладача. У Німеччині переклад завіряє сам присяжний перекладач, уповноважений німецьким судом: він підтверджує повноту й правильність печаткою та підписом. Тому нотаріальний переклад з України німецькі відомства часто не приймають. Запитайте у відомстві, перш ніж платити за такий переклад.', [NOTARY]],
      ['Де знайти й перевірити присяжного перекладача', 'Уповноважених перекладачів можна шукати в офіційній базі органів юстиції justiz-dolmetscher.de – за мовою, містом або прізвищем. У базі вказані люди, а не бюро. Коли отримаєте переклад, подивіться на засвідчувальний напис наприкінці: там мають бути ім’я, печатка й підпис перекладача.'],
      ['Апостиль і документи з України', 'Якщо відомство просить апостиль, його ставлять на оригінал у країні, де видано документ. Після цього перекладають документ разом з апостилем. Чи потрібен він у вашому випадку, вирішує відомство, тож спершу запитайте.\n\nДля берлінських документів, потрібних за кордоном, звертайтеся до LABO (документи Standesamt та інших установ), Landgericht Berlin II на Littenstraße (нотаріальні документи) або до суду, який ухвалив рішення.', [APOSTILLE]],
      ['Хто може оплатити переклад', 'Якщо переклад потрібен для роботи чи визнання диплома, витрати інколи покриває Jobcenter або програма підтримки. Автоматичного права немає, а заяву зазвичай подають до замовлення. Ми підготуємо письмову пропозицію з фіксованою ціною, яку можна показати в Jobcenter; замовляйте переклад після згоди.', [WHO_PAYS]],
    ],
    faqs: [
      ['Від чого залежить ціна?', 'Від кількості сторінок, обсягу тексту, рукописних записів і терміновості. Надішліть усі документи разом – одразу отримаєте загальну суму.'],
      ['Чи потрібно обмінювати українське посвідчення водія?', 'Для людей із тимчасовим захистом можуть діяти особливі правила. Запитайте у Fahrerlaubnisbehörde, чи потрібні обмін і переклад, перш ніж замовляти.'],
      ['Чи можна замовити, якщо я живу не в центрі?', 'Так. Клієнти з Марцана, Ліхтенберга, Шпандау, Панкова чи Потсдама надсилають фото документів і отримують переклад поштою.'],
      ['Скільки коштує година усного перекладача?', 'Від 85 € за годину; фіксовану ціну ви знаєте заздалегідь.'],
    ],
  },

  '/uk/filiji/stuttgart': {
    sections: [
      ['Вимоги відомств Штутгарта', '• Standesamt: для заяви про шлюб місто вимагає переклад від перекладача, який склав присягу в Німеччині, та оригінали документів\n• Führerscheinstelle: посвідчення водія з країн поза ЄС подають разом із перекладом; який переклад підходить, вирішує відомство\n• Ausländerbehörde: свідоцтва для посвідки на проживання та приїзду родини\n• Jobcenter, школа, дитсадок: дипломи, свідоцтва, довідки про щеплення\n\nЯкщо один із наречених не має німецького громадянства, радимо звернутися до Standesamt завчасно: там дадуть перелік саме для вашої ситуації.', [MARRIAGE, LICENCE]],
      ['Що значить «присяжний перекладач»', 'Це перекладач, якого уповноважив німецький суд або орган юстиції. Його печатка й підпис роблять переклад завіреним (beglaubigte Übersetzung). Окремий нотаріус зазвичай не потрібен. Прізвище з печатки можна перевірити в базі justiz-dolmetscher.de. Такі переклади, як правило, використовують у всіх федеральних землях, тож після переїзду робити новий здебільшого не доведеться.', [NOTARY]],
      ['Визнання диплома: що надіслати на переклад', '• диплом і повний додаток з оцінками та годинами\n• атестат, якщо його просить орган визнання\n• трудову книжку або довідки з місця роботи\n• свідоцтво про зміну прізвища, якщо в дипломі інше прізвище\n• лист або перелік від органу визнання\n\nЗа переліком ми бачимо, що перекладати обов’язково, а що ні. Для людей із невеликим доходом є програми підтримки; звертатися по них зазвичай потрібно до замовлення перекладу.', [RECOGNITION, WHO_PAYS]],
      ['Апостиль у Штутгарті', 'Для німецьких документів, які потрібні в іншій країні, відповідають:\n• Landgericht Stuttgart – документи судів і нотаріусів свого округу\n• Regierungspräsidium Stuttgart – документи Standesamt та інших адміністративних органів\n\nСпочатку апостиль на оригінал, потім переклад. Плануйте на це кілька тижнів.', [APOSTILLE]],
    ],
    faqs: [
      ['Чи приймуть переклад, зроблений в Україні?', 'Часто ні: Standesamt Штутгарта, наприклад, вимагає перекладача, який склав присягу в Німеччині. Уточніть це до замовлення.'],
      ['Чи перекладаєте ви документи, видані російською?', 'Так, старі українські документи російською мовою ми також перекладаємо із завіренням.'],
      ['Скільки коштує присяжний переклад?', 'Від 39 € за стандартний документ. На ціну впливають обсяг, рукописний текст і терміновість; точну суму назвемо за фото документа.'],
      ['Чи можна замовити з Ройтлінгена, Тюбінгена або Гайльбронна?', 'Так, повністю онлайн. PDF прийде електронною поштою, оригінал – звичайною.'],
    ],
  },
};
