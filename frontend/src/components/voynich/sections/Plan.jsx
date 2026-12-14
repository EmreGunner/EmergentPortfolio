import React from 'react';
import SectionHeading from '../SectionHeading';
import DataTable from '../DataTable';
import { explanationRows } from '../data/tables';
import { steps } from '../data/steps';

const explanationColumns = [
  { key: 'idea', label: 'Explanation', className: 'lead' },
  { key: 'meaning', label: 'What it would mean' },
  { key: 'needs', label: 'What would show it' },
];

const stepColumns = [
  { key: 'n', label: 'Step', className: 'num lead' },
  { key: 'question', label: 'Question' },
  { key: 'result', label: 'Where it stands' },
  { key: 'status', label: 'Status' },
];

const stepRows = steps.map((step) => ({
  id: step.n,
  n: step.n,
  question: step.question,
  result: step.result,
  status: (
    <span className={`vx-status ${step.state === 'done' ? '' : step.state}`}>
      <i aria-hidden="true" />
      {step.status}
    </span>
  ),
}));

const Plan = () => (
  <section>
    <SectionHeading id="plan" />

    <p>
      Before trying to read the book, it helps to ask what kind of thing it is. Three explanations
      have been seriously argued, and each calls for a different method.
    </p>

    <DataTable
      number={5}
      title="Three explanations for the text, and what each would need."
      columns={explanationColumns}
      rows={explanationRows}
    />

    <p>
      Choosing among them by guesswork has failed for a hundred years. This research takes a
      different route. It does not start with a theory of the language. It starts with questions that
      have checkable answers: when the book was made, where, and from which sources its artist drew.
      Each answer narrows what a correct reading can look like. Seven steps in all lead to the first
      word that could be read with confidence.
    </p>

    <DataTable
      number={6}
      title="The seven steps and where each one stands."
      columns={stepColumns}
      rows={stepRows}
      note="Filled marker: done. Half-filled: in progress. Dashed: not yet started."
    />

    <p>
      Sections 5 to 8 take the steps in order. Each one states the question, shows the evidence, and
      says how far the evidence reaches.
    </p>
  </section>
);

export default Plan;
