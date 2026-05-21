export function loadLevel(json) {
  const entities = json.entities.map((e) => ({
    id: e.id,
    type: e.type,
    x: e.x,
    y: e.y,
    w: e.w,
    h: e.h,
    message: e.message,
    used: false,
    bumpT: 0,
  }));

  return {
    name: json.name,
    width: json.width,
    height: json.height,
    spawn: { x: json.spawn.x, y: json.spawn.y },
    entities,
    solids: entities,
  };
}

export function resetLevel(level) {
  for (const e of level.entities) {
    if (e.type === 'cv-box') {
      e.used = false;
      e.bumpT = 0;
    }
  }
}
