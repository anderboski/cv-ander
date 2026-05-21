export function aabbOverlap(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}

export function moveAndCollide(e, dx, dy, solids) {
  const minDim = Math.min(e.w, e.h);
  const steps = Math.max(
    1,
    Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / (minDim * 0.5)),
  );
  const sx = dx / steps;
  const sy = dy / steps;

  let grounded = false;
  const hitCeilingRects = [];
  const hitGroundRects = [];

  for (let i = 0; i < steps; i++) {
    e.x += sx;
    for (const r of solids) {
      if (!aabbOverlap(e, r)) continue;
      if (sx > 0) e.x = r.x - e.w;
      else if (sx < 0) e.x = r.x + r.w;
      e.vx = 0;
    }

    e.y += sy;
    for (const r of solids) {
      if (!aabbOverlap(e, r)) continue;
      if (sy > 0) {
        e.y = r.y - e.h;
        grounded = true;
        hitGroundRects.push(r);
      } else if (sy < 0) {
        e.y = r.y + r.h;
        hitCeilingRects.push(r);
      }
      e.vy = 0;
    }
  }

  return { grounded, hitCeilingRects, hitGroundRects };
}
