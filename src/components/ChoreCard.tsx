import type { Chore } from '../types';
import { colorForCategory } from '../utils/colors';

interface Props {
  chore: Chore;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function ChoreCard({ chore, onToggle, onDelete }: Props) {
  const color = colorForCategory(chore.category);
  const neg = chore.points < 0;
  return (
    <button
      className={`chore-card ${chore.done ? 'done' : ''}`}
      style={{ color }}
      onClick={() => onToggle(chore.id)}
      aria-pressed={chore.done}
    >
      <div className="chore-info">
        <div className="chore-name">{chore.name}</div>
        <div className="chore-meta">{chore.category}</div>
      </div>
      <div className={`chore-points ${neg ? 'neg' : ''}`}>
        {neg ? '' : '+'}
        {chore.points}
      </div>
      <span
        className="chore-delete"
        role="button"
        aria-label={`Delete ${chore.name}`}
        onClick={(e) => {
          e.stopPropagation();
          onDelete(chore.id);
        }}
      >
        ×
      </span>
    </button>
  );
}
