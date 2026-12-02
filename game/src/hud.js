// NEON SALVAGE — the heads-up display. Score at the top, lives counted
// in the top-right corner, the wave number at the top-left, and a combo
// bar under the score: everything the arcade brief asks a screenshot to
// show, in one screen, in the game's own type and colour.
import { GAME_WIDTH, COLORS } from './config.js';

const FONT = '"Courier New", monospace';

export function createHud(scene) {
  const hud = {};

  hud.waveText = scene.add.text(16, 10, 'WAVE 1', {
    fontFamily: FONT, fontSize: '22px', color: '#eaf6ff',
  }).setDepth(10);

  hud.scoreText = scene.add.text(GAME_WIDTH / 2, 8, 'SCORE 0', {
    fontFamily: FONT, fontSize: '28px', color: '#ffe14d',
  }).setOrigin(0.5, 0).setDepth(10);

  hud.bestText = scene.add.text(GAME_WIDTH / 2, 40, 'BEST 0', {
    fontFamily: FONT, fontSize: '14px', color: '#8fa3c8',
  }).setOrigin(0.5, 0).setDepth(10);

  hud.comboText = scene.add.text(GAME_WIDTH / 2, 62, '', {
    fontFamily: FONT, fontSize: '16px', color: '#ffc93c',
  }).setOrigin(0.5, 0).setDepth(10);

  hud.livesIcons = [];
  for (let i = 0; i < 3; i += 1) {
    const icon = scene.add.image(GAME_WIDTH - 24 - i * 30, 26, 'ship')
      .setScale(0.7).setDepth(10);
    hud.livesIcons.push(icon);
  }
  hud.shieldText = scene.add.text(GAME_WIDTH - 16, 44, '', {
    fontFamily: FONT, fontSize: '14px', color: '#59ffa0',
  }).setOrigin(1, 0).setDepth(10);

  hud.banner = scene.add.text(GAME_WIDTH / 2, GAME_WIDTH * 0.22, '', {
    fontFamily: FONT, fontSize: '34px', color: '#37f6ff',
  }).setOrigin(0.5).setDepth(10).setAlpha(0);

  hud.update = (state) => {
    hud.waveText.setText(`WAVE ${state.wave}`);
    hud.scoreText.setText(`SCORE ${state.score}`);
    hud.bestText.setText(`BEST ${Math.max(state.best, state.score)}`);
    hud.comboText.setText(state.combo > 1 ? `COMBO x${state.combo}` : '');
    hud.livesIcons.forEach((icon, i) => {
      icon.setVisible(i < state.lives);
      icon.setAlpha(state.ship && state.ship.shielded ? 1 : 0.9);
    });
    hud.shieldText.setText(state.ship && state.ship.shielded ? 'SHIELD' : '');
  };

  hud.flash = (message) => {
    hud.banner.setText(message);
    hud.banner.setAlpha(1);
    scene.tweens.add({
      targets: hud.banner, alpha: 0, duration: 1400, ease: 'Sine.easeOut',
    });
  };

  hud.popScore = (points, x, y, daring) => {
    const label = scene.add.text(x, y - 18, daring ? `+${points} DARING!` : `+${points}`, {
      fontFamily: FONT, fontSize: daring ? '20px' : '16px',
      color: daring ? '#ff5470' : '#ffe14d',
    }).setOrigin(0.5).setDepth(10);
    scene.tweens.add({
      targets: label, y: y - 52, alpha: 0, duration: 900, ease: 'Sine.easeOut',
      onComplete: () => label.destroy(),
    });
  };

  return hud;
}
