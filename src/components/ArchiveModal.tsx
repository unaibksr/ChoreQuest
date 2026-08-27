import { useMemo } from 'react';
import type { ArchiveEntry } from '../types';
import { colorForCategory } from '../utils/colors';

interface Props {
  open: boolean;
  entries: ArchiveEntry[];
  onClose: () => void;
  onClear: () => void;
  onUndoEntry: (id: string) => void;
}

function dayKey(ts: number): string {
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function dayLabel(ts: number): string {
  const d = new Date(ts);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (dayKey(ts) === dayKey(today.getTime())) return 'TODAY';
  if (dayKey(ts) === dayKey(yesterday.getTime())) return 'YESTERDAY';
  return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: today.getFullYear() === d.getFullYear() ? undefined : 'numeric' });
}

function timeLabel(ts: number): string {
  return new Date(ts).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
}

export function ArchiveModal({ open, entries, onClose, onClear, onUndoEntry }: Props) {
  const grouped = useMemo(() => {
    const map = new Map<string, ArchiveEntry[]>();
    for (const e of entries) {
      const k = dayKey(e.completedAt);
      if (!map.has(k)) map.set(k, []);
      map.get(k)!.push(e);
    }
    return Array.from(map.entries());
  }, [entries]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Archive">
        <h2 className="modal-title">ARCHIVE</h2>

        {entries.length === 0 ? (
          <div className="empty-state">No quests completed yet. Go earn some points!</div>
        ) : (
          grouped.map(([key, list]) => {
            const total = list.reduce((sum, e) => sum + e.points, 0);
            return (
              <div key={key} className="archive-day">
                <div className="archive-day-header">
                  <span>{dayLabel(list[0].completedAt)}</span>
                  <span>{total >= 0 ? '+' : ''}{total} pts</span>
                </div>
                {list.map((e) => (
                  <div className="archive-entry" key={e.id}>
                    <span className="cat" style={{ color: colorForCategory(e.category) }}>{e.category}</span>
                    <span className="name">{e.name}</span>
                    <span className="pts">{e.points >= 0 ? '+' : ''}{e.points}</span>
                    <span className="time">{timeLabel(e.completedAt)}</span>
                    <button
                      className="archive-undo"
                      onClick={() => onUndoEntry(e.id)}
                      aria-label={`Undo ${e.name}, revert ${e.points} points`}
                      title="Reverse this entry and revert points"
                    >
                      UNDO
                    </button>
                  </div>
                ))}
              </div>
            );
          })
        )}

        <div className="modal-actions">
          {entries.length > 0 && (
            <button className="btn btn--magenta" onClick={onClear}>CLEAR</button>
          )}
          <button className="btn btn--ghost" onClick={onClose}>CLOSE</button>
        </div>
      </div>
    </div>
  );
}
