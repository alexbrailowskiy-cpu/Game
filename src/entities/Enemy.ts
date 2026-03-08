import { Enemy, EnemyType } from '../types/game.types';

let enemyIdCounter = 0;

export function createEnemy(enemyType: EnemyType, x: number, y: number): Enemy {
  return {
    id: enemyIdCounter++,
    type: enemyType.type,
    x,
    y,
    health: enemyType.health,
    maxHealth: enemyType.maxHealth,
    speed: enemyType.speed,
    damage: enemyType.damage,
    attackRange: enemyType.attackRange,
    attackCooldown: enemyType.attackCooldown,
    lastAttackTime: 0,
    color: enemyType.color,
    size: enemyType.size
  };
}

export function moveEnemy(enemy: Enemy, playerX: number, playerY: number): void {
  const dx = playerX - enemy.x;
  const dy = playerY - enemy.y;
  const distance = Math.sqrt(dx * dx + dy * dy);
  
  if (distance > 0) {
    enemy.x += (dx / distance) * enemy.speed;
    enemy.y += (dy / distance) * enemy.speed;
  }
}

export function checkEnemyAttack(enemy: Enemy, playerX: number, playerY: number, currentTime: number): boolean {
  const dx = playerX - enemy.x;
  const dy = playerY - enemy.y;
  const distance = Math.sqrt(dx * dx + dy * dy);
  
  if (distance <= enemy.attackRange && currentTime - enemy.lastAttackTime >= enemy.attackCooldown) {
    enemy.lastAttackTime = currentTime;
    return true;
  }
  
  return false;
}
