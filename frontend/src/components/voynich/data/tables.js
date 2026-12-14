/** Row and column definitions for the article's data tables. */

export const sectionRows = [
  { id: 'herbal', name: 'Herbal', pictures: 'Drawings of plants. Many cannot be matched to a known species.' },
  { id: 'astro', name: 'Astronomical', pictures: 'Circles with stars, suns and moons, and figures for the signs of the zodiac.' },
  { id: 'bath', name: 'Balneological (bathing)', pictures: 'Small nude figures in pools and tubs joined by pipes.' },
  { id: 'cosmo', name: 'Cosmological', pictures: 'Large circular diagrams, some on foldout sheets.' },
  { id: 'pharma', name: 'Pharmaceutical', pictures: 'Jars and separate plant parts, with short lines of text.' },
  { id: 'recipes', name: 'Recipes', pictures: 'Short paragraphs, each marked with a star in the margin.' },
];

export const keyFacts = [
  { id: 'shelf', label: 'Shelfmark', value: 'MS 408, Beinecke Rare Book and Manuscript Library, Yale University' },
  { id: 'mat', label: 'Material', value: 'Parchment (prepared animal skin)' },
  { id: 'size', label: 'Size', value: 'About 240 pages' },
  { id: 'date', label: 'Date of the parchment', value: '1404–1438, by radiocarbon dating (University of Arizona, 2009)' },
  { id: 'script', label: 'Script', value: 'Unknown. It matches no known writing system.' },
  { id: 'lang', label: 'Language', value: 'Unknown' },
  { id: 'pics', label: 'Pictures', value: 'Plants, stars and zodiac signs, bathing figures, circular diagrams, pharmacy jars' },
  { id: 'name', label: 'Named after', value: 'Wilfrid Voynich, the book dealer who bought it in 1912' },
  { id: 'read', label: 'Reading', value: 'None. No proposed reading has been independently verified.' },
];

export const ownershipRows = [
  {
    id: 'made',
    when: '1404–1438',
    event: 'The parchment is made. This dates the animal skin, not the ink; the writing could in principle be later.',
  },
  {
    id: 'baresch',
    when: '1639',
    event: 'Georg Baresch, an alchemist in Prague, owns the book. He writes to the Jesuit scholar Athanasius Kircher in Rome and asks for help in reading it.',
  },
  {
    id: 'marci',
    when: '1665 or 1666',
    event: 'Johannes Marcus Marci, a Prague physician, sends the book to Kircher with a letter. The letter says that the Holy Roman Emperor Rudolf II once paid 600 gold ducats for it and believed it to be the work of the English friar Roger Bacon. This chain of owners rests mainly on that letter.',
  },
  {
    id: 'gap',
    when: 'Next 250 years or so',
    event: 'No clear record survives. The book is next found in the hands of a Jesuit college near Rome.',
  },
  {
    id: 'voynich',
    when: '1912',
    event: 'Wilfrid Voynich, a rare-book dealer, buys it from the Jesuit college with other manuscripts. He proposes Roger Bacon as the author and sends photographs to scholars.',
  },
  {
    id: 'yale',
    when: '1969',
    event: 'The book is given to Yale University, where it is now MS 408.',
  },
];

export const explanationRows = [
  {
    id: 'cipher',
    idea: 'A known language, hidden',
    meaning: 'The text records a real language, written in a cipher or an unusual alphabet.',
    needs: 'A key that turns the characters back into words.',
  },
  {
    id: 'unknown',
    idea: 'An unidentified or invented language',
    meaning: 'The text has meaning, but no known language matches it.',
    needs: 'Links to other evidence, such as the pictures, to anchor the first words.',
  },
  {
    id: 'nonsense',
    idea: 'Text without meaning',
    meaning: 'The text is a hoax or an invented pattern with nothing to read.',
    needs: 'A demonstration that the patterns can be made mechanically.',
  },
];

export const matchRows = [
  {
    id: 'woman',
    folio: 'f85r2',
    detail: 'Bent old woman with a stick and a loop of beads',
    source: 'Karlsruhe, Cod. 2790; Berlin, Ms. germ. fol. 1191',
    date: 'c. 1455; c. 1460',
    shared: 'Upright stick in one hand, beads in the other, body bent or lowered',
    differs: 'None noted',
  },
  {
    id: 'physician',
    folio: 'f85r2',
    detail: 'Physician raising a round flask',
    source: 'Karlsruhe, Cod. 2790; Berlin, Ms. germ. fol. 1191',
    date: 'c. 1455; c. 1460',
    shared: 'Flask lifted to eye level to inspect urine',
    differs: 'None noted',
  },
  {
    id: 'archer',
    folio: 'f73v',
    detail: 'Sagittarius drawn as a man',
    source: 'Philadelphia, University of Pennsylvania, LJS 463',
    date: '1443',
    shared: 'A man on foot, in a cap and short belted tunic, not a centaur',
    differs: 'Crossbow in the Voynich, longbow in LJS 463',
  },
  {
    id: 'annunciation',
    folio: 'f86v3',
    detail: 'Small bird in a band of rays; half-length figure sending rays',
    source: 'Solothurn, Cod. S II 43, f. 333v (Lauber workshop, Alsace)',
    date: 'c. 1460',
    shared: 'A dove flying down a band of rays sent by God, as in Annunciation paintings',
    differs: 'A lead, not yet proof',
  },
];

export const folioRows = [
  { id: 'books', measure: 'Books in the library', value: '38' },
  { id: 'places', measure: 'Libraries represented', value: 'Zürich, Heidelberg, the Vatican, Munich, Basel, St. Gallen, London, Solothurn, New York' },
  { id: 'pages', measure: 'Pages searched', value: 'About 12,000' },
  { id: 'speed', measure: 'Reading speed in one run', value: '4,037 pages in about 11 minutes' },
  { id: 'lines', measure: 'Lines of text recognised so far', value: 'More than half a million' },
  { id: 'test', measure: 'Test: one picture against a 915-page Bible', value: 'The correct page ranked fourth of 915' },
];
