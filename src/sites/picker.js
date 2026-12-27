/**
 * Lets the user point at the Nafath button of a site. Added to the page only when they ask for it.
 */
(async function () {
  'use strict';

  if (globalThis.nafathPicking) return;
  globalThis.nafathPicking = true;

  const { control, describe, press, pageOf, drawDark, words } = globalThis.NafathSites;
  const { t, code, dir } = await words();

  const host = document.createElement('div');
  host.style.cssText = 'all: initial; position: fixed; inset: 0; z-index: 2147483647;';
  const root = host.attachShadow({ mode: 'closed' });
  root.innerHTML = `
    <style>
      [hidden] { display: none !important; }
      .cover { position: fixed; inset: 0; cursor: crosshair; }
      .box {
        position: fixed; pointer-events: none; border: 3px solid #0b7a6c; border-radius: 8px;
        background: rgb(11 122 108 / 18%); box-shadow: 0 0 0 2px #fff;
      }
      .bar {
        position: fixed; left: 50%; bottom: 20px; transform: translateX(-50%); box-sizing: border-box;
        width: max-content; max-width: min(440px, calc(100vw - 24px)); padding: 14px 16px;
        border: 1px solid light-dark(#e1e4ea, #333744); border-radius: 12px;
        background: light-dark(#fff, #1c1e25); color: light-dark(#171a21, #eceef3);
        font: 14px/1.55 'Segoe UI', system-ui, Tahoma, sans-serif;
        box-shadow: 0 6px 24px rgb(0 0 0 / 30%);
      }
      .bar.top { bottom: auto; top: 20px; }
      p { margin: 0; font-weight: 600; }
      label { display: flex; align-items: center; gap: 8px; margin-top: 10px; cursor: pointer; }
      input { accent-color: #0b7a6c; width: 16px; height: 16px; margin: 0; }
      .buttons { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
      button {
        font: inherit; font-weight: 600; color: inherit; background: none; cursor: pointer;
        border: 1px solid light-dark(#c9cdd6, #4a4f5e); border-radius: 8px; padding: 7px 14px;
      }
      button.main { background: #0b7a6c; border-color: #0b7a6c; color: #fff; }
      :focus-visible { outline: 2px solid light-dark(#0b7a6c, #a3cdc8); outline-offset: 2px; }
    </style>
    <div class="cover"></div>
    <div class="box" hidden></div>
    <div class="bar" role="dialog">
      <p role="status"></p>
      <label hidden><input type="checkbox" /><span></span></label>
      <div class="buttons">
        <button class="main" id="yes" hidden></button>
        <button id="again" hidden></button>
        <button id="close"></button>
      </div>
    </div>`;

  const $ = (selector) => root.querySelector(selector);
  const [cover, box, bar, text, option] = ['.cover', '.box', '.bar', 'p', 'label'].map($);
  const [yes, again, close] = ['#yes', '#again', '#close'].map($);
  bar.dir = dir;
  bar.style.colorScheme = drawDark() ? 'dark' : 'light';
  bar.lang = code;
  bar.setAttribute('aria-label', t.siteAdd);
  $('label span').textContent = t.siteEveryPage;
  again.textContent = t.siteAgain;
  close.textContent = t.siteClose;

  let step = 'pick'; // pick, confirm, saved
  let target = null;

  function elementAt(x, y) {
    let scope = document;
    let found = null;
    for (;;) {
      const el = scope.elementsFromPoint(x, y).find((n) => n !== host && n.getRootNode() === scope);
      if (!el || el === found) return found;
      found = el;
      if (!el.shadowRoot) return found;
      scope = el.shadowRoot;
    }
  }

  function outline() {
    box.hidden = !target?.isConnected;
    if (box.hidden) return;
    const r = target.getBoundingClientRect();
    box.style.cssText = `left:${r.left - 5}px;top:${r.top - 5}px;width:${r.width + 4}px;height:${r.height + 4}px`;
    bar.classList.toggle('top', r.bottom > innerHeight - 190 && r.top > 190);
  }

  function go(next) {
    step = next;
    text.textContent = { pick: t.sitePick, confirm: t.siteConfirm, saved: t.siteSaved }[step];
    cover.style.cursor = step === 'pick' ? '' : 'default';
    option.hidden = again.hidden = step !== 'confirm';
    yes.hidden = step === 'pick';
    yes.textContent = step === 'saved' ? t.sitePressNow : t.siteSave;
    if (step === 'pick') target = null;
    else yes.focus();
    outline();
  }

  function finish() {
    removeEventListener('keydown', onKey, true);
    removeEventListener('scroll', outline, true);
    removeEventListener('resize', outline);
    host.remove();
    globalThis.nafathPicking = false;
    // lets the background script give back a permission that ended up unused
    chrome.runtime.sendMessage({ type: 'picker-closed' }).catch(() => {});
  }

  async function save() {
    const button = describe(target);
    const { sites = [], sitesOff = [] } = await chrome.storage.local.get(['sites', 'sitesOff']);
    const rule = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      origin: location.origin,
      page: pageOf(location),
      everyPage: $('input').checked,
      label: button.traits.text || button.traits.label,
      button,
    };
    const same = (r) =>
      r.origin === rule.origin &&
      (r.everyPage || rule.everyPage || r.page === rule.page) &&
      r.button.path.join() === button.path.join();
    await chrome.storage.local.set({
      sites: [...sites.filter((r) => !same(r)), rule],
      sitesOff: sitesOff.filter((origin) => origin !== rule.origin),
    });
    go('saved');
  }

  function onKey(event) {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    event.stopImmediatePropagation();
    finish();
  }

  cover.addEventListener('pointermove', (event) => {
    if (step !== 'pick') return;
    const el = elementAt(event.clientX, event.clientY);
    target = el && control(el);
    outline();
  });
  cover.addEventListener('click', (event) => {
    if (step !== 'pick') return;
    const el = elementAt(event.clientX, event.clientY);
    if (!el || el === document.documentElement || el === document.body) return;
    if (el.matches('iframe, frame')) {
      text.textContent = t.siteFrame;
      return;
    }
    target = control(el);
    go('confirm');
  });
  yes.addEventListener('click', () => {
    if (step === 'confirm') {
      save();
    } else {
      const el = target;
      finish();
      if (el.isConnected) press(el);
    }
  });
  again.addEventListener('click', () => go('pick'));
  close.addEventListener('click', finish);
  // keep the page from seeing clicks and keys meant for this panel
  for (const type of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click', 'keydown', 'focusin']) {
    root.addEventListener(type, (event) => event.stopPropagation());
  }
  addEventListener('keydown', onKey, true);
  addEventListener('scroll', outline, true);
  addEventListener('resize', outline);

  // everything outside an open modal dialog ignores the mouse, so the panel joins the dialog
  (document.querySelector('dialog:modal') || document.documentElement).append(host);
  go('pick');
})();
