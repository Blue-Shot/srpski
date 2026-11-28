import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { createEmptyCard, fsrs, type CardInput, type Grade } from 'ts-fsrs';
import type { Pair } from '../content/types';
import { toCyr } from './script';

export type WordCard = { en: string; card: CardInput };

type Saved = {
  done: Record<string, true>;
  cards: Record<string, WordCard>;
  streak: { last: string; count: number };
  script: 'cyr' | 'lat';
  helper: boolean;
};

type Store = Saved & {
  finishLesson(id: string, words: Pair[]): void;
  review(sr: string, grade: Grade): void;
  set(p: Partial<Pick<Saved, 'script' | 'helper'>>): void;
  sr(latin: string): string;
  streakNow: number;
  dueWords(): string[];
};

const KEY = 'srpski-v1';
const start: Saved = { done: {}, cards: {}, streak: { last: '', count: 0 }, script: 'cyr', helper: true };
const scheduler = fsrs();
const Ctx = createContext<Store | null>(null);

export const useStore = () => useContext(Ctx)!;

function day(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function markActive(s: Saved): Saved {
  const today = day();
  if (s.streak.last === today) return s;
  const count = s.streak.last === day(-1) ? s.streak.count + 1 : 1;
  return { ...s, streak: { last: today, count } };
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<Saved | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(KEY).then((t) => setSaved(t ? { ...start, ...JSON.parse(t) } : start));
  }, []);
  useEffect(() => {
    if (saved) AsyncStorage.setItem(KEY, JSON.stringify(saved));
  }, [saved]);

  if (!saved) return null;

  const store: Store = {
    ...saved,
    finishLesson(id, words) {
      setSaved((s) => {
        const cards = { ...s!.cards };
        for (const [sr, en] of words) cards[sr] ??= { en, card: createEmptyCard() };
        return markActive({ ...s!, done: { ...s!.done, [id]: true }, cards });
      });
    },
    review(sr, grade) {
      setSaved((s) => {
        const c = s!.cards[sr];
        const { card } = scheduler.next(c.card, new Date(), grade);
        return markActive({ ...s!, cards: { ...s!.cards, [sr]: { ...c, card } } });
      });
    },
    set(p) {
      setSaved((s) => ({ ...s!, ...p }));
    },
    sr: (latin) => (saved.script === 'cyr' ? toCyr(latin) : latin),
    streakNow: saved.streak.last === day() || saved.streak.last === day(-1) ? saved.streak.count : 0,
    dueWords() {
      const now = Date.now();
      return Object.keys(saved.cards).filter((k) => new Date(saved.cards[k].card.due).getTime() <= now);
    },
  };

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}
