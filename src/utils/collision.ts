import { Enemy, Projectile } from '../types/game.types';

export function checkCircleCollision(
  x1: number,
  y1: number,
  radius1: number,
  x2: number,
  y2: number,
  radius2: number
): boolean {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const distance = Math.sqrt(dx * dx + dy * dy);
  
  return distance <= radius1 + radius2;
}

export function checkProjectileEnemyCollision(
  projectile: Projectile,
  enemy: Enemy
): boolean {
  return checkCircleCollision(
    projectile.x,
    projectile.y,
    projectile.radius,
    enemy.x,
    enemy.y,
    enemy.size
  );
}

export function checkPlayerEnemyCollision(
  playerX: number,
  playerY: number,
  playerRadius: number,
  enemy: Enemy
): boolean {
  return checkCircleCollision(
    playerX,
    playerY,
    playerRadius,
    enemy.x,
    enemy.y,
    enemy.size
  );
}

export function getEnemiesInArea(
  enemies: Enemy[],
  centerX: number,
  centerY: number,
  radius: number
): Enemy[] {
  return enemies.filter(enemy => {
    const dx = enemy.x - centerX;
    const dy = enemy.y - centerY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    return distance <= radius + enemy.size;
  });
}

export function getEnemiesInCone(
  enemies: Enemy[],
  originX: number,
  originY: number,
  targetX: number,
  targetY: number,
  angle: number,
  range: number
): Enemy[] {
  const dx = targetX - originX;
  const dy = targetY - originY;
  const baseAngle = Math.atan2(dy, dx);
  const halfAngleRad = (angle / 2) * (Math.PI / 180);
  
  return enemies.filter(enemy => {
    const ex = enemy.x - originX;
    const ey = enemy.y - originY;
    const distance = Math.sqrt(ex * ex + ey * ey);
    
    if (distance > range + enemy.size) {
      return false;
    }
    
    const enemyAngle = Math.atan2(ey, ex);
    let angleDiff = enemyAngle - baseAngle;
    
    while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
    while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
    
    return Math.abs(angleDiff) <= halfAngleRad;
  });
}
