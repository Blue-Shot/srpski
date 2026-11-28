import { buildLessons } from '../lib/lessons';
import { a1 } from './a1';
import { a2 } from './a2';
import { b1 } from './b1';
import { b2 } from './b2';
import { moreA1 } from './more-a1';
import { moreA2 } from './more-a2';
import { moreB1 } from './more-b1';
import { moreB2 } from './more-b2';
import { more2A } from './more2-a';
import { more2B } from './more2-b';
import { start } from './start';
import type { Pair } from './types';

const first: Record<string, string> = { ...moreA1, ...moreA2, ...moreB1, ...moreB2 };
const second: Record<string, string> = { ...more2A, ...more2B };
const baseUnits = [...start, ...a1, ...a2, ...b1, ...b2];

// A word is taught once: skip extra words already in any unit's core list or an earlier unit's extras.
const seen = new Set(baseUnits.flatMap((u) => u.words.map((w) => w[0])));
export const units = baseUnits.map((u) => {
  const extra = `${first[u.id] ?? ''}\n${second[u.id] ?? ''}`
    .split('\n')
    .map((line) => line.split(' = ').map((s) => s.trim()) as Pair)
    .filter(([sr, en]) => sr && en && !seen.has(sr) && seen.add(sr));
  return extra.length ? { ...u, more: extra } : u;
});

const allLetters = units.flatMap((u) => u.letters ?? []);
export const lessons = units.flatMap((u) => buildLessons(u, allLetters));
export const levels = ['Start', 'A1', 'A2', 'B1', 'B2'] as const;

// A lesson opens once the one before it is done.
export const isOpen = (id: string, done: Record<string, true>) => {
  const i = lessons.findIndex((l) => l.id === id);
  return i === 0 || !!done[lessons[i - 1].id];
};
