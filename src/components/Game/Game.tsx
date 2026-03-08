import React, { useEffect, useCallback } from 'react';
import { useGameStore } from '../../store/gameStore';
import { KEYS, COMBINATION_LIMIT } from '../../config/gameConfig';
import { movePlayer, regenerateMana } from '../../utils/movement';
import { createEnemy } from '../../entities/Enemy';
import { goblin, orc } from '../../config/enemyConfig';
import { ENEMY_SPAWN, CANVAS_WIDTH, CANVAS_HEIGHT, PLAYER_CONFIG } from '../../config/gameConfig';
import { checkPlayerEnemyCollision } from '../../utils/collision';

export const Game: React.FC = () => {
  const {
    gameState,
    player,
    enemies,
    setGameState,
    updatePlayer,
    addSpellToCombination,
    clearCombination,
    spawnEnemy,
    removeEnemy,
    addScore
  } = useGameStore();

  const keysPressed = React.useRef<Set<string>>(new Set());
  const lastSpawnTime = React.useRef<number>(0);
  const spawnRate = React.useRef<number>(ENEMY_SPAWN.baseSpawnRate);

  // Keyboard handlers
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (gameState !== 'playing') return;

    keysPressed.current.add(e.code);

    // Spell combination input
    if (e.key === '1' || e.key === '2' || e.key === '3' || e.key === '4') {
      const num = parseInt(e.key);
      if (useGameStore.getState().spellCombination.length < COMBINATION_LIMIT) {
        addSpellToCombination(num);
      }
    }

    // Reset combination
    if (e.code === KEYS.RESET_COMBINATION) {
      clearCombination();
    }

    // Pause
    if (e.code === KEYS.PAUSE) {
      setGameState('menu');
    }
  }, [gameState, addSpellToCombination, clearCombination, setGameState]);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    keysPressed.current.delete(e.code);
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);

  // Game loop for player movement and enemy spawning
  useEffect(() => {
    if (gameState !== 'playing') return;

    let animationId: number;
    let lastTime = performance.now();

    const gameLoop = (currentTime: number) => {
      const deltaTime = currentTime - lastTime;
      lastTime = currentTime;

      // Update player
      movePlayer(player, keysPressed.current);
      regenerateMana(player, deltaTime);

      // Spawn enemies
      if (currentTime - lastSpawnTime.current > spawnRate.current) {
        const currentEnemies = useGameStore.getState().enemies;
        if (currentEnemies.length < ENEMY_SPAWN.maxEnemies) {
          const side = Math.floor(Math.random() * 4);
          let x, y;
          const margin = ENEMY_SPAWN.spawnMargin;

          switch (side) {
            case 0: // Top
              x = Math.random() * CANVAS_WIDTH;
              y = margin;
              break;
            case 1: // Right
              x = CANVAS_WIDTH - margin;
              y = Math.random() * CANVAS_HEIGHT;
              break;
            case 2: // Bottom
              x = Math.random() * CANVAS_WIDTH;
              y = CANVAS_HEIGHT - margin;
              break;
            default: // Left
              x = margin;
              y = Math.random() * CANVAS_HEIGHT;
          }

          // Choose enemy type based on wave
          const wave = useGameStore.getState().wave;
          const enemyType = Math.random() < 0.7 || wave < 2 ? goblin : orc;
          spawnEnemy(createEnemy(enemyType, x, y));
        }

        lastSpawnTime.current = currentTime;

        // Decrease spawn rate over time
        const currentWave = useGameStore.getState().wave;
        spawnRate.current = Math.max(
          ENEMY_SPAWN.minSpawnRate,
          ENEMY_SPAWN.baseSpawnRate - (currentWave - 1) * 200
        );
      }

      // Move enemies and check collisions
      enemies.forEach(enemy => {
        // Move towards player
        const dx = player.x - enemy.x;
        const dy = player.y - enemy.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > enemy.attackRange) {
          enemy.x += (dx / distance) * enemy.speed;
          enemy.y += (dy / distance) * enemy.speed;
        }

        // Check attack on player
        if (checkPlayerEnemyCollision(player.x, player.y, 15, enemy)) {
          const newHealth = player.health - enemy.damage;
          updatePlayer({ health: newHealth });

          if (newHealth <= 0) {
            setGameState('gameOver');
          }
        }
      });

      // Check for wave progression
      const score = useGameStore.getState().score;
      const newWave = Math.floor(score / 100) + 1;
      if (newWave > useGameStore.getState().wave) {
        // Wave increased
      }

      animationId = requestAnimationFrame(gameLoop);
    };

    animationId = requestAnimationFrame(gameLoop);

    return () => cancelAnimationFrame(animationId);
  }, [gameState, player, enemies]);

  // Import Canvas and UI components
  const Canvas = React.lazy(() => import('./Canvas').then(m => ({ default: m.Canvas })));
  const HealthBar = React.lazy(() => import('./UI/HealthBar').then(m => ({ default: m.HealthBar })));
  const SpellCombination = React.lazy(() => import('./UI/SpellCombination').then(m => ({ default: m.SpellCombination })));
  const Score = React.lazy(() => import('./HUD/Score').then(m => ({ default: m.Score })));
  const Controls = React.lazy(() => import('./HUD/Controls').then(m => ({ default: m.Controls })));
  const GameOver = React.lazy(() => import('./UI/GameOver').then(m => ({ default: m.GameOver })));

  return (
    <div style={styles.container}>
      {gameState === 'menu' && (
        <div style={styles.menuOverlay}>
          <div style={styles.menu}>
            <h1 style={styles.title}>Magika-like Spell Caster</h1>
            <button
              style={styles.startButton}
              onClick={() => {
                updatePlayer({ health: PLAYER_CONFIG.maxHealth, mana: PLAYER_CONFIG.maxMana, x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT / 2 });
                enemies.forEach(e => removeEnemy(e.id));
                addScore(-useGameStore.getState().score);
                setGameState('playing');
              }}
            >
              Start Game
            </button>
          </div>
        </div>
      )}

      {gameState === 'gameOver' && <GameOver />}

      <div style={styles.gameArea}>
        <Canvas />
        
        {gameState === 'playing' && (
          <>
            <div style={styles.topHUD}>
              <HealthBar />
              <Score />
            </div>
            
            <div style={styles.bottomHUD}>
              <SpellCombination />
              <Controls />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    backgroundColor: '#0f0f1a',
    position: 'relative'
  },
  menuOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(15, 15, 26, 0.95)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000
  },
  menu: {
    textAlign: 'center',
    padding: '40px'
  },
  title: {
    color: '#6366f1',
    fontSize: '48px',
    fontWeight: 'bold',
    marginBottom: '40px',
    textShadow: '0 0 30px rgba(99, 102, 241, 0.5)'
  },
  startButton: {
    backgroundColor: '#6366f1',
    color: '#fff',
    border: 'none',
    padding: '16px 48px',
    fontSize: '24px',
    fontWeight: 'bold',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxShadow: '0 4px 20px rgba(99, 102, 241, 0.5)'
  },
  gameArea: {
    position: 'relative'
  },
  topHUD: {
    position: 'absolute',
    top: '-80px',
    left: 0,
    right: 0,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: '0 20px'
  },
  bottomHUD: {
    position: 'absolute',
    bottom: '-100px',
    left: 0,
    right: 0,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    padding: '0 20px'
  }
};
