/**
 * Nafath Quick Login: toolbar popup logic.
 */

const WORDS = {
  ar: {
    title: 'مسجّل نفاذ السريع',
    idLabel: 'رقم الهوية الوطنية أو الإقامة',
    placeholder: 'عشرة أرقام',
    show: 'إظهار',
    hide: 'إخفاء',
    save: 'حفظ الرقم',
    clear: 'مسح',
    auto: 'الدخول التلقائي',
    remaining: (n) => `باقي ${n} من الأرقام`,
    saved: 'تم حفظ الرقم',
    cleared: 'تم مسح الرقم',
    invalid: 'الرقم يجب أن يكون عشرة أرقام',
    confirmClear: 'مسح رقم الهوية المحفوظ؟',
  },
  en: {
    title: 'Nafath Quick Login',
    idLabel: 'National ID or Iqama number',
    placeholder: 'Ten digits',
    show: 'Show',
    hide: 'Hide',
    save: 'Save number',
    clear: 'Clear',
    auto: 'Automatic sign-in',
    remaining: (n) => `${n} digits to go`,
    saved: 'Number saved',
    cleared: 'Number cleared',
    invalid: 'The number must be ten digits',
    confirmClear: 'Clear the saved ID number?',
  },
  hi: {
    title: 'नफ़ाज़ क्विक लॉगिन',
    idLabel: 'राष्ट्रीय ID या इकामा नंबर',
    placeholder: 'दस अंक',
    show: 'दिखाएँ',
    hide: 'छिपाएँ',
    save: 'नंबर सेव करें',
    clear: 'हटाएँ',
    auto: 'ऑटोमैटिक लॉगिन',
    remaining: (n) => `${n} अंक और चाहिए`,
    saved: 'नंबर सेव हो गया',
    cleared: 'नंबर हटा दिया गया',
    invalid: 'नंबर दस अंकों का होना चाहिए',
    confirmClear: 'सेव किया हुआ ID नंबर हटाएँ?',
  },
  bn: {
    title: 'নাফাজ কুইক লগইন',
    idLabel: 'জাতীয় আইডি বা ইকামা নম্বর',
    placeholder: 'দশ সংখ্যা',
    show: 'দেখান',
    hide: 'লুকান',
    save: 'নম্বর সেভ করুন',
    clear: 'মুছুন',
    auto: 'স্বয়ংক্রিয় লগইন',
    remaining: (n) => `আরও ${n}টি সংখ্যা বাকি`,
    saved: 'নম্বর সেভ হয়েছে',
    cleared: 'নম্বর মুছে ফেলা হয়েছে',
    invalid: 'নম্বর দশ সংখ্যার হতে হবে',
    confirmClear: 'সেভ করা আইডি নম্বর মুছবেন?',
  },
  ur: {
    title: 'نفاذ کوئیک لاگ اِن',
    idLabel: 'قومی آئی ڈی یا اقامہ نمبر',
    placeholder: 'دس ہندسے',
    show: 'دکھائیں',
    hide: 'چھپائیں',
    save: 'نمبر محفوظ کریں',
    clear: 'مٹائیں',
    auto: 'خودکار لاگ اِن',
    remaining: (n) => `${n} ہندسے باقی ہیں`,
    saved: 'نمبر محفوظ ہو گیا',
    cleared: 'نمبر مٹا دیا گیا',
    invalid: 'نمبر دس ہندسوں کا ہونا چاہیے',
    confirmClear: 'محفوظ کیا ہوا آئی ڈی نمبر مٹائیں؟',
  },
  es: {
    title: 'Nafath Inicio Rápido',
    idLabel: 'Número de identidad nacional o Iqama',
    placeholder: 'Diez dígitos',
    show: 'Mostrar',
    hide: 'Ocultar',
    save: 'Guardar número',
    clear: 'Borrar',
    auto: 'Inicio de sesión automático',
    remaining: (n) => `Faltan ${n} dígitos`,
    saved: 'Número guardado',
    cleared: 'Número borrado',
    invalid: 'El número debe tener diez dígitos',
    confirmClear: '¿Borrar el número de identidad guardado?',
  },
  pt: {
    title: 'Nafath Login Rápido',
    idLabel: 'Número da identidade nacional ou Iqama',
    placeholder: 'Dez dígitos',
    show: 'Mostrar',
    hide: 'Ocultar',
    save: 'Salvar número',
    clear: 'Apagar',
    auto: 'Login automático',
    remaining: (n) => `Faltam ${n} dígitos`,
    saved: 'Número salvo',
    cleared: 'Número apagado',
    invalid: 'O número deve ter dez dígitos',
    confirmClear: 'Apagar o número de identidade salvo?',
  },
  fr: {
    title: 'Nafath Connexion Rapide',
    idLabel: 'Numéro d\'identité nationale ou d\'Iqama',
    placeholder: 'Dix chiffres',
    show: 'Afficher',
    hide: 'Masquer',
    save: 'Enregistrer le numéro',
    clear: 'Effacer',
    auto: 'Connexion automatique',
    remaining: (n) => `Encore ${n} chiffres`,
    saved: 'Numéro enregistré',
    cleared: 'Numéro effacé',
    invalid: 'Le numéro doit comporter dix chiffres',
    confirmClear: 'Effacer le numéro d\'identité enregistré ?',
  },
  de: {
    title: 'Nafath Schnell-Login',
    idLabel: 'Nationale ID- oder Iqama-Nummer',
    placeholder: 'Zehn Ziffern',
    show: 'Anzeigen',
    hide: 'Verbergen',
    save: 'Nummer speichern',
    clear: 'Löschen',
    auto: 'Automatische Anmeldung',
    remaining: (n) => `Noch ${n} Ziffern`,
    saved: 'Nummer gespeichert',
    cleared: 'Nummer gelöscht',
    invalid: 'Die Nummer muss zehn Ziffern haben',
    confirmClear: 'Gespeicherte ID-Nummer löschen?',
  },
  it: {
    title: 'Nafath Accesso Rapido',
    idLabel: 'Numero di identità nazionale o Iqama',
    placeholder: 'Dieci cifre',
    show: 'Mostra',
    hide: 'Nascondi',
    save: 'Salva numero',
    clear: 'Cancella',
    auto: 'Accesso automatico',
    remaining: (n) => `Mancano ${n} cifre`,
    saved: 'Numero salvato',
    cleared: 'Numero cancellato',
    invalid: 'Il numero deve avere dieci cifre',
    confirmClear: 'Cancellare il numero di identità salvato?',
  },
  tr: {
    title: 'Nafath Hızlı Giriş',
    idLabel: 'Ulusal kimlik veya İkame numarası',
    placeholder: 'On hane',
    show: 'Göster',
    hide: 'Gizle',
    save: 'Numarayı kaydet',
    clear: 'Sil',
    auto: 'Otomatik giriş',
    remaining: (n) => `${n} hane kaldı`,
    saved: 'Numara kaydedildi',
    cleared: 'Numara silindi',
    invalid: 'Numara on haneli olmalı',
    confirmClear: 'Kayıtlı kimlik numarası silinsin mi?',
  },
  id: {
    title: 'Nafath Masuk Cepat',
    idLabel: 'Nomor identitas nasional atau Iqama',
    placeholder: 'Sepuluh digit',
    show: 'Tampilkan',
    hide: 'Sembunyikan',
    save: 'Simpan nomor',
    clear: 'Hapus',
    auto: 'Masuk otomatis',
    remaining: (n) => `${n} digit lagi`,
    saved: 'Nomor disimpan',
    cleared: 'Nomor dihapus',
    invalid: 'Nomor harus sepuluh digit',
    confirmClear: 'Hapus nomor identitas yang disimpan?',
  },
  fil: {
    title: 'Nafath Quick Login',
    idLabel: 'National ID o Iqama number',
    placeholder: 'Sampung digit',
    show: 'Ipakita',
    hide: 'Itago',
    save: 'I-save ang numero',
    clear: 'Burahin',
    auto: 'Awtomatikong pag-sign in',
    remaining: (n) => `${n} digit pa`,
    saved: 'Na-save ang numero',
    cleared: 'Nabura ang numero',
    invalid: 'Dapat sampung digit ang numero',
    confirmClear: 'Burahin ang naka-save na ID number?',
  },
  ru: {
    title: 'Nafath: быстрый вход',
    idLabel: 'Номер национального удостоверения или Iqama',
    placeholder: 'Десять цифр',
    show: 'Показать',
    hide: 'Скрыть',
    save: 'Сохранить номер',
    clear: 'Удалить',
    auto: 'Автоматический вход',
    remaining: (n) => `Осталось цифр: ${n}`,
    saved: 'Номер сохранён',
    cleared: 'Номер удалён',
    invalid: 'Номер должен состоять из десяти цифр',
    confirmClear: 'Удалить сохранённый номер удостоверения?',
  },
  zh: {
    title: 'Nafath 快速登录',
    idLabel: '国民身份证或居留证（Iqama）号码',
    placeholder: '十位数字',
    show: '显示',
    hide: '隐藏',
    save: '保存号码',
    clear: '清除',
    auto: '自动登录',
    remaining: (n) => `还差 ${n} 位`,
    saved: '号码已保存',
    cleared: '号码已清除',
    invalid: '号码必须是十位数字',
    confirmClear: '清除已保存的证件号码？',
  },
  ja: {
    title: 'Nafath クイックログイン',
    idLabel: '国民 ID またはイカマ番号',
    placeholder: '10 桁の数字',
    show: '表示',
    hide: '非表示',
    save: '番号を保存',
    clear: '消去',
    auto: '自動サインイン',
    remaining: (n) => `あと ${n} 桁`,
    saved: '番号を保存しました',
    cleared: '番号を消去しました',
    invalid: '番号は 10 桁で入力してください',
    confirmClear: '保存した ID 番号を消去しますか？',
  },
  ko: {
    title: 'Nafath 빠른 로그인',
    idLabel: '국가 신분증 또는 이카마 번호',
    placeholder: '숫자 10자리',
    show: '보기',
    hide: '숨기기',
    save: '번호 저장',
    clear: '지우기',
    auto: '자동 로그인',
    remaining: (n) => `${n}자리 남음`,
    saved: '번호를 저장했습니다',
    cleared: '번호를 지웠습니다',
    invalid: '번호는 10자리여야 합니다',
    confirmClear: '저장된 신분증 번호를 지울까요?',
  },
  fa: {
    title: 'ورود سریع نفاذ',
    idLabel: 'شماره کارت ملی یا اقامه',
    placeholder: 'ده رقم',
    show: 'نمایش',
    hide: 'پنهان',
    save: 'ذخیره شماره',
    clear: 'پاک کردن',
    auto: 'ورود خودکار',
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
  let origin = ''; // of the page behind the popup
  let sitesOff = []; // origins where automatic sign-in is off

  function render() {
    $('visibility').textContent = UI.t(input.type === 'password' ? 'show' : 'hide');
    $('message').textContent = message ? UI.t(message.key, message.count) : '';
    $('message').dataset.kind = message?.kind || '';
    renderSites();
  }

  function patternOf(address) {
    const url = new URL(address);
    return `${url.protocol}//${url.hostname}/*`;
  }

  const isNafath = (address) => /^https:\/\/([^/:]+\.)?iam\.gov\.sa$/.test(address);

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
        chrome.storage.local.get(['sites', 'sitesOff'], (stored) => {
          const left = (stored.sites || []).filter((s) => s.id !== site.id);
          const off = (stored.sitesOff || []).filter(
            (o) => o !== site.origin || left.some((s) => s.origin === o),
          );
          chrome.storage.local.set({ sites: left, sitesOff: off });
        });
      });
      remove.setAttribute('aria-label', `${UI.t('siteRemove')} ${name.textContent}`);
      row.append(remove);
      return row;
    });
    $('sites').replaceChildren(...rows);
    $('site-add').hidden = !tab;
    $('sites-section').hidden = !tab && !sites.length;

    // the switch for one site is only there when something runs on that site
    const runsHere = isNafath(origin) || sites.some((site) => site.origin === origin);
    $('site-row').hidden = !runsHere;
    $('site-enabled').checked = auto.checked && !sitesOff.includes(origin);
    $('site-enabled').disabled = !auto.checked;
  }

  async function loadSites() {
    const stored = await chrome.storage.local.get(['sites', 'sitesOff']);
    const found = new Set();
    for (const { origin } of stored.sites || []) {
      if (await chrome.permissions.contains({ origins: [patternOf(origin)] })) found.add(patternOf(origin));
    }
    sites = stored.sites || [];
    sitesOff = stored.sitesOff || [];
    allowed = found;
    renderSites();
  }

  async function loadTab() {
    const [current] = await chrome.tabs.query({ active: true, currentWindow: true });
    const url = current?.url ? new URL(current.url) : null;
    const web = url && /^https?:$/.test(url.protocol);
    const usable = web && !isNafath(url.origin);
    origin = web ? url.origin : '';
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
    if (area === 'local' && (changes.sites || changes.sitesOff)) loadSites();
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

  $('site-enabled').addEventListener('change', (event) => {
    const others = sitesOff.filter((o) => o !== origin);
    sitesOff = event.target.checked ? others : [...others, origin];
    chrome.storage.local.set({ sitesOff });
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
