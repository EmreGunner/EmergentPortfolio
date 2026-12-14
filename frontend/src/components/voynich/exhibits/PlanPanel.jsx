import React from 'react';
import ExhibitPanel from './ExhibitPanel';
import { twoWeekPlan } from '../data/plan';

/** The two-week plan for the next stage, as written in the research notebook. */
const PlanPanel = () => (
  <ExhibitPanel
    label="Chart 9"
    title="The next two weeks"
    question="The first week asks which meaning a new picture could actually decide between. The second week checks predictions against evidence kept out of the search. Each stage has a stopping point if the available pages cannot answer the question."
    source="From the research notebook, 3 December 2026."
  >
    <ol className="ex-plan">
      {twoWeekPlan.map((step) => (
        <li key={step.title} className={step.status === 'now' ? 'now' : undefined}>
          <b>
            {step.title}
            {step.status === 'now' && <span className="nowtag">now</span>}
          </b>
          <p style={{ margin: 0 }}>{step.detail}</p>
        </li>
      ))}
    </ol>
  </ExhibitPanel>
);

export default PlanPanel;
