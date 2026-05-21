import {
  BUMP_DURATION,
  GRAVITY,
  JUMP_CUT_MULTIPLIER,
  JUMP_VELOCITY,
  MAX_FALL_SPEED,
  MOVE_SPEED,
  PLAYER_H,
  PLAYER_W,
} from './constants.js';
import { aabbOverlap, moveAndCollide } from './physics.js';
import { consumeJustPressed, consumeJustReleased, isDown } from './input.js';

export function createPlayer(spawnX, spawnY) {
  return {
    x: spawnX,
    y: spawnY,
    w: PLAYER_W,
    h: PLAYER_H,
    vx: 0,
    vy: 0,
    grounded: false,
    spawnX,
    spawnY,
  };
}

export function respawnPlayer(player) {
  player.x = player.spawnX;
  player.y = player.spawnY;
  player.vx = 0;
  player.vy = 0;
  player.grounded = false;
}

export function updatePlayer(player, level, dt, onCvBoxHit, onObstacleHit) {
  const moveDir =
    (isDown('right') ? 1 : 0) - (isDown('left') ? 1 : 0);
  player.vx = moveDir * MOVE_SPEED;

  if (consumeJustPressed('jump') && player.grounded) {
    player.vy = JUMP_VELOCITY;
    player.grounded = false;
  }

  if (consumeJustReleased('jump') && player.vy < 0) {
    player.vy *= JUMP_CUT_MULTIPLIER;
  }

  player.vy += GRAVITY * dt;
  if (player.vy > MAX_FALL_SPEED) player.vy = MAX_FALL_SPEED;

  const vyBefore = player.vy;
  const { grounded, hitCeilingRects } = moveAndCollide(
    player,
    player.vx * dt,
    player.vy * dt,
    level.solids,
  );
  player.grounded = grounded;

  if (vyBefore < 0) {
    for (const r of hitCeilingRects) {
      if (r.type === 'cv-box' && !r.used) {
        r.used = true;
        r.bumpT = BUMP_DURATION;
        onCvBoxHit(r);
      }
    }
  }

  for (const r of level.entities) {
    if (r.type !== 'obstacle') continue;
    if (aabbOverlap(player, r)) {
      onObstacleHit();
      return;
    }
  }
}
