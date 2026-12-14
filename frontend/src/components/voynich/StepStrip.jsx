import React from 'react';
import { steps } from './data/steps';

const doneCount = steps.filter((s) => s.state === 'done').length;

/** Seven-cell progress strip: one cell per step. */
const StepStrip = () => (
  <div className="vx-strip">
    <ol aria-label={`${doneCount} of ${steps.length} steps done, one in progress, one to go`}>
      {steps.map((step) => (
        <li key={step.n} className={step.state === 'done' ? '' : step.state} title={`Step ${step.n}: ${step.title} (${step.status})`}>
          {step.n}
        </li>
      ))}
    </ol>
    <p>{doneCount} done · 1 in progress · 1 to go</p>
  </div>
);

export default StepStrip;
