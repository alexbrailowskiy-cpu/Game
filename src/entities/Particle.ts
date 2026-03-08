import { Particle } from '../types/game.types';

let particleIdCounter = 0;

export function createParticle(
  x: number,
  y: number,
  vx: number,
  vy: number,
  life: number,
  color: string,
  size: number
): Particle {
  return {
    id: particleIdCounter++,
    x,
    y,
    vx,
    vy,
    life,
    maxLife: life,
    color,
    size
  };
}

export function createExplosionParticles(
  x: number,
  y: number,
  color: string,
  count: number = 10,
  speed: number = 3,
  life: number = 30
): Particle[] {
  const particles: Particle[] = [];
  
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
    const velocity = speed * (0.5 + Math.random() * 0.5);
    particles.push(createParticle(
      x,
      y,
      Math.cos(angle) * velocity,
      Math.sin(angle) * velocity,
      life,
      color,
      2 + Math.random() * 3
    ));
  }
  
  return particles;
}

export function createSparkParticles(
  x: number,
  y: number,
  count: number = 15,
  life: number = 20
): Particle[] {
  const particles: Particle[] = [];
  
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 30;
    const velocity = 1 + Math.random() * 2;
    
    particles.push(createParticle(
      x + Math.cos(angle) * distance,
      y + Math.sin(angle) * distance,
      (Math.random() - 0.5) * velocity,
      (Math.random() - 0.5) * velocity,
      life,
      '#ffffff',
      1 + Math.random() * 2
    ));
  }
  
  return particles;
}

export function updateParticle(particle: Particle): boolean {
  particle.x += particle.vx;
  particle.y += particle.vy;
  particle.life--;
  
  return particle.life <= 0;
}
