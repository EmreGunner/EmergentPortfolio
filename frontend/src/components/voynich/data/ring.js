/**
 * The outer ring of Voynich f85r2: 35 words in a circle (Findings Ledger,
 * Exhibit B2). Word 15 starts the phrase beside the physician. Both
 * transcriptions (ZL3b, IT2a) agree on these words.
 */
export const ringWords = [
  'odeedy', 'otedy', 'opaees', 'ar', 'chcthy', 'otchdy', 'otody', 'otar', 'chepaiin',
  'otodar', 'otodaiin', 'opaiin', 'otaiin', 'qopchas', 'otchedy', 'olkaiin', 'odar',
  'aloees', 'otchedy', 'qotedaiin', 'odar', 'octhody', 'shedaiin', 'olaiin', 'olfor',
  'daiin', 'ol', 'lkechch', 'os', 'aiin', 'oteedy', 'dar', 'otees', 'opaiin', 'chcphdar',
];

/** First and last positions of the repeated phrase. */
export const frame = { from: 15, to: 21 };

/** Roots and parts of the four phrase words (for the two-layer view). */
export const phraseParts = {
  otchedy: [['pre', 'o'], ['root', 'tch'], ['end', 'edy']],
  olkaiin: [['pre', 'ol'], ['root', 'k'], ['end', 'aiin']],
  qotedaiin: [['pre', 'qo'], ['root', 'ted'], ['end', 'aiin']],
  odar: [['pre', 'o'], ['root', 'd'], ['end', 'ar']],
};

/** Munich Cgm 377 words placed under the ring words, by reading direction. */
export const alignment = {
  forward: {
    15: 'Das', 16: 'ein', 17: 'zyte möchte', 18: 'sin', 19: 'gesunde Das', 20: 'ander', 21: 'zyte schade',
    22: 'were', 23: 'Von', 24: 'diser wandelbere', 25: 'So', 26: 'must du', 27: 'ye', 28: 'regieren dich',
    29: 'Als', 30: 'yedes zyte', 31: 'heischet', 32: 'sich Also', 33: 'tůnd', 34: 'doch', 35: 'die tier',
    1: 'zehand', 2: 'Die enkein', 3: 'vernunft', 4: 'hant Der', 5: 'wyse', 6: 'die storken', 7: 'die', 8: 'swalmen',
  },
  counter: {
    21: 'Das', 20: 'ein', 19: 'zyte möchte', 18: 'sin', 17: 'gesunde Das', 16: 'ander', 15: 'zyte schade',
    14: 'were', 13: 'Von', 12: 'diser wandelbere', 11: 'So', 10: 'must du', 9: 'ye', 8: 'regieren dich',
    7: 'Als', 6: 'yedes zyte', 5: 'heischet', 4: 'sich Also', 3: 'tůnd', 2: 'doch', 1: 'die tier',
    35: 'zehand', 34: 'Die enkein', 33: 'vernunft', 32: 'hant Der', 31: 'wyse', 30: 'die storken', 29: 'die', 28: 'swalmen',
  },
};

/** What the key predicted for each reading direction, and what happened. */
export const readings = {
  forward: {
    label: 'Clockwise',
    predicted: [29, 30, 31],
    near: [32],
    hit: [],
    verdict: 'miss',
    headline: 'Prediction missed',
    text: 'If the phrase is a copied verse, the next “zyte” should land near position 30 on a word with the root of odar (d + ar). Positions 29–31 hold os, aiin and oteedy. The root appears as dar, but at position 32, two places later. A rule fixed after seeing the answer would have hit it; it does not count.',
  },
  counter: {
    label: 'Counter-clockwise',
    predicted: [5, 6, 7],
    near: [],
    hit: [6],
    verdict: 'hit',
    headline: 'One hit',
    text: 'Read the other way, the pictures follow Laufenberg’s order, and the next “zyte” must land at position 6 on a word with the root tch. Position 6 is otchdy. The chance of this is 11–21%, and the word had been seen before the test, so one hit is not proof. With the clockwise miss, the chance of this pattern by luck is about 1 in 4 to 1 in 2.',
  },
};

export const glosses = { Das: 'that', ein: 'one', zyte: 'time', ander: 'other' };
