/**
 * Describes a button the user picked, and finds the same button again on a later visit.
 *
 * Sites differ in language, size and design, and many rebuild their pages between visits, so several
 * traits are saved and compared. When no element is clearly the same button, nothing is pressed.
 */
(function () {
  'use strict';

  const CLICKABLE =
    'button, a, summary, label, input[type="submit"], input[type="button"], input[type="image"], ' +
    'input[type="radio"], [role="button"], [role="link"], [role="tab"], [role="menuitem"], [onclick]';
  const ENOUGH = 3;

  const clean = (text) => (text || '').replace(/\s+/g, ' ').trim().slice(0, 120);
  // ids made up at run time (":r3:", "ember1042") are different on the next visit
  const steady = (id) => Boolean(id) && !/\d{3,}|:|^_r_|^radix|^headlessui/i.test(id);
  const parentOf = (el) => el.parentElement || el.getRootNode().host || null;

  /** The control around the clicked spot: its icon or its text is often what was really clicked. */
  function control(el) {
    for (let node = el; node; node = parentOf(node)) {
      if (node.matches(CLICKABLE)) return node;
    }
    while (el && !(el instanceof HTMLElement)) el = parentOf(el);
    return el;
  }

  /** Position inside one document or shadow root, starting from the closest steady id. */
  function pathWithin(el) {
    const root = el.getRootNode();
    const parts = [];
    for (let node = el; node; node = node.parentElement) {
      if (steady(node.id) && root.querySelectorAll(`#${CSS.escape(node.id)}`).length === 1) {
        parts.unshift(`#${CSS.escape(node.id)}`);
        break;
      }
      const same = [...(node.parentNode?.children || [])].filter((n) => n.localName === node.localName);
      const nth = same.length > 1 ? `:nth-of-type(${same.indexOf(node) + 1})` : '';
      parts.unshift(CSS.escape(node.localName) + nth);
    }
    return parts.join(' > ');
  }

  /** One selector per shadow root on the way down to the element. */
  function pathTo(el) {
    const path = [];
    for (let node = el; node; node = node.getRootNode().host) path.unshift(pathWithin(node));
    return path;
  }

  function follow(path) {
    let root = document;
    let el = null;
    for (const selector of path) {
      el = root?.querySelector(selector) || null;
      root = el?.shadowRoot;
    }
    return el;
  }

  function linkOf(el) {
    const href = el.getAttribute('href');
    if (!href || href.startsWith('#') || /^javascript:/i.test(href)) return '';
    try {
      const url = new URL(href, location.href);
      return url.origin + url.pathname;
    } catch {
      return '';
    }
  }

  function traits(el) {
    const image = el.matches('img') ? el : el.querySelector('img');
    return {
      tag: el.localName,
      id: steady(el.id) ? el.id : '',
      name: el.getAttribute('data-testid') || el.getAttribute('name') || '',
      link: linkOf(el),
      text: clean(el.innerText),
      label: clean(
        el.getAttribute('aria-label') ||
          el.title ||
          (el.localName === 'input' && el.type !== 'radio' ? el.value : '') ||
          image?.alt,
      ),
      image: (image?.getAttribute('src') || '').split('?')[0].slice(0, 200),
      style: el.getAttribute('class') || '',
    };
  }

  function score(saved, now) {
    if (saved.tag !== now.tag) return 0;
    const same = (key) => (saved[key] && saved[key] === now[key] ? 1 : 0);
    const renamed = saved.text && now.text && saved.text !== now.text;
    return (
      same('id') * 4 +
      (same('name') + same('link') + same('text') + same('label') + same('image')) * 3 +
      same('style') -
      (renamed ? 2 : 0)
    );
  }

  /** Every open shadow root in the page, and the page itself. */
  function roots(root = document, found = []) {
    found.push(root);
    for (const el of root.querySelectorAll('*')) if (el.shadowRoot) roots(el.shadowRoot, found);
    return found;
  }

  /** The elements that look most like the saved one, position aside. */
  function lookalikes(saved, inShadow) {
    let best = ENOUGH;
    let found = [];
    for (const root of inShadow ? roots() : [document]) {
      for (const el of root.querySelectorAll(CSS.escape(saved.tag))) {
        const points = score(saved, traits(el));
        if (points > best) {
          best = points;
          found = [];
        }
        if (points === best) found.push(el);
      }
    }
    return found;
  }

  function describe(el) {
    const path = pathTo(el);
    const saved = traits(el);
    const alike = lookalikes(saved, path.length > 1);
    // a button that nothing else sets apart is only trusted in the place it was picked from
    return { path, traits: saved, placeOnly: !(alike.length === 1 && alike[0] === el) };
  }

  function find({ path, traits: saved, placeOnly }) {
    const placed = follow(path);
    const now = placed && traits(placed);
    const unchanged = now && ['tag', 'text', 'label'].every((key) => now[key] === saved[key]);
    if (placeOnly) return unchanged ? placed : null;
    if (unchanged && (saved.text || saved.label)) return placed;
    const alike = lookalikes(saved, path.length > 1);
    if (alike.length === 1) return alike[0];
    if (alike.includes(placed)) return placed;
    return null;
  }

  function ready(el) {
    const box = el.getBoundingClientRect();
    return (
      box.width > 0 &&
      box.height > 0 &&
      getComputedStyle(el).visibility === 'visible' &&
      !el.matches(':disabled, [aria-disabled="true"]')
    );
  }

  /** A plain link works as soon as it is on the page, before the page's own code has run. */
  const isLink = (el) => el.localName === 'a' && Boolean(linkOf(el));

  function press(el) {
    // a new tab opened by a script is stopped as a pop-up, so the link opens in this one
    const link = el.closest('a[target]');
    if (link && linkOf(link)) link.target = '_self';
    const mouse = { bubbles: true, cancelable: true, composed: true, view: window };
    const pointer = { ...mouse, pointerId: 1, pointerType: 'mouse', isPrimary: true };
    el.dispatchEvent(new PointerEvent('pointerdown', pointer));
    el.dispatchEvent(new MouseEvent('mousedown', mouse));
    el.dispatchEvent(new PointerEvent('pointerup', pointer));
    el.dispatchEvent(new MouseEvent('mouseup', mouse));
    el.click();
  }

  /** The page a rule belongs to. Apps that keep their page after "#/" count it as part of the address. */
  function pageOf(url) {
    const path = url.pathname.replace(/\/+$/, '') || '/';
    return /^#!?\//.test(url.hash) ? path + url.hash.split('?')[0].replace(/\/+$/, '') : path;
  }

  function matches(rule, url) {
    return rule.origin === url.origin && (rule.everyPage || rule.page === pageOf(url));
  }

  /**
   * Whether to draw in dark colours: the user's system is dark, or the page itself is.
   * Some dark-mode extensions invert the whole page, which turns light colours dark and dark ones light.
   */
  function drawDark() {
    const styles = [document.documentElement, document.body]
      .filter(Boolean)
      .map((el) => getComputedStyle(el));
    if (styles.some(({ filter }) => /invert|dark-?reader/i.test(filter))) return false;
    if (matchMedia('(prefers-color-scheme: dark)').matches) return true;
    return styles.some(({ backgroundColor }) => {
      const [r, g, b, alpha = 1] = (backgroundColor.match(/^rgba?\((.*)\)$/)?.[1] || '')
        .split(/[\s,/]+/)
        .map(Number);
      return alpha > 0.5 && 0.299 * r + 0.587 * g + 0.114 * b < 90;
    });
  }

  async function words() {
    const all = globalThis.SITE_WORDS;
    const { uiLang, appLanguage } = await chrome.storage.local.get(['uiLang', 'appLanguage']);
    const browser = chrome.i18n.getUILanguage().toLowerCase().split(/[-_]/)[0];
    const code = [uiLang, appLanguage, browser].find((c) => all[c]) || 'en';
    return { t: all[code], code, dir: ['ar', 'ur', 'fa'].includes(code) ? 'rtl' : 'ltr' };
  }

  globalThis.NafathSites = {
    control,
    describe,
    find,
    ready,
    isLink,
    press,
    pageOf,
    matches,
    drawDark,
    words,
  };
})();
