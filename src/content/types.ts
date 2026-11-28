// All Serbian is written in Latin; the app shows it in Cyrillic when that is picked.
// In notes, Serbian goes inside {curly braces} so it gets converted too.
export type Pair = [sr: string, en: string];

export type Unit = {
  id: string;
  level: 'Start' | 'A1' | 'A2' | 'B1' | 'B2';
  title: string;
  goal: string;
  note?: string;
  letters?: [cyr: string, lat: string, hint: string, exampleSr: string, exampleEn: string][];
  words: Pair[];
  // Extra vocabulary from the more-*.ts files, taught after the dialogue.
  more?: Pair[];
  sentences?: Pair[];
  // "Ja ___ Marko." with the answer "sam"
  gaps?: [sr: string, answer: string, en: string][];
  dialogue?: [who: string, sr: string, en: string][];
};
