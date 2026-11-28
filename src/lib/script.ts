// Course text is written in Latin and turned into Cyrillic for display.
// Latin -> Cyrillic is one-to-one except the digraphs lj, nj and dž.
const pairs: [string, string][] = [
  ['lj', 'љ'], ['nj', 'њ'], ['dž', 'џ'],
  ['a', 'а'], ['b', 'б'], ['v', 'в'], ['g', 'г'], ['d', 'д'], ['đ', 'ђ'], ['e', 'е'],
  ['ž', 'ж'], ['z', 'з'], ['i', 'и'], ['j', 'ј'], ['k', 'к'], ['l', 'л'], ['m', 'м'],
  ['n', 'н'], ['o', 'о'], ['p', 'п'], ['r', 'р'], ['s', 'с'], ['t', 'т'], ['ć', 'ћ'],
  ['u', 'у'], ['f', 'ф'], ['h', 'х'], ['c', 'ц'], ['č', 'ч'], ['š', 'ш'],
];

const toC = new Map<string, string>();
const toL = new Map<string, string>();
for (const [l, c] of pairs) {
  const upper = c.toUpperCase();
  toC.set(l, c);
  toC.set(l[0].toUpperCase() + l.slice(1), upper);
  toC.set(l.toUpperCase(), upper);
  toL.set(c, l);
  toL.set(upper, l[0].toUpperCase() + l.slice(1));
}

export function toCyr(s: string) {
  let out = '';
  for (let i = 0; i < s.length; i++) {
    const two = s.slice(i, i + 2);
    if (two.length === 2 && toC.has(two)) {
      out += toC.get(two);
      i++;
    } else {
      out += toC.get(s[i]) ?? s[i];
    }
  }
  return out;
}

export function toLat(s: string) {
  return [...s].map((ch) => toL.get(ch) ?? ch).join('');
}

export function norm(s: string) {
  return toLat(s)
    .normalize('NFC')
    .toLowerCase()
    .replace(/[.,!?;:"'„“”«»()…–—-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function loose(s: string) {
  return norm(s).replace(/đ/g, 'dj').replace(/[čć]/g, 'c').replace(/š/g, 's').replace(/ž/g, 'z');
}

// "almost" = right except for č/ć/š/ž/đ, which we accept but point out.
export function check(input: string, answer: string): 'right' | 'almost' | 'wrong' {
  if (norm(input) === norm(answer)) return 'right';
  if (loose(input) === loose(answer)) return 'almost';
  return 'wrong';
}
