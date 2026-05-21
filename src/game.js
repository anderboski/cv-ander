import { FIXED_DT, MAX_FRAME_DT } from './constants.js';
import { Camera } from './camera.js';
import { endFrame, initInput } from './input.js';
import { resetLevel } from './level.js';
import { createPlayer, respawnPlayer, updatePlayer } from './player.js';
import { render } from './render.js';

export class Game {
  constructor(ctx, level, sprites = new Map(), callbacks = {}) {
    this.ctx = ctx;
    this.level = level;
    this.sprites = sprites;
    this.callbacks = callbacks;
    this.player = createPlayer(level.spawn.x, level.spawn.y);
    this.camera = new Camera();
    this.camera.snapTo(this.player.x, this.level);

    this.running = false;
    this.paused = false;
    this.accumulator = 0;
    this.lastTime = 0;
    this._frame = this._frame.bind(this);
  }

  start() {
    if (this.running) return;
    initInput();
    this.running = true;
    this.lastTime = performance.now();
    requestAnimationFrame(this._frame);
  }

  stop() {
    this.running = false;
  }

  pause() {
    this.paused = true;
  }

  resume() {
    if (!this.paused) return;
    this.paused = false;
    this.lastTime = performance.now();
    this.accumulator = 0;
  }

  respawn() {
    respawnPlayer(this.player);
    resetLevel(this.level);
    this.camera.snapTo(this.player.x, this.level);
  }

  _frame(now) {
    if (!this.running) return;
    const elapsed = (now - this.lastTime) / 1000;
    this.lastTime = now;
    const dt = Math.min(elapsed, MAX_FRAME_DT);

    if (!this.paused) {
      this.accumulator += dt;
      while (this.accumulator >= FIXED_DT) {
        this._update(FIXED_DT);
        this.accumulator -= FIXED_DT;
      }
    }

    render(this.ctx, this.level, this.player, this.camera, this.sprites);
    endFrame();
    requestAnimationFrame(this._frame);
  }

  _update(dt) {
    updatePlayer(
      this.player,
      this.level,
      dt,
      this.callbacks.onCvBoxHit || noop,
      this.callbacks.onObstacleHit || (() => this.respawn()),
    );
    this.camera.update(this.player.x, this.player.y, this.level);

    for (const e of this.level.entities) {
      if (e.type === 'cv-box' && e.bumpT > 0) {
        e.bumpT = Math.max(0, e.bumpT - dt);
      }
    }
  }
}

function noop() {}
