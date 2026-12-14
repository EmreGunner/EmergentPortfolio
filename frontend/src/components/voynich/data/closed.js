/** Source: Voynich Findings Ledger, research notebook (3 December 2026). Values are copied, not rewritten. */
export const closedCategories = [
  {
    "name": "Cipher and language families",
    "items": [
      {
        "idea": "Simple, homophonic or codebook substitution",
        "method": "Built decoders and ran them on a German calibration cipher first, then on the Voynich",
        "result": "Calibration 40% decoded; Voynich: no signal",
        "ref": "T-FASTDECODE-01/02"
      },
      {
        "idea": "Naibbe-type verbose cipher",
        "method": "Shuffle test: a verbose cipher loses structure when units are shuffled",
        "result": "Shuffle drop ≈ 0",
        "ref": "T-VERB-01"
      },
      {
        "idea": "Abbreviated Latin",
        "method": "Expanded abbreviations and compared word order with real Latin",
        "result": "Matches only 3% of Latin word order",
        "ref": "T-BREAK-01"
      },
      {
        "idea": "Polyalphabetic cipher, abjad prefixes, Romance clitics",
        "method": "Index of coincidence and prefix models",
        "result": "IC is above Latin; the patterns are artifacts",
        "ref": "T-KEY-01"
      },
      {
        "idea": "Stem + affix decoding against German or Latin",
        "method": "Parser, homophone clustering and a language-model mapper; tested on synthetic German first",
        "result": "Synthetic German stems only 25% recovered; held-out test invalid; Voynich p .042 / .39",
        "ref": "T-STEMSOLVE-01"
      },
      {
        "idea": "Word-order information & Swiss German / Alemannic probe",
        "method": "Measured held-out n-gram word-order gain and re-segmentation profiles on ZL3b vs Upper German/Alemannic recipes",
        "result": "Order-1 gain 0.119 vs German 0.746 bits/word; f1 = +0.001 vs Alemannic +0.063 (~45×); no re-segmentation restores language-like word order",
        "ref": "T-SEQUENCE-01"
      }
    ]
  },
  {
    "name": "Cribs from pictures",
    "items": [
      {
        "idea": "Herbal and pharmacy labels of the same plant share a word",
        "method": "Paired 32 plants across both sections with a planted answer",
        "result": "0/32; planted p 0.0001, real best p 0.09",
        "ref": "T-PLANT-01/03"
      },
      {
        "idea": "Herbal title = the identified plant name",
        "method": "Compared titles with Petersen, E. L. Voynich and Voynich Garden IDs",
        "result": "17 cells, all p ≥ 0.06",
        "ref": "T-PLANTNAME-01/02"
      },
      {
        "idea": "-keol means \"root\"",
        "method": "Two blind readers scored root size on 91 blurred herbal pages (κ .78)",
        "result": "Root +0.17 SD, p .142 / .344; planted effect found .81",
        "ref": "T-KEOL-ROOT-01"
      },
      {
        "idea": "chdy = cup-shaped flower",
        "method": "Blind morphology coding on 20 Hand-2 herbal sides (32 exact chdy tokens per edition)",
        "result": "Cup/open-star heads +1.81 / +1.70 per 100 words, adjusted p .0558 / .0563 (below gate; planted passed)",
        "ref": "T-CHDY-MORPH-01"
      },
      {
        "idea": "sheo = dry humoral quality",
        "method": "Tested blind complexions across 57 pages, held-out plants, pharma jar labels and affix control",
        "result": "Complexion p .074 / .068, held-out 1/9, 0/234 jar labels, affix p .13 / .18",
        "ref": "T-SHEO-VERIFY-01, T-Q14CHSH-01"
      },
      {
        "idea": "Winter bathing on f85r2",
        "method": "Power simulation on the 4 blocks for lsh / -kain / qokain enrichment in the south block",
        "result": "Untestable at this size: min exact p .25; 0/1,000 realistic and 0/1,000 perfect plants passed",
        "ref": "T-WINTERBATH-01"
      },
      {
        "idea": "Same-rosette label sharing on fRos",
        "method": "Tested whether labels inside the same rosette share words or roots",
        "result": "p 0.82 (ZL3b), 0.62 (GC2a); planted 0.0004 / 0.0001",
        "ref": "T-LAUF-01"
      },
      {
        "idea": "Zodiac labels are day numbers",
        "method": "Matched label order against degree and day positions",
        "result": "p 0.90 / 0.88; planted .0033",
        "ref": "T-ZODNUM-01"
      },
      {
        "idea": "Zodiac sign names hide in panel words (5 languages)",
        "method": "Abbreviation search for sign names in each panel",
        "result": "Best p 0.10",
        "ref": "T-CRIBPROP-01"
      },
      {
        "idea": "Sunflower pages share a coined name",
        "method": "Rare-word overlap between f93r and f50r vs 1,900 page pairs",
        "result": "0 shared rare words, rank p 1.0",
        "ref": "T-SUNFLOWER-01"
      }
    ]
  },
  {
    "name": "Outside sources and keys",
    "items": [
      {
        "idea": "The f1r margin alphabet is a key",
        "method": "Applied Marci's 17th-century table (Davis 2024 multispectral) as a substitution",
        "result": "Decodes to nonsense: Latin p .71, German p .16; planted .0033",
        "ref": "T-MARCI-01"
      },
      {
        "idea": "Latin marginalia and month names as cribs",
        "method": "Letter-pattern match of each marginal word against nearby Voynich words",
        "result": "p 0.71–1.0 and 0.08 / 0.14",
        "ref": "T-ANCHOR-01/02"
      },
      {
        "idea": "Recipe-book graph alignment (Celsus, Antidotarium)",
        "method": "Aligned recipe ingredient graphs; calibrated on known texts",
        "result": "Calibration 0/4, 0/5, 1/6; retired",
        "ref": "T-GRAPH-01"
      },
      {
        "idea": "Turkish, Arabic, Persian or Greek plant names (Tertib-i Mu‘âlece)",
        "method": "Matched names on 14 identified herbal folios",
        "result": "0/6 cells; planted power 1.0",
        "ref": "T-TERTIB-CRIB-01"
      },
      {
        "idea": "The herbal is in alphabetical order (Circa instans)",
        "method": "Title initials against two alphabet keys",
        "result": "All cells p ≥ .33; clean order found .87–1.0",
        "ref": "T-ALPHA-HERB-01"
      },
      {
        "idea": "Heidelberg Cpg 557 (1468 house book) as a direct key or parallel",
        "method": "Catalogued all 200 pages (Spera wheels, calendar, zodiac, planets, 4 complexions, bloodletting)",
        "result": "3 element castles (aqua, aer, ingnis) + terra hills on fols. 56v–59r; 11 blank circles; no herbal or bathing section, no Voynich key",
        "ref": "T-HAUSBUCH-CAT-01"
      }
    ]
  },
  {
    "name": "Medical templates",
    "items": [
      {
        "idea": "Recipe spine \"take X … then take X\"",
        "method": "Does a recipe reuse its opener later as ol-X?",
        "result": "0/212 and 0/209; planted p 1e-4",
        "ref": "T-TEMPLATE-01b"
      },
      {
        "idea": "qokain / qokaiin contrast, okeol jar labels & chdy carry-over",
        "method": "Affix-controlled section locks, jar-label counts and neighbour carry-over checks",
        "result": "qokain fails affix (p .17 / .14); okeol/-keol 0/31 and 0/65 jar labels; chdy carry-over p .74 / .73",
        "ref": "T-CRIB-ATTACK-01, T-CRIB-VERIFY-02"
      },
      {
        "idea": "f85r2 ring pair (olkaiin/qotedaiin), -om caption & okees quarter",
        "method": "Tested 4 literal readings on f85r2 and 84 circular loci with planted controls",
        "result": "0/4 cells pass (p ≥ 0.18, 0.39/0.37, 0.33/0.47); all planted controls found",
        "ref": "T-F85R2-READ-02"
      },
      {
        "idea": "Closing formula (probatum est)",
        "method": "Paragraph-final words vs other line ends",
        "result": "p 0.19 / 0.61; planted 0.0001",
        "ref": "T-ENDFORM-01"
      },
      {
        "idea": "Humoral square on the Quire 14 wheels",
        "method": "Adjacent quarters should share words, opposite ones none",
        "result": "p 0.91 / 0.93",
        "ref": "T-Q14CHSH-01"
      },
      {
        "idea": "Quantity or numeral words in recipes",
        "method": "Class detector calibrated on the Antidotarium Nicolai",
        "result": "The control failed, so the run stopped; redesign pending",
        "ref": "T-RECIPE-QTY-01"
      },
      {
        "idea": "Measure-unit / numeral bigram block",
        "method": "Numeral + unit HITS detector calibrated on Tertib-i Mu‘âlece",
        "result": "Tertib passes (p .001); Voynich planted control fails up to 13.8% token share",
        "ref": "T-UNIT-01/01b"
      },
      {
        "idea": "Spelling variants predictable from context",
        "method": "Held-out context prediction on 84 shared variant pairs",
        "result": "0 of 84 pairs replicated",
        "ref": "T-ALTCTX-01"
      },
      {
        "idea": "odar should be unusually frequent on calendar pages",
        "method": "Counted odar on the same scribe's star pages vs plant and bath pages",
        "result": "1 token on the star pages, never on the zodiac, p 0.10 / 0.15; planted 0.0016",
        "ref": "T-ODAR-TIME-01"
      },
      {
        "idea": "The Berlin copy puts the \"one time / other time\" lines under the doctor",
        "method": "Read Berlin f60r",
        "result": "Nothing is written under the doctor; he opens the temperaments section",
        "ref": "T-PHYS-BERLIN-01"
      },
      {
        "idea": "Zodiac wheels repeat Laufenberg's \"this sign is called X\" sentence",
        "method": "Looked for any word pattern with a changing word repeated across the 10 signs",
        "result": "At most 2 signs share one, p 0.99 / 1.0; planted found p 0.0001",
        "ref": "T-ZODFRAME-01"
      },
      {
        "idea": "f85r2 blocks reuse Laufenberg's heading frame",
        "method": "Shared first-line words across the four blocks",
        "result": "0 shared words, p 1.0; planted power .985",
        "ref": "T-F85LAUF-03"
      }
    ]
  },
  {
    "name": "Published solutions",
    "items": [
      {
        "idea": "11 earlier published decipherments",
        "method": "Scored each with the same 10-test card: coverage, reproducibility, calibration, controls",
        "result": "All 11 fail; best score 4.1 / 100",
        "ref": "leaderboard"
      },
      {
        "idea": "PS-035 · a 2026 public essay claiming readings on folios 78v, 116v, 57v and 66r",
        "method": "Audited public essay, cited f78v/f116v/f57v/f66r readings, and ran deterministic/grammar checks against ZL3b",
        "result": "0/294 f78v tokens read; f116v line is Latin script not Voynichese; ≤0.27% coverage; fails determinacy (T01) and Latin grammar (T06); no key published (0/100)",
        "ref": "PS-035"
      }
    ]
  }
];
