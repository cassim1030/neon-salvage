// NEON SALVAGE — procedural art. Every sprite is drawn once with Phaser
// Graphics into a texture, so the game ships no image files at all: the
// art is code, it loads offline, and nothing is borrowed from anyone.
import { COLORS } from './config.js';

function shipTexture(scene) {
  const g = scene.make.graphics({ x: 0, y: 0, add: false });
  g.fillStyle(COLORS.shipDark, 1);
  g.fillTriangle(16, 0, 0, 26, 32, 26);
  g.fillStyle(COLORS.ship, 1);
  g.fillTriangle(16, 2, 4, 24, 28, 24);
  g.fillStyle(0xffffff, 1);
  g.fillCircle(16, 13, 3);
  g.generateTexture('ship', 32, 28);
  g.destroy();
}

function shardTexture(scene, key, radius, color, dark) {
  const g = scene.make.graphics({ x: 0, y: 0, add: false });
  const points = [];
  const n = 7;
  for (let i = 0; i < n; i += 1) {
    const a = (i / n) * Math.PI * 2;
    const r = radius * (0.75 + ((i * 37) % 10) / 40);
    points.push(new Phaser.Math.Vector2(
      radius + Math.cos(a) * r,
      radius + Math.sin(a) * r,
    ));
  }
  g.fillStyle(dark, 1);
  g.fillPoints(points, true);
  g.lineStyle(2, color, 1);
  g.strokePoints(points, true);
  g.generateTexture(key, radius * 2 + 4, radius * 2 + 4);
  g.destroy();
}

function coreTexture(scene) {
  const g = scene.make.graphics({ x: 0, y: 0, add: false });
  g.fillStyle(COLORS.coreGlow, 0.35);
  g.fillCircle(16, 16, 15);
  g.fillStyle(COLORS.core, 1);
  const star = [];
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 === 0 ? 12 : 5;
    star.push(new Phaser.Math.Vector2(16 + Math.cos(a) * r, 16 + Math.sin(a) * r));
  }
  g.fillPoints(star, true);
  g.fillStyle(0xffffff, 1);
  g.fillCircle(16, 16, 3);
  g.generateTexture('core', 32, 32);
  g.destroy();
}

function boltTexture(scene) {
  const g = scene.make.graphics({ x: 0, y: 0, add: false });
  g.fillStyle(COLORS.bolt, 1);
  g.fillRoundedRect(0, 0, 14, 4, 2);
  g.fillStyle(0xffffff, 1);
  g.fillRoundedRect(8, 0, 6, 4, 2);
  g.generateTexture('bolt', 14, 4);
  g.destroy();
}

function shieldTexture(scene) {
  const g = scene.make.graphics({ x: 0, y: 0, add: false });
  g.lineStyle(3, COLORS.shield, 1);
  g.strokeCircle(16, 16, 12);
  g.fillStyle(COLORS.shield, 1);
  g.fillCircle(16, 16, 4);
  g.generateTexture('shield-pickup', 32, 32);
  g.destroy();
}

function particleTexture(scene) {
  const g = scene.make.graphics({ x: 0, y: 0, add: false });
  g.fillStyle(0xffffff, 1);
  g.fillCircle(4, 4, 4);
  g.generateTexture('dot', 8, 8);
  g.destroy();
}

// Build every texture once. Called from the boot scene before any other
// scene draws, so no scene ever waits on art.
export function makeTextures(scene) {
  shipTexture(scene);
  shardTexture(scene, 'shard-small', 12, COLORS.shard, COLORS.shardDark);
  shardTexture(scene, 'shard-big', 24, COLORS.shard, COLORS.shardDark);
  shardTexture(scene, 'hunter', 16, COLORS.hunter, 0x7a2438);
  coreTexture(scene);
  boltTexture(scene);
  shieldTexture(scene);
  particleTexture(scene);
}
