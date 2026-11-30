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
};

/** Arabic keyboards type Arabic-Indic digits; convert them before removing everything else. */
function digitsOnly(text) {
  return text
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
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
