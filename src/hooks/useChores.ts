import { useCallback, useEffect, useRef, useState } from 'react';
import type { AppState, ArchiveEntry, Category, Chore } from '../types';
import { CATEGORIES } from '../types';
import { loadState, saveState } from '../utils/storage';
import { uid } from '../utils/uid';
import { sound } from '../utils/sound';

const DEFAULT_STATE: AppState = {
  chores: [],
  score: 0,
  archive: [],
  customCategories: [],
  soundOn: true,
};

function migrate(raw: unknown): AppState {
  const base: AppState = { ...DEFAULT_STATE, ...(raw as Partial<AppState>) };
  base.chores ??= [];
  base.archive ??= [];
  base.customCategories ??= [];
  base.score ??= 0;
  base.soundOn ??= true;
  return base;
}

export function useChores() {
  const [state, setState] = useState<AppState>(() => migrate(loadState<AppState>()));
  const firstRun = useRef(true);

  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    saveState(state);
  }, [state]);

  useEffect(() => {
    sound.setMuted(!state.soundOn);
  }, [state.soundOn]);

  const addChore = useCallback((name: string, category: Category, points: number) => {
    setState((s) => {
      const customCategories = CATEGORIES.includes(category as never)
        ? s.customCategories
        : s.customCategories.includes(category)
          ? s.customCategories
          : [...s.customCategories, category];
      const chore: Chore = {
        id: uid(),
        name: name.trim(),
        category,
        points,
        done: false,
        createdAt: Date.now(),
      };
      return { ...s, chores: [chore, ...s.chores], customCategories };
    });
    sound.click();
  }, []);

  const deleteChore = useCallback((id: string) => {
    setState((s) => ({ ...s, chores: s.chores.filter((c) => c.id !== id) }));
    sound.click();
  }, []);

  const toggleChore = useCallback((id: string) => {
    setState((s) => {
      const chore = s.chores.find((c) => c.id === id);
      if (!chore) return s;
      if (chore.done) {
        const updated: Chore = { ...chore, done: false };
        updated.completedAt = undefined;
        return {
          ...s,
          chores: s.chores.map((c) => (c.id === id ? updated : c)),
          score: s.score - chore.points,
          archive: s.archive.filter((a) => a.choreId !== id),
        };
      }
      const now = Date.now();
      const updated: Chore = { ...chore, done: true, completedAt: now };
      const entry: ArchiveEntry = {
        id: uid(),
        choreId: chore.id,
        name: chore.name,
        category: chore.category,
        points: chore.points,
        completedAt: now,
      };
      return {
        ...s,
        chores: s.chores.map((c) => (c.id === id ? updated : c)),
        score: s.score + chore.points,
        archive: [entry, ...s.archive],
      };
    });
  }, []);

  const setSoundOn = useCallback((on: boolean) => {
    setState((s) => ({ ...s, soundOn: on }));
  }, []);

  const clearArchive = useCallback(() => {
    setState((s) => ({ ...s, archive: [] }));
    sound.click();
  }, []);

  const undoArchiveEntry = useCallback((entryId: string) => {
    setState((s) => {
      const entry = s.archive.find((a) => a.id === entryId);
      if (!entry) return s;
      const chore = s.chores.find((c) => c.id === entry.choreId);
      return {
        ...s,
        score: s.score - entry.points,
        archive: s.archive.filter((a) => a.id !== entryId),
        chores: chore
          ? s.chores.map((c) =>
              c.id === chore.id ? { ...c, done: false, completedAt: undefined } : c
            )
          : s.chores,
      };
    });
    sound.undo();
  }, []);

  const allCategories: Category[] = [...CATEGORIES, ...state.customCategories.filter((c) => !CATEGORIES.includes(c as never))];

  return {
    state,
    addChore,
    deleteChore,
    toggleChore,
    setSoundOn,
    clearArchive,
    undoArchiveEntry,
    allCategories,
  };
}
