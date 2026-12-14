import React from 'react';
import SectionHeading from '../SectionHeading';

const WhenWhere = () => (
  <section>
    <SectionHeading id="when-where" />

    <h3>Step 1. When was the book made?</h3>
    <p>
      For most of the twentieth century the date was a matter of opinion, and guesses ran from the
      thirteenth century to the sixteenth. In 2009 a team at the University of Arizona put four samples of the
      parchment through radiocarbon dating. Taken together, the samples give a date of
      <strong> 1404–1438</strong>.
    </p>
    <p>
      One caution applies. Radiocarbon dating measures the animal skin, not the ink. The writing
      could in principle be later than the parchment. For that reason this research does not rest on
      the date alone; Step 3 tests it with the pictures.
    </p>

    <h3>Step 2. Where was it made?</h3>
    <p>
      The evidence points to the Alpine belt between northern Italy and southern Germany. The
      clearest direct clue is on the last page. Beside lines of Voynich script stands a short note in
      German: <em>pox leber</em>, which means “goat’s liver”, and <em>so nim</em>, which means “then
      take”. Words in a known language, written in familiar letters, sit next to words that no one
      can read.
    </p>
    <p>
      This narrows the place of making without fixing a town. It is called “narrowed” rather than
      “settled” in Table 6 for that reason.
    </p>
  </section>
);

export default WhenWhere;
