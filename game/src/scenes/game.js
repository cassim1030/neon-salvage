// NEON SALVAGE — the game scene. Owns the loop: move, aim, fire, dodge,
// harvest, wave after wave. Deaths always have a visible reason (a rock
// you flew into), restarts are one key, and the round is never thrown
// away when the tab hides: it pauses, and resumes exactly where it was.
import { GAME_WIDTH, GAME_HEIGHT, PLAYER, LIVES_START, CORE } from '../config.js';
import { SoundBank } from '../audio.js';
import { createPlayer, updatePlayer } from '../player.js';
import { spawnWave, updateShards, shatterShard } from '../shards.js';
import { spawnCore, collectCore } from '../cores.js';
import { createHud } from '../hud.js';

const FONT = '"Courier New", monospace';

export class GameScene extends Phaser.Scene {
  constructor() {
    super('Game');
  }

  init(data) {
    this.stageData = data && data.stage ? data.stage : null;
  }

  create() {
    this.soundBank = new SoundBank();
    this.state = {
      score: 0,
      best: this.registry.get('best') || 0,
      lives: LIVES_START,
      wave: 1,
      combo: 0,
      lastPickupAt: 0,
      nextShotAt: 0,
      ship: null,
      shards: null,
      cores: null,
      bolts: null,
      hud: null,
      sound: this.soundBank,
      time: 0,
      over: false,
      paused: false,
      waveClearAt: 0,
    };
    const s = this.state;

    this.drawBackdrop();
    s.ship = createPlayer(this, GAME_WIDTH / 2, GAME_HEIGHT / 2);
    s.shards = this.physics.add.group();
    s.cores = this.physics.add.group();
    s.bolts = this.physics.add.group();
    s.hud = createHud(this);
    s.hud.update(s);

    this.cursors = this.input.keyboard.createCursorKeys();
    this.keys = this.input.keyboard.addKeys('W,A,S,D,SPACE,P,M,R');
    this.input.keyboard.on('keydown-P', () => this.togglePause());
    this.input.keyboard.on('keydown-M', () => {
      const muted = this.soundBank.toggleMute();
      s.hud.flash(muted ? 'MUTED' : 'SOUND ON');
    });
    this.input.on('pointerdown', () => this.soundBank.unlock());
    this.input.keyboard.on('keydown-SPACE', () => this.soundBank.unlock());

    // Collisions: bolts shatter rocks, rocks hurt the skiff, cores pay.
    this.physics.add.overlap(s.bolts, s.shards, (bolt, shard) => {
      bolt.destroy();
      s.score += 25;
      s.hud.update(s);
      shatterShard(this, shard, s);
    });
    this.physics.add.overlap(s.ship, s.shards, (ship, shard) => this.onShipHit(ship, shard));
    this.physics.add.overlap(s.ship, s.cores, (ship, core) => collectCore(this, core, s));

    // Never discard a round when the tab hides: pause, keep everything.
    this.game.events.on('hidden', () => { if (!s.over) this.setPaused(true); });
    this.game.events.on('visible', () => { /* stay paused until the player resumes */ });

    if (this.stageData) {
      this.applyStage(this.stageData);
    } else {
      spawnWave(this, 1, s.shards);
      for (let i = 0; i < 3; i += 1) spawnCore(this, s.cores);
      s.hud.flash('WAVE 1 — HARVEST!');
    }
    this.time.delayedCall(1200, () => { window.__shotReady = true; });
  }

