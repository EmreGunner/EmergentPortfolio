import React from 'react';
import ExhibitPanel, { SubPanel } from './ExhibitPanel';
import { plantedVsReal, publishedSolutions } from '../data/charts';

const W = 360;
const LEFT = 78;
const RIGHT = 350;
const logX = (v) => LEFT + (Math.log10(v) / 3) * (RIGHT - LEFT);

/** Log-scale comparison of dictionary words recovered from planted and real text. */
const PlantedChart = () => (
  <svg viewBox="0 0 360 160" role="img" aria-label="On planted ciphers the solver recovers 208 to 551 dictionary words. On the real Voynich text it recovers 4 to 22. Log scale.">
    <g className="grid">
      {plantedVsReal.axisTicks.map((t) => <line key={t} x1={logX(t)} x2={logX(t)} y1="10" y2="104" />)}
    </g>
    {plantedVsReal.rows.map((row, i) => {
      const y = 20 + i * 44;
      return (
        <g key={row.id}>
          <text className="lab" x="0" y={y + 19}>{row.label}</text>
          <rect x={logX(row.lo)} y={y} width={logX(row.hi) - logX(row.lo)} height="28" rx="4" fill={row.color}>
            <title>{`${row.label}: ${row.lo}–${row.hi} dictionary words`}</title>
          </rect>
          <text className="val" x={logX(row.hi) + 8} y={y + 19} fill={row.color}>{row.lo}–{row.hi}</text>
        </g>
      );
    })}
    <g className="ax" textAnchor="middle">
      {plantedVsReal.axisTicks.map((t) => <text key={t} x={logX(t)} y="124">{t.toLocaleString('en-US')}</text>)}
      <text x={(LEFT + RIGHT) / 2} y="146">dictionary words recovered (log scale)</text>
    </g>
  </svg>
);

/** Eleven tiles, one per published decipherment, filled in proportion to its score out of 100. */
const SolutionTiles = () => {
  const { count, best, scoreMax } = publishedSolutions;
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(11, minmax(0, 1fr))', gap: 4, margin: '0.2rem 0 0.8rem' }} role="img" aria-label={`Scores of ${count} published decipherments out of ${scoreMax}: one scored ${best}, the other ${count - 1} scored 0.`}>
        {Array.from({ length: count }, (_, i) => {
          const score = i === 0 ? best : 0;
          return (
            <div key={i} title={`Claim ${i + 1}: ${score} / ${scoreMax}`} style={{ position: 'relative', height: 74, background: '#26334f', borderRadius: 3, overflow: 'hidden' }}>
              <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: `${Math.max(score, 0)}%`, background: '#e9c46a' }} />
              <span style={{ position: 'absolute', left: 0, right: 0, bottom: 2, textAlign: 'center', font: '700 10px Inter, sans-serif', color: '#c9d2e1' }}>{score}</span>
            </div>
          );
        })}
      </div>
      <div className="ex-kpis">
        <div><div className="big bad">{count} / {count}</div><span>failed the gate: a fixed key, an unseen page and a random control</span></div>
      </div>
    </div>
  );
};

/** Step 5 evidence: methods must find planted answers before they are trusted. */
const TestsDashboard = () => (
  <ExhibitPanel
    label="Chart 5"
    title="Every method must first find answers we planted"
    question="A known message is hidden in Voynich-like text and the method is run. Only a method that finds the planted answer is allowed near the real manuscript, with its rules fixed in advance."
  >
    <div className="ex-grid three">
      <SubPanel
        title="5a. Planted versus real"
        question="Letter-swap ciphers (German, Latin, Italian): dictionary words recovered."
        takeaway="The solver recovers 71–100% of planted keys. On the real text it finds almost nothing: no letter swap of these languages."
      >
        <PlantedChart />
      </SubPanel>

      <SubPanel
        title="5b. 200 of 200, then 0"
        question="Can the f85r2 phrase be spelled letter by letter, with any key of 1–4 signs per letter?"
        takeaway="Because the solver never misses a planted key, the zero is real: the phrase is not spelled letter by letter."
      >
        <div className="ex-kpis" style={{ flexDirection: 'column', gap: '1.1rem', marginTop: '1.2rem' }}>
          <div><div className="big">200 / 200</div><span>hidden test keys found by the solver</span></div>
          <div><div className="big bad">0</div><span>keys that spell the phrase in German, Latin or Italian</span></div>
        </div>
      </SubPanel>

      <SubPanel
        title="5c. Published “solutions”"
        question="Earlier published decipherments, scored on the same 10 tests (out of 100)."
        takeaway="The same tests are open to any new claim, including this one."
      >
        <SolutionTiles />
      </SubPanel>
    </div>
  </ExhibitPanel>
);

export default TestsDashboard;
