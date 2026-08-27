export interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
  size: number;
  life: number;
}

const COLORS = ['#39ff14', '#00f0ff', '#ff2e97', '#ffe600', '#a855f7', '#ff8b3d'];

export function spawnConfetti(originX: number, originY: number, count = 36): ConfettiPiece[] {
  const pieces: ConfettiPiece[] = [];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const speed = 3 + Math.random() * 5;
    pieces.push({
      id: i,
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.4,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: 4 + Math.random() * 6,
      life: 1,
    });
  }
  return pieces;
}

export function stepConfetti(pieces: ConfettiPiece[], dt: number): ConfettiPiece[] {
  return pieces
    .map((p) => ({
      ...p,
      x: p.x + p.vx,
      y: p.y + p.vy,
      vy: p.vy + 0.18,
      rotation: p.rotation + p.rotationSpeed,
      life: p.life - dt * 0.012,
    }))
    .filter((p) => p.life > 0);
}
