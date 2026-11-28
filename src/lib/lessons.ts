import type { Pair, Unit } from '../content/types';
import { toCyr } from './script';

export type Ex =
  | { kind: 'note'; text: string }
  | { kind: 'letter'; cyr: string; lat: string; hint: string; exSr: string; exEn: string }
  | { kind: 'newWord'; sr: string; en: string }
  | { kind: 'choose'; q: string; prompt: string; promptSr: boolean; audio?: string; options: string[]; optionsSr: boolean; answer: string }
  | { kind: 'type'; prompt: string; answer: string; audio?: boolean }
  | { kind: 'match'; pairs: Pair[]; leftSr: boolean }
  | { kind: 'tiles'; en: string; sr: string; listen?: boolean }
  | { kind: 'gap'; before: string; after: string; answer: string; en: string }
  | { kind: 'speak'; sr: string; en: string }
  | { kind: 'dialogue'; lines: [string, string, string][] };

export type Lesson = { id: string; unit: Unit; title: string; words: Pair[]; make: () => Ex[] };

export function shuffle<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

const sample = <T,>(a: T[], n: number) => shuffle(a).slice(0, n);

function options(answer: string, pool: string[]) {
  const others = shuffle([...new Set(pool)].filter((p) => p !== answer)).slice(0, 3);
  return shuffle([answer, ...others]);
}

function intro(ws: Pair[], pool: Pair[]): Ex[] {
  return ws.flatMap(([sr, en]): Ex[] => [
    { kind: 'newWord', sr, en },
    { kind: 'choose', q: 'What does this mean?', prompt: sr, promptSr: true, audio: sr, options: options(en, pool.map((w) => w[1])), optionsSr: false, answer: en },
  ]);
}

function wordDrills(ws: Pair[], pool: Pair[]): Ex[] {
  // Verb pairs like "pisati / napisati" are only asked as multiple choice, never typed.
  const typeable = (sr: string) => !sr.includes('/');
  const out: Ex[] = ws.map(([sr, en], i): Ex =>
    i % 2 && typeable(sr)
      ? { kind: 'type', prompt: en, answer: sr }
      : { kind: 'choose', q: 'How do you say this?', prompt: en, promptSr: false, options: options(sr, pool.map((w) => w[0])), optionsSr: true, answer: sr },
  );
  // Matching needs each English meaning to appear once.
  const distinct = ws.filter((w, i) => ws.findIndex((x) => x[1] === w[1]) === i);
  if (distinct.length >= 3) out.push({ kind: 'match', pairs: sample(distinct, 5), leftSr: true });
  for (const [sr] of sample(ws.filter(([sr]) => typeable(sr)), 2)) out.push({ kind: 'type', prompt: '', answer: sr, audio: true });
  return shuffle(out);
}

function gapDrills(gs: NonNullable<Unit['gaps']>): Ex[] {
  return gs.map(([s, answer, en]) => {
    const [before, after = ''] = s.split('___');
    return { kind: 'gap', before, after, answer, en };
  });
}

function sentenceDrills(ss: Pair[]): Ex[] {
  return ss.map(([sr, en], i): Ex => {
    if (i % 3 === 0) return { kind: 'tiles', en, sr };
    if (i % 3 === 1) return { kind: 'choose', q: 'What does this mean?', prompt: sr, promptSr: true, audio: sr, options: options(en, ss.map((s) => s[1])), optionsSr: false, answer: en };
    return { kind: 'tiles', en, sr, listen: true };
  });
}

const speak = ([sr, en]: Pair): Ex => ({ kind: 'speak', sr, en });

