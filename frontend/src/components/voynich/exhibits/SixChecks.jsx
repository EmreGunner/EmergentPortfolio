import React, { useState } from 'react';
import ExhibitPanel from './ExhibitPanel';
import { caseChecks } from '../data/checks';

const tally = caseChecks.reduce((acc, c) => ({ ...acc, [c.verdict]: (acc[c.verdict] || 0) + 1 }), {});

/** The six checks fixed in advance for the f85r2 comparison, with their verdicts. */
const SixChecks = () => {
  const [openId, setOpenId] = useState(null);

  return (
    <ExhibitPanel
      label="Chart 8"
      title="The six checks on f85r2"
      question={`Fixed before they were run, on both transcriptions: ${tally.Pass || 0} passed, ${tally.Weak || 0} was weak and ${tally.Fail || 0} failed. Select a check to see how it was done.`}
      takeaway="The pictures match and the dates fit, but the check on the physician’s own word failed: otchedy is not special to the physician. No word has a verified meaning."
    >
      <div className="ex-cards">
        {caseChecks.map((check) => {
          const open = openId === check.id;
          return (
            <div key={check.id} className={`ex-card${open ? ' open' : ''}`}>
              <button type="button" className="hd" aria-expanded={open} onClick={() => setOpenId(open ? null : check.id)}>
                <span className="id">{check.id}</span>
                {check.title}
                <br />
                <span className={`ex-badge ${check.verdict.toLowerCase()}`}>{check.verdict}</span>
              </button>
              {open && (
                <div className="more">
                  <p><b style={{ color: '#e9c46a' }}>How. </b>{check.how}</p>
                  <p><b style={{ color: '#e9c46a' }}>Result. </b>{check.result}</p>
                  <p style={{ margin: 0 }}><b style={{ color: '#e9c46a' }}>The numbers. </b>{check.math}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </ExhibitPanel>
  );
};

export default SixChecks;
