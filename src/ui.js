let messageEl = null;
let contentEl = null;
let cardEl = null;
let gameRef = null;
let open = false;

export function initUi(messageElement, game) {
  messageEl = messageElement;
  contentEl = messageEl.querySelector('#message-content');
  cardEl = messageEl.querySelector('#message-card');
  gameRef = game;

  messageEl.addEventListener('click', () => {
    if (open) hideMessage();
  });
  if (cardEl) {
    cardEl.addEventListener('click', (e) => {
      const target = e.target;
      if (target instanceof HTMLAnchorElement) return;
      e.stopPropagation();
    });
  }
  window.addEventListener('keydown', (e) => {
    if (!open) return;
    if (e.key === 'Escape' || e.code === 'Space' || e.key === 'Enter') {
      e.preventDefault();
      hideMessage();
    }
  });
}

export function showMessage(html) {
  if (!messageEl || !contentEl) return;
  contentEl.innerHTML = html;
  messageEl.classList.remove('hidden');
  open = true;
  if (gameRef) gameRef.pause();
}

export function hideMessage() {
  if (!messageEl) return;
  messageEl.classList.add('hidden');
  open = false;
  if (gameRef) gameRef.resume();
}

export function isMessageOpen() {
  return open;
}
