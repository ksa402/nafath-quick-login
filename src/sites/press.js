/**
 * Presses the saved Nafath button. Runs only on sites where the user has picked one.
 */
(function () {
  'use strict';

  if (globalThis.nafathPressing) return;
  globalThis.nafathPressing = true;

  const { find, ready, press, matches, words } = globalThis.NafathSites;
  const CHECK_EVERY = 300;
  const STEADY_FOR = 600; // the page's own code needs a moment before its buttons work
  const GIVE_UP_AFTER = 60000;
  const LOAD_LIMIT = 8000; // some pages never finish loading
  const PAUSE = 60000; // coming straight back means the sign-in was cancelled or failed

  let rules = [];
  let enabled = false;
  let address = '';
  let since = 0;
  let done = new Set();
  let candidate = null; // { el, since }

  function load() {
    chrome.storage.local.get(['sites', 'autoLoginEnabled'], (stored) => {
      rules = stored.sites || [];
      enabled = stored.autoLoginEnabled !== false;
    });
  }

  const memory = (rule) => `nafath-ql-${rule.id}`;
  function pressedRecently(rule) {
    try {
      return Date.now() - Number(sessionStorage.getItem(memory(rule)) || 0) < PAUSE;
    } catch {
      return false;
    }
  }
  function remember(rule) {
    try {
      sessionStorage.setItem(memory(rule), String(Date.now()));
    } catch {
      // the page does not allow storage
    }
  }

  let note = null;
  async function show(key) {
    const { t, dir } = await words();
    note?.remove();
    const el = (note = document.createElement('div'));
    const dark = matchMedia('(prefers-color-scheme: dark)').matches;
    el.setAttribute('role', 'status');
    el.dir = dir;
    el.textContent = t[key];
    el.style.cssText = `
      all: initial; position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%);
      box-sizing: border-box; width: max-content; max-width: calc(100vw - 32px); padding: 10px 16px;
      border-radius: 10px; direction: ${dir};
      background: ${dark ? '#1c1e25' : '#ffffff'}; color: ${dark ? '#eceef3' : '#171a21'};
      border: 1px solid ${dark ? '#333744' : '#e1e4ea'};
      font: 600 13px/1.55 'Segoe UI', system-ui, Tahoma, sans-serif;
      z-index: 2147483647; pointer-events: none; box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);`;
    document.documentElement.append(el);
    setTimeout(() => el.remove(), 5000);
  }

  function check() {
    // a tab opened in the background waits until the user looks at it
    if (!enabled || globalThis.nafathPicking || document.visibilityState !== 'visible') return;

    if (address !== location.href) {
      address = location.href;
      since = Date.now();
      done = new Set();
      candidate = null;
    }
    const waited = Date.now() - since;
    if (waited > GIVE_UP_AFTER) return;
    if (document.readyState !== 'complete' && waited < LOAD_LIMIT) return;

    // in the order they were added, for sites that need more than one press
    for (const rule of rules) {
      if (done.has(rule.id) || !matches(rule, location)) continue;
      const el = find(rule.button);
      if (!el || !ready(el)) continue;

      if (pressedRecently(rule)) {
        done.add(rule.id);
        show('sitePaused');
        return;
      }
      if (candidate?.el !== el) {
        candidate = { el, since: Date.now() };
        return;
      }
      if (Date.now() - candidate.since < STEADY_FOR) return;

      done.add(rule.id);
      candidate = null;
      remember(rule);
      show('sitePressing');
      press(el);
      return;
    }
  }

  load();
  chrome.storage.onChanged.addListener(load);
  // on a heavy page the search takes longer, so it also runs less often
  (function next() {
    const started = performance.now();
    check();
    setTimeout(next, Math.max(CHECK_EVERY, (performance.now() - started) * 10));
  })();
})();
