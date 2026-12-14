import React, { useState } from 'react';
import ExhibitPanel from './ExhibitPanel';
import { annunciations } from '../data/charts';

/** Stacked bar: where the rays start in 143 Annunciation paintings, 1350–1450. */
const AnnunciationSurvey = () => {
  const [activeId, setActiveId] = useState('florence');
  const { total, segments } = annunciations;
  const active = segments.find((s) => s.id === activeId) || segments[0];

  return (
    <ExhibitPanel
      label="Chart 2"
      title="Why the Annunciation points to Florence"
      question="The speakers collected 143 Annunciations painted between 1350 and 1450 in which the rays are clearly visible, and recorded where the rays start. Select a segment."
      takeaway="Rays leave God’s hand in only 13 of 143 paintings, as on Voynich f86v3. Ten of those 13 were painted in Florence. The artist may have known Italian painting as well as German books. This is a lead, not proof."
      source="Survey by Koen Gheuens and a co-author, Voynich 2026 conference."
    >
      <div className="ex-stackbar" role="img" aria-label="143 Annunciation paintings: 130 with rays from the mouth, face, body, a cloud or the sky; 10 from God's hand in Florence; 3 from God's hand in the Florentine style.">
        {segments.map((s) => (
          <i key={s.id} style={{ width: `${(s.n / total) * 100}%`, background: s.color, minWidth: s.n < 5 ? 6 : undefined }} title={`${s.label}: ${s.n}`} />
        ))}
      </div>

      <div className="ex-tabs" role="group" aria-label="Segments of the survey">
        {segments.map((s) => (
          <button key={s.id} type="button" className={activeId === s.id ? 'on' : undefined} aria-pressed={activeId === s.id} onClick={() => setActiveId(s.id)}>
            {s.n}<span className="n">{s.id === 'other' ? 'mouth, face, body, cloud or sky' : s.id === 'florence' ? 'hand · Florence' : 'hand · Florentine style'}</span>
          </button>
        ))}
      </div>

      <p className="ex-readout" aria-live="polite">
        <span className="tag">{active.n} of {total} paintings.</span> {active.label}.
      </p>
    </ExhibitPanel>
  );
};

export default AnnunciationSurvey;