function letterLessons(u: Unit, add: (t: string, w: Pair[], make: () => Ex[]) => void, allLetters: NonNullable<Unit['letters']>) {
  const lets = u.letters!;
  const allLat = allLetters.map((l) => l[1]);
  const allCyr = allLetters.map((l) => l[0]);
  const latToCyr = (): Ex[] => lets.map(([cyr, lat]) => ({ kind: 'choose', q: 'Which Cyrillic letter is this?', prompt: lat, promptSr: false, options: options(cyr, allCyr), optionsSr: false, answer: cyr }));
  const reading = (ws: Pair[]): Ex[] => ws.map(([sr]) => ({ kind: 'choose', q: 'Read this word', prompt: toCyr(sr), promptSr: false, options: options(sr, u.words.map((w) => w[0])), optionsSr: false, answer: sr }));
  const hearing = (ws: Pair[]): Ex[] => ws.map(([sr]) => ({ kind: 'choose', q: 'Which word did you hear?', prompt: '', promptSr: false, audio: sr, options: options(toCyr(sr), u.words.map((w) => toCyr(w[0]))), optionsSr: false, answer: toCyr(sr) }));

  add('Letters', [], () => [
    ...(u.note ? [{ kind: 'note', text: u.note } as Ex] : []),
    ...lets.flatMap(([cyr, lat, hint, exSr, exEn]): Ex[] => [
      { kind: 'letter', cyr, lat, hint, exSr, exEn },
      { kind: 'choose', q: 'What sound is this?', prompt: cyr, promptSr: false, options: options(lat, allLat), optionsSr: false, answer: lat },
    ]),
    { kind: 'match', pairs: sample(lets.map((l): Pair => [l[0], l[1]]), 5), leftSr: false },
    ...shuffle(latToCyr()),
  ]);
  add('Read words', u.words, () => [
    ...u.words.flatMap(([sr, en]): Ex[] => [...reading([[sr, en]]), { kind: 'newWord', sr, en }]),
    ...hearing(sample(u.words, 4)),
  ]);
  add('Letter test', [], () => shuffle([...latToCyr(), ...reading(u.words), ...hearing(sample(u.words, 3))]).slice(0, 15));
}

export function buildLessons(u: Unit, allLetters: NonNullable<Unit['letters']>): Lesson[] {
  const out: Lesson[] = [];
  const add = (title: string, words: Pair[], make: () => Ex[]) =>
    out.push({ id: `${u.id}-${out.length + 1}`, unit: u, title, words, make });

  if (u.letters) {
    letterLessons(u, add, allLetters);
    return out;
  }

  const ss = u.sentences ?? [];
  const gs = u.gaps ?? [];
  const lines = u.dialogue ?? [];

  for (let i = 0; i < u.words.length; i += 8) {
    const chunk = u.words.slice(i, i + 8);
    add(`Words ${i / 8 + 1}`, chunk, () => [...intro(chunk, u.words), ...wordDrills(chunk, u.words)]);
  }
  if (u.note) {
    add('Grammar', [], () => [
      { kind: 'note', text: u.note! },
      ...shuffle(gapDrills(gs)),
      ...sample(ss, 2).map(([sr, en]): Ex => ({ kind: 'tiles', en, sr })),
    ]);
  }
  if (ss.length) add('Sentences', [], () => [...sentenceDrills(shuffle(ss)), ...sample(ss, 2).map(speak)]);
  if (lines.length) {
    add('Dialogue', [], () => [
      { kind: 'dialogue', lines },
      ...sample(lines, 3).map(([, sr, en]): Ex => ({ kind: 'choose', q: 'What does this line mean?', prompt: sr, promptSr: true, audio: sr, options: options(en, lines.map((l) => l[2])), optionsSr: false, answer: en })),
      ...sample(lines, 3).map(([, sr, en]) => speak([sr, en])),
    ]);
  }
  const extra = u.more ?? [];
  const pool = [...u.words, ...extra];
  for (let i = 0; i < extra.length; i += 8) {
    const chunk = extra.slice(i, i + 8);
    add(`More words ${i / 8 + 1}`, chunk, () => [...intro(chunk, pool), ...wordDrills(chunk, pool)]);
  }
  add('Unit test', [], () =>
    shuffle([...wordDrills(sample(u.words, 8), u.words), ...gapDrills(sample(gs, 4)), ...sentenceDrills(sample(ss, 4))]).slice(0, 15),
  );
  return out;
}
