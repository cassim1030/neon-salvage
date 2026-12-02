// NEON SALVAGE — tuning constants. One place holds every number the
// designers tune, so a balance change never means hunting through scenes.
export const GAME_WIDTH = 960;
export const GAME_HEIGHT = 640;

export const PLAYER = {
  accel: 1500,
  maxSpeed: 330,
  drag: 900,
  radius: 14,
  fireRateMs: 150,
  boltSpeed: 640,
  invulnerableMs: 2000,
};

export const SHARD = {
  baseCount: 5,
  perWave: 3,
  minSpeed: 45,
  maxSpeed: 120,
  speedPerWave: 9,
  hunterFromWave: 3,
  hunterSpeed: 95,
  hunterTurn: 1.6,
  radiusSmall: 12,
  radiusBig: 24,
};

export const CORE = {
  value: 100,
  comboWindowMs: 3000,
  maxCombo: 5,
  daringDistance: 130,
  daringBonus: 50,
  shieldChance: 0.12,
  waveClearBonus: 250,
};

export const LIVES_START = 3;

export const COLORS = {
  bg: 0x070b1a,
  grid: 0x101a3a,
  ship: 0x37f6ff,
  shipDark: 0x0e7d8c,
  bolt: 0xffe14d,
  core: 0xffc93c,
  coreGlow: 0xff9d00,
  shard: 0x9aa7c7,
  shardDark: 0x4a5578,
  hunter: 0xff5470,
  shield: 0x59ffa0,
  text: 0xeaf6ff,
  dim: 0x8fa3c8,
  danger: 0xff5470,
};
