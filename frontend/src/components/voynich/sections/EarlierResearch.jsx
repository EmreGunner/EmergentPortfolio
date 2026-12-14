import React from 'react';
import SectionHeading from '../SectionHeading';
import DataTable from '../DataTable';
import { researchRows } from '../data/research';

const columns = [
  { key: 'year', label: 'Year', className: 'lead nowrap' },
  { key: 'who', label: 'Who' },
  { key: 'did', label: 'What they did' },
  { key: 'outcome', label: 'Outcome' },
];

const EarlierResearch = () => (
  <section>
    <SectionHeading id="earlier-research" />

    <p>
      No one has lacked effort. For more than a century, professional codebreakers, historians,
      linguists, statisticians and computer scientists have attacked the book. Some of them had
      already broken the hardest ciphers of the Second World War. Table 4 lists the main attempts
      in order.
    </p>

    <DataTable
      number={4}
      title="Main attempts to date, evaluate or read the manuscript, in order."
      columns={columns}
      rows={researchRows}
      note="The summaries are short and leave out much detail. See the references in Section 12 to follow any of them further."
    />

    <h3>What the record shows</h3>
    <p>
      The pattern is consistent. Every proposed reading was either refuted or never verified by
      anyone else. The work that lasted is of another kind: facts about the book that anyone can
      check, such as the date of the parchment, the transcription of the text, and the statistical
      description of the script.
    </p>
    <p>
      That is the lesson this note takes from the earlier work. A reading is only believable if it
      fits what is already firmly known about the book. So the first job is to build that firm ground.
    </p>
  </section>
);

export default EarlierResearch;
