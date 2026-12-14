/** Source: Voynich Findings Ledger, research notebook (3 December 2026). Values are copied, not rewritten. */
export const caseChecks = [
  {
    "id": "C1",
    "title": "Both transcriptions read the physician phrase the same way",
    "verdict": "Pass",
    "how": "Compared outer-ring positions 15–21 in ZL3b and IT2a, word by word.",
    "result": "otchedy · olkaiin · odar · aloees · otchedy · qotedaiin · odar, identical in both. The 6 positions in the location table agree 6/6; the README records aloees at 18 in both.",
    "math": "6 / 6 recorded positions agree."
  },
  {
    "id": "C2",
    "title": "The pictures match object for object",
    "verdict": "Pass",
    "how": "Listed the objects and actions visible in each Voynich figure and its Laufenberg counterpart. A pair passes with at least two agreeing details and no contradiction; north was set aside in advance.",
    "result": "Old woman: staff + bead loop + bent body, 3/3 in all three books. Physician: raised arm + vessel at eye level + round vessel, 3/3. Flower: 1 detail, weak alone. North: no counterpart.",
    "math": "2 strong pairs, 1 weak, 1 without a match."
  },
  {
    "id": "C3",
    "title": "The order of the figures adds little",
    "verdict": "Weak",
    "how": "Counted every way to place four different figures on four spots, and how many read in Laufenberg’s order (author → flower → cane → physician) going either way round.",
    "result": "8 of the 24 arrangements read in that order. With only the three matched figures, every arrangement reads in order one way or the other.",
    "math": "p = 8 / 24 = 0.33 for four figures; p = 1 for three. The order is not evidence; the objects are."
  },
  {
    "id": "C4",
    "title": "The dates are compatible",
    "verdict": "Pass",
    "how": "Compared Laufenberg’s date (1429) with the radiocarbon date of the Voynich vellum (1404–1438, University of Arizona, 2009).",
    "result": "A copy made from the Regimen must be 1429 or later. The vellum allows 1429–1438.",
    "math": "Overlap: 10 years of the 35-year window. A consistency check, not a proof."
  },
  {
    "id": "C5",
    "title": "The text is laid out like a calendar wheel",
    "verdict": "Pass",
    "how": "A recorded test compared the style of f85r2’s rings and blocks with the zodiac month wheels and with ordinary prose (f85r2_working_reading).",
    "result": "The rings are written like the month wheels; the four blocks are written like prose.",
    "math": "p = 0.000004 (ZL3b) and 0.000003 (IT2a). This comes from the writing alone, independent of the pictures."
  },
  {
    "id": "C6",
    "title": "The physician word is not special to the physician",
    "verdict": "Fail",
    "how": "Counted every otchedy in the whole manuscript. It would count as the physician’s own word only if most of its uses were on f85r2.",
    "result": "otchedy appears 33 times on 20 pages (IT2a: 34 on 21), with 3 on f85r1 and 3 on f114r, a recipe page. Earlier: shuffled figure assignments scored as well 20 of 24 times; the Berlin layout prediction failed; odar = “time” p 0.10.",
    "math": "Share on f85r2: 3 / 33 = 9% (IT2a 3 / 34 = 9%), far below the 50% rule. No word has a verified meaning."
  }
];
