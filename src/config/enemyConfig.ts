import { EnemyType } from '../types/game.types';

export const goblin: EnemyType = {
  type: 'goblin',
  health: 25,
  maxHealth: 25,
  speed: 2.5,
  damage: 5,
  attackRange: 20,
  attackCooldown: 1000,
  experienceValue: 10,
  color: '#228b22',
  size: 12
};

export const orc: EnemyType = {
  type: 'orc',
  health: 50,
  maxHealth: 50,
  speed: 1.8,
  damage: 12,
  attackRange: 25,
  attackCooldown: 1500,
  experienceValue: 25,
  color: '#6b4c3b',
  size: 18
};

export const enemyTypes: Record<string, EnemyType> = {
  goblin,
  orc
};
