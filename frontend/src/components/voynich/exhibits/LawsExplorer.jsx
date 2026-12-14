import React, { useState } from 'react';
import ExhibitPanel from './ExhibitPanel';
import { lawCategories } from '../data/laws';

const total = lawCategories.reduce((sum, c) => sum + c.laws.length, 0);

/** The 17 measured rules of the script, grouped, each with its test and result. */
const LawsExplorer = () => {
  const [category, setCategory] = useState(0);
  const current = lawCategories[category];

  return (
    <ExhibitPanel
      label="Chart 4"
      title={`The ${total} rules of the script`}
      question="Each rule holds in both transcriptions. Choose a group, then open a rule to see how it was tested, what came out, and which control it had to pass."
      source="Ledger entries use the transcription names ZL3b and IT2a. “p” is the chance of seeing the pattern if the text had no such rule."
    >
      <div className="ex-tabs" role="tablist" aria-label="Groups of rules">
        {lawCategories.map((c, i) => (
          <button key={c.name} type="button" role="tab" aria-selected={category === i} className={category === i ? 'on' : undefined} onClick={() => setCategory(i)}>
            {c.name}<span className="n">{c.laws.length}</span>
          </button>
        ))}
      </div>

      <ul className="ex-list">
        {current.laws.map((law) => (
          <li key={law.title}>
            <details>
              <summary>{law.title}</summary>
              <div className="body">
                <dl>
                  <dt>Test</dt><dd>{law.test}</dd>
                  <dt>Result</dt><dd>{law.result}</dd>
                  <dt>Compared with</dt><dd>{law.nullModel}</dd>
                  <dt>Control</dt><dd>{law.controls}</dd>
                </dl>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </ExhibitPanel>
  );
};

export default LawsExplorer;
