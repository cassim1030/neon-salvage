// NEON SALVAGE — the salvage skiff. Eight-way thrust with drag, an aim
// that follows the mouse, and bolts that fire toward the aim. The ship
// answers in the same frame the keys are read: no input buffering, no lag.
import { GAME_WIDTH, GAME_HEIGHT, PLAYER } from './config.js';

export function createPlayer(scene, x, y) {
  const ship = scene.physics.add.sprite(x, y, 'ship');
  ship.setDrag(PLAYER.drag, PLAYER.drag);
  ship.setMaxVelocity(PLAYER.maxSpeed, PLAYER.maxSpeed);
  ship.setCollideWorldBounds(true);
  ship.setCircle(PLAYER.radius, 16 - PLAYER.radius, 14 - PLAYER.radius);
  ship.setDepth(5);
  ship.invulnerableUntil = 0;
  ship.shielded = false;
  return ship;
}

export function updatePlayer(scene, ship, cursors, keys, pointer, time, state) {
  const accel = PLAYER.accel;
  let ax = 0;
  let ay = 0;
  if (cursors.left.isDown || keys.A.isDown) ax -= accel;
  if (cursors.right.isDown || keys.D.isDown) ax += accel;
  if (cursors.up.isDown || keys.W.isDown) ay -= accel;
  if (cursors.down.isDown || keys.S.isDown) ay += accel;
  ship.setAcceleration(ax, ay);

  // The nose follows the mouse; the bolts go where the nose points.
  const angle = Phaser.Math.Angle.Between(ship.x, ship.y, pointer.worldX, pointer.worldY);
  ship.setRotation(angle + Math.PI / 2);

  const firing = pointer.isDown || keys.SPACE.isDown;
  if (firing && time > state.nextShotAt) {
    state.nextShotAt = time + PLAYER.fireRateMs;
    fireBolt(scene, ship, angle, state);
  }

  // Blink while invulnerable, so the player can see the grace period.
  if (time < ship.invulnerableUntil) {
    ship.setAlpha(0.35 + 0.3 * Math.sin(time / 60));
  } else {
    ship.setAlpha(1);
  }
}

function fireBolt(scene, ship, angle, state) {
  // Born in the group first, then given velocity: adding an existing
  // sprite to a physics group afterwards zeroes its velocity in this
  // Phaser build, which used to leave every bolt hanging in mid-air.
  const bolt = state.bolts.create(
    ship.x + Math.cos(angle) * 20,
    ship.y + Math.sin(angle) * 20,
    'bolt',
  );
  bolt.setVelocity(Math.cos(angle) * PLAYER.boltSpeed, Math.sin(angle) * PLAYER.boltSpeed);
  bolt.setRotation(angle);
  bolt.setDepth(4);
  bolt.setCircle(3, 4, -1);
  bolt.lifespan = 900;
  state.sound.shoot();
}
