// NEON SALVAGE — star-cores, the risk-reward heart of the game. Cores
// pay 100 points times the combo; chained pickups inside three seconds
// raise the combo to x5. A core collected close to a shard pays a DARING
// bonus, so the best score comes from flying into danger, not away from it.
// One pickup in eight is a shield instead: it absorbs the next hit.
import { GAME_WIDTH, GAME_HEIGHT, CORE } from './config.js';

export function spawnCore(scene, group, x, y, forceShield) {
  const shield = forceShield ?? (Math.random() < CORE.shieldChance);
  // Born in the group, like the shards: see shards.js for why.
  const core = group.create(
    x ?? 60 + Math.random() * (GAME_WIDTH - 120),
    y ?? 90 + Math.random() * (GAME_HEIGHT - 180),
    shield ? 'shield-pickup' : 'core',
  );
  core.setDepth(3);
  core.isShield = shield;
  core.setCircle(12, 4, 4);
  core.setData('bob', Math.random() * Math.PI * 2);
  scene.tweens.add({
    targets: core,
    scale: { from: 0.6, to: 1.1 },
    duration: 500,
    yoyo: true,
    repeat: -1,
    ease: 'Sine.easeInOut',
  });
  return core;
}

export function collectCore(scene, core, state) {
  if (core.isShield) {
    state.ship.shielded = true;
    state.sound.shield();
    state.hud.flash('SHIELD UP');
    core.destroy();
    return;
  }
  const now = state.time;
  if (now - state.lastPickupAt > CORE.comboWindowMs) state.combo = 0;
  state.combo = Math.min(state.combo + 1, CORE.maxCombo);
  state.lastPickupAt = now;

  let points = CORE.value * state.combo;
  let daring = false;
  state.shards.getChildren().forEach((shard) => {
    if (Phaser.Math.Distance.Between(core.x, core.y, shard.x, shard.y) < CORE.daringDistance) {
      daring = true;
    }
  });
  if (daring) points += CORE.daringBonus;

  state.score += points;
  state.sound.pickup(state.combo);
  if (daring) state.sound.daring();
  state.hud.popScore(points, core.x, core.y, daring);
  state.hud.update(state);
  core.destroy();
  // Every pickup grows the next wave's bounty: the belt restocks.
  spawnCore(scene, state.cores, undefined, undefined, false);
}
