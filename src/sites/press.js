/**
 * Presses the saved Nafath button. Runs only on sites where the user has picked one.
 */
(function () {
  'use strict';

  if (globalThis.nafathPressing) return;
  globalThis.nafathPressing = true;

  const { find, ready, isLink, press, matches, drawDark, words } = globalThis.NafathSites;
  const CHECK_EVERY = 100;
  const CHECK_SLOWLY = 400; // once the page has had time to appear
  const STEADY_FOR = 100;
  const SECOND_TRY = 600; // after loading, for a page whose code was not listening yet
  const TIME_TO_ANSWER = 4000; // before a press counts as unheard
  const GIVE_UP_AFTER = 60000;
  const LOAD_LIMIT = 8000; // some pages never finish loading
  const PAUSE = 60000; // being sent straight back means the sign-in was cancelled or failed
  const MOST_PRESSES = 3; // within that time, even when reloading

  let rules = [];
  let enabled = false;
  let address = '';
  let since = 0;
  let done = new Set();
  let candidate = null; // { el, since }
  let unanswered = null; // { rule, at, stop } for a press made while the page was still loading
  let loadedAt = 0;

  function load() {
    chrome.storage.local.get(['sites', 'sitesOff', 'autoLoginEnabled'], (stored) => {
      rules = stored.sites || [];
      enabled = stored.autoLoginEnabled !== false && !stored.sitesOff?.includes(location.origin);
    });
  }

  const memory = (rule) => `nafath-ql-${rule.id}`;
  function recentPresses(rule) {
    try {
      const times = JSON.parse(sessionStorage.getItem(memory(rule))) || [];
      return times.filter((time) => Date.now() - time < PAUSE);
    } catch {
      return [];
    }
  }
  /** Reloading is the user asking again; being sent back is not. */
  const reloaded = () => performance.getEntriesByType('navigation')[0]?.type === 'reload';
  function shouldPause(rule) {
    const { length } = recentPresses(rule);
    return length >= MOST_PRESSES || (length > 0 && !reloaded());
  }
  function remember(rule) {
    try {
      sessionStorage.setItem(memory(rule), JSON.stringify([...recentPresses(rule), Date.now()]));
    } catch {
      // the page does not allow storage
    }
  }

  let note = null;
  async function show(key) {
    const { t, dir } = await words();
    note?.remove();
    const el = (note = document.createElement('div'));
    const dark = drawDark();
    el.style.cssText =
      'all: initial !important; position: fixed !important; bottom: 20px !important; left: 50% !important; ' +
      'transform: translateX(-50%) !important; z-index: 2147483647 !important; pointer-events: none !important;';
    const message = document.createElement('div');
    message.setAttribute('role', 'status');
    message.dir = dir;
    message.textContent = t[key];
    message.style.cssText = `
      box-sizing: border-box; width: max-content; max-width: calc(100vw - 32px); padding: 10px 16px;
      border-radius: 10px;
      background: ${dark ? '#1c1e25' : '#ffffff'}; color: ${dark ? '#eceef3' : '#171a21'};
      border: 1px solid ${dark ? '#333744' : '#e1e4ea'};
      font: 600 13px/1.55 'Segoe UI', system-ui, Tahoma, sans-serif;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);`;
    // out of reach of the page's styles and of extensions that recolour the page
    el.attachShadow({ mode: 'closed' }).append(message);
    document.documentElement.append(el);
    setTimeout(() => el.remove(), 5000);
  }

  /** Calls back if the page reacts to a press: it leaves, changes the button or shows something new. */
  function watchReaction(el, reacted) {
    const ignored = 'script, style, link, meta, iframe, noscript';
    const observer = new MutationObserver((changes) => {
      const answer = changes.some((change) =>
        change.type === 'attributes'
          ? change.target === el
          : [...change.addedNodes].some((n) => n !== note && !(n.nodeType === 1 && n.matches(ignored))),
      );
      if (answer) reacted();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    observer.observe(el, { attributes: true });
    addEventListener('beforeunload', reacted);
    return () => {
      observer.disconnect();
      removeEventListener('beforeunload', reacted);
    };
  }

  function forget() {
    unanswered?.stop();
    unanswered = null;
  }

  function secondTry() {
    if (!loadedAt || Date.now() - loadedAt < SECOND_TRY) return;
    const { rule, at } = unanswered;
    if (performance.now() - at < TIME_TO_ANSWER) return;
    forget();
    // the button may be asking the server where to go, with nothing to see yet
    const asked = performance
      .getEntriesByType('resource')
      .some(
        (r) =>
          /fetch|xmlhttprequest|beacon/.test(r.initiatorType) && r.startTime >= at && r.startTime < at + 100,
      );
    if (asked) return;
    const el = find(rule.button);
    if (el && ready(el)) press(el);
  }

  function check() {
    // a tab opened in the background waits until the user looks at it
    if (!enabled || globalThis.nafathPicking || document.visibilityState !== 'visible') return;

    if (address !== location.href) {
      address = location.href;
      since = Date.now();
      done = new Set();
      candidate = null;
      forget();
    }
    const waited = Date.now() - since;
    if (waited > GIVE_UP_AFTER) return;
    if (!loadedAt && (document.readyState === 'complete' || waited > LOAD_LIMIT)) loadedAt = Date.now();
    if (unanswered) {
      secondTry();
      return;
    }
    // by then the page's own scripts have run, while its images and trackers may still be loading
    const scriptsRan = performance.getEntriesByType('navigation')[0]?.domContentLoadedEventEnd > 0;

    // in the order they were added, for sites that need more than one press
    for (const rule of rules) {
      if (done.has(rule.id) || !matches(rule, location)) continue;
      const el = find(rule.button);
      if (!el || !ready(el)) continue;

      if (!isLink(el) && !scriptsRan && !loadedAt) continue;

      if (shouldPause(rule)) {
        done.add(rule.id);
        show('sitePaused');
        return;
      }
      if (!isLink(el) && candidate?.el !== el) {
        candidate = { el, since: Date.now() };
        return;
      }
      if (candidate?.el === el && Date.now() - candidate.since < STEADY_FOR) return;

      done.add(rule.id);
      candidate = null;
      remember(rule);
      show('sitePressing');
      if (!loadedAt || Date.now() - loadedAt < SECOND_TRY) {
        unanswered = { rule, at: performance.now(), stop: watchReaction(el, forget) };
      }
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
    const pause = Date.now() - since < 10000 ? CHECK_EVERY : CHECK_SLOWLY;
    setTimeout(next, Math.max(pause, (performance.now() - started) * 10));
  })();
})();
