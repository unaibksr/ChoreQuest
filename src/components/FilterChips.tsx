import type { Category } from '../types';
import { colorForCategory } from '../utils/colors';

interface Props {
  filters: ('All' | Category)[];
  active: 'All' | Category;
  onChange: (v: 'All' | Category) => void;
}

export function FilterChips({ filters, active, onChange }: Props) {
  return (
    <div className="filter-chips" role="tablist">
      {filters.map((f) => {
        const color = f === 'All' ? '#39ff14' : colorForCategory(f);
        return (
          <button
            key={f}
            role="tab"
            aria-selected={active === f}
            className={`chip ${active === f ? 'active' : ''}`}
            style={{ color }}
            onClick={() => onChange(f)}
          >
            <span>{f}</span>
          </button>
        );
      })}
    </div>
  );
}
