// NEON SALVAGE — title screen. The hook in one glance: the name, the
// rule, and the key to start. A drifting skiff and a slow starfield sell
// the neon belt before the first shot is fired.
import { GAME_WIDTH, GAME_HEIGHT } from '../config.js';

const FONT = '"Courier New", monospace';

export class TitleScene extends Phaser.Scene {
  constructor() {
    super('Title');
  }

  create() {
    this.add.rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, 0x070b1a).setOrigin(0);
    this.drawStars();

    this.add.text(GAME_WIDTH / 2, 130, 'NEON', {
      fontFamily: FONT, fontSize: '84px', color: '#37f6ff',
    }).setOrigin(0.5);
    this.add.text(GAME_WIDTH / 2, 215, 'SALVAGE', {
      fontFamily: FONT, fontSize: '84px', color: '#ffc93c',
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 320, 'Harvest star-cores. Dodge the rocks.', {
      fontFamily: FONT, fontSize: '22px', color: '#eaf6ff',
    }).setOrigin(0.5);
    this.add.text(GAME_WIDTH / 2, 352, 'Chain pickups for COMBO x5 — cores near rocks pay DARING bonus.', {
      fontFamily: FONT, fontSize: '16px', color: '#8fa3c8',
    }).setOrigin(0.5);

    const ship = this.add.image(GAME_WIDTH / 2, 430, 'ship').setScale(2);
    this.tweens.add({
      targets: ship, y: 414, duration: 1200, yoyo: true, repeat: -1, ease: 'Sine.easeInOut',
    });

    const best = this.registry.get('best') || 0;
    this.add.text(GAME_WIDTH / 2, 480, best > 0 ? `BEST ${best}` : 'NO SALVAGE YET — BE THE FIRST', {
      fontFamily: FONT, fontSize: '18px', color: '#ffe14d',
    }).setOrigin(0.5);

    const start = this.add.text(GAME_WIDTH / 2, 540, 'CLICK OR PRESS SPACE TO FLY', {
      fontFamily: FONT, fontSize: '24px', color: '#59ffa0',
    }).setOrigin(0.5);
    this.tweens.add({
      targets: start, alpha: 0.25, duration: 600, yoyo: true, repeat: -1,
    });

    this.add.text(GAME_WIDTH / 2, 590, 'WASD / ARROWS move · MOUSE aims · CLICK / SPACE fires · P pause · M mute', {
      fontFamily: FONT, fontSize: '14px', color: '#8fa3c8',
    }).setOrigin(0.5);

    this.input.once('pointerdown', () => this.startGame());
    this.input.keyboard.once('keydown-SPACE', () => this.startGame());
    this.input.keyboard.once('keydown-ENTER', () => this.startGame());
    this.time.delayedCall(600, () => { window.__shotReady = true; });
  }

  drawStars() {
    const g = this.add.graphics();
    for (let i = 0; i < 130; i += 1) {
      const x = Math.random() * GAME_WIDTH;
      const y = Math.random() * GAME_HEIGHT;
      const size = Math.random() < 0.85 ? 1 : 2;
      const shade = Math.random() < 0.7 ? 0x8fa3c8 : 0xeaf6ff;
      g.fillStyle(shade, 0.4 + Math.random() * 0.6);
      g.fillCircle(x, y, size);
    }
  }

  startGame() {
    this.scene.start('Game');
  }
}
