// Game state types
export type GameStateType = 'menu' | 'playing' | 'gameOver';

export interface Player {
  x: number;
  y: number;
  health: number;
  maxHealth: number;
  mana: number;
  maxMana: number;
  speed: number;
  spellCombination: number[];
  lastCastTime: number;
  activeEffects: Effect[];
}

export interface Effect {
  id: string;
  damage?: number;
  duration: number;
  startTime: number;
  type: 'burning' | 'wet' | 'removeBurning';
}

export interface EnemyType {
  type: string;
  health: number;
  maxHealth: number;
  speed: number;
  damage: number;
  attackRange: number;
  attackCooldown: number;
  experienceValue: number;
  color: string;
  size: number;
}

export interface Enemy {
  id: number;
  type: string;
  x: number;
  y: number;
  health: number;
  maxHealth: number;
  speed: number;
  damage: number;
  attackRange: number;
  attackCooldown: number;
  lastAttackTime: number;
  color: string;
  size: number;
}

export interface Projectile {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  damage: number;
  radius: number;
  color: string;
  spellId: string;
  splashDamage?: number;
  effect?: string;
  dotDamage?: number;
  dotDuration?: number;
  armorPiercing?: boolean;
  range?: number;
  traveledDistance: number;
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

export interface Spell {
  id: string;
  combination: number[];
  damage?: number;
  radius?: number;
  splashDamage?: number;
  effect?: string;
  dotDamage?: number;
  dotDuration?: number;
  manaCost: number;
  cooldown: number;
  color: string;
  projectileSpeed?: number;
  knockback?: number;
  wallDurability?: number;
  wallDuration?: number;
  angle?: number;
  effects?: string[];
  range?: number;
  speed?: number;
  armorPiercing?: boolean;
}

export interface GameState {
  player: Player;
  enemies: Enemy[];
  projectiles: Projectile[];
  particles: Particle[];
  spellCombination: number[];
  gameState: GameStateType;
  score: number;
  wave: number;
  lastSpellCast: Record<string, number>;
}
