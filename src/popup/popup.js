/**
 * Nafath Quick Login: toolbar popup logic.
 */

const WORDS = {
  ar: {
    title: 'مسجّل نفاذ السريع',
    purpose: 'النفاذ الوطني الموحد',
    idLabel: 'رقم الهوية الوطنية أو الإقامة',
    placeholder: 'عشرة أرقام',
    show: 'إظهار',
    hide: 'إخفاء',
    save: 'حفظ الرقم',
    clear: 'مسح',
    auto: 'الدخول التلقائي',
    autoHint: 'يعبئ الرقم ويضغط زر الدخول ثم زر الانتقال',
    how: 'كيف يعمل',
    step1: 'يعبئ رقم هويتك في صفحة نفاذ ويضغط تسجيل الدخول',
    step2: 'تؤكد الطلب من تطبيق نفاذ في جوالك',
    step3: 'يضغط زر الانتقال بعد التأكيد',
    privacy: 'يُحفظ الرقم في متصفحك على هذا الجهاز فقط.',
    stateReady: 'جاهز، وسيعمل في صفحة نفاذ',
    stateOff: 'الدخول التلقائي متوقف',
    stateEmpty: 'أدخل رقم هويتك للبدء',
    remaining: (n) => `باقي ${n} من الأرقام`,
    saved: 'تم حفظ الرقم',
    cleared: 'تم مسح الرقم',
    invalid: 'الرقم يجب أن يكون عشرة أرقام',
    confirmClear: 'مسح رقم الهوية المحفوظ؟',
  },
  en: {
    title: 'Nafath Quick Login',
    purpose: 'Saudi National Single Sign-On',
    idLabel: 'National ID or Iqama number',
    placeholder: 'Ten digits',
    show: 'Show',
    hide: 'Hide',
    save: 'Save number',
    clear: 'Clear',
    auto: 'Automatic sign-in',
    autoHint: 'Fills the number, presses Login, then Redirect',
    how: 'How it works',
    step1: 'Fills your ID on the Nafath page and presses Login',
    step2: 'You approve the request in the Nafath app',
    step3: 'Presses Redirect after you approve',
    privacy: 'The number is saved in your browser on this device only.',
    stateReady: 'Ready, it will run on the Nafath page',
    stateOff: 'Automatic sign-in is off',
    stateEmpty: 'Enter your ID number to start',
    remaining: (n) => `${n} digits to go`,
    saved: 'Number saved',
    cleared: 'Number cleared',
    invalid: 'The number must be ten digits',
    confirmClear: 'Clear the saved ID number?',
  },
  hi: {
    title: 'नफ़ाज़ क्विक लॉगिन',
    purpose: 'सऊदी राष्ट्रीय एकीकृत लॉगिन',
    idLabel: 'राष्ट्रीय ID या इकामा नंबर',
    placeholder: 'दस अंक',
    show: 'दिखाएँ',
    hide: 'छिपाएँ',
    save: 'नंबर सेव करें',
    clear: 'हटाएँ',
    auto: 'ऑटोमैटिक लॉगिन',
    autoHint: 'नंबर भरता है, फिर लॉगिन और रीडायरेक्ट बटन दबाता है',
    how: 'यह कैसे काम करता है',
    step1: 'नफ़ाज़ पेज पर आपकी ID भरता है और लॉगिन दबाता है',
    step2: 'आप नफ़ाज़ ऐप में अनुरोध मंज़ूर करते हैं',
    step3: 'मंज़ूरी के बाद रीडायरेक्ट बटन दबाता है',
    privacy: 'नंबर सिर्फ़ इसी डिवाइस पर आपके ब्राउज़र में सेव रहता है।',
    stateReady: 'तैयार है, नफ़ाज़ पेज पर चलेगा',
    stateOff: 'ऑटोमैटिक लॉगिन बंद है',
    stateEmpty: 'शुरू करने के लिए अपना ID नंबर डालें',
    remaining: (n) => `${n} अंक और चाहिए`,
    saved: 'नंबर सेव हो गया',
    cleared: 'नंबर हटा दिया गया',
    invalid: 'नंबर दस अंकों का होना चाहिए',
    confirmClear: 'सेव किया हुआ ID नंबर हटाएँ?',
  },
  bn: {
    title: 'নাফাজ কুইক লগইন',
    purpose: 'সৌদি জাতীয় একক লগইন',
    idLabel: 'জাতীয় আইডি বা ইকামা নম্বর',
    placeholder: 'দশ সংখ্যা',
    show: 'দেখান',
    hide: 'লুকান',
    save: 'নম্বর সেভ করুন',
    clear: 'মুছুন',
    auto: 'স্বয়ংক্রিয় লগইন',
    autoHint: 'নম্বর বসায়, তারপর লগইন ও রিডাইরেক্ট বোতাম চাপে',
    how: 'এটি কীভাবে কাজ করে',
    step1: 'নাফাজ পেজে আপনার আইডি বসায় এবং লগইন চাপে',
    step2: 'আপনি নাফাজ অ্যাপে অনুরোধ অনুমোদন করেন',
    step3: 'অনুমোদনের পর রিডাইরেক্ট বোতাম চাপে',
    privacy: 'নম্বরটি শুধু এই ডিভাইসে আপনার ব্রাউজারে সেভ থাকে।',
    stateReady: 'প্রস্তুত, নাফাজ পেজে চলবে',
    stateOff: 'স্বয়ংক্রিয় লগইন বন্ধ',
    stateEmpty: 'শুরু করতে আপনার আইডি নম্বর দিন',
    remaining: (n) => `আরও ${n}টি সংখ্যা বাকি`,
    saved: 'নম্বর সেভ হয়েছে',
    cleared: 'নম্বর মুছে ফেলা হয়েছে',
    invalid: 'নম্বর দশ সংখ্যার হতে হবে',
    confirmClear: 'সেভ করা আইডি নম্বর মুছবেন?',
  },
  ur: {
    title: 'نفاذ کوئیک لاگ اِن',
    purpose: 'سعودی قومی سنگل سائن آن',
    idLabel: 'قومی آئی ڈی یا اقامہ نمبر',
    placeholder: 'دس ہندسے',
    show: 'دکھائیں',
    hide: 'چھپائیں',
    save: 'نمبر محفوظ کریں',
    clear: 'مٹائیں',
    auto: 'خودکار لاگ اِن',
    autoHint: 'نمبر بھرتا ہے، پھر لاگ اِن اور ری ڈائریکٹ بٹن دباتا ہے',
    how: 'یہ کیسے کام کرتا ہے',
    step1: 'نفاذ کے صفحے پر آپ کی آئی ڈی بھرتا ہے اور لاگ اِن دباتا ہے',
    step2: 'آپ نفاذ ایپ میں درخواست منظور کرتے ہیں',
    step3: 'منظوری کے بعد ری ڈائریکٹ بٹن دباتا ہے',
    privacy: 'نمبر صرف اسی ڈیوائس پر آپ کے براؤزر میں محفوظ رہتا ہے۔',
    stateReady: 'تیار ہے، نفاذ کے صفحے پر چلے گا',
    stateOff: 'خودکار لاگ اِن بند ہے',
    stateEmpty: 'شروع کرنے کے لیے اپنا آئی ڈی نمبر لکھیں',
    remaining: (n) => `${n} ہندسے باقی ہیں`,
    saved: 'نمبر محفوظ ہو گیا',
    cleared: 'نمبر مٹا دیا گیا',
    invalid: 'نمبر دس ہندسوں کا ہونا چاہیے',
    confirmClear: 'محفوظ کیا ہوا آئی ڈی نمبر مٹائیں؟',
  },
  es: {
    title: 'Nafath Inicio Rápido',
    purpose: 'Inicio de sesión nacional único de Arabia Saudí',
    idLabel: 'Número de identidad nacional o Iqama',
    placeholder: 'Diez dígitos',
    show: 'Mostrar',
    hide: 'Ocultar',
    save: 'Guardar número',
    clear: 'Borrar',
    auto: 'Inicio de sesión automático',
    autoHint: 'Escribe el número, pulsa Login y luego Redirect',
    how: 'Cómo funciona',
    step1: 'Escribe tu número en la página de Nafath y pulsa Login',
    step2: 'Apruebas la solicitud en la app Nafath',
    step3: 'Pulsa Redirect cuando la apruebas',
    privacy: 'El número se guarda solo en tu navegador, en este dispositivo.',
    stateReady: 'Listo, funcionará en la página de Nafath',
    stateOff: 'El inicio automático está desactivado',
    stateEmpty: 'Escribe tu número de identidad para empezar',
    remaining: (n) => `Faltan ${n} dígitos`,
    saved: 'Número guardado',
    cleared: 'Número borrado',
    invalid: 'El número debe tener diez dígitos',
    confirmClear: '¿Borrar el número de identidad guardado?',
  },
  pt: {
    title: 'Nafath Login Rápido',
    purpose: 'Login nacional único da Arábia Saudita',
    idLabel: 'Número da identidade nacional ou Iqama',
    placeholder: 'Dez dígitos',
    show: 'Mostrar',
    hide: 'Ocultar',
    save: 'Salvar número',
    clear: 'Apagar',
    auto: 'Login automático',
    autoHint: 'Preenche o número, clica em Login e depois em Redirect',
    how: 'Como funciona',
    step1: 'Preenche seu número na página do Nafath e clica em Login',
    step2: 'Você aprova o pedido no app Nafath',
    step3: 'Clica em Redirect depois da sua aprovação',
    privacy: 'O número fica salvo só no seu navegador, neste aparelho.',
    stateReady: 'Pronto, vai funcionar na página do Nafath',
    stateOff: 'O login automático está desligado',
    stateEmpty: 'Digite seu número de identidade para começar',
    remaining: (n) => `Faltam ${n} dígitos`,
    saved: 'Número salvo',
    cleared: 'Número apagado',
    invalid: 'O número deve ter dez dígitos',
    confirmClear: 'Apagar o número de identidade salvo?',
  },
  fr: {
    title: 'Nafath Connexion Rapide',
    purpose: 'Authentification nationale unique saoudienne',
    idLabel: 'Numéro d\'identité nationale ou d\'Iqama',
    placeholder: 'Dix chiffres',
    show: 'Afficher',
    hide: 'Masquer',
    save: 'Enregistrer le numéro',
    clear: 'Effacer',
    auto: 'Connexion automatique',
    autoHint: 'Saisit le numéro, appuie sur Login puis sur Redirect',
    how: 'Fonctionnement',
    step1: 'Saisit votre numéro sur la page Nafath et appuie sur Login',
    step2: 'Vous validez la demande dans l\'app Nafath',
    step3: 'Appuie sur Redirect après votre validation',
    privacy: 'Le numéro est enregistré uniquement dans votre navigateur, sur cet appareil.',
    stateReady: 'Prêt, il agira sur la page Nafath',
    stateOff: 'La connexion automatique est désactivée',
    stateEmpty: 'Saisissez votre numéro d\'identité pour commencer',
    remaining: (n) => `Encore ${n} chiffres`,
    saved: 'Numéro enregistré',
    cleared: 'Numéro effacé',
    invalid: 'Le numéro doit comporter dix chiffres',
    confirmClear: 'Effacer le numéro d\'identité enregistré ?',
  },
  de: {
    title: 'Nafath Schnell-Login',
    purpose: 'Saudi-arabische nationale Einmalanmeldung',
    idLabel: 'Nationale ID- oder Iqama-Nummer',
    placeholder: 'Zehn Ziffern',
    show: 'Anzeigen',
    hide: 'Verbergen',
    save: 'Nummer speichern',
    clear: 'Löschen',
    auto: 'Automatische Anmeldung',
    autoHint: 'Trägt die Nummer ein, drückt Login und dann Redirect',
    how: 'So funktioniert\'s',
    step1: 'Trägt deine Nummer auf der Nafath-Seite ein und drückt Login',
    step2: 'Du bestätigst die Anfrage in der Nafath-App',
    step3: 'Drückt Redirect, sobald du bestätigt hast',
    privacy: 'Die Nummer wird nur in deinem Browser auf diesem Gerät gespeichert.',
    stateReady: 'Bereit, läuft auf der Nafath-Seite',
    stateOff: 'Automatische Anmeldung ist aus',
    stateEmpty: 'Gib zum Start deine ID-Nummer ein',
    remaining: (n) => `Noch ${n} Ziffern`,
    saved: 'Nummer gespeichert',
    cleared: 'Nummer gelöscht',
    invalid: 'Die Nummer muss zehn Ziffern haben',
    confirmClear: 'Gespeicherte ID-Nummer löschen?',
  },
  it: {
    title: 'Nafath Accesso Rapido',
    purpose: 'Accesso unico nazionale saudita',
    idLabel: 'Numero di identità nazionale o Iqama',
    placeholder: 'Dieci cifre',
    show: 'Mostra',
    hide: 'Nascondi',
    save: 'Salva numero',
    clear: 'Cancella',
    auto: 'Accesso automatico',
    autoHint: 'Inserisce il numero, preme Login e poi Redirect',
    how: 'Come funziona',
    step1: 'Inserisce il tuo numero nella pagina Nafath e preme Login',
    step2: 'Approvi la richiesta nell\'app Nafath',
    step3: 'Preme Redirect dopo la tua approvazione',
    privacy: 'Il numero è salvato solo nel tuo browser, su questo dispositivo.',
    stateReady: 'Pronto, funzionerà nella pagina Nafath',
    stateOff: 'L\'accesso automatico è disattivato',
    stateEmpty: 'Inserisci il tuo numero di identità per iniziare',
    remaining: (n) => `Mancano ${n} cifre`,
    saved: 'Numero salvato',
    cleared: 'Numero cancellato',
    invalid: 'Il numero deve avere dieci cifre',
    confirmClear: 'Cancellare il numero di identità salvato?',
  },
  tr: {
    title: 'Nafath Hızlı Giriş',
    purpose: 'Suudi Arabistan ulusal tek oturum açma',
    idLabel: 'Ulusal kimlik veya İkame numarası',
    placeholder: 'On hane',
    show: 'Göster',
    hide: 'Gizle',
    save: 'Numarayı kaydet',
    clear: 'Sil',
    auto: 'Otomatik giriş',
    autoHint: 'Numarayı girer, Login’e ve ardından Redirect’e basar',
    how: 'Nasıl çalışır',
    step1: 'Nafath sayfasına numaranızı girer ve Login’e basar',
    step2: 'İsteği Nafath uygulamasında onaylarsınız',
    step3: 'Onayınızdan sonra Redirect’e basar',
    privacy: 'Numara yalnızca bu cihazdaki tarayıcınızda saklanır.',
    stateReady: 'Hazır, Nafath sayfasında çalışacak',
    stateOff: 'Otomatik giriş kapalı',
    stateEmpty: 'Başlamak için kimlik numaranızı girin',
    remaining: (n) => `${n} hane kaldı`,
    saved: 'Numara kaydedildi',
    cleared: 'Numara silindi',
    invalid: 'Numara on haneli olmalı',
    confirmClear: 'Kayıtlı kimlik numarası silinsin mi?',
  },
  id: {
    title: 'Nafath Masuk Cepat',
    purpose: 'Masuk tunggal nasional Arab Saudi',
    idLabel: 'Nomor identitas nasional atau Iqama',
    placeholder: 'Sepuluh digit',
    show: 'Tampilkan',
    hide: 'Sembunyikan',
    save: 'Simpan nomor',
    clear: 'Hapus',
    auto: 'Masuk otomatis',
    autoHint: 'Mengisi nomor, menekan Login, lalu Redirect',
    how: 'Cara kerja',
    step1: 'Mengisi nomor Anda di halaman Nafath dan menekan Login',
    step2: 'Anda menyetujui permintaan di aplikasi Nafath',
    step3: 'Menekan Redirect setelah Anda setujui',
    privacy: 'Nomor hanya disimpan di browser Anda, di perangkat ini.',
    stateReady: 'Siap, akan berjalan di halaman Nafath',
    stateOff: 'Masuk otomatis nonaktif',
    stateEmpty: 'Masukkan nomor identitas Anda untuk mulai',
    remaining: (n) => `${n} digit lagi`,
    saved: 'Nomor disimpan',
    cleared: 'Nomor dihapus',
    invalid: 'Nomor harus sepuluh digit',
    confirmClear: 'Hapus nomor identitas yang disimpan?',
  },
  fil: {
    title: 'Nafath Quick Login',
    purpose: 'Pambansang single sign-on ng Saudi Arabia',
    idLabel: 'National ID o Iqama number',
    placeholder: 'Sampung digit',
    show: 'Ipakita',
    hide: 'Itago',
    save: 'I-save ang numero',
    clear: 'Burahin',
    auto: 'Awtomatikong pag-sign in',
    autoHint: 'Inilalagay ang numero, pinipindot ang Login, saka ang Redirect',
    how: 'Paano ito gumagana',
    step1: 'Inilalagay ang iyong ID sa Nafath page at pinipindot ang Login',
    step2: 'Inaaprubahan mo ang request sa Nafath app',
    step3: 'Pinipindot ang Redirect pagkatapos mong aprubahan',
    privacy: 'Sa browser mo lang sa device na ito naka-save ang numero.',
    stateReady: 'Handa na, gagana ito sa Nafath page',
    stateOff: 'Naka-off ang awtomatikong pag-sign in',
    stateEmpty: 'Ilagay ang iyong ID number para magsimula',
    remaining: (n) => `${n} digit pa`,
    saved: 'Na-save ang numero',
    cleared: 'Nabura ang numero',
    invalid: 'Dapat sampung digit ang numero',
    confirmClear: 'Burahin ang naka-save na ID number?',
  },
  ru: {
    title: 'Nafath: быстрый вход',
    purpose: 'Единый национальный вход Саудовской Аравии',
    idLabel: 'Номер национального удостоверения или Iqama',
    placeholder: 'Десять цифр',
    show: 'Показать',
    hide: 'Скрыть',
    save: 'Сохранить номер',
    clear: 'Удалить',
    auto: 'Автоматический вход',
    autoHint: 'Вводит номер, нажимает Login, затем Redirect',
    how: 'Как это работает',
    step1: 'Вводит ваш номер на странице Nafath и нажимает Login',
    step2: 'Вы подтверждаете запрос в приложении Nafath',
    step3: 'Нажимает Redirect после подтверждения',
    privacy: 'Номер хранится только в вашем браузере на этом устройстве.',
    stateReady: 'Готово, сработает на странице Nafath',
    stateOff: 'Автоматический вход выключен',
    stateEmpty: 'Введите номер удостоверения, чтобы начать',
    remaining: (n) => `Осталось цифр: ${n}`,
    saved: 'Номер сохранён',
    cleared: 'Номер удалён',
    invalid: 'Номер должен состоять из десяти цифр',
    confirmClear: 'Удалить сохранённый номер удостоверения?',
  },
  zh: {
    title: 'Nafath 快速登录',
    purpose: '沙特国家统一登录',
    idLabel: '国民身份证或居留证（Iqama）号码',
    placeholder: '十位数字',
    show: '显示',
    hide: '隐藏',
    save: '保存号码',
    clear: '清除',
    auto: '自动登录',
    autoHint: '填写号码，点击 Login，再点击 Redirect',
    how: '工作方式',
    step1: '在 Nafath 页面填写你的号码并点击 Login',
    step2: '你在 Nafath 应用中确认请求',
    step3: '确认后点击 Redirect',
    privacy: '号码只保存在本设备的浏览器中。',
    stateReady: '已就绪，将在 Nafath 页面运行',
    stateOff: '自动登录已关闭',
    stateEmpty: '输入证件号码即可开始',
    remaining: (n) => `还差 ${n} 位`,
    saved: '号码已保存',
    cleared: '号码已清除',
    invalid: '号码必须是十位数字',
    confirmClear: '清除已保存的证件号码？',
  },
  ja: {
    title: 'Nafath クイックログイン',
    purpose: 'サウジアラビア国家シングルサインオン',
    idLabel: '国民 ID またはイカマ番号',
    placeholder: '10 桁の数字',
    show: '表示',
    hide: '非表示',
    save: '番号を保存',
    clear: '消去',
    auto: '自動サインイン',
    autoHint: '番号を入力し、Login、続いて Redirect を押します',
    how: 'しくみ',
    step1: 'Nafath のページに番号を入力して Login を押します',
    step2: 'Nafath アプリでリクエストを承認します',
    step3: '承認後に Redirect を押します',
    privacy: '番号はこのデバイスのブラウザにのみ保存されます。',
    stateReady: '準備完了。Nafath のページで動作します',
    stateOff: '自動サインインはオフです',
    stateEmpty: 'ID 番号を入力して始めましょう',
    remaining: (n) => `あと ${n} 桁`,
    saved: '番号を保存しました',
    cleared: '番号を消去しました',
    invalid: '番号は 10 桁で入力してください',
    confirmClear: '保存した ID 番号を消去しますか？',
  },
  ko: {
    title: 'Nafath 빠른 로그인',
    purpose: '사우디 국가 통합 로그인',
    idLabel: '국가 신분증 또는 이카마 번호',
    placeholder: '숫자 10자리',
    show: '보기',
    hide: '숨기기',
    save: '번호 저장',
    clear: '지우기',
    auto: '자동 로그인',
    autoHint: '번호를 입력하고 Login, 이어서 Redirect를 누릅니다',
    how: '작동 방식',
    step1: 'Nafath 페이지에 번호를 입력하고 Login을 누릅니다',
    step2: 'Nafath 앱에서 요청을 승인합니다',
    step3: '승인하면 Redirect를 누릅니다',
    privacy: '번호는 이 기기의 브라우저에만 저장됩니다.',
    stateReady: '준비 완료, Nafath 페이지에서 작동합니다',
    stateOff: '자동 로그인이 꺼져 있습니다',
    stateEmpty: '시작하려면 신분증 번호를 입력하세요',
    remaining: (n) => `${n}자리 남음`,
    saved: '번호를 저장했습니다',
    cleared: '번호를 지웠습니다',
    invalid: '번호는 10자리여야 합니다',
    confirmClear: '저장된 신분증 번호를 지울까요?',
  },
  fa: {
    title: 'ورود سریع نفاذ',
    purpose: 'ورود یکپارچه ملی عربستان سعودی',
    idLabel: 'شماره کارت ملی یا اقامه',
    placeholder: 'ده رقم',
    show: 'نمایش',
    hide: 'پنهان',
    save: 'ذخیره شماره',
    clear: 'پاک کردن',
    auto: 'ورود خودکار',
    autoHint: 'شماره را وارد می‌کند، Login و سپس Redirect را می‌زند',
    how: 'روش کار',
    step1: 'شماره شما را در صفحه نفاذ وارد می‌کند و Login را می‌زند',
    step2: 'درخواست را در برنامه نفاذ تأیید می‌کنید',
    step3: 'پس از تأیید شما Redirect را می‌زند',
    privacy: 'شماره فقط در مرورگر شما روی همین دستگاه ذخیره می‌شود.',
    stateReady: 'آماده است و در صفحه نفاذ کار می‌کند',
    stateOff: 'ورود خودکار خاموش است',
    stateEmpty: 'برای شروع شماره شناسایی خود را وارد کنید',
    remaining: (n) => `${n} رقم مانده`,
    saved: 'شماره ذخیره شد',
    cleared: 'شماره پاک شد',
    invalid: 'شماره باید ده رقم باشد',
    confirmClear: 'شماره شناسایی ذخیره‌شده پاک شود؟',
  },
};

