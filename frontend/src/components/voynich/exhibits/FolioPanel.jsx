import React, { useState } from 'react';
import ExhibitPanel from './ExhibitPanel';
import { folioPipeline, folioRank } from '../data/charts';

/** Folio's five stages (select one to read it) and the rank of the correct Bible page out of 915. */
const FolioPanel = () => {
  const [stage, setStage] = useState('collect');
  const [rank, setRank] = useState(folioRank.correctRank);
  const current = folioPipeline.find((s) => s.id === stage);
  const ranks = Array.from({ length: folioRank.shown }, (_, i) => i + 1);

  return (
    <ExhibitPanel
      label="Chart 10"
      title="How Folio works, and one test"
      question="Folio is a manuscript reader built for this research. Select a stage to see what it does, then see how it ranked a 915-page Bible against one picture."
      takeaway={`Folio ranked all ${folioRank.pages} pages of the Lauber Bible by likeness to the Voynich dove. The correct page, ${folioRank.correctPage}, came ${folioRank.correctRank}th.`}
    >
      <div className="ex-pipe" role="tablist" aria-label="Stages of Folio">
        {folioPipeline.map((s, i) => (
          <button key={s.id} type="button" role="tab" aria-selected={stage === s.id} className={stage === s.id ? 'on' : undefined} onClick={() => setStage(s.id)}>
            <span className="k">STEP {i + 1}</span>
            {s.name}
          </button>
        ))}
      </div>
      <p className="ex-readout" aria-live="polite"><span className="tag">{current.name}.</span> {current.short} {current.detail}</p>

      <p style={{ margin: '1.1rem 0 0.2rem', color: '#e9c46a', font: '600 0.72rem Inter, sans-serif', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
        Test: one picture against {folioRank.pages} pages
      </p>
      <div className="ex-rank" role="group" aria-label={`The ${folioRank.shown} most alike pages`}>
        {ranks.map((r) => (
          <button
            key={r}
            type="button"
            className={`${r === folioRank.correctRank ? 'gold' : ''}${rank === r ? ' on' : ''}`}
            aria-pressed={rank === r}
            aria-label={`Rank ${r}`}
            onClick={() => setRank(r)}
          >
            {r}
          </button>
        ))}
        <div className="rest" aria-hidden="true">{folioRank.pages - folioRank.shown} more pages</div>
      </div>
      <p className="ex-readout" aria-live="polite">
        {rank === folioRank.correctRank
          ? <><span className="tag">Rank {rank} of {folioRank.pages}.</span> {folioRank.correctPage}. The right page.</>
          : <><span className="tag">Rank {rank} of {folioRank.pages}.</span> Another page of the Bible that Folio judged similar to the dove picture. Select the gold box for the correct page.</>}
      </p>
    </ExhibitPanel>
  );
};

export default FolioPanel;
