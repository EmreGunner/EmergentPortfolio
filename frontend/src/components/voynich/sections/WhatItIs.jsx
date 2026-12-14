import React from 'react';
import SectionHeading from '../SectionHeading';
import DataTable from '../DataTable';
import { SingleFigure } from '../Figure';
import { keyFacts, sectionRows } from '../data/tables';

const factColumns = [
  { key: 'label', label: 'Item', className: 'lead nowrap' },
  { key: 'value', label: 'What is known' },
];

const sectionColumns = [
  { key: 'name', label: 'Section', className: 'lead nowrap' },
  { key: 'pictures', label: 'What the pictures show' },
];

const WhatItIs = () => (
  <section>
    <SectionHeading id="what-it-is" />

    <p>
      Imagine a book made almost six hundred years ago. Its pages are full of pictures that nearly
      make sense: plants, stars, small figures bathing in green pools. Between the pictures, line
      after line of neat handwriting runs in a script that no one alive can read. That book is the
      Voynich Manuscript.
    </p>
    <p>
      It is a hand-written book of about 240 pages on parchment, which is animal skin prepared for
      writing. Today it is kept at Yale University, in the Beinecke Rare Book and Manuscript
      Library, where its library reference number, or shelfmark, is MS 408. It takes its name from
      Wilfrid Voynich, the rare-book dealer who bought it in 1912.
    </p>
    <p>
      The text looks like real writing. It is built from a small set of unfamiliar characters,
      grouped into words with spaces between them, set out in tidy lines. The writing is fluent and
      shows few corrections. Yet the characters match no known alphabet, and no one has shown what
      language, if any, they record.
    </p>

    <SingleFigure
      number={1}
      src="/images/voynich/img-01.jpg"
      alt="A page of the Voynich Manuscript: four scaled cones in the corners, with lines of unknown script between them"
      caption="Voynich Manuscript, f86v3. Four scaled cones stand in the corners, with lines of the unknown script between them. The bird and the hand in the corners are discussed in Section 6."
      tall
    />

    <h3>What is in it</h3>
    <p>
      Researchers divide the book into sections by the kind of picture. The section names are modern
      conventions; the book itself carries no titles that anyone can read.
    </p>
    <DataTable
      number={1}
      title="The sections of the manuscript, by what the pictures show."
      columns={sectionColumns}
      rows={sectionRows}
    />

    <h3>The manuscript at a glance</h3>
    <DataTable
      number={2}
      title="Basic facts about the manuscript."
      columns={factColumns}
      rows={keyFacts}
    />

    <h3>How pages are cited</h3>
    <p>
      Researchers name a page by its folio. A folio is one leaf of the book, with a front side
      (recto, written <em>r</em>) and a back side (verso, <em>v</em>). On foldout sheets a further
      number names the panel. So <em>f85r2</em> means folio 85, front side, second panel, and{' '}
      <em>f86v3</em> means folio 86, back side, third panel. These labels appear throughout this note.
    </p>
  </section>
);

export default WhatItIs;
