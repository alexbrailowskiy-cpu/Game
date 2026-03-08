import { create } from 'zustand';
import { GameState, Player, Enemy, Projectile, Particle } from '../types/game.types';
import { CANVAS_WIDTH, CANVAS_HEIGHT, PLAYER_CONFIG } from '../config/gameConfig';

const createInitialPlayer = (): Player => ({
  x: CANVAS_WIDTH / 2,
  y: CANVAS_HEIGHT / 2,
  health: PLAYER_CONFIG.maxHealth,
  maxHealth: PLAYER_CONFIG.maxHealth,
  mana: PLAYER_CONFIG.maxMana,
  maxMana: PLAYER_CONFIG.maxMana,
  speed: PLAYER_CONFIG.speed,
  spellCombination: [],
  lastCastTime: 0,
  activeEffects: []
});

interface GameActions {
  setGameState: (state: GameState['gameState']) => void;
  updatePlayer: (player: Partial<Player>) => void;
  addSpellToCombination: (spellNumber: number) => void;
  clearCombination: () => void;
  spawnEnemy: (enemy: Enemy) => void;
  removeEnemy: (id: number) => void;
  updateEnemy: (id: number, updates: Partial<Enemy>) => void;
  addProjectile: (projectile: Projectile) => void;
  removeProjectile: (id: number) => void;
  addParticle: (particle: Particle) => void;
  removeParticle: (id: number) => void;
  addScore: (points: number) => void;
  setWave: (wave: number) => void;
  setLastSpellCast: (spellId: string, time: number) => void;
}

type GameStore = GameState & GameActions;

export const useGameStore = create<GameStore>((set) => ({
  // Initial state
  player: createInitialPlayer(),
  enemies: [],
  projectiles: [],
  particles: [],
  spellCombination: [],
  gameState: 'menu',
  score: 0,
  wave: 1,
  lastSpellCast: {},

  // Actions
  setGameState: (state) => set({ gameState: state }),
  
  updatePlayer: (updates) => set((state) => ({
    player: { ...state.player, ...updates }
  })),
  
  addSpellToCombination: (spellNumber) => set((state) => {
    if (state.spellCombination.length >= 3) {
      return state;
    }
    return {
      spellCombination: [...state.spellCombination, spellNumber]
    };
  }),
  
  clearCombination: () => set({ spellCombination: [] }),
  
  spawnEnemy: (enemy) => set((state) => ({
    enemies: [...state.enemies, enemy]
  })),
  
  removeEnemy: (id) => set((state) => ({
    enemies: state.enemies.filter(e => e.id !== id)
  })),
  
  updateEnemy: (id, updates) => set((state) => ({
    enemies: state.enemies.map(e => e.id === id ? { ...e, ...updates } : e)
  })),
  
  addProjectile: (projectile) => set((state) => ({
    projectiles: [...state.projectiles, projectile]
  })),
  
  removeProjectile: (id) => set((state) => ({
    projectiles: state.projectiles.filter(p => p.id !== id)
  })),
  
  addParticle: (particle) => set((state) => ({
    particles: [...state.particles, particle]
  })),
  
  removeParticle: (id) => set((state) => ({
    particles: state.particles.filter(p => p.id !== id)
  })),
  
  addScore: (points) => set((state) => ({
    score: state.score + points
  })),
  
  setWave: (wave) => set({ wave }),
  
  setLastSpellCast: (spellId, time) => set((state) => ({
    lastSpellCast: { ...state.lastSpellCast, [spellId]: time }
  }))
}));
