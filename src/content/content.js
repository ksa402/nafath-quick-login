/**
 * Nafath Quick Login: content script.
 */

(function () {
  'use strict';

  console.log('[Nafath-QuickLogin] Extension loaded.');

  let savedNationalId = null;
  let autoLoginEnabled = true;

  let isStep17Filling = false;
  let isStep17Submitted = false;
  let isStep19Scheduled = false;
  let isStep19Completed = false;

  const WORDS = {
    ar: {
      waiting: 'بانتظار التأكيد من تطبيق نفاذ',
      entering: 'جارٍ إدخال رقم الهوية',
      checking: 'تم إدخال الرقم، جارٍ التحقق',
      logging: 'جارٍ تسجيل الدخول',
      verified: 'تم التحقق، جارٍ الانتقال',
      done: 'تم الانتقال',
    },
    en: {
      waiting: 'Waiting for your approval in the Nafath app',
      entering: 'Entering your ID number',
      checking: 'Number entered, checking',
      logging: 'Signing in',
      verified: 'Verified, redirecting',
      done: 'Redirected',
    },
    hi: {
      waiting: 'नफ़ाज़ ऐप में आपकी मंज़ूरी का इंतज़ार है',
      entering: 'ID नंबर डाला जा रहा है',
      checking: 'नंबर डाल दिया, जाँच हो रही है',
      logging: 'लॉगिन हो रहा है',
      verified: 'जाँच पूरी, रीडायरेक्ट हो रहा है',
      done: 'रीडायरेक्ट हो गया',
    },
    bn: {
      waiting: 'নাফাজ অ্যাপে আপনার অনুমোদনের অপেক্ষা চলছে',
      entering: 'আইডি নম্বর বসানো হচ্ছে',
      checking: 'নম্বর বসানো হয়েছে, যাচাই চলছে',
      logging: 'লগইন হচ্ছে',
      verified: 'যাচাই হয়েছে, রিডাইরেক্ট হচ্ছে',
      done: 'রিডাইরেক্ট হয়েছে',
    },
    ur: {
      waiting: 'نفاذ ایپ میں آپ کی منظوری کا انتظار ہے',
      entering: 'آئی ڈی نمبر لکھا جا رہا ہے',
      checking: 'نمبر لکھ دیا، جانچ ہو رہی ہے',
      logging: 'لاگ اِن ہو رہا ہے',
      verified: 'تصدیق ہو گئی، ری ڈائریکٹ ہو رہا ہے',
      done: 'ری ڈائریکٹ ہو گیا',
    },
    es: {
      waiting: 'Esperando tu aprobación en la app Nafath',
      entering: 'Escribiendo tu número de identidad',
      checking: 'Número escrito, comprobando',
      logging: 'Iniciando sesión',
      verified: 'Verificado, redirigiendo',
      done: 'Redirigido',
    },
    pt: {
      waiting: 'Aguardando sua aprovação no app Nafath',
      entering: 'Digitando seu número de identidade',
      checking: 'Número digitado, verificando',
      logging: 'Entrando',
      verified: 'Verificado, redirecionando',
      done: 'Redirecionado',
    },
    fr: {
      waiting: 'En attente de votre validation dans l\'app Nafath',
      entering: 'Saisie de votre numéro d\'identité',
      checking: 'Numéro saisi, vérification',
      logging: 'Connexion',
      verified: 'Vérifié, redirection',
      done: 'Redirigé',
    },
    de: {
      waiting: 'Warte auf deine Bestätigung in der Nafath-App',
      entering: 'Ausweisnummer wird eingetragen',
      checking: 'Nummer eingetragen, wird geprüft',
      logging: 'Anmeldung läuft',
      verified: 'Bestätigt, Weiterleitung',
      done: 'Weitergeleitet',
    },
    it: {
      waiting: 'In attesa della tua approvazione nell\'app Nafath',
      entering: 'Inserimento del numero di identità',
      checking: 'Numero inserito, verifica in corso',
      logging: 'Accesso in corso',
      verified: 'Verificato, reindirizzamento',
      done: 'Reindirizzato',
    },
    tr: {
      waiting: 'Nafath uygulamasında onayınız bekleniyor',
      entering: 'Kimlik numaranız giriliyor',
      checking: 'Numara girildi, kontrol ediliyor',
      logging: 'Giriş yapılıyor',
      verified: 'Doğrulandı, yönlendiriliyor',
      done: 'Yönlendirildi',
    },
    id: {
      waiting: 'Menunggu persetujuan Anda di aplikasi Nafath',
      entering: 'Memasukkan nomor identitas Anda',
      checking: 'Nomor dimasukkan, memeriksa',
      logging: 'Sedang masuk',
      verified: 'Terverifikasi, mengalihkan',
      done: 'Dialihkan',
    },
    fil: {
      waiting: 'Hinihintay ang pag-apruba mo sa Nafath app',
      entering: 'Inilalagay ang iyong ID number',
      checking: 'Nailagay ang numero, sinusuri',
      logging: 'Nagsa-sign in',
      verified: 'Na-verify, nire-redirect',
      done: 'Na-redirect',
    },
    ru: {
      waiting: 'Ожидание подтверждения в приложении Nafath',
      entering: 'Ввод номера удостоверения',
      checking: 'Номер введён, проверка',
      logging: 'Вход',
      verified: 'Подтверждено, переход',
      done: 'Переход выполнен',
    },
    zh: {
      waiting: '正在等待你在 Nafath 应用中确认',
      entering: '正在填写证件号码',
      checking: '号码已填写，正在验证',
      logging: '正在登录',
      verified: '已验证，正在跳转',
      done: '已跳转',
    },
    ja: {
      waiting: 'Nafath アプリでの承認を待っています',
      entering: 'ID 番号を入力しています',
      checking: '番号を入力しました。確認中',
      logging: 'サインイン中',
      verified: '確認済み。移動しています',
      done: '移動しました',
    },
    ko: {
      waiting: 'Nafath 앱에서 승인을 기다리는 중',
      entering: '신분증 번호 입력 중',
      checking: '번호 입력 완료, 확인 중',
      logging: '로그인 중',
      verified: '인증됨, 이동 중',
      done: '이동 완료',
    },
    fa: {
      waiting: 'در انتظار تأیید شما در برنامه نفاذ',
      entering: 'در حال وارد کردن شماره شناسایی',
      checking: 'شماره وارد شد، در حال بررسی',
      logging: 'در حال ورود',
      verified: 'تأیید شد، در حال انتقال',
      done: 'منتقل شد',
    },
  };
  // the language picked in the popup, otherwise the browser's
  let language = Object.keys(WORDS).find((l) => (navigator.language || '').startsWith(l)) || 'en';

  let debounceTimer = null;
  let observer = null;

  // Retrieve saved National ID from Chrome storage
  const settings = ['nationalId', 'autoLoginEnabled', 'sitesOff', 'uiLang', 'appLanguage'];
  chrome.storage.local.get(settings, (result) => {
    // appLanguage is where earlier versions kept the language
    const chosen = result.uiLang || result.appLanguage;
    if (WORDS[chosen]) language = chosen;
    savedNationalId = result.nationalId ? String(result.nationalId).trim() : null;
    autoLoginEnabled = isOn(result);

    if (!autoLoginEnabled) {
      console.log('[Nafath-QuickLogin] Auto-login disabled by user setting.');
      return;
    }

    if (!savedNationalId || savedNationalId.length !== 10) {
      console.log('[Nafath-QuickLogin] Please set your 10-digit ID in the extension popup.');
      return;
    }

    console.log('[Nafath-QuickLogin] Active. Monitoring IAM pages...');
    initObserver();
  });

  function isOn(stored) {
    return stored.autoLoginEnabled !== false && !stored.sitesOff?.includes(location.origin);
  }

  // the switches in the popup also work on a page that is already open
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local' || !(changes.autoLoginEnabled || changes.sitesOff)) return;
    chrome.storage.local.get(['autoLoginEnabled', 'sitesOff'], (stored) => {
      autoLoginEnabled = isOn(stored);
      if (!autoLoginEnabled) removeStatus();
      else if (savedNationalId?.length === 10 && !observer) initObserver();
      else evaluatePage();
    });
  });

  function initObserver() {
    // Initial evaluation
    setTimeout(evaluatePage, 250);

    // Debounced lightweight observer (zero layout reflows, zero CPU lock)
    observer = new MutationObserver((mutations) => {
      const allSelf = mutations.every((m) => statusEl?.contains(m.target));
      if (allSelf) return;

      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        evaluatePage();
      }, 200);
    });

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: false,
    });

    // Automatically stop after 3 minutes
    setTimeout(() => {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
    }, 180000);
  }

  function evaluatePage() {
    if (!autoLoginEnabled || !savedNationalId) return;

    // STEP 19: Transition / Redirect Confirmation (AR: انتقال / EN: Redirect)
    if (!isStep19Completed && !isStep19Scheduled) {
      const transBtn = findTransitionButton();
      if (transBtn) {
        handleRedirect(transBtn);
        return;
      }
    }

    // STEP 18: Waiting for mobile app verification (Quiet wait)
    if (isWaitingForMobile()) {
      showStatus('waiting');
      return;
    }

    // STEP 17: ID Entry Screen (AR & EN)
    if (!isStep17Submitted && !isStep17Filling) {
      const idInput = findIdInput();
      if (idInput) {
        handleIdInput(idInput);
      }
    }
  }

  /**
   * Handle ID input and smart-timed login
   */
  function handleIdInput(input) {
    isStep17Filling = true;
    showStatus('entering');

    setTimeout(() => {
      if (!autoLoginEnabled) {
        isStep17Filling = false;
        return;
      }
      setReactValue(input, savedNationalId);
      showStatus('checking');

      // Smart check: poll until button is enabled and ready
      let attempts = 0;
      const pollInterval = setInterval(() => {
        attempts++;
        const loginBtn = findLoginButton();

        if (loginBtn && !loginBtn.disabled && !isButtonLoading(loginBtn)) {
          clearInterval(pollInterval);

          // Smart 400ms delay: ensures React tokens are ready without freezing
          setTimeout(() => {
            if (!isStep17Submitted) {
              submitLogin(loginBtn);
            }
          }, 400);
        } else if (attempts > 15) {
          clearInterval(pollInterval);
          if (loginBtn && loginBtn.disabled) {
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
            setTimeout(() => {
              if (loginBtn && !loginBtn.disabled && !isButtonLoading(loginBtn)) {
                submitLogin(loginBtn);
              } else {
                isStep17Filling = false;
              }
            }, 300);
          } else {
            isStep17Filling = false;
          }
        }
      }, 100);
    }, 150);
  }

  function submitLogin(btn) {
    if (!autoLoginEnabled) {
      isStep17Filling = false;
      return;
    }
    isStep17Submitted = true;
    showStatus('logging');
    console.log('[Nafath-QuickLogin] Clicking login button.');
    safeClick(btn);
  }

  /**
   * Check if on Step 18 (Waiting for mobile app)
   */
  function isWaitingForMobile() {
    return document.querySelector('button[aria-label="login.cancelButton"]') !== null;
  }

  /**
   * Handle Step 19 (Redirect / انتقال)
   */
  function handleRedirect(btn) {
    isStep19Scheduled = true;
    showStatus('verified');
    console.log('[Nafath-QuickLogin] Redirect button detected, clicking in 400ms...');

    setTimeout(() => {
      if (!autoLoginEnabled) {
        isStep19Scheduled = false;
        return;
      }
      isStep19Completed = true;
      showStatus('done');
      safeClick(btn);

      if (observer) {
        observer.disconnect();
        observer = null;
      }
      setTimeout(removeStatus, 2500);
    }, 400);
  }

  /**
   * DOM Queries for Arabic and English elements
   */
  function findIdInput() {
    return (
      document.querySelector(
        'input[placeholder*="رقم الهوية"], input[placeholder*="إدخال رقم الهوية"], input[placeholder*="ID number"], input[placeholder*="ID Number"]',
      ) ||
      document.querySelector('input[id="_r_c_"]') ||
      document.querySelector('input[maxlength="10"]')
    );
  }

  function findLoginButton() {
    const buttons = document.querySelectorAll('button');
    for (let i = 0; i < buttons.length; i++) {
      const text = (buttons[i].textContent || '').trim();
      if (text === 'تسجيل الدخول' || text === 'Login') {
        return buttons[i];
      }
      if (
        (text.includes('تسجيل الدخول') || text.includes('Login')) &&
        !text.toLowerCase().includes('password') &&
        !text.toLowerCase().includes('username') &&
        !text.includes('كلمة المرور') &&
        !text.includes('اسم المستخدم')
      ) {
        return buttons[i];
      }
    }
    return null;
  }

  function findTransitionButton() {
    const byAria = document.querySelector('button[aria-label="انتقال"], button[aria-label="Redirect"]');
    if (byAria) return byAria;

    const buttons = document.querySelectorAll('button');
    for (let i = 0; i < buttons.length; i++) {
      const text = (buttons[i].textContent || '').trim();
      if (
        text === 'انتقال' ||
        text === 'Redirect' ||
        ((text.startsWith('انتقال') || text.startsWith('Redirect')) &&
          !text.includes('إلغاء') &&
          !text.includes('Cancel'))
      ) {
        return buttons[i];
      }
    }
    return null;
  }

  function isButtonLoading(btn) {
    return (
      btn.hasAttribute('data-loading') ||
      btn.classList.contains('chakra-button--loading') ||
      btn.querySelector('.chakra-spinner, [data-part="spinner"]') !== null
    );
  }

  /**
   * React Synthetic Event Setter
   */
  function setReactValue(input, val) {
    if (!input) return;
    input.focus();

    const prototype = Object.getPrototypeOf(input);
    const prototypeSetter = Object.getOwnPropertyDescriptor(prototype, 'value')?.set;
    const ownSetter = Object.getOwnPropertyDescriptor(input, 'value')?.set;

    if (prototypeSetter && ownSetter !== prototypeSetter) {
      prototypeSetter.call(input, val);
    } else if (ownSetter) {
      ownSetter.call(input, val);
    } else {
      input.value = val;
    }

    if (input._valueTracker) {
      input._valueTracker.setValue('');
    }

    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function safeClick(el) {
    if (!el) return;
    try {
      el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, view: window }));
      el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true, view: window }));
      el.click();
    } catch (e) {
      el.click();
    }
  }

  let statusEl = null;
  function showStatus(key) {
    if (!statusEl) {
      statusEl = document.createElement('div');
      statusEl.id = 'nafath-ql-status';
      statusEl.setAttribute('role', 'status');
      // a dark-mode extension that inverts the page turns light colours dark
      const inverted = /invert|dark-?reader/i.test(getComputedStyle(document.documentElement).filter);
      const dark = !inverted && window.matchMedia?.('(prefers-color-scheme: dark)').matches;
      statusEl.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 16px;
        border-radius: 10px;
        background: ${dark ? '#1c1e25' : '#ffffff'};
        color: ${dark ? '#eceef3' : '#171a21'};
        border: 1px solid ${dark ? '#333744' : '#e1e4ea'};
        font: 600 13px 'Segoe UI', system-ui, Tahoma, sans-serif;
        white-space: nowrap;
        z-index: 2147483647;
        pointer-events: none;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
        transition: opacity 0.3s ease;
      `;
      const dot = document.createElement('i');
      dot.style.cssText = 'width: 8px; height: 8px; border-radius: 50%; background: #0b7a6c;';
      statusEl.append(dot, document.createElement('span'));
      document.documentElement.appendChild(statusEl);
    }
    const text = WORDS[language][key];
    // writing the same text again would wake the page observer for nothing
    if (statusEl.lastChild.textContent !== text) statusEl.lastChild.textContent = text;
    statusEl.dir = ['ar', 'ur', 'fa'].includes(language) ? 'rtl' : 'ltr';
    statusEl.style.opacity = '1';
  }

  function removeStatus() {
    if (statusEl) {
      statusEl.style.opacity = '0';
      setTimeout(() => {
        if (statusEl) {
          statusEl.remove();
          statusEl = null;
        }
      }, 300);
    }
  }
})();
