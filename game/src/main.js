// NEON SALVAGE — boot. Loads Phaser from the vendored build beside this
// file (no network, ever), builds every texture once, then opens the
// title — or a staged screenshot scene when the page carries ?shot=.
import { GAME_WIDTH, GAME_HEIGHT } from './config.js';
import { makeTextures } from './textures.js';
import { TitleScene } from './scenes/title.js';
import { GameScene } from './scenes/game.js';
import { GameOverScene } from './scenes/gameover.js';
import { stageShot } from './shots.js';

const Phaser = window.Phaser;

class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  create() {
    makeTextures(this);
    const params = new URLSearchParams(window.location.search);
    const shot = params.get('shot');
    if (shot) {
      stageShot(this, shot);
    } else {
      this.scene.start('Title');
    }
  }
}

const game = new Phaser.Game({
  type: Phaser.AUTO,
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  parent: 'game',
  backgroundColor: '#070b1a',
  physics: {
    default: 'arcade',
    arcade: { gravity: { x: 0, y: 0 }, debug: false },
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [BootScene, TitleScene, GameScene, GameOverScene],
});

// Expose the game for the play-test harness: it reads state to assert the
// game actually runs, instead of trusting that the page merely loaded.
window.__neonSalvage = game;
