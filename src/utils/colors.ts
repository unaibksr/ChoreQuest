import type { Category } from '../types';

export const CATEGORY_COLORS: Record<string, string> = {
  General: '#00f0ff',
  Abu: '#ff2e97',
  Home: '#39ff14',
  Myself: '#ffe600',
  Uncle: '#a855f7',
  Custom: '#ff8b3d',
};

const PALETTE = [
  '#00f0ff',
  '#ff2e97',
  '#39ff14',
  '#ffe600',
  '#a855f7',
  '#ff8b3d',
  '#ff5e5e',
  '#5eff8d',
  '#5ec8ff',
  '#ff5ee0',
];

export function colorForCategory(cat: Category): string {
  if (CATEGORY_COLORS[cat]) return CATEGORY_COLORS[cat];
  let hash = 0;
  for (let i = 0; i < cat.length; i++) {
    hash = (hash * 31 + cat.charCodeAt(i)) | 0;
  }
  return PALETTE[Math.abs(hash) % PALETTE.length];
}
