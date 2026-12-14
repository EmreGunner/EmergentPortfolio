/**
 * Numbers behind the charts. Every value is copied from the research notes
 * (the Findings Ledger and the "evidence so far" page); none is invented.
 * ZL3b and IT2a are the two independent transcriptions of the whole book.
 */

export const radiocarbon = {
  domain: [1380, 1470],
  window: { from: 1404, to: 1438 },
  samples: [
    { id: 'leaf8', label: 'Leaf 8', from: 1394, to: 1458 },
    { id: 'leaf26', label: 'Leaf 26', from: 1391, to: 1447 },
    { id: 'leaf47', label: 'Leaf 47', from: 1392, to: 1449 },
    { id: 'leaf68', label: 'Leaf 68', from: 1385, to: 1436 },
  ],
  books: [
    { id: 'laufenberg', year: 1429, text: 'Laufenberg writes the Regimen', detail: 'Heinrich Laufenberg writes the health book whose pictures the Voynich page matches. A copy of it cannot be older than 1429.' },
    { id: 'penn', year: 1443, text: 'Penn LJS 463, signed at Buchau', detail: 'A dated German house book: a flask-raising physician, a couple in a wooden bath, and Sagittarius drawn as a man.' },
    { id: 'karlsruhe', year: 1455, approx: true, text: 'Karlsruhe Cod. 2790', detail: 'Illustrated copy of the Regimen made in Lower Alsace. Source of the matched old woman and physician.' },
    { id: 'berlin', year: 1460, approx: true, text: 'Berlin Ms. germ. fol. 1191', detail: 'Illustrated copy of the Regimen. Its verse under the old woman begins “Winter zit”.' },
    { id: 'lauber', year: 1460, approx: true, text: 'Lauber Bible, Solothurn S II 43', detail: 'Alsatian Bible with the Annunciation on f. 333v, matched to the dove on Voynich f86v3.' },
  ],
  source: 'Hodgins 2009, NSF-Arizona AMS Laboratory, samples AA84047–AA84050; calibrated ranges at 95.4%.',
};

export const entropy = {
  axis: { min: 1.8, max: 4.0, ticks: [2.0, 2.5, 3.0, 3.5, 4.0], unit: ' bits' },
  rows: [
    { id: 'voynich', label: 'Voynich', sub: '48 versions', lo: 1.96, hi: 2.56, color: '#e9c46a', ink: '#1a1405' },
    { id: 'real', label: 'Real texts', sub: '22 texts, six languages', lo: 3.11, hi: 3.87, color: '#8fa9d6', ink: '#0f1522' },
  ],
};

export const spaces = {
  axis: { min: 0, max: 100, ticks: [0, 25, 50, 75, 100], unit: '%' },
  rows: [
    { id: 'voynich', label: 'Voynich', lo: 74, hi: 81, color: '#e9c46a', ink: '#1a1405' },
    { id: 'german', label: 'German', lo: 49, hi: 62, color: '#8fa9d6', ink: '#0f1522' },
    { id: 'latin', label: 'Latin', lo: 33, hi: 50, color: '#8fa9d6', ink: '#0f1522' },
  ],
};

/** Line-final lift of each ending, in the two transcriptions. */
export const lineEnd = {
  max: 6,
  rows: [
    { ending: '-am', zl3b: 4.9, it2a: 5.3 },
    { ending: '-im', zl3b: 4.1, it2a: 4.5 },
    { ending: '-om', zl3b: 4.0, it2a: 4.3 },
  ],
};

export const rigidity = { languages: [0.64, 0.72], voynich: 0.85 };

export const wordParts = [
  { id: 'w1', parts: [['pre', 'o'], ['root', 'tch'], ['end', 'edy']] },
  { id: 'w2', parts: [['pre', 'ol'], ['root', 'k'], ['end', 'aiin']] },
  { id: 'w3', parts: [['pre', 'qo'], ['root', 'ted'], ['end', 'aiin']] },
  { id: 'w4', parts: [['pre', 'o'], ['root', 'd'], ['end', 'ar']] },
];

/** How much more often the next word starts with qo-, compared with average (×1). */
export const endingEffects = [
  { id: 'edy', label: 'after -edy', shown: 1.8, text: '×1.8' },
  { id: 'dy', label: 'after -dy', shown: 1.45, text: '×1.4–1.5' },
  { id: 'rest', label: 'after -ain -aiin -ar -or', shown: 0.5, text: '×0.4–0.6' },
];

export const recipes = { total: 292, withP: 153, lift: '×1.39', interval: '95% range ×1.14–×1.63', pValue: '3×10⁻¹⁰' };

export const plantedVsReal = {
  axisTicks: [1, 10, 100, 1000],
  rows: [
    { id: 'planted', label: 'Planted', lo: 208, hi: 551, color: '#6fb08b' },
    { id: 'real', label: 'Voynich', lo: 4, hi: 22, color: '#e9776c' },
  ],
};

export const publishedSolutions = { count: 11, best: 4.1, scoreMax: 100 };

export const annunciations = {
  total: 143,
  segments: [
    { id: 'florence', label: 'Rays from God’s hand, painted in Florence', n: 10, color: '#6fb08b' },
    { id: 'style', label: 'Rays from God’s hand, Florentine style', n: 3, color: '#b6dcc4' },
    { id: 'other', label: 'Rays from God’s mouth, face, body, a cloud or the sky', n: 130, color: '#4a5a7c' },
  ],
};

export const folioPipeline = [
  { id: 'collect', name: 'Collect', short: 'Downloads whole books from library servers (IIIF and others).', detail: '38 manuscripts are in the library today, from Zürich, Heidelberg, the Vatican, Munich, Basel, St. Gallen, London, Solothurn and New York.' },
  { id: 'read', name: 'Read', short: 'Text recognition on every line of every page.', detail: 'More than half a million lines of text have been recognised so far. Text recognition and picture finding run together on each page.' },
  { id: 'find', name: 'Find pictures', short: 'A layout model separates pictures, text, margins, initials and stamps.', detail: '4,037 pages were read in about 11 minutes, roughly six pages a second.' },
  { id: 'search', name: 'Search by example', short: 'Show it one detail; get the pages that look like it, in any script.', detail: 'Picture search does not depend on the language or the script, so it works on any collection.' },
  { id: 'keep', name: 'Keep evidence', short: 'Shelfmark, page, exact region and text saved for every match.', detail: 'Every match can be checked by someone else. Everything runs on one computer and no document leaves the building.' },
];

export const folioRank = { pages: 915, correctRank: 4, shown: 9, correctPage: 'f. 333v, the Annunciation' };

export const keyNumbers = [
  { id: 'date', big: '1404–1438', label: 'parchment date, by radiocarbon' },
  { id: 'steps', big: '5 of 7', label: 'steps toward reading it are done' },
  { id: 'rules', big: '17', label: 'rules of the script, measured twice' },
  { id: 'closed', big: '36', label: 'ideas tested and closed' },
  { id: 'pages', big: '≈12,000', label: 'pages searched by Folio' },
  { id: 'words', big: '0', label: 'words read so far' },
];
