// NEON SALVAGE — game over. The final score is the whole point of the
// screen, with the wave reached and the best beside it, and one key to
// fly again at once: arcade restarts are instant, never a menu maze.
import { GAME_WIDTH, GAME_HEIGHT } from '../config.js';

const FONT = '"Courier New", monospace';

export class GameOverScene extends Phaser.Scene {
  constructor() {
    super('GameOver');
  }

  init(data) {
    this.finalScore = data.score || 0;
    this.waveReached = data.wave || 1;
    this.best = data.best || 0;
  }

  create() {
    this.add.rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, 0x070b1a).setOrigin(0);

    this.add.text(GAME_WIDTH / 2, 120, 'GAME OVER', {
      fontFamily: FONT, fontSize: '64px', color: '#ff5470',
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 210, 'FINAL SCORE', {
      fontFamily: FONT, fontSize: '22px', color: '#8fa3c8',
    }).setOrigin(0.5);
    this.add.text(GAME_WIDTH / 2, 260, `${this.finalScore}`, {
      fontFamily: FONT, fontSize: '72px', color: '#ffe14d',
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 350, `WAVE REACHED  ${this.waveReached}      BEST  ${this.best}`, {
      fontFamily: FONT, fontSize: '20px', color: '#eaf6ff',
    }).setOrigin(0.5);

    const verdict = this.finalScore >= this.best && this.finalScore > 0
      ? 'NEW BEST SALVAGE!'
      : 'THE BELT KEEPS ITS SECRETS — FLY AGAIN';
    this.add.text(GAME_WIDTH / 2, 410, verdict, {
      fontFamily: FONT, fontSize: '18px', color: '#59ffa0',
    }).setOrigin(0.5);

    const again = this.add.text(GAME_WIDTH / 2, 490, 'PRESS R OR CLICK TO FLY AGAIN', {
      fontFamily: FONT, fontSize: '24px', color: '#37f6ff',
    }).setOrigin(0.5);
    this.tweens.add({
      targets: again, alpha: 0.25, duration: 600, yoyo: true, repeat: -1,
    });

    this.input.once('pointerdown', () => this.scene.start('Game'));
    this.input.keyboard.once('keydown-R', () => this.scene.start('Game'));
    this.input.keyboard.once('keydown-ENTER', () => this.scene.start('Game'));
    this.input.keyboard.once('keydown-SPACE', () => this.scene.start('Game'));
    this.time.delayedCall(600, () => { window.__shotReady = true; });
  }
}
