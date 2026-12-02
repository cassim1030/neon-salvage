// NEON SALVAGE — rock shards and hunters. Each wave spawns more of them,
// faster, from the edges; hunters (from wave 3) steer toward the skiff.
// A shard that leaves the belt wraps to the far side, so the threat never
// thins out by drifting away.
import { GAME_WIDTH, GAME_HEIGHT, SHARD } from './config.js';

function edgeSpawn(wave) {
  const side = Math.floor(Math.random() * 4);
  const margin = 30;
  if (side === 0) return { x: -margin, y: Math.random() * GAME_HEIGHT };
  if (side === 1) return { x: GAME_WIDTH + margin, y: Math.random() * GAME_HEIGHT };
  if (side === 2) return { x: Math.random() * GAME_WIDTH, y: -margin };
  return { x: Math.random() * GAME_WIDTH, y: GAME_HEIGHT + margin };
}

export function spawnWave(scene, wave, group) {
  const count = SHARD.baseCount + SHARD.perWave * wave;
  for (let i = 0; i < count; i += 1) {
    const big = Math.random() < 0.3;
    const hunter = wave >= SHARD.hunterFromWave && Math.random() < 0.25;
    const pos = edgeSpawn(wave);
    const key = hunter ? 'hunter' : (big ? 'shard-big' : 'shard-small');
    // Create through the group: adding an existing sprite to a physics
    // group afterwards zeroes its velocity in this Phaser build, so the
    // shard must be born in the group and only then given its velocity.
    const shard = group.create(pos.x, pos.y, key);
    const speed = SHARD.minSpeed + Math.random() * (SHARD.maxSpeed - SHARD.minSpeed)
      + wave * SHARD.speedPerWave;
    const angle = Math.random() * Math.PI * 2;
    shard.setVelocity(Math.cos(angle) * speed, Math.sin(angle) * speed);
    shard.setAngularVelocity((Math.random() - 0.5) * 120);
    shard.setDepth(3);
    shard.isHunter = hunter;
    shard.isBig = big;
    const radius = hunter ? 16 : (big ? SHARD.radiusBig : SHARD.radiusSmall);
    shard.setCircle(radius, shard.width / 2 - radius, shard.height / 2 - radius);
  }
}

export function updateShards(scene, group, ship, time) {
  group.getChildren().forEach((shard) => {
    // Hunters steer gently toward the skiff; rocks just drift.
    if (shard.isHunter && ship.active) {
      const angle = Phaser.Math.Angle.Between(shard.x, shard.y, ship.x, ship.y);
      const vx = shard.body.velocity.x + Math.cos(angle) * SHARD.hunterTurn;
      const vy = shard.body.velocity.y + Math.sin(angle) * SHARD.hunterTurn;
      const speed = Math.min(
        Math.hypot(vx, vy),
        SHARD.hunterSpeed + 12,
      );
      const norm = Math.hypot(vx, vy) || 1;
      shard.setVelocity((vx / norm) * speed, (vy / norm) * speed);
    }
    // Wrap around the belt instead of leaving it.
    if (shard.x < -40) shard.x = GAME_WIDTH + 30;
    if (shard.x > GAME_WIDTH + 40) shard.x = -30;
    if (shard.y < -40) shard.y = GAME_HEIGHT + 30;
    if (shard.y > GAME_HEIGHT + 40) shard.y = -30;
  });
}

export function shatterShard(scene, shard, state) {
  const burst = scene.add.particles(shard.x, shard.y, 'dot', {
    speed: { min: 60, max: 220 },
    lifespan: 450,
    scale: { start: 1.4, end: 0 },
    tint: shard.isHunter ? 0xff5470 : 0x9aa7c7,
    quantity: 14,
    emitting: false,
  });
  burst.setDepth(6);
  burst.explode(14);
  state.sound.shatter();
  shard.destroy();
}
