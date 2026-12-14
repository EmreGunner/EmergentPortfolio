import React from 'react';
import SectionHeading from '../SectionHeading';
import DataTable from '../DataTable';
import { SingleFigure } from '../Figure';
import DatingChart from '../exhibits/DatingChart';
import { originClues } from '../data/origin';

const originColumns = [
  { key: 'evidence', label: 'Evidence', className: 'lead' },
  { key: 'detail', label: 'What it shows' },
  { key: 'meaning', label: 'What it tells us' },
];

const originRows = originClues.map((clue, index) => ({ id: index, ...clue }));

const WhenWhere = () => (
  <section>
    <SectionHeading id="when-where" />

    <h3>Step 1. When was the book made?</h3>
    <p>
      For most of the twentieth century the date was a matter of opinion, and guesses ran from the
      thirteenth century to the sixteenth. In 2009 a team at the University of Arizona put four
      samples of the parchment through radiocarbon dating. Each sample gives a range of years, and
      the four ranges overlap in one window: <strong>1404–1438</strong>.
    </p>

    <DatingChart />

    <p>
      One caution applies. Radiocarbon dating measures the animal skin, not the ink. The writing
      could in principle be later than the parchment. For that reason this research does not rest on
      the date alone; Step 3 tests it with the pictures.
    </p>

    <h3>Step 2. Where was it made?</h3>
    <p>
      The evidence points to the Alpine belt between northern Italy and southern Germany. The
      clearest direct clue is on the last page, f116v. At the top, a near-contemporary hand has
      written a few faint lines that mix German and Latin with words that look like Voynich script.
    </p>

    <SingleFigure
      number={2}
      src="/images/voynich/f116v-note.jpg"
      alt="Top of the last page, f116v: three lines of faded writing; the first line begins 'pox leber', the last line contains 'so nim'"
      caption="Voynich f116v, top margin. The first line begins pox leber (“goat’s liver”) and the last line contains so nim (“then take”)."
    />

    <p>
      <em>Pox leber</em> and <em>so nim</em> are German recipe words, the language of a medical
      recipe. They point to a German-speaking reader or writer early in the book’s life. They are
      not a key: the words around them are not translated. Table 7 sets this clue beside the other
      evidence for the place of making.
    </p>

    <DataTable
      number={7}
      title="Clues to where the book was made, and how much each one shows."
      columns={originColumns}
      rows={originRows}
      note="Taken together these narrow the place without fixing a town. This is why Step 2 is marked “narrowed” and not “settled” in Table 6."
    />
  </section>
);

export default WhenWhere;