  drawBackdrop() {
    this.add.rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, 0x070b1a).setOrigin(0);
    const g = this.add.graphics();
    g.lineStyle(1, 0x101a3a, 1);
    for (let x = 0; x <= GAME_WIDTH; x += 80) g.lineBetween(x, 0, x, GAME_HEIGHT);
    for (let y = 0; y <= GAME_HEIGHT; y += 80) g.lineBetween(0, y, GAME_WIDTH, y);
    for (let i = 0; i < 70; i += 1) {
      g.fillStyle(0x8fa3c8, 0.5);
      g.fillCircle(Math.random() * GAME_WIDTH, Math.random() * GAME_HEIGHT, 1);
    }
  }

  applyStage(stage) {
    const s = this.state;
    s.score = stage.score || 0;
    s.wave = stage.wave || 1;
    s.lives = stage.lives ?? LIVES_START;
    s.combo = stage.combo || 0;
    s.best = Math.max(s.best, stage.best || 0);
    s.ship.setPosition(stage.shipX ?? GAME_WIDTH / 2, stage.shipY ?? GAME_HEIGHT / 2);
    (stage.shards || []).forEach(([x, y, key]) => {
      const shard = s.shards.create(x, y, key);
      shard.setVelocity((Math.random() - 0.5) * 80, (Math.random() - 0.5) * 80);
      shard.setAngularVelocity(40);
      shard.setDepth(3);
      shard.isHunter = key === 'hunter';
    });
    (stage.cores || []).forEach(([x, y]) => spawnCore(this, s.cores, x, y, false));
    if (stage.cores === undefined) {
      for (let i = 0; i < 3; i += 1) spawnCore(this, s.cores);
    }
    s.hud.update(s);
  }

  togglePause() {
    if (this.state.over) return;
    this.setPaused(!this.state.paused);
  }

  setPaused(paused) {
    const s = this.state;
    if (s.paused === paused) return;
    s.paused = paused;
    if (paused) {
      this.physics.world.pause();
      this.tweens.pauseAll();
      this.showPauseOverlay();
    } else {
      this.physics.world.resume();
      this.tweens.resumeAll();
      this.hidePauseOverlay();
    }
  }

  showPauseOverlay() {
    this.pauseText = this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 20, 'PAUSED', {
      fontFamily: FONT, fontSize: '52px', color: '#eaf6ff',
    }).setOrigin(0.5).setDepth(20);
    this.pauseHint = this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 34, 'Press P or click to resume — your run is safe', {
      fontFamily: FONT, fontSize: '18px', color: '#8fa3c8',
    }).setOrigin(0.5).setDepth(20);
    this.input.once('pointerdown', () => this.setPaused(false));
  }

  hidePauseOverlay() {
    if (this.pauseText) this.pauseText.destroy();
    if (this.pauseHint) this.pauseHint.destroy();
    this.pauseText = null;
    this.pauseHint = null;
  }

  onShipHit(ship, shard) {
    const s = this.state;
    if (s.over || this.time.now < ship.invulnerableUntil) return;
    if (ship.shielded) {
      ship.shielded = false;
      ship.invulnerableUntil = this.time.now + 1200;
      shatterShard(this, shard, s);
      s.hud.flash('SHIELD DOWN');
      s.hud.update(s);
      return;
    }
    s.lives -= 1;
    s.combo = 0;
    s.sound.hit();
    this.cameras.main.shake(220, 0.012);
    const burst = this.add.particles(ship.x, ship.y, 'dot', {
      speed: { min: 80, max: 300 }, lifespan: 600,
      scale: { start: 2, end: 0 }, tint: 0x37f6ff, quantity: 22,
      emitting: false,
    });
    burst.setDepth(6);
    burst.explode(22);
    shatterShard(this, shard, s);
    if (s.lives <= 0) {
      this.endGame();
      return;
    }
    ship.invulnerableUntil = this.time.now + PLAYER.invulnerableMs;
    ship.setPosition(GAME_WIDTH / 2, GAME_HEIGHT / 2);
    ship.setVelocity(0, 0);
    s.hud.update(s);
  }

  endGame() {
    const s = this.state;
    s.over = true;
    s.best = Math.max(s.best, s.score);
    this.registry.set('best', s.best);
    s.sound.gameOver();
    this.time.delayedCall(900, () => {
      this.scene.start('GameOver', { score: s.score, wave: s.wave, best: s.best });
    });
  }

  update(time, delta) {
    const s = this.state;
    if (s.over) return;
    s.time = time;
    if (s.paused) return;

    updatePlayer(this, s.ship, this.cursors, this.keys, this.input.activePointer, time, s);
    updateShards(this, s.shards, s.ship, time);

    // Bolts die after their lifespan, so the field never fills with them.
    s.bolts.getChildren().forEach((bolt) => {
      bolt.lifespan -= delta;
      if (bolt.lifespan <= 0) bolt.destroy();
      else if (bolt.x < -20 || bolt.x > GAME_WIDTH + 20 || bolt.y < -20 || bolt.y > GAME_HEIGHT + 20) {
        bolt.destroy();
      }
    });

    // Wave cleared: bonus, banner, and the next wave rolls in.
    if (s.shards.getLength() === 0 && !s.waveClearAt) {
      s.score += CORE.waveClearBonus;
      s.hud.update(s);
      s.sound.waveClear();
      s.hud.flash(`WAVE ${s.wave} CLEAR  +${CORE.waveClearBonus}`);
      s.waveClearAt = time + 1400;
    }
    if (s.waveClearAt && time >= s.waveClearAt) {
      s.waveClearAt = 0;
      s.wave += 1;
      spawnWave(this, s.wave, s.shards);
      s.hud.update(s);
      s.hud.flash(`WAVE ${s.wave}`);
    }
  }
}
