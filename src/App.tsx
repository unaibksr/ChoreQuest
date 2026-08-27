import { useMemo, useRef, useState, useEffect } from 'react';
import { useChores } from './hooks/useChores';
import { useInstallPrompt } from './hooks/useInstallPrompt';
import { ScoreBoard } from './components/ScoreBoard';
import { ChoreCard } from './components/ChoreCard';
import { FilterChips } from './components/FilterChips';
import { AddChoreModal } from './components/AddChoreModal';
import { ArchiveModal } from './components/ArchiveModal';
import { InstallButton } from './components/InstallButton';
import { SoundToggle } from './components/SoundToggle';
import { Confetti } from './components/Confetti';
import { CATEGORIES, type Category, type FilterValue } from './types';
import { colorForCategory } from './utils/colors';
import { sound } from './utils/sound';

export default function App() {
  const { state, addChore, deleteChore, toggleChore, setSoundOn, clearArchive, undoArchiveEntry, allCategories } = useChores();
  const { canInstall, ios, installed, install, showHint, showIosHint, hideIosHint } = useInstallPrompt();

  const [addOpen, setAddOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [filter, setFilter] = useState<FilterValue>('All');
  const [confetti, setConfetti] = useState({ trigger: 0, x: 0, y: 0 });
  const [bumpKey, setBumpKey] = useState(0);
  const lastScore = useRef(state.score);

  useEffect(() => {
    if (state.score > lastScore.current) {
      setBumpKey((k) => k + 1);
      // Burst from score-board area
      const el = document.querySelector('.score-board');
      if (el) {
        const r = el.getBoundingClientRect();
        setConfetti({ trigger: Date.now(), x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }
      const totalPoints = state.score - lastScore.current;
      if (totalPoints >= 50) sound.fanfare();
      else sound.coin();
    } else if (state.score < lastScore.current) {
      sound.undo();
    }
    lastScore.current = state.score;
  }, [state.score]);

  const filters = useMemo<('All' | Category)[]>(() => {
    const set = new Set<string>(['All', ...CATEGORIES, ...state.customCategories]);
    return Array.from(set) as ('All' | Category)[];
  }, [state.customCategories]);

  const visibleChores = useMemo(() => {
    return state.chores.filter((c) => filter === 'All' || c.category === filter);
  }, [state.chores, filter]);

  const grouped = useMemo(() => {
    const map = new Map<Category, typeof visibleChores>();
    for (const c of visibleChores) {
      if (!map.has(c.category)) map.set(c.category, []);
      map.get(c.category)!.push(c);
    }
    // Order: predefined first in their order, then custom alphabetical
    const order: Category[] = [...CATEGORIES.filter((c) => map.has(c)), ...state.customCategories.filter((c) => map.has(c) && !CATEGORIES.includes(c as never)).sort()];
    return order.map((cat) => ({ category: cat, items: map.get(cat)! }));
  }, [visibleChores, state.customCategories]);

  const handleToggle = (id: string) => {
    toggleChore(id);
  };

  return (
    <>
      <div className="app">
        <header className="app-header">
          <h1 className="app-title">
            CHORE <span className="accent">QUEST</span>
          </h1>
          <div className="header-actions">
            <InstallButton
              canInstall={canInstall}
              ios={ios}
              installed={installed}
              onInstall={install}
              onIosHint={showIosHint}
            />
            <button className="btn btn--gold" onClick={() => setArchiveOpen(true)}>
              ARCHIVE
            </button>
            <SoundToggle soundOn={state.soundOn} onToggle={setSoundOn} />
          </div>
        </header>

        <ScoreBoard score={state.score} bumpKey={bumpKey} />

        <FilterChips filters={filters} active={filter} onChange={setFilter} />

        {showHint && ios && (
          <div className="ios-hint">
            To install: tap <strong>Share</strong> then <strong>Add to Home Screen</strong>.{' '}
            <button className="btn btn--ghost" style={{ marginLeft: 8, minHeight: 32, padding: '0.3rem 0.5rem', fontSize: '0.5rem' }} onClick={hideIosHint}>
              GOT IT
            </button>
          </div>
        )}

        {grouped.length === 0 ? (
          <div className="empty-state">
            {state.chores.length === 0
              ? 'No quests yet. Tap + to create your first chore!'
              : 'No chores in this category.'}
          </div>
        ) : (
          grouped.map((g) => (
            <section className="category-group" key={g.category}>
              <div className="category-header" style={{ color: colorForCategory(g.category) }}>
                <span className="category-tag">{g.category.toUpperCase()}</span>
                <span className="category-bar" />
              </div>
              {g.items.map((c) => (
                <ChoreCard key={c.id} chore={c} onToggle={handleToggle} onDelete={deleteChore} />
              ))}
            </section>
          ))
        )}

        <button
          className="fab"
          aria-label="Add chore"
          onClick={() => setAddOpen(true)}
        >
          +
        </button>
      </div>

      <AddChoreModal
        open={addOpen}
        categories={allCategories}
        onClose={() => setAddOpen(false)}
        onAdd={addChore}
      />

      <ArchiveModal
        open={archiveOpen}
        entries={state.archive}
        onClose={() => setArchiveOpen(false)}
        onClear={clearArchive}
        onUndoEntry={undoArchiveEntry}
      />

      <Confetti trigger={confetti.trigger} x={confetti.x} y={confetti.y} />

      <div className="scanlines" aria-hidden />
    </>
  );
}
