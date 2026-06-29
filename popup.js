const DEFAULTS = {
  enabled: true,
  blurAmount: 9,
  hoverReveal: false,
  blurOpenChat: false
};

const $enabled = document.getElementById('enabled');
const $blur = document.getElementById('blurAmount');
const $blurValue = document.getElementById('blurValue');
const $hover = document.getElementById('hoverReveal');
const $openChat = document.getElementById('blurOpenChat');
const $status = document.getElementById('statusText');

function render(state) {
  $enabled.checked = state.enabled;
  $blur.value = state.blurAmount;
  $blurValue.textContent = state.blurAmount + 'px';
  $hover.checked = state.hoverReveal;
  $openChat.checked = state.blurOpenChat;
  $status.textContent = state.enabled ? 'Ativado' : 'Desativado';
  document.body.classList.toggle('off', !state.enabled);
}

chrome.storage.local.get(DEFAULTS, render);

$enabled.addEventListener('change', () => {
  chrome.storage.local.set({ enabled: $enabled.checked });
  $status.textContent = $enabled.checked ? 'Ativado' : 'Desativado';
  document.body.classList.toggle('off', !$enabled.checked);
});

$blur.addEventListener('input', () => {
  $blurValue.textContent = $blur.value + 'px';
  chrome.storage.local.set({ blurAmount: parseInt($blur.value, 10) });
});

$hover.addEventListener('change', () => {
  chrome.storage.local.set({ hoverReveal: $hover.checked });
});

$openChat.addEventListener('change', () => {
  chrome.storage.local.set({ blurOpenChat: $openChat.checked });
});