/** Arabic keyboards type Arabic-Indic digits; convert them before removing everything else. */
for (const [code, words] of Object.entries(globalThis.SITE_WORDS)) Object.assign(WORDS[code], words);

function digitsOnly(text) {
  return text
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x0966))
    .replace(/[০-৯]/g, (d) => String(d.charCodeAt(0) - 0x09e6))
    .replace(/\D/g, '')
    .slice(0, 10);
}

document.addEventListener('DOMContentLoaded', () => {
  const $ = (id) => document.getElementById(id);
  const input = $('national-id');
  const auto = $('auto-enabled');
  let savedId = '';
  let message = null; // { key, kind, count }
  let sites = [];
  let allowed = new Set(); // site patterns the browser lets the extension run on
  let tab = null; // { tabId, pattern } of the page behind the popup, when it can have a button

  function render() {
    const key = !savedId ? 'stateEmpty' : auto.checked ? 'stateReady' : 'stateOff';
    $('state-text').textContent = UI.t(key);
    $('state').dataset.state = key === 'stateReady' ? 'on' : key === 'stateOff' ? 'warn' : 'idle';
    $('visibility').textContent = UI.t(input.type === 'password' ? 'show' : 'hide');
    $('message').textContent = message ? UI.t(message.key, message.count) : '';
    $('message').dataset.kind = message?.kind || '';
    renderSites();
  }

  function patternOf(address) {
    const url = new URL(address);
    return `${url.protocol}//${url.hostname}/*`;
  }

  function button(key, onClick) {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'link';
    el.textContent = UI.t(key);
    el.addEventListener('click', onClick);
    return el;
  }

  function renderSites() {
    const rows = sites.map((site) => {
      const row = document.createElement('li');
      const about = document.createElement('div');
      const name = document.createElement('strong');
      const detail = document.createElement('small');
      const place = document.createElement('bdi');
      name.textContent = new URL(site.origin).host;
      name.dir = 'ltr';
      place.textContent = site.everyPage ? UI.t('siteEveryPage') : site.page;
      detail.append(place);
      if (site.label) {
        const label = document.createElement('bdi');
        label.textContent = site.label;
        detail.prepend(label, ' · ');
      }
      detail.title = detail.textContent;
      about.append(name, detail);
      row.append(about);
      const pattern = patternOf(site.origin);
      if (!allowed.has(pattern)) {
        row.append(button('siteAllow', () => chrome.permissions.request({ origins: [pattern] }, loadSites)));
      }
      const remove = button('siteRemove', () => {
        chrome.storage.local.get('sites', (stored) => {
          chrome.storage.local.set({ sites: (stored.sites || []).filter((s) => s.id !== site.id) });
        });
      });
      remove.setAttribute('aria-label', `${UI.t('siteRemove')} ${name.textContent}`);
      row.append(remove);
      return row;
    });
    $('sites').replaceChildren(...rows);
    $('site-add').disabled = !tab;
    $('site-hint').textContent = UI.t(tab ? 'siteHint' : 'siteBadPage');
  }

  async function loadSites() {
    const stored = await chrome.storage.local.get('sites');
    const found = new Set();
    for (const { origin } of stored.sites || []) {
      if (await chrome.permissions.contains({ origins: [patternOf(origin)] })) found.add(patternOf(origin));
    }
    sites = stored.sites || [];
    allowed = found;
    renderSites();
  }

  async function loadTab() {
    const [current] = await chrome.tabs.query({ active: true, currentWindow: true });
    const url = current?.url ? new URL(current.url) : null;
    const usable = url && /^https?:$/.test(url.protocol) && !/(^|\.)iam\.gov\.sa$/.test(url.hostname);
    tab = usable ? { tabId: current.id, pattern: patternOf(url.href) } : null;
    renderSites();
  }

  $('site-add').addEventListener('click', () => {
    // no waiting before the request: it has to come straight from the click
    chrome.storage.session.set({ picking: tab });
    chrome.permissions.request({ origins: [tab.pattern] }, async (granted) => {
      if (granted) await chrome.runtime.sendMessage({ type: 'start-picker' }).catch(() => {});
      else await chrome.storage.session.remove('picking');
      if (granted) window.close();
    });
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && changes.sites) loadSites();
  });

  function say(key, kind, count) {
    message = key ? { key, kind, count } : null;
    render();
  }

  input.addEventListener('input', () => {
    input.value = digitsOnly(input.value);
    const left = 10 - input.value.length;
    say(input.value && left ? 'remaining' : null, '', left);
  });

  $('visibility').addEventListener('click', () => {
    input.type = input.type === 'password' ? 'text' : 'password';
    render();
  });

  $('save').addEventListener('click', () => {
    if (!/^\d{10}$/.test(input.value)) {
      say('invalid', 'error');
      input.focus();
      return;
    }
    chrome.storage.local.set({ nationalId: input.value, autoLoginEnabled: auto.checked }, () => {
      savedId = input.value;
      say('saved', 'success');
    });
  });

  $('clear').addEventListener('click', () => {
    if (!input.value && !savedId) return;
    if (!confirm(UI.t('confirmClear'))) return;
    chrome.storage.local.remove('nationalId', () => {
      savedId = '';
      input.value = '';
      say('cleared', 'success');
    });
  });

  auto.addEventListener('change', () => {
    chrome.storage.local.set({ autoLoginEnabled: auto.checked }, render);
  });

  chrome.storage.local.get(['nationalId', 'autoLoginEnabled', 'appLanguage'], (stored) => {
    savedId = stored.nationalId || '';
    input.value = savedId;
    auto.checked = stored.autoLoginEnabled !== false;
    // appLanguage is where earlier versions kept the language
    UI.start(WORDS, render, stored.appLanguage);
    loadSites();
    loadTab();
  });
});
