import { Spell } from '../types/game.types';

export const fireball: Spell = {
  id: 'fireball',
  combination: [1, 1, 1],
  damage: 15,
  radius: 5,
  splashDamage: 5,
  effect: 'burning',
  dotDamage: 3,
  dotDuration: 3000,
  manaCost: 10,
  cooldown: 1000,
  color: '#ff6b6b',
  projectileSpeed: 8
};

export const stoneSpike: Spell = {
  id: 'stoneSpike',
  combination: [1, 1, 2],
  damage: 30,
  knockback: 15,
  wallDurability: 5,
  wallDuration: 5000,
  manaCost: 15,
  cooldown: 2000,
  color: '#8b7d6b',
  projectileSpeed: 6
};

export const waterCone: Spell = {
  id: 'waterCone',
  combination: [1, 1, 3],
  angle: 45,
  damage: 10,
  knockback: 8,
  effects: ['wet', 'removeBurning'],
  manaCost: 8,
  cooldown: 1500,
  color: '#4da6ff',
  range: 150
};

export const lightSlash: Spell = {
  id: 'lightSlash',
  combination: [1, 1, 4],
  damage: 20,
  range: 400,
  speed: 12,
  armorPiercing: true,
  manaCost: 12,
  cooldown: 800,
  color: '#f0e68c'
};

export const spells: Record<string, Spell> = {
  fireball,
  stoneSpike,
  waterCone,
  lightSlash
};

export function getSpellByCombination(combination: number[]): Spell | null {
  for (const spell of Object.values(spells)) {
    if (JSON.stringify(spell.combination) === JSON.stringify(combination)) {
      return spell;
    }
  }
  return null;
}
