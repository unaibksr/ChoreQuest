export const CATEGORIES = ['General', 'Abu', 'Home', 'Myself', 'Uncle'] as const;

export type PredefinedCategory = (typeof CATEGORIES)[number];
export type Category = string;

export interface Chore {
  id: string;
  name: string;
  category: Category;
  points: number;
  done: boolean;
  completedAt?: number;
  createdAt: number;
}

export interface ArchiveEntry {
  id: string;
  choreId: string;
  name: string;
  category: Category;
  points: number;
  completedAt: number;
}

export interface AppState {
  chores: Chore[];
  score: number;
  archive: ArchiveEntry[];
  customCategories: Category[];
  soundOn: boolean;
}

export type FilterValue = 'All' | Category;
