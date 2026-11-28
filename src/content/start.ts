import type { Unit } from './types';

export const start: Unit[] = [
  {
    id: 's1', level: 'Start', title: 'Easy letters', goal: 'Learn the 10 Cyrillic letters that look like English ones',
    note: `# Serbian has two alphabets
Serbian is written in Cyrillic (ћирилица) and Latin (latinica). They match letter for letter, so once you know one, the other is easy.
Every letter always makes the same sound. You read a word exactly as it is written. There are no silent letters.
Stress: Serbian has tones and stress that are not written down. Always press play and copy the voice.
In this unit you learn 10 letters that look (almost) like English ones.`,
    letters: [
      ['А', 'a', 'Like "a" in "father".', 'mama', 'mom'],
      ['Е', 'e', 'Like "e" in "bed".', 'ime', 'name'],
      ['И', 'i', 'Like "ee" in "see". It looks like a backwards N!', 'kit', 'whale'],
      ['О', 'o', 'Like "o" in "more", but short.', 'oko', 'eye'],
      ['У', 'u', 'Like "oo" in "moon". It looks like y, but it is u!', 'ujak', 'uncle (mom\'s brother)'],
      ['М', 'm', 'Like "m" in "map".', 'mak', 'poppy'],
      ['Т', 't', 'Like "t" in "top", but softer (tongue on the teeth).', 'tata', 'dad'],
      ['К', 'k', 'Like "k" in "kite".', 'koza', 'goat'],
      ['Ј', 'j', 'Like "y" in "yes". Never like the English "j"!', 'jaje', 'egg'],
      ['З', 'z', 'Like "z" in "zoo". It looks like the number 3.', 'zima', 'winter'],
    ],
    words: [
      ['mama', 'mom'], ['tata', 'dad'], ['ime', 'name'], ['oko', 'eye'], ['kit', 'whale'],
      ['ja', 'I'], ['ti', 'you (one person)'], ['mi', 'we'], ['tako', 'so, like that'], ['auto', 'car'],
      ['zima', 'winter'], ['koza', 'goat'], ['jaje', 'egg'], ['mozak', 'brain'], ['ako', 'if'], ['tim', 'team'],
    ],
  },
  {
    id: 's2', level: 'Start', title: 'Look-alike traps', goal: 'Learn the letters that look English but sound different',
    note: `# Careful: fake friends
These letters look like English letters, but they make a different sound:
- В is v (not b)
- Н is n (not h)
- Р is r (not p). Serbian r is rolled, like in Spanish.
- С is s (not c)
- Х is h, a bit throaty like "ch" in Scottish "loch"
- Ц is c, which sounds like "ts" in "cats"
Then come Б, Д, Г, П, Л, which look new but sound normal. Г is always a hard g, like in "go".`,
    letters: [
      ['В', 'v', 'Like "v" in "van". It looks like B, but it is v!', 'voda', 'water'],
      ['Н', 'n', 'Like "n" in "no". It looks like H, but it is n!', 'nos', 'nose'],
      ['Р', 'r', 'A rolled r. It looks like P, but it is r!', 'riba', 'fish'],
      ['С', 's', 'Like "s" in "sun". It looks like C, but it is s!', 'sat', 'hour, clock'],
      ['Х', 'h', 'Like "h", a bit throaty (Scottish "loch").', 'hleb', 'bread'],
      ['Ц', 'c', 'Like "ts" in "cats". Latin c is always "ts"!', 'cvet', 'flower'],
      ['Б', 'b', 'Like "b" in "bed".', 'banana', 'banana'],
      ['Д', 'd', 'Like "d" in "dog", tongue on the teeth.', 'dan', 'day'],
      ['Г', 'g', 'Always hard, like "g" in "go".', 'grad', 'city'],
      ['П', 'p', 'Like "p" in "pen".', 'pas', 'dog'],
      ['Л', 'l', 'Like "l" in "look".', 'lav', 'lion'],
    ],
    words: [
      ['voda', 'water'], ['nos', 'nose'], ['riba', 'fish'], ['sat', 'hour, clock'], ['hleb', 'bread'],
      ['cvet', 'flower'], ['dan', 'day'], ['grad', 'city'], ['pas', 'dog'], ['lav', 'lion'],
      ['more', 'sea'], ['ruka', 'hand, arm'], ['noga', 'leg, foot'], ['da', 'yes'], ['ne', 'no, not'],
      ['dobro', 'good, well'], ['hvala', 'thank you'], ['ovde', 'here'], ['Beograd', 'Belgrade'], ['Srbija', 'Serbia'],
    ],
  },
  {
    id: 's3', level: 'Start', title: 'New shapes', goal: 'Learn the last 9 letters, the ones English does not have',
    note: `# The special Serbian sounds
- Ж = ž, like "s" in "pleasure"
- Ш = š, like "sh" in "shop"
- Ч = č, a hard "ch" like in "church" (lips pushed forward)
- Ћ = ć, a soft "ch" (tongue flat behind the teeth, lighter)
- Џ = dž, a hard "j" like in "jam"
- Ђ = đ, a soft "j" (the soft version of џ)
- Љ = lj, like "lli" in "million"
- Њ = nj, like "ny" in "canyon"
- Ф = f
Ч/Ћ and Џ/Ђ are hard even for many Serbs. If you mix them up at first, people will still understand you.
That is all 30 letters. You can now read any Serbian word!`,
    letters: [
      ['Ж', 'ž', 'Like "s" in "pleasure".', 'žena', 'woman, wife'],
      ['Ш', 'š', 'Like "sh" in "shop".', 'šuma', 'forest'],
      ['Ч', 'č', 'Hard "ch", like in "church".', 'čaj', 'tea'],
      ['Ћ', 'ć', 'Soft "ch": tongue flat, lighter than Ч.', 'kuća', 'house'],
      ['Џ', 'dž', 'Hard "j", like in "jam".', 'džem', 'jam'],
      ['Ђ', 'đ', 'Soft "j": the soft version of Џ.', 'đak', 'pupil, schoolkid'],
      ['Љ', 'lj', 'Like "lli" in "million".', 'ljubav', 'love'],
      ['Њ', 'nj', 'Like "ny" in "canyon".', 'konj', 'horse'],
      ['Ф', 'f', 'Like "f" in "fun".', 'film', 'film, movie'],
    ],
    words: [
      ['žena', 'woman, wife'], ['šuma', 'forest'], ['čaj', 'tea'], ['kuća', 'house'], ['džem', 'jam'],
      ['đak', 'pupil, schoolkid'], ['ljubav', 'love'], ['konj', 'horse'], ['film', 'film, movie'], ['čovek', 'man, person'],
      ['ćerka', 'daughter'], ['jež', 'hedgehog'], ['šešir', 'hat'], ['knjiga', 'book'], ['prijatelj', 'friend'],
      ['čokolada', 'chocolate'], ['džep', 'pocket'], ['lice', 'face'], ['ulica', 'street'], ['život', 'life'],
    ],
  },
];
