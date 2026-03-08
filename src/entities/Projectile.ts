import { Projectile } from '../types/game.types';

let projectileIdCounter = 0;

export function createProjectile(
  x: number,
  y: number,
  targetX: number,
  targetY: number,
  damage: number,
  radius: number,
  color: string,
  spellId: string,
  speed: number,
  splashDamage?: number,
  effect?: string,
  dotDamage?: number,
  dotDuration?: number,
  armorPiercing?: boolean,
  range?: number
): Projectile {
  const dx = targetX - x;
  const dy = targetY - y;
  const distance = Math.sqrt(dx * dx + dy * dy);
  
  return {
    id: projectileIdCounter++,
    x,
    y,
    vx: (dx / distance) * speed,
    vy: (dy / distance) * speed,
    damage,
    radius,
    color,
    spellId,
    splashDamage,
    effect,
    dotDamage,
    dotDuration,
    armorPiercing,
    range,
    traveledDistance: 0
  };
}

export function moveProjectile(projectile: Projectile): void {
  projectile.x += projectile.vx;
  projectile.y += projectile.vy;
  projectile.traveledDistance += Math.sqrt(projectile.vx * projectile.vx + projectile.vy * projectile.vy);
}

export function isProjectileOutOfBounds(projectile: Projectile, width: number, height: number): boolean {
  return (
    projectile.x < -50 ||
    projectile.x > width + 50 ||
    projectile.y < -50 ||
    projectile.y > height + 50 ||
    (projectile.range !== undefined && projectile.traveledDistance > projectile.range)
  );
}
