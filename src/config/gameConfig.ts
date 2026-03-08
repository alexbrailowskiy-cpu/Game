export const CANVAS_WIDTH = 800;
export const CANVAS_HEIGHT = 600;

export const PLAYER_CONFIG = {
  maxHealth: 100,
  maxMana: 100,
  speed: 5,
  manaRegen: 0.5
};

export const ENEMY_SPAWN = {
  baseSpawnRate: 2000,
  minSpawnRate: 500,
  maxEnemies: 50,
  spawnMargin: 50
};

export const COMBINATION_LIMIT = 3;

export const KEYS = {
  SPELL_1: '1',
  SPELL_2: '2',
  SPELL_3: '3',
  SPELL_4: '4',
  MOVE_UP: ['KeyW', 'ArrowUp'],
  MOVE_DOWN: ['KeyS', 'ArrowDown'],
  MOVE_LEFT: ['KeyA', 'ArrowLeft'],
  MOVE_RIGHT: ['KeyD', 'ArrowRight'],
  RESET_COMBINATION: 'KeyR',
  PAUSE: 'Escape'
};
