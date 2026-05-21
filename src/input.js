const KEY_TO_ACTION = {
  ArrowLeft: 'left',
  KeyA: 'left',
  ArrowRight: 'right',
  KeyD: 'right',
  ArrowUp: 'jump',
  KeyW: 'jump',
  Space: 'jump',
};

const held = new Set();
const justPressed = new Set();
const justReleased = new Set();

export function initInput() {
  window.addEventListener('keydown', (e) => {
    const action = KEY_TO_ACTION[e.code];
    if (!action) return;
    if (action === 'jump') e.preventDefault();
    if (!held.has(action)) justPressed.add(action);
    held.add(action);
  });

  window.addEventListener('keyup', (e) => {
    const action = KEY_TO_ACTION[e.code];
    if (!action) return;
    if (held.has(action)) justReleased.add(action);
    held.delete(action);
  });

  window.addEventListener('blur', () => {
    held.clear();
    justPressed.clear();
    justReleased.clear();
  });
}

export function isDown(action) {
  return held.has(action);
}

export function consumeJustPressed(action) {
  if (justPressed.has(action)) {
    justPressed.delete(action);
    return true;
  }
  return false;
}

export function consumeJustReleased(action) {
  if (justReleased.has(action)) {
    justReleased.delete(action);
    return true;
  }
  return false;
}

export function endFrame() {
  justPressed.clear();
  justReleased.clear();
}
