import React from 'react';
import SectionHeading from '../SectionHeading';
import DataTable from '../DataTable';
import { ownershipRows } from '../data/tables';

const columns = [
  { key: 'when', label: 'When', className: 'lead nowrap' },
  { key: 'event', label: 'What happened' },
];

const History = () => (
  <section>
    <SectionHeading id="history" />

    <p>
      A book that cannot be read still has a past, and parts of it can be traced. The record is thin
      and mostly rests on one letter, but it explains why the book was kept and why it was studied.
    </p>

    <DataTable
      number={3}
      title="Known owners and events in the life of the manuscript."
      columns={columns}
      rows={ownershipRows}
      note="Dates before 1912 come from a letter and from a faded signature on the first page, “Jacobus de Tepenec”. Both are discussed in the historical literature; neither is independent proof."
    />

    <p>
      Two things follow. First, the story of Roger Bacon and of an emperor who paid a fortune for the
      book may be true, but it is not established, and the dates of the parchment rule Bacon out as
      the author. Second, the book was already a puzzle in the 1600s: an early owner could not read it
      either, and asked a famous scholar for help.
    </p>
  </section>
);

export default History;
