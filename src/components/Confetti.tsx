import { useEffect, useRef, useState } from 'react';
import { spawnConfetti, stepConfetti, type ConfettiPiece } from '../utils/confetti';

interface Props {
  trigger: number;
  x: number;
  y: number;
}

export function Confetti({ trigger, x, y }: Props) {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);
  const lastTrigger = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef(performance.now());

  useEffect(() => {
    if (trigger && trigger !== lastTrigger.current) {
      lastTrigger.current = trigger;
      setPieces((prev) => [...prev, ...spawnConfetti(x, y, 42)]);
    }
  }, [trigger, x, y]);

  useEffect(() => {
    if (pieces.length === 0) return;
    const tick = (now: number) => {
      const dt = now - lastTimeRef.current;
      lastTimeRef.current = now;
      setPieces((prev) => stepConfetti(prev, dt));
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [pieces.length > 0]);

  if (pieces.length === 0) return null;
  return (
    <svg className="confetti-layer" aria-hidden>
      {pieces.map((p) => (
        <rect
          key={p.id}
          x={p.x}
          y={p.y}
          width={p.size}
          height={p.size * 0.5}
          fill={p.color}
          transform={`rotate(${(p.rotation * 180) / Math.PI} ${p.x + p.size / 2} ${p.y + p.size / 4})`}
          opacity={Math.max(0, p.life)}
        />
      ))}
    </svg>
  );
}
