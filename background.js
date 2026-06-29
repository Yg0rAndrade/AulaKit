/*
 * Privacidade WhatsApp Web - service worker
 * Trata o atalho de teclado global (Alt+Shift+P) e repassa para a aba
 * do WhatsApp. Tambem garante os valores padrao na instalacao.
 */

const DEFAULTS = {
  enabled: true,
  blurAmount: 9,
  hoverReveal: false,
  blurOpenChat: false
};

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.get(DEFAULTS, (state) => {
    chrome.storage.local.set(Object.assign({}, DEFAULTS, state));
  });
});

chrome.commands.onCommand.addListener((command) => {
  if (command !== 'toggle-privacy') return;
  chrome.tabs.query({ url: 'https://web.whatsapp.com/*' }, (tabs) => {
    for (const tab of tabs) {
      chrome.tabs.sendMessage(tab.id, { type: 'toggle-privacy' }).catch(() => {});
    }
  });
});
