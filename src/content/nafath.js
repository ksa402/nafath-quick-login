/**
 * Nafath Quick Login - Chrome Extension (Standalone Store Version)
 * Smart & Secure Auto-Login for Saudi Unified National Single Sign-On (IAM)
 * Supports both Arabic and English with smart adaptive speed.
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

  let debounceTimer = null;
  let observer = null;

  // Retrieve saved National ID from Chrome storage
  chrome.storage.local.get(['nationalId', 'autoLoginEnabled'], (result) => {
    savedNationalId = result.nationalId ? String(result.nationalId).trim() : null;
    autoLoginEnabled = result.autoLoginEnabled !== false;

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

  function initObserver() {
    // Initial evaluation
    setTimeout(evaluatePage, 250);

    // Debounced lightweight observer (zero layout reflows, zero CPU lock)
    observer = new MutationObserver((mutations) => {
      const allSelf = mutations.every(m => m.target && m.target.id === 'nafath-ql-status');
      if (allSelf) return;

      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        evaluatePage();
      }, 200);
    });

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: false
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
      showStatus('📱 بانتظار التأكيد من تطبيق نفاذ | Waiting for Nafath app confirmation...');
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
    showStatus('جاري إدخال رقم الهوية | Entering ID Number...');

    setTimeout(() => {
      setReactValue(input, savedNationalId);
      showStatus('⏳ تم إدخال الهوية، جاري التحقق | ID entered, checking...');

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
    isStep17Submitted = true;
    showStatus('🚀 جاري تسجيل الدخول | Logging in...');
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
    showStatus('⏳ تم اكتمال التحقق! جاري الانتقال | Verified! Redirecting...');
    console.log('[Nafath-QuickLogin] Redirect button detected, clicking in 400ms...');

    setTimeout(() => {
      isStep19Completed = true;
      showStatus('🎯 تم الانتقال بنجاح! | Redirected successfully!');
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
    return document.querySelector('input[placeholder*="رقم الهوية"], input[placeholder*="إدخال رقم الهوية"], input[placeholder*="ID number"], input[placeholder*="ID Number"]') ||
           document.querySelector('input[id="_r_c_"]') ||
           document.querySelector('input[maxlength="10"]');
  }

  function findLoginButton() {
    const buttons = document.querySelectorAll('button');
    for (let i = 0; i < buttons.length; i++) {
      const text = (buttons[i].textContent || '').trim();
      if (text === 'تسجيل الدخول' || text === 'Login') {
        return buttons[i];
      }
      if ((text.includes('تسجيل الدخول') || text.includes('Login')) &&
          !text.toLowerCase().includes('password') &&
          !text.toLowerCase().includes('username') &&
          !text.includes('كلمة المرور') &&
          !text.includes('اسم المستخدم')) {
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
      if (text === 'انتقال' || text === 'Redirect' ||
          ((text.startsWith('انتقال') || text.startsWith('Redirect')) && 
           !text.includes('إلغاء') && !text.includes('Cancel'))) {
        return buttons[i];
      }
    }
    return null;
  }

  function isButtonLoading(btn) {
    return btn.hasAttribute('data-loading') || 
           btn.classList.contains('chakra-button--loading') ||
           btn.querySelector('.chakra-spinner, [data-part="spinner"]') !== null;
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
  function showStatus(msg) {
    if (!statusEl) {
      statusEl = document.createElement('div');
      statusEl.id = 'nafath-ql-status';
      statusEl.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(15, 23, 42, 0.94);
        color: #f8fafc;
        padding: 8px 18px;
        border-radius: 30px;
        font-family: system-ui, -apple-system, sans-serif;
        font-size: 13px;
        font-weight: 600;
        z-index: 2147483647;
        direction: rtl;
        pointer-events: none;
        box-shadow: 0 4px 14px rgba(0,0,0,0.25);
        border: 1px solid rgba(255,255,255,0.15);
        transition: opacity 0.3s ease;
      `;
      document.documentElement.appendChild(statusEl);
    }
    statusEl.textContent = msg;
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
