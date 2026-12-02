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
};

/** Arabic keyboards type Arabic-Indic digits; convert them before removing everything else. */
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

  function render() {
    const key = !savedId ? 'stateEmpty' : auto.checked ? 'stateReady' : 'stateOff';
    $('state-text').textContent = UI.t(key);
    $('state').dataset.state = key === 'stateReady' ? 'on' : key === 'stateOff' ? 'warn' : 'idle';
    $('visibility').textContent = UI.t(input.type === 'password' ? 'show' : 'hide');
    $('message').textContent = message ? UI.t(message.key, message.count) : '';
    $('message').dataset.kind = message?.kind || '';
  }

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
  });
});
