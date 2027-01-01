(()=>{const L=['fa','en','ar','tr'];
// [selector, fa, en, ar, tr] ; "~" separates the items when a selector matches several elements
const T=[
['title','CineGift | هدیه‌ای به رنگ احساس','CineGift | A gift in the color of feeling','CineGift | هدية بلون الإحساس','CineGift | Duygu renginde bir hediye'],
['nav a[href="#how"]','چطور کار می‌کند؟','How it works','كيف يعمل؟','Nasıl çalışır?'],
['nav a[href="#create"]','ساخت هدیه','Create a gift','اصنع هدية','Hediye oluştur'],
['#libraryToggle','کتابخانه احساسات','Feelings library','مكتبة المشاعر','Duygu kütüphanesi'],
['.hero .eyebrow','<i></i> هر احساس یک صحنه دارد','<i></i> Every feeling has a scene','<i></i> لكل إحساس مشهد','<i></i> Her duygunun bir sahnesi var'],
['.hero h1','یک احساس را<br><em>به یک فیلم</em> تبدیل کن.','Turn a feeling<br><em>into a film.</em>','حوّل إحساسك<br><em>إلى فيلم.</em>','Bir duyguyu<br><em>filme dönüştür.</em>'],
['.hero-copy>p','چند کلمه از احساست بنویس تا صحنه‌ای سینمایی با نام عزیزت بسازیم.','Write a few words and we make a cinematic scene with their name.','اكتب بضع كلمات لنصنع مشهداً سينمائياً باسم من تحب.','Birkaç kelime yaz, sevdiğinin adıyla sinematik bir sahne yapalım.'],
['.hero-actions .primary-btn','ساخت هدیه من','Create my gift','اصنع هديتي','Hediyemi oluştur'],
['.quiet-link','داستانش چیه؟','What is this?','ما القصة؟','Hikâyesi ne?'],
['.hero-proof>span','برای هر حس، یک قاب متفاوت','A different frame for every feeling','لكل شعور إطار مختلف','Her duyguya ayrı bir kare'],
['.poster span','جلد ۱~داستان تو','Vol. 01~Your story','العدد ١~قصتك','Sayı 01~Senin hikâyen'],
['.poster b','حس','The<br>feeling','الإحساس','Duygu'],['#heroName','نامی که<br>می‌ماند','A name<br>to remember','اسم<br>لا يُنسى','Unutulmaz<br>bir isim'],
['.poster small','لحظه‌ای ماندگار~ساخته از احساس','A moment to keep~Made of feeling','لحظة تبقى~مصنوعة من الإحساس','Saklanacak bir an~Duygudan yapıldı'],
['.floating-note','یک هدیه، فقط برای او ♡','A gift, only for them ♡','هدية له وحده ♡','Sadece ona bir hediye ♡'],
['.hero-scroll','پایین‌تر ↓','Scroll to feel ↓','مرر للأسفل ↓','Aşağı kaydır ↓'],
['.ticker div','عشق ✦ خاطره ✦ امید ✦ شادی ✦ قدردانی ✦~عشق ✦ خاطره ✦ امید ✦ شادی ✦ قدردانی ✦','LOVE ✦ NOSTALGIA ✦ HOPE ✦ JOY ✦ GRATITUDE ✦~LOVE ✦ NOSTALGIA ✦ HOPE ✦ JOY ✦ GRATITUDE ✦','حب ✦ حنين ✦ أمل ✦ فرح ✦ امتنان ✦~حب ✦ حنين ✦ أمل ✦ فرح ✦ امتنان ✦','AŞK ✦ ÖZLEM ✦ UMUT ✦ NEŞE ✦ MİNNET ✦~AŞK ✦ ÖZLEM ✦ UMUT ✦ NEŞE ✦ MİNNET ✦'],
['.create-section .eyebrow','۰۱ / استودیوی هدیه','01 / Gift studio','٠١ / استوديو الهدايا','01 / Hediye stüdyosu'],
['.create-section h2','از احساست <em>شروع کن.</em>','Start with <em>a feeling.</em>','ابدأ من <em>إحساسك.</em>','<em>Duygunla</em> başla.'],
['.create-section .section-heading p','همان چیزی را بنویس که واقعاً حس می‌کنی.','Just write what you really feel.','اكتب ما تشعر به حقاً.','Gerçekten hissettiğini yaz.'],
['.step-label b','برای چه کسی؟~چه حسی داری؟~امضای تو~پس‌زمینه','For whom?~How do you feel?~Your signature~Background','لمن؟~بماذا تشعر؟~توقيعك~الخلفية','Kime?~Ne hissediyorsun?~İmzan~Arka plan'],
['label[for=recipient]','اسم گیرنده','Recipient name','اسم المستلم','Alıcının adı'],['label[for=feelingText]','با چند کلمه توصیفش کن','Describe it in a few words','صفه ببضع كلمات','Birkaç kelimeyle anlat'],
['label[for=sender]','از طرفِ (اختیاری)','From (optional)','من (اختياري)','Kimden (isteğe bağlı)'],['label[for=font]','فونت اسم','Name font','خط الاسم','İsim yazı tipi'],
['.style-option b','فیلم~عکس~طلایی~رویایی~نوستالژیک','Film~Photo~Gold~Dreamy~Retro','فيلم~صورة~ذهبي~حالم~كلاسيكي','Film~Fotoğraf~Altın~Rüya~Nostaljik'],
['.style-option small','ویدیوی سینمایی~عکس همان حس~تصویر ساده~تصویر ساده~تصویر ساده','Cinematic video~Photo of the mood~Simple image~Simple image~Simple image','فيديو سينمائي~صورة الإحساس~صورة بسيطة~صورة بسيطة~صورة بسيطة','Sinematik video~Duygunun fotoğrafı~Sade görsel~Sade görsel~Sade görsel'],
['.submit-btn','ساخت هدیه من ✦','Make my gift ✦','أنشئ هديتي ✦','Hediyemi hazırla ✦'],
['.privacy-note','متن هدیه داخل خود لینک قرار می‌گیرد.','Your text is stored inside the link itself.','يُحفظ النص داخل الرابط نفسه.','Metnin bağlantının içinde saklanır.'],
['.preview-top span:first-child','پیش‌نمایش','Preview','معاينة','Önizleme'],['.live-dot','● زنده','● Live','● مباشر','● Canlı'],
['.preview-caption span:first-child','قاب هدیه تو','Your gift frame','إطار هديتك','Hediye karen'],['.preview-kicker','فیلمی کوتاه برای','A little film for','فيلم قصير إلى','Kısa bir film:'],
['#matchPlaceholder p','بعد از ساخت، لینک و QR اینجا نمایش داده می‌شود.','Your link and QR code appear here.','يظهر هنا الرابط ورمز QR.','Bağlantı ve QR kod burada görünür.'],
['.how-section .eyebrow','۰۲ / جادوی ساده','02 / Simple magic','٠٢ / سحر بسيط','02 / Basit sihir'],
['.how-section h2','سه قدم تا یک <em>خاطره.</em>','Three steps to a <em>memory.</em>','ثلاث خطوات نحو <em>ذكرى.</em>','Bir <em>anıya</em> üç adım.'],
['.how-grid h3','احساست را بنویس~صحنه را انتخاب کن~هدیه را بفرست','Write your feeling~Pick a scene~Send the gift','اكتب إحساسك~اختر المشهد~أرسل الهدية','Duygunu yaz~Sahneni seç~Hediyeyi gönder'],
['.how-grid p','اسم و چند کلمه وارد کن.~فیلم پیشنهادی را ببین یا عوضش کن.~لینک را بفرست یا QR را چاپ کن.','Enter a name and a few words.~Keep the suggested film or change it.~Share the link or print the QR.','أدخل الاسم وبضع كلمات.~اقبل الفيلم المقترح أو غيّره.~شارك الرابط أو اطبع الرمز.','Bir isim ve birkaç kelime gir.~Önerilen filmi kullan veya değiştir.~Bağlantıyı paylaş ya da QR yazdır.'],
['.quote-section p','بعضی حرف‌ها را باید <em>تماشا کرد.</em>','Some words are meant to be <em>watched.</em>','بعض الكلمات خُلقت <em>لتُشاهَد.</em>','Bazı sözler <em>izlenmeli.</em>'],
['.quote-section small','ایده CineGift','The CineGift idea','فكرة CineGift','CineGift fikri'],
['footer>span','ساخته‌شده با احساس','Made with feeling, not just code.','صُنع بإحساس','Duyguyla yapıldı'],['footer>a:last-child','یک هدیه بساز ↑','Make a gift ↑','اصنع هدية ↑','Hediye yap ↑'],
['#openBtn','هدیه را باز کن ✦','Open the gift ✦','افتح الهدية ✦','Hediyeyi aç ✦'],['#replayBtn','↻ تماشای دوباره','↻ Watch again','↻ شاهد مجدداً','↻ Tekrar izle'],['#shareBtn','اشتراک‌گذاری ↗','Share ↗','مشاركة ↗','Paylaş ↗'],
['.dialog-head .eyebrow','کتابخانه','Library','المكتبة','Kütüphane'],['.dialog-head h2','کتابخانه <em>احساسات</em>','Feelings <em>library</em>','مكتبة <em>المشاعر</em>','Duygu <em>kütüphanesi</em>'],
['#libraryDialog>p','یک فیلم انتخاب کن.','Choose a film.','اختر فيلماً.','Bir film seç.']];
T.push(['.sig-label','امضایت را اینجا بکش','Draw your signature','ارسم توقيعك','İmzanı çiz'],['#sigClear','پاک کردن','Clear','مسح','Temizle']);
const P={recipient:['مثلاً: سارا','e.g. Sara','مثلاً: سارة','örn. Elif'],feelingText:['دلم برای خنده‌هایمان تنگ شده...','I miss the way we laughed...','اشتقت لضحكاتنا...','Gülüşlerimizi özledim...'],sender:['با عشق، ...','With love, ...','مع حبي، ...','Sevgiyle, ...']};
const W={name:['اسم عزیزت','Their name','اسم من تحب','Sevdiğinin adı'],msg:['هر احساسی شایسته یک قاب ماندگار است.','Every feeling deserves a frame.','كل شعور يستحق إطاراً.','Her duygu bir kareyi hak eder.'],from:['از طرف ','From ','من ','Gönderen: '],foryou:['برای تو','For you','إليك','Senin için'],ready:['هدیه‌ات آماده است ✦','Your gift is ready ✦','هديتك جاهزة ✦','Hediyen hazır ✦'],copy:['کپی لینک','Copy link','انسخ الرابط','Bağlantıyı kopyala'],see:['تماشا','Watch','شاهد','İzle'],copied:['لینک کپی شد.','Link copied.','تم نسخ الرابط.','Bağlantı kopyalandı.'],need:['اسم و متن را وارد کن.','Enter a name and a message.','أدخل الاسم والرسالة.','İsim ve mesaj gir.']};
const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
const I={lang:L.includes(get('lang'))?get('lang'):'fa',t:k=>W[k][L.indexOf(I.lang)],
apply(l,save){I.lang=L.includes(l)?l:'fa';if(save)try{localStorage.setItem('lang',I.lang)}catch{}const i=L.indexOf(I.lang),d=document.documentElement;d.lang=I.lang;d.dir=i%2?'ltr':'rtl';
for(const [s,...v] of T){const parts=v[i].split('~');document.querySelectorAll(s).forEach((e,n)=>e.innerHTML=parts[n%parts.length])}
for(const id in P)document.getElementById(id).placeholder=P[id][i]}};
window.I18N=I})();
