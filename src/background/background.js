/**
 * Keeps the button-pressing script registered on the sites the user added, and only on those.
 */
(function () {
  'use strict';

  const SCRIPT_ID = 'saved-sites';
  const PAGE_FILES = ['sites/words.js', 'sites/locate.js'];
  const OWN = chrome.runtime.getManifest().host_permissions;

  // patterns leave the port out, Firefox does not accept one
  function patternOf(origin) {
    const url = new URL(origin);
    return `${url.protocol}//${url.hostname}/*`;
  }

  async function savedPatterns() {
    const { sites = [] } = await chrome.storage.local.get('sites');
    return [...new Set(sites.map((site) => patternOf(site.origin)))];
  }

  async function sync() {
    const matches = [];
    for (const pattern of await savedPatterns()) {
      if (await chrome.permissions.contains({ origins: [pattern] })) matches.push(pattern);
    }
    const [registered] = await chrome.scripting.getRegisteredContentScripts({ ids: [SCRIPT_ID] });
    if (registered) await chrome.scripting.unregisterContentScripts({ ids: [SCRIPT_ID] });
    if (!matches.length) return;
    await chrome.scripting.registerContentScripts([
      { id: SCRIPT_ID, matches, js: [...PAGE_FILES, 'sites/press.js'], runAt: 'document_end' },
    ]);
  }

  /** Give back access to sites that no longer have a button. */
  async function dropUnused() {
    const used = await savedPatterns();
    const { origins = [] } = await chrome.permissions.getAll();
    const unused = origins.filter((origin) => !OWN.includes(origin) && !used.includes(origin));
    if (unused.length) await chrome.permissions.remove({ origins: unused });
  }

  // one at a time, so two changes in a row cannot register the script twice
  let queue = Promise.resolve();
  function run(...tasks) {
    for (const task of tasks) {
      queue = queue.then(task).catch((error) => console.warn('[Nafath-QuickLogin]', error));
    }
    return queue;
  }

  /**
   * The browser's permission question can close the popup, so the popup leaves the tab here
   * and whichever comes first, its message or the granted permission, starts the picker.
   */
  async function startPicker() {
    const { picking } = await chrome.storage.session.get('picking');
    if (!picking) return;
    if (!(await chrome.permissions.contains({ origins: [picking.pattern] }))) return;
    await chrome.storage.session.remove('picking');
    await chrome.scripting.executeScript({
      target: { tabId: picking.tabId },
      files: [...PAGE_FILES, 'sites/picker.js'],
    });
  }

  chrome.permissions.onAdded.addListener(() => run(startPicker, sync));
  chrome.permissions.onRemoved.addListener(() => run(sync));
  chrome.runtime.onInstalled.addListener(() => run(sync));
  chrome.runtime.onStartup.addListener(() => run(dropUnused, sync));
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local' || !changes.sites) return;
    const count = (list) => list?.length || 0;
    const removed = count(changes.sites.newValue) < count(changes.sites.oldValue);
    run(...(removed ? [dropUnused, sync] : [sync]));
  });
  chrome.runtime.onMessage.addListener((message) => {
    if (message?.type === 'start-picker') run(startPicker);
    if (message?.type === 'picker-closed') run(dropUnused);
  });
})();
