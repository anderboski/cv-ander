import { CAMERA_LERP, PLAYER_W, VIEWPORT_W } from './constants.js';

export class Camera {
  constructor() {
    this.x = 0;
    this.y = 0;
  }

  snapTo(targetX, level) {
    const desired = targetX + PLAYER_W / 2 - VIEWPORT_W / 2;
    this.x = clamp(desired, 0, Math.max(0, level.width - VIEWPORT_W));
    this.y = 0;
  }

  update(targetX, _targetY, level) {
    const desired = targetX + PLAYER_W / 2 - VIEWPORT_W / 2;
    this.x += (desired - this.x) * CAMERA_LERP;
    this.x = clamp(this.x, 0, Math.max(0, level.width - VIEWPORT_W));
    this.y = 0;
  }

  worldToScreen(wx, wy) {
    return { sx: wx - this.x, sy: wy - this.y };
  }
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}
