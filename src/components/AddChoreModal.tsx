import { useState, useEffect } from 'react';
import { CATEGORIES, type Category } from '../types';
import { colorForCategory } from '../utils/colors';

interface Props {
  open: boolean;
  categories: Category[];
  onClose: () => void;
  onAdd: (name: string, category: Category, points: number) => void;
}

export function AddChoreModal({ open, categories, onClose, onAdd }: Props) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Category>('General');
  const [points, setPoints] = useState(10);
  const [newCategory, setNewCategory] = useState('');

  useEffect(() => {
    if (open) {
      setName('');
      setCategory('General');
      setPoints(10);
      setNewCategory('');
    }
  }, [open]);

  if (!open) return null;

  const submit = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    let cat = category;
    if (newCategory.trim()) {
      cat = newCategory.trim();
    }
    onAdd(trimmed, cat, points);
    onClose();
  };

  const allCats: Category[] = [...CATEGORIES, ...categories.filter((c) => !CATEGORIES.includes(c as never))];

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Add chore">
        <h2 className="modal-title">+ NEW QUEST</h2>

        <div className="form-row">
          <label className="form-label" htmlFor="chore-name">NAME</label>
          <input
            id="chore-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Do the dishes"
            maxLength={80}
            autoFocus
          />
        </div>

        <div className="form-row">
          <span className="form-label">CATEGORY</span>
          <div className="category-options">
            {allCats.map((c) => {
              const color = colorForCategory(c);
              return (
                <button
                  key={c}
                  type="button"
                  className={`cat-option ${category === c && !newCategory.trim() ? 'selected' : ''}`}
                  style={{ color }}
                  onClick={() => {
                    setCategory(c);
                    setNewCategory('');
                  }}
                >
                  <span>{c}</span>
                </button>
              );
            })}
          </div>
          <div className="add-cat-row">
            <input
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              placeholder="Add new category..."
              maxLength={20}
            />
          </div>
        </div>

        <div className="form-row">
          <span className="form-label">POINTS</span>
          <div className="points-stepper">
            <button type="button" onClick={() => setPoints((p) => p - 10)} aria-label="Decrease points by 10">−10</button>
            <input
              type="number"
              value={points}
              onChange={(e) => {
                const n = parseInt(e.target.value, 10);
                setPoints(Number.isNaN(n) ? 0 : n);
              }}
              step={10}
              className={points < 0 ? 'neg' : ''}
            />
            <button type="button" onClick={() => setPoints((p) => p + 10)} aria-label="Increase points by 10">+10</button>
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn btn--ghost" onClick={onClose}>CANCEL</button>
          <button className="btn btn--green" onClick={submit} disabled={!name.trim()}>ADD</button>
        </div>
      </div>
    </div>
  );
}
