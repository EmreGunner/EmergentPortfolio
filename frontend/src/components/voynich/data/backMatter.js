/** Glossary, references and image credits for the back of the article. */

export const glossary = [
  { id: 'cipher', term: 'Cipher', meaning: 'A system for hiding a message by replacing its letters or words according to a rule.' },
  { id: 'folio', term: 'Folio', meaning: 'One leaf of a book, with a front side (recto, r) and a back side (verso, v). “f85r2” means folio 85, front, second panel.' },
  { id: 'parchment', term: 'Parchment', meaning: 'Animal skin prepared for writing. It can be dated by radiocarbon dating, because the skin was once living tissue.' },
  { id: 'regimen', term: 'Regimen', meaning: 'A medieval health guide: advice on diet, bathing, bloodletting and the seasons.' },
  { id: 'shelfmark', term: 'Shelfmark', meaning: 'The reference number a library gives a manuscript, such as “MS 408” or “Cod. 2790”.' },
  { id: 'annunciation', term: 'Annunciation', meaning: 'The scene in which the angel Gabriel tells Mary that she will bear a child. Painters often show a dove and a band of rays.' },
  { id: 'transcription', term: 'Transcription', meaning: 'A copy of the text in familiar letters, one for each unknown character, so that it can be counted by computer.' },
  { id: 'digitised', term: 'Digitised', meaning: 'Photographed page by page and put online by a library.' },
];

export const references = [
  {
    id: 'hodgins',
    text: 'Hodgins, G. (2009). Radiocarbon dating of four parchment samples from the Voynich Manuscript, University of Arizona.',
  },
  {
    id: 'fsg',
    text: 'First Voynich Manuscript Study Group (1944–1946). Meeting minutes and transcriptions.',
    href: 'https://ic.unicamp.br/~stolfi/EXPORT/projects/voynich/mirror/reeds/docs/FSGminutes.txt',
    label: 'Minutes in Jim Reeds’s archive',
  },
  {
    id: 'nsa',
    text: 'US National Security Agency. Released documents on the Voynich Manuscript, including Prescott Currier’s analyses.',
    href: 'https://media.defense.gov/2021/Jul/13/2002761512/-1/-1/0/VOYNICH_MANUSCRIPT.PDF',
    label: 'Released NSA document',
  },
  {
    id: 'montemurro',
    text: 'Montemurro, M. A. and Zanette, D. H. (2013). Keywords and co-occurrence patterns in the Voynich Manuscript: an information-theoretic analysis. PLoS ONE.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3689824',
    label: 'Article on PubMed Central',
  },
  {
    id: 'yale',
    text: 'Yale University (2016). The Voynich Manuscript reborn as a facsimile edition.',
    href: 'https://news.yale.edu/2016/10/31/mysterious-voynich-manuscript-reborn-facsimile-edition',
    label: 'Yale News',
  },
];

export const credits = [
  'Voynich Manuscript: Beinecke Rare Book and Manuscript Library, Yale University, MS 408 (public domain).',
  'Karlsruhe, Badische Landesbibliothek, Cod. 2790.',
  'Berlin, Staatsbibliothek, Ms. germ. fol. 1191.',
  'Philadelphia, University of Pennsylvania, LJS 463.',
  'Solothurn, Zentralbibliothek, Cod. S II 43, via e-codices (CC0).',
  'Parchment date: Hodgins 2009.',
  'The f85r2 comparison was first noted by Koen Gheuens.',
  'The f86v3 Annunciation reading is from Koen Gheuens and a co-author, presented at the Voynich 2026 conference.',
];
