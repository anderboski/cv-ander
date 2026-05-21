import level1 from './levels/level1.json';
import { Game } from './game.js';
import { loadLevel } from './level.js';
import { loadSprites } from './sprites.js';
import { initUi, showMessage } from './ui.js';

const canvas = document.getElementById('canvas');
const messageEl = document.getElementById('message');
const ctx = canvas.getContext('2d');

const level = loadLevel(level1);
const sprites = await loadSprites();

const game = new Game(ctx, level, sprites, {
  onCvBoxHit: (box) => showMessage(box.message),
});

initUi(messageEl, game);
game.start();
