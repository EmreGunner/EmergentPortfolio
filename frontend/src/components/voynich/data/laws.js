/** Source: Voynich Findings Ledger, research notebook (3 December 2026). Values are copied, not rewritten. */
export const lawCategories = [
  {
    "name": "Inside a word: the slot grammar",
    "laws": [
      {
        "title": "Letters inside a word always come in a fixed order",
        "test": "Order-rigidity index over all words, compared with natural-language letters and a known verbose cipher",
        "result": "0.85 (Voynich) vs 0.64–0.72 (German, Italian, Latin); Naibbe verbose cipher 0.85–0.87",
        "nullModel": "Same index computed on reference corpora",
        "controls": "Known verbose cipher (Naibbe) as a yardstick"
      },
      {
        "title": "Some letter pairs never appear at all (q only before o; n and m only at the end)",
        "test": "Paradigm grid of glyph-to-glyph transitions in both editions",
        "result": "35 grid zeros and 114 forbidden transitions shared by ZL3b and IT2a; expected ≥ 25 occurrences each, observed ≤ 1, p < 1e-6. Bare k+y: 0 vs 116 expected; bare t+y: 0 vs 64",
        "nullModel": "Expected counts from glyph frequencies",
        "controls": "Both transcriptions must agree"
      },
      {
        "title": "The four tall letters come in two pairs: p with f, t with k",
        "test": "Jensen–Shannon divergence of the glyph that follows each gallows",
        "result": "Within class 0.017 / 0.025, across 0.245–0.328 (ZL3b); IT2a 0.017 / 0.024 vs 0.236–0.312",
        "nullModel": "Divergence between random gallows pairings",
        "controls": "Left context and the bathing section fail, so the claim is limited to the right context"
      },
      {
        "title": "The letter l can be stuck to the front of a word, like a prefix",
        "test": "For each l-word, does the same word without l exist?",
        "result": "Partner exists for 91% of l+k words and 81% of l+sh words (IT2a 93%, 85%)",
        "nullModel": "Partner rate for random letter removals",
        "controls": "Both editions"
      },
      {
        "title": "Whether a word has an o depends on the letter after it",
        "test": "Share of words with o before each core glyph; mutual information with neighbours",
        "result": "o before k/t 73%, before ch/sh/y 1.0–1.3%. MI(class; core) 0.28–0.45 bits vs neighbours and line position ≤ 0.05",
        "nullModel": "MI with the neighbouring word and with line position",
        "controls": "Both editions; flagged post-hoc, needs a held-out test"
      },
      {
        "title": "ch and sh are two spellings of the same thing",
        "test": "Page-cosine similarity of ch-X / sh-X pairs vs a page shuffle",
        "result": "Currier A 0.275 vs 0.147 null, B 0.431 vs 0.276, p 0.0001; Hands 1, 2 and 3 each p 0.0001",
        "nullModel": "10,000 page shuffles",
        "controls": "Planted preceding-glyph effect found (p .0005); the real one is absent (p .31 / .52)"
      }
    ]
  },
  {
    "name": "Line and page layout",
    "laws": [
      {
        "title": "Words ending in -m sit at the end of a line",
        "test": "Line-final rate of each ending divided by the base rate",
        "result": "-am 4.9 / 5.3, -im 4.1 / 4.5, -om 4.0 / 4.3 (ZL3b / IT2a); 60% of -om tokens are line-final vs 15% base",
        "nullModel": "Base line-final rate for all words",
        "controls": "Both editions"
      },
      {
        "title": "sh is used more on the first line of a paragraph",
        "test": "sh share by line role",
        "result": "sh share 0.30–0.38 in the body, 0.61–0.63 on the first line (p 0.0001); 0.54–0.56 before qo-",
        "nullModel": "Within-page shuffle",
        "controls": "Both editions, Currier A and B"
      },
      {
        "title": "Recipes usually begin with a word containing p",
        "test": "Opener lift for gallows p in the recipe section",
        "result": "153 of 292 recipes open with p; lift ×1.39 (CI 1.14–1.63; IT2a 1.40) vs 1.02 for second words, χ² p 3e-10",
        "nullModel": "Second-word rate as baseline",
        "controls": "Both editions; p and f are first-line glyphs (×18, ×15)"
      },
      {
        "title": "Words starting ol- come later in a recipe than words starting qo-",
        "test": "Mean relative position of the same roots with each prefix",
        "result": "0.585 vs 0.485, p 0.0001 (IT2a 0.577 vs 0.483, p 0.0001); holds without line-final words",
        "nullModel": "10,000 permutations",
        "controls": "Removing line-final words (p .0001 / .001)"
      },
      {
        "title": "Each plant page begins with a word found on no other page",
        "test": "How often the first word of a herbal page appears on no other page",
        "result": "68% vs 46% expected, p 2e-4",
        "nullModel": "Random words in the same slot",
        "controls": "Both editions"
      },
      {
        "title": "Each scribe has their own spacing habits",
        "test": "Rate of bare l-words after an o-final word, by hand",
        "result": "8.8% (IT2a 11.4%) vs 2.1% baseline; P(o given l) flat in Hand 3 (p 0.86), core-dependent in Hand 2 (p 1e-16)",
        "nullModel": "Baseline after any word",
        "controls": "Scribe-stratified"
      }
    ]
  },
  {
    "name": "Between words",
    "laws": [
      {
        "title": "The end of one word predicts how the next word begins",
        "test": "Next-word prefix rates after each ending, within-line shuffle",
        "result": "After -edy the next word takes qo- ×1.8, after -dy ×1.4–1.5; after -ain/-aiin/-ar/-or qo- ×0.4–0.6 and o-/ol- ×1.3–1.4. In Currier B the ending carries 72% of the signal (German/Latin frames 7–19%)",
        "nullModel": "Within-line word shuffle",
        "controls": "Both editions"
      },
      {
        "title": "After sheo, a qo- word usually follows",
        "test": "Binomial test of qo- followers against the -eo class",
        "result": "27.9% / 23.8% vs 7–9% for other -eo words; p 3e-4 / 2e-5. cheo does not share it (5%)",
        "nullModel": "The -eo word class",
        "controls": "Both editions"
      }
    ]
  },
  {
    "name": "Text and pictures",
    "laws": [
      {
        "title": "Each part of the book has its own vocabulary",
        "test": "Root rates per 1,000 words, scribe-stratified",
        "result": "cth 32.9 vs 5.1 per 1,000 in the Hand-1 herbal; lk / lkee in recipes; lsh in bathing; -kain in bathing",
        "nullModel": "Same scribe, other sections",
        "controls": "Scribe control (recipes are Hand 3 only, bathing Hand 2 only)"
      },
      {
        "title": "Two words belong to one kind of picture: okeol (pharmacy jars) and chdy (plants)",
        "test": "Held-out section lock with affix and frequency controls, hand-stratified; followed by label-vs-prose slot crucible",
        "result": "okeol 15.7× / 15.5× on pharmacy pages, p .0102 / .0104, affix .0385 / .0345. chdy 3.9× / 3.5×, p .0001 / .0001, affix .0357 / .0385. Both are mid-paragraph prose, not labels (okeol 0/31 labels, -keol 0/65, label-depleted p .0017 / .0009; chdy chdy 4/4 within one line)",
        "nullModel": "Section shuffles, 10,000 permutations",
        "controls": "Planted words recovered; affix and frequency controls"
      },
      {
        "title": "On the seasons page, the rings are written like calendar wheels and the blocks like normal text",
        "test": "Classifier of ring vs paragraph style against the zodiac wheels and prose pages",
        "result": "p 4e-6 / 3e-6",
        "nullModel": "Shuffled assignment of text units",
        "controls": "Both editions"
      }
    ]
  }
];
