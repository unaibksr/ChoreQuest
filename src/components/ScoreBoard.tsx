import { useEffect, useRef } from 'react';
import { useCountUp } from '../hooks/useCountUp';

interface Props {
  score: number;
  bumpKey: number;
}

export function ScoreBoard({ score, bumpKey }: Props) {
  const value = useCountUp(score, 700);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove('score-bump');
    void el.offsetWidth;
    el.classList.add('score-bump');
  }, [bumpKey]);

  return (
    <div className="score-board" aria-live="polite">
      <div className="score-label">SCORE</div>
      <div className="score-value" ref={ref}>
        {value.toLocaleString()}
      </div>
    </div>
  );
}
