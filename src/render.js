import {
  BUMP_DURATION,
  COLORS,
  VIEWPORT_H,
  VIEWPORT_W,
} from './constants.js';

const EMPTY = new Map();

export function render(ctx, level, player, camera, sprites = EMPTY) {
  ctx.fillStyle = COLORS.sky;
  ctx.fillRect(0, 0, VIEWPORT_W, VIEWPORT_H);

  const camLeft = camera.x;
  const camRight = camera.x + VIEWPORT_W;

  const obstacleSprite = sprites.get('obstacle');
  const cvBoxSprite = sprites.get('cv-box');
  const cvBoxUsedSprite = sprites.get('cv-box-used');
  const playerSprite = sprites.get('player');

  for (const e of level.entities) {
    if (e.x + e.w < camLeft || e.x > camRight) continue;
    const sx = Math.round(e.x - camera.x);
    let sy = Math.round(e.y - camera.y);

    if (e.type === 'ground') {
      ctx.fillStyle = COLORS.ground;
      ctx.fillRect(sx, sy, e.w, e.h);
      ctx.fillStyle = COLORS.groundTop;
      ctx.fillRect(sx, sy, e.w, Math.min(4, e.h));
    } else if (e.type === 'obstacle') {
      if (obstacleSprite) {
        ctx.drawImage(obstacleSprite, sx, sy, e.w, e.h);
      } else {
        ctx.fillStyle = COLORS.obstacle;
        ctx.beginPath();
        ctx.moveTo(sx, sy + e.h);
        ctx.lineTo(sx + e.w / 2, sy);
        ctx.lineTo(sx + e.w, sy + e.h);
        ctx.closePath();
        ctx.fill();
      }
    } else if (e.type === 'cv-box') {
      const bumpOffset =
        e.bumpT > 0
          ? -Math.sin((1 - e.bumpT / BUMP_DURATION) * Math.PI) * 8
          : 0;
      sy += Math.round(bumpOffset);

      const usedSprite = e.used && cvBoxUsedSprite ? cvBoxUsedSprite : null;
      const baseSprite = !e.used ? cvBoxSprite : null;

      if (usedSprite) {
        ctx.drawImage(usedSprite, sx, sy, e.w, e.h);
      } else if (baseSprite) {
        ctx.drawImage(baseSprite, sx, sy, e.w, e.h);
      } else if (e.used && cvBoxSprite) {
        ctx.save();
        ctx.filter = 'grayscale(1) brightness(0.7)';
        ctx.drawImage(cvBoxSprite, sx, sy, e.w, e.h);
        ctx.restore();
      } else {
        const fill = e.used ? COLORS.cvBoxUsed : COLORS.cvBox;
        const stroke = e.used ? COLORS.cvBoxUsedOutline : COLORS.cvBoxOutline;
        ctx.fillStyle = fill;
        ctx.fillRect(sx, sy, e.w, e.h);
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 2;
        ctx.strokeRect(sx + 1, sy + 1, e.w - 2, e.h - 2);
        ctx.fillStyle = e.used ? COLORS.cvBoxUsedOutline : COLORS.cvBoxGlyph;
        ctx.font = 'bold 22px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(e.used ? '·' : '?', sx + e.w / 2, sy + e.h / 2 + 1);
      }
    }
  }

  const psx = Math.round(player.x - camera.x);
  const psy = Math.round(player.y - camera.y);
  if (playerSprite) {
    ctx.drawImage(playerSprite, psx, psy, player.w, player.h);
  } else {
    ctx.fillStyle = COLORS.player;
    ctx.fillRect(psx, psy, player.w, player.h);
    ctx.strokeStyle = COLORS.playerOutline;
    ctx.lineWidth = 2;
    ctx.strokeRect(psx + 1, psy + 1, player.w - 2, player.h - 2);
  }
}
