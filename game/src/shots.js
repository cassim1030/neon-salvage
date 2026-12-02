// NEON SALVAGE — screenshot staging. Opening the game with
// ?shot=title|play|wave|gameover stages a fixed, readable scene for the
// camera: the same code path a player reaches, with the numbers set so
// each shot shows what the arcade brief asks for (score on top, lives in
// a corner, wave number, game over with its final score).
export function stageShot(scene, name) {
  if (name === 'title') {
    scene.scene.start('Title');
    return;
  }
  if (name === 'gameover') {
    scene.scene.start('GameOver', { score: 2450, wave: 5, best: 2450 });
    return;
  }
  if (name === 'wave') {
    scene.scene.start('Game', {
      stage: {
        score: 3800, wave: 6, lives: 2, combo: 4, best: 3800,
        shipX: 480, shipY: 420,
        shards: [
          [140, 130, 'shard-big'], [700, 110, 'shard-small'], [830, 300, 'hunter'],
          [220, 480, 'shard-small'], [620, 520, 'shard-big'], [90, 320, 'shard-small'],
          [480, 160, 'hunter'], [760, 470, 'shard-small'],
        ],
        cores: [[380, 300], [560, 250], [300, 430]],
      },
    });
    return;
  }
  // Default: 'play' — wave 3, mid-action, combo running.
  scene.scene.start('Game', {
    stage: {
      score: 1250, wave: 3, lives: 3, combo: 3, best: 2450,
      shipX: 480, shipY: 380,
      shards: [
        [200, 160, 'shard-small'], [720, 140, 'shard-big'], [820, 380, 'shard-small'],
        [260, 500, 'shard-small'], [600, 540, 'hunter'],
      ],
      cores: [[400, 280], [580, 330], [330, 420]],
    },
  });
}
