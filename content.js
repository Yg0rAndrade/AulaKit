/*
 * Privacidade WhatsApp Web - content script
 * Aplica/remova as classes de privacidade no <html> conforme as
 * configuracoes salvas. Roda em document_start para ja iniciar
 * borrado antes da tela carregar (evita "vazar" mensagens na gravacao).
 */

const DEFAULTS = {
  enabled: true,       // comeca borrado por seguranca
  blurAmount: 9,       // intensidade do blur em px
  hoverReveal: false,  // revelar ao passar o mouse
  blurOpenChat: false  // borrar tambem a conversa aberta (msgs + cabecalho)
};

const root = document.documentElement;

function apply(state) {
  const s = Object.assign({}, DEFAULTS, state || {});
  root.style.setProperty('--wa-blur', s.blurAmount + 'px');
  root.classList.toggle('wa-privacy-on', !!s.enabled);
  root.classList.toggle('wa-hover-reveal', !!s.hoverReveal);
  root.classList.toggle('wa-blur-open-chat', !!s.blurOpenChat);
}

// Estado inicial
chrome.storage.local.get(DEFAULTS, apply);

// Reage a mudancas feitas no popup ou em outra aba
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local') return;
  chrome.storage.local.get(DEFAULTS, apply);
});

// Reage ao atalho de teclado (vem do background)
chrome.runtime.onMessage.addListener((msg) => {
  if (msg && msg.type === 'toggle-privacy') {
    chrome.storage.local.get(DEFAULTS, (state) => {
      chrome.storage.local.set({ enabled: !state.enabled });
    });
  }
});
