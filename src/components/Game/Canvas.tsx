import React, { useRef, useEffect } from 'react';
import { useGameStore } from '../../store/gameStore';
import { CANVAS_WIDTH, CANVAS_HEIGHT } from '../../config/gameConfig';
import { getSpellByCombination } from '../../spells';
import { createProjectile } from '../../entities/Projectile';
import { checkProjectileEnemyCollision, getEnemiesInArea, getEnemiesInCone } from '../../utils/collision';

export const Canvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  
  const {
    player,
    enemies,
    projectiles,
    particles,
    spellCombination,
    gameState,
    addProjectile,
    removeProjectile,
    addParticle,
    removeParticle,
    updatePlayer,
    removeEnemy,
    updateEnemy,
    addScore,
    clearCombination,
    setLastSpellCast
  } = useGameStore();

  useEffect(() => {
    if (gameState !== 'playing') return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;

    const gameLoop = () => {
      // Clear canvas
      ctx.fillStyle = '#1a1a2e';
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // Draw grid background
      ctx.strokeStyle = '#2a2a4e';
      ctx.lineWidth = 1;
      for (let i = 0; i < CANVAS_WIDTH; i += 50) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, CANVAS_HEIGHT);
        ctx.stroke();
      }
      for (let i = 0; i < CANVAS_HEIGHT; i += 50) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(CANVAS_WIDTH, i);
        ctx.stroke();
      }

      // Draw and update particles
      particles.forEach(particle => {
        ctx.globalAlpha = particle.life / particle.maxLife;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      // Draw and update projectiles
      projectiles.forEach(projectile => {
        ctx.fillStyle = projectile.color;
        ctx.beginPath();
        ctx.arc(projectile.x, projectile.y, projectile.radius, 0, Math.PI * 2);
        ctx.fill();

        // Glow effect
        ctx.shadowColor = projectile.color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Draw enemies
      enemies.forEach(enemy => {
        ctx.fillStyle = enemy.color;
        ctx.beginPath();
        ctx.arc(enemy.x, enemy.y, enemy.size, 0, Math.PI * 2);
        ctx.fill();

        // Health bar
        const healthBarWidth = enemy.size * 2;
        const healthPercent = enemy.health / enemy.maxHealth;
        ctx.fillStyle = '#333';
        ctx.fillRect(enemy.x - enemy.size, enemy.y - enemy.size - 8, healthBarWidth, 4);
        ctx.fillStyle = healthPercent > 0.5 ? '#4ade80' : healthPercent > 0.25 ? '#facc15' : '#ef4444';
        ctx.fillRect(enemy.x - enemy.size, enemy.y - enemy.size - 8, healthBarWidth * healthPercent, 4);
      });

      // Draw player
      ctx.fillStyle = '#6366f1';
      ctx.beginPath();
      ctx.arc(player.x, player.y, 15, 0, Math.PI * 2);
      ctx.fill();

      // Player glow
      ctx.shadowColor = '#6366f1';
      ctx.shadowBlur = 15;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Draw mana bar
      const manaBarWidth = 60;
      const manaPercent = player.mana / player.maxMana;
      ctx.fillStyle = '#333';
      ctx.fillRect(player.x - manaBarWidth / 2, player.y + 20, manaBarWidth, 6);
      ctx.fillStyle = '#4da6ff';
      ctx.fillRect(player.x - manaBarWidth / 2, player.y + 20, manaBarWidth * manaPercent, 6);

      // Update game logic
      updateProjectiles();
      updateParticles();

      animationId = requestAnimationFrame(gameLoop);
    };

    const updateProjectiles = () => {
      const newProjectilesToRemove: number[] = [];

      projectiles.forEach(projectile => {
        projectile.x += projectile.vx;
        projectile.y += projectile.vy;
        projectile.traveledDistance += Math.sqrt(projectile.vx ** 2 + projectile.vy ** 2);

        // Check collision with enemies
        enemies.forEach(enemy => {
          if (checkProjectileEnemyCollision(projectile, enemy)) {
            // Deal damage
            const newHealth = enemy.health - projectile.damage;
            updateEnemy(enemy.id, { health: newHealth });

            // Add splash damage
            if (projectile.splashDamage) {
              const splashEnemies = getEnemiesInArea(enemies, projectile.x, projectile.y, 30);
              splashEnemies.forEach(splashEnemy => {
                if (splashEnemy.id !== enemy.id) {
                  updateEnemy(splashEnemy.id, { health: splashEnemy.health - projectile.splashDamage! });
                }
              });
              // Splash particles
              for (let i = 0; i < 5; i++) {
                addParticle({
                  id: Math.random(),
                  x: projectile.x,
                  y: projectile.y,
                  vx: (Math.random() - 0.5) * 4,
                  vy: (Math.random() - 0.5) * 4,
                  life: 20,
                  maxLife: 20,
                  color: projectile.color,
                  size: 2
                });
              }
            }

            // Enemy death
            if (newHealth <= 0) {
              removeEnemy(enemy.id);
              addScore(enemy.type === 'goblin' ? 10 : 25);
              // Death particles
              for (let i = 0; i < 10; i++) {
                addParticle({
                  id: Math.random(),
                  x: enemy.x,
                  y: enemy.y,
                  vx: (Math.random() - 0.5) * 6,
                  vy: (Math.random() - 0.5) * 6,
                  life: 30,
                  maxLife: 30,
                  color: enemy.color,
                  size: 3
                });
              }
            }

            newProjectilesToRemove.push(projectile.id);
          }
        });

        // Remove if out of bounds
        if (
          projectile.x < -50 || projectile.x > CANVAS_WIDTH + 50 ||
          projectile.y < -50 || projectile.y > CANVAS_HEIGHT + 50 ||
          (projectile.range && projectile.traveledDistance > projectile.range)
        ) {
          newProjectilesToRemove.push(projectile.id);
        }
      });

      newProjectilesToRemove.forEach(id => removeProjectile(id));
    };

    const updateParticles = () => {
      particles.forEach(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life--;
        if (particle.life <= 0) {
          removeParticle(particle.id);
        }
      });
    };

    animationId = requestAnimationFrame(gameLoop);

    return () => cancelAnimationFrame(animationId);
  }, [gameState, projectiles, particles, enemies, player]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    }
  };

  const handleMouseDown = () => {
    if (gameState !== 'playing') return;

    const spell = getSpellByCombination(spellCombination);
    const currentTime = performance.now();

    if (spell) {
      // Check cooldown
      const lastCast = useGameStore.getState().lastSpellCast[spell.id] || 0;
      if (currentTime - lastCast < spell.cooldown) return;

      // Check mana
      if (player.mana < spell.manaCost) return;

      // Cast spell
      updatePlayer({ mana: player.mana - spell.manaCost });
      setLastSpellCast(spell.id, currentTime);

      if (spell.projectileSpeed) {
        const projectile = createProjectile(
          player.x,
          player.y,
          mouseRef.current.x,
          mouseRef.current.y,
          spell.damage!,
          spell.radius!,
          spell.color,
          spell.id,
          spell.projectileSpeed,
          spell.splashDamage,
          spell.effect,
          spell.dotDamage,
          spell.dotDuration,
          spell.armorPiercing,
          spell.range
        );
        addProjectile(projectile);
      } else if (spell.angle && spell.range) {
        // Cone spell
        const hitEnemies = getEnemiesInCone(
          enemies,
          player.x,
          player.y,
          mouseRef.current.x,
          mouseRef.current.y,
          spell.angle,
          spell.range
        );
        hitEnemies.forEach(enemy => {
          updateEnemy(enemy.id, { health: enemy.health - spell.damage! });
          if (enemy.health - spell.damage! <= 0) {
            removeEnemy(enemy.id);
            addScore(enemy.type === 'goblin' ? 10 : 25);
          }
        });
        // Visual effect for cone
        for (let i = 0; i < 20; i++) {
          addParticle({
            id: Math.random(),
            x: player.x + (Math.random() - 0.5) * spell.range,
            y: player.y + (Math.random() - 0.5) * spell.range,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            life: 15,
            maxLife: 15,
            color: spell.color,
            size: 2
          });
        }
      }

      clearCombination();
    } else if (spellCombination.length > 0) {
      // Unknown combination - show sparkles
      for (let i = 0; i < 15; i++) {
        addParticle({
          id: Math.random(),
          x: player.x + (Math.random() - 0.5) * 50,
          y: player.y + (Math.random() - 0.5) * 50,
          vx: (Math.random() - 0.5) * 3,
          vy: (Math.random() - 0.5) * 3,
          life: 20,
          maxLife: 20,
          color: '#ffffff',
          size: 2
        });
      }
      clearCombination();
    }
  };

  return (
    <canvas
      ref={canvasRef}
      width={CANVAS_WIDTH}
      height={CANVAS_HEIGHT}
      onMouseMove={handleMouseMove}
      onMouseDown={handleMouseDown}
      style={{
        border: '2px solid #4a4a8a',
        borderRadius: '8px',
        cursor: 'crosshair'
      }}
    />
  );
};
