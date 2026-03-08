import { Player } from '../types/game.types';
import { KEYS, PLAYER_CONFIG, CANVAS_WIDTH, CANVAS_HEIGHT } from '../config/gameConfig';

export function movePlayer(
  player: Player,
  keysPressed: Set<string>
): void {
  let dx = 0;
  let dy = 0;
  
  if (keysPressed.has(KEYS.MOVE_UP[0]) || keysPressed.has(KEYS.MOVE_UP[1])) {
    dy -= player.speed;
  }
  if (keysPressed.has(KEYS.MOVE_DOWN[0]) || keysPressed.has(KEYS.MOVE_DOWN[1])) {
    dy += player.speed;
  }
  if (keysPressed.has(KEYS.MOVE_LEFT[0]) || keysPressed.has(KEYS.MOVE_LEFT[1])) {
    dx -= player.speed;
  }
  if (keysPressed.has(KEYS.MOVE_RIGHT[0]) || keysPressed.has(KEYS.MOVE_RIGHT[1])) {
    dx += player.speed;
  }
  
  // Normalize diagonal movement
  if (dx !== 0 && dy !== 0) {
    const length = Math.sqrt(dx * dx + dy * dy);
    dx = (dx / length) * player.speed;
    dy = (dy / length) * player.speed;
  }
  
  player.x += dx;
  player.y += dy;
  
  // Clamp to canvas bounds
  const playerRadius = 15;
  player.x = Math.max(playerRadius, Math.min(CANVAS_WIDTH - playerRadius, player.x));
  player.y = Math.max(playerRadius, Math.min(CANVAS_HEIGHT - playerRadius, player.y));
}

export function regenerateMana(player: Player, deltaTime: number): void {
  if (player.mana < player.maxMana) {
    player.mana = Math.min(player.maxMana, player.mana + PLAYER_CONFIG.manaRegen * (deltaTime / 16));
  }
}
