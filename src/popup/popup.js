/**
 * Nafath Quick Login: toolbar popup logic.
 */

document.addEventListener('DOMContentLoaded', () => {
  const htmlRoot = document.getElementById('htmlRoot');
  const nationalIdInput = document.getElementById('nationalId');
  const saveBtn = document.getElementById('saveBtn');
  const clearBtn = document.getElementById('clearBtn');
  const alertBox = document.getElementById('alertBox');
  const validationMsg = document.getElementById('validationMsg');
  const autoEnabledCheckbox = document.getElementById('autoEnabled');
  const statusBadge = document.getElementById('statusBadge');
  const toggleVisibilityBtn = document.getElementById('toggleVisibility');
  const langToggleBtn = document.getElementById('langToggleBtn');

  // UI text elements
  const txtTitle = document.getElementById('txtTitle');
  const txtSubtitle = document.getElementById('txtSubtitle');
  const txtIdLabel = document.getElementById('txtIdLabel');
  const txtSaveBtn = document.getElementById('txtSaveBtn');
  const txtClearBtn = document.getElementById('txtClearBtn');
  const txtToggleTitle = document.getElementById('txtToggleTitle');
  const txtToggleDesc = document.getElementById('txtToggleDesc');
  const txtStepsTitle = document.getElementById('txtStepsTitle');
  const txtStep1 = document.getElementById('txtStep1');
  const txtStep2 = document.getElementById('txtStep2');
  const txtStep3 = document.getElementById('txtStep3');
  const txtFooter = document.getElementById('txtFooter');
  const txtCoffee = document.getElementById('txtCoffee');
  const coffeeBtn = document.getElementById('coffeeBtn');

  let currentLang = 'ar';
  let isMasked = false;

  const i18n = {
    ar: {
      toggleLangBtn: 'English',
      dir: 'rtl',
      title: 'مسجّل نفاذ السريع',
      subtitle: 'تسجيل الدخول التلقائي الذكي',
      ready: 'جاهز ومفعل',
      disabled: 'معطل',
      notEntered: 'غير مدخل',
      idLabel: 'رقم الهوية الوطنية / الإقامة',
      placeholder: 'مثال: 1012345678',
      helperReq: 'يجب أن يتكون رقم الهوية من 10 أرقام',
      helperRemaining: (n) => `المتبقي ${n} أرقام`,
      helperReady: 'رقم الهوية مكتمل وجاهز للحفظ ✓',
      saveBtn: 'حفظ البيانات',
      clearBtn: 'مسح',
      toggleTitle: 'الأتمتة التلقائية الذكية',
      toggleDesc: 'تسجيل الدخول والانتقال الفوري في نفاذ',
      stepsTitle: 'آلية العمل التلقائي:',
      step1: '<strong>صفحة نفاذ:</strong> تعبئة رقم الهوية والضغط على تسجيل الدخول بذكاء وسرعة.',
      step2: '<strong>تطبيق نفاذ:</strong> انتظار تأكيد الرمز الظاهر عبر تطبيق الجوال.',
      step3: '<strong>الانتقال التلقائي:</strong> الضغط الفوري على زر (انتقال / Redirect) فور اكتمال التحقق.',
      coffee: 'اشترِ لي قهوة ☕',
      footer: 'يتم حفظ بياناتك بأمان تام محلياً داخل متصفحك الخاص فقط.',
      saveSuccess: 'تم حفظ رقم الهوية بنجاح وبشكل دائم! ✓',
      saveError: 'يرجى إدخال رقم هوية صحيح مكون من 10 أرقام',
      clearSuccess: 'تم مسح البيانات بنجاح',
      clearConfirm: 'هل أنت متأكد من رغبتك في مسح رقم الهوية المحفوظ؟',
    },
    en: {
      toggleLangBtn: 'عربي',
      dir: 'ltr',
      title: 'Nafath Quick Login',
      subtitle: 'Smart Automated Sign-In',
      ready: 'Ready & Active',
      disabled: 'Disabled',
      notEntered: 'Not Set',
      idLabel: 'National ID / Iqama Number',
      placeholder: 'e.g. 1012345678',
      helperReq: 'ID Number must be exactly 10 digits',
      helperRemaining: (n) => `${n} digits remaining`,
      helperReady: 'ID number complete & ready to save ✓',
      saveBtn: 'Save Settings',
      clearBtn: 'Clear',
      toggleTitle: 'Smart Auto-Login',
      toggleDesc: 'Automatic sign-in and redirect on Nafath',
      stepsTitle: 'Automated Workflow:',
      step1: '<strong>Nafath Page:</strong> Auto-fills National ID and clicks Login smoothly.',
      step2: '<strong>Nafath App:</strong> Waits for mobile app verification approval.',
      step3: '<strong>Auto-Redirect:</strong> Instantly clicks Redirect / انتقال once approved.',
      coffee: 'Buy Me a Coffee ☕',
      footer: 'Your credentials are stored securely and locally on your machine only.',
      saveSuccess: 'National ID saved permanently! ✓',
      saveError: 'Please enter a valid 10-digit National ID',
      clearSuccess: 'Data cleared successfully',
      clearConfirm: 'Are you sure you want to remove the saved ID?',
    },
  };

  // Load existing configuration
  chrome.storage.local.get(['nationalId', 'autoLoginEnabled', 'appLanguage'], (result) => {
    if (result.appLanguage) {
      currentLang = result.appLanguage;
    }
    applyLanguage(currentLang);

    if (result.nationalId) {
      nationalIdInput.value = result.nationalId;
      updateStatus(true, result.autoLoginEnabled !== false);
    } else {
      updateStatus(false, false);
    }

    if (result.autoLoginEnabled !== undefined) {
      autoEnabledCheckbox.checked = result.autoLoginEnabled;
    } else {
      autoEnabledCheckbox.checked = true;
    }
  });

  function applyLanguage(lang) {
    const t = i18n[lang];
    htmlRoot.setAttribute('dir', t.dir);
    htmlRoot.setAttribute('lang', lang);
    langToggleBtn.textContent = t.toggleLangBtn;

    txtTitle.textContent = t.title;
    txtSubtitle.textContent = t.subtitle;
    txtIdLabel.textContent = t.idLabel;
    nationalIdInput.placeholder = t.placeholder;
    txtSaveBtn.textContent = t.saveBtn;
    txtClearBtn.textContent = t.clearBtn;
    txtToggleTitle.textContent = t.toggleTitle;
    txtToggleDesc.textContent = t.toggleDesc;
    txtStepsTitle.textContent = t.stepsTitle;
    txtStep1.innerHTML = t.step1;
    txtStep2.innerHTML = t.step2;
    txtStep3.innerHTML = t.step3;
    if (txtCoffee) txtCoffee.textContent = t.coffee;
    txtFooter.textContent = t.footer;

    const val = nationalIdInput.value.trim();
    if (val.length === 10) {
      validationMsg.textContent = t.helperReady;
    } else {
      validationMsg.textContent = t.helperReq;
    }

    const hasId = !!val;
    updateStatus(hasId, autoEnabledCheckbox.checked);
  }

  // Open Buy Me a Coffee link safely in new tab
  if (coffeeBtn) {
    coffeeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      chrome.tabs.create({ url: 'https://buymeacoffee.com/ksa402' });
    });
  }

  // Language switch
  langToggleBtn.addEventListener('click', () => {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    chrome.storage.local.set({ appLanguage: currentLang }, () => {
      applyLanguage(currentLang);
    });
  });

  // Filter input to allow only digits and max 10
  nationalIdInput.addEventListener('input', (e) => {
    // Arabic keyboards type Arabic-Indic digits; convert them before removing non-digits
    let val = e.target.value
      .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
      .replace(/[\u06f0-\u06f9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
      .replace(/\D/g, '');
    if (val.length > 10) val = val.slice(0, 10);
    e.target.value = val;

    const t = i18n[currentLang];
    if (val.length > 0 && val.length < 10) {
      validationMsg.textContent = t.helperRemaining(10 - val.length);
      validationMsg.className = 'helper-text error';
    } else if (val.length === 10) {
      validationMsg.textContent = t.helperReady;
      validationMsg.className = 'helper-text';
      validationMsg.style.color = 'var(--success-color)';
    } else {
      validationMsg.textContent = t.helperReq;
      validationMsg.className = 'helper-text';
      validationMsg.style.color = '';
    }
  });

  // Save handler
  saveBtn.addEventListener('click', () => {
    const id = nationalIdInput.value.trim();
    const t = i18n[currentLang];

    if (!id || id.length !== 10 || !/^\d{10}$/.test(id)) {
      showAlert(t.saveError, 'error');
      nationalIdInput.focus();
      return;
    }

    const autoEnabled = autoEnabledCheckbox.checked;

    chrome.storage.local.set(
      {
        nationalId: id,
        autoLoginEnabled: autoEnabled,
      },
      () => {
        showAlert(t.saveSuccess, 'success');
        updateStatus(true, autoEnabled);
      },
    );
  });

  // Clear handler
  clearBtn.addEventListener('click', () => {
    const t = i18n[currentLang];
    if (!nationalIdInput.value && !statusBadge.classList.contains('ready')) return;

    if (confirm(t.clearConfirm)) {
      chrome.storage.local.remove('nationalId', () => {
        nationalIdInput.value = '';
        validationMsg.textContent = t.helperReq;
        validationMsg.className = 'helper-text';
        validationMsg.style.color = '';
        showAlert(t.clearSuccess, 'success');
        updateStatus(false, false);
      });
    }
  });

  // Auto-login toggle
  autoEnabledCheckbox.addEventListener('change', () => {
    const enabled = autoEnabledCheckbox.checked;
    chrome.storage.local.set({ autoLoginEnabled: enabled }, () => {
      const hasId = !!nationalIdInput.value.trim();
      updateStatus(hasId, enabled);
    });
  });

  // Toggle Visibility
  toggleVisibilityBtn.addEventListener('click', () => {
    isMasked = !isMasked;
    nationalIdInput.type = isMasked ? 'password' : 'text';
  });

  function showAlert(message, type = 'success') {
    alertBox.textContent = message;
    alertBox.className = `alert-box ${type}`;
    setTimeout(() => {
      alertBox.className = 'alert-box hidden';
    }, 3500);
  }

  function updateStatus(hasId, isAuto) {
    const t = i18n[currentLang];
    if (!hasId) {
      statusBadge.textContent = t.notEntered;
      statusBadge.className = 'status-badge disabled';
    } else if (!isAuto) {
      statusBadge.textContent = t.disabled;
      statusBadge.className = 'status-badge disabled';
    } else {
      statusBadge.textContent = t.ready;
      statusBadge.className = 'status-badge ready';
    }
  }
});
