import React, { useMemo, useState } from 'react';
import ExhibitPanel from './ExhibitPanel';
import Segmented from './Segmented';
import {
  ringWords, frame, phraseParts, alignment, readings, glosses,
} from '../data/ring';

const SIZE = 520;
const CENTER = SIZE / 2;
const NODE_R = 168;
const LABEL_R = 196;
const COUNT = ringWords.length;

/** Schematic angle (degrees clockwise from the top). Word 16 sits near 80°, as in the notes. */
const angleOf = (position) => (80 + (position - 16) * (360 / COUNT) + 360) % 360;
const polar = (radius, angle) => {
  const rad = ((angle - 90) * Math.PI) / 180;
  return [CENTER + radius * Math.cos(rad), CENTER + radius * Math.sin(rad)];
};

const roleOf = (position, reading) => {
  if (position >= frame.from && position <= frame.to) return 'fr';
  if (reading.hit.includes(position)) return 'hit';
  if (reading.near.includes(position)) return 'near';
  if (reading.predicted.includes(position)) return 'pred';
  return '';
};

const roleText = {
  fr: 'Part of the repeated phrase (positions 15–21)',
  pred: 'Predicted slot for the next “zyte”',
  hit: 'Hit: same root as otchedy (“zyte”)',
  near: 'Near miss: the root appears here, two places late',
  '': 'Not used in the test',
};

const WordParts = ({ word }) => {
  const parts = phraseParts[word];
  if (!parts) return <span className="w">{word}</span>;
  return (
    <span className="ex-word parts" aria-label={`${word} split into front, root and ending`}>
      {parts.map(([kind, text]) => <span key={kind} className={kind}>{text}</span>)}
    </span>
  );
};

/** Interactive ring of the 35 words on f85r2 with the German verse placed under them. */
const RingExplorer = () => {
  const [direction, setDirection] = useState('forward');
  const [selected, setSelected] = useState(16);
  const reading = readings[direction === 'forward' ? 'forward' : 'counter'];
  const aligned = alignment[direction === 'forward' ? 'forward' : 'counter'];
  const selectedWord = ringWords[selected - 1];
  const german = aligned[selected];
  const role = roleOf(selected, reading);

  const nodes = useMemo(
    () => ringWords.map((word, index) => {
      const position = index + 1;
      const angle = angleOf(position);
      const [nx, ny] = polar(NODE_R, angle);
      const [lx, ly] = polar(LABEL_R, angle);
      const flip = angle > 180;
      return { word, position, angle, nx, ny, lx, ly, flip };
    }),
    [],
  );

  return (
    <ExhibitPanel
      label="Chart 7"
      title="The ring beside the physician, word by word"
      question="The writing around f85r2 runs in a ring of 35 words. In the quarter beside the physician, one three-word phrase appears twice with only its middle word changed. Pick a reading direction, then select any word."
      controls={(
        <Segmented
          label="Reading direction"
          value={direction}
          onChange={setDirection}
          options={[{ value: 'forward', label: 'Clockwise' }, { value: 'counter', label: 'Counter-clockwise' }]}
        />
      )}
      takeaway="The phrase was built on purpose, and it sits where the German source has a contrast. It does not show that olkaiin means “one”. The shape was noticed before the test was fixed, so this is a lead, not a reading."
      source="Words and positions: ring of f85r2, identical in transcriptions ZL3b and IT2a. German: Munich Cgm 377, f. 72v, placed under the ring words by the researchers. Spacing of words on the circle is schematic."
    >
      <div className="ex-ring">
        <div>
          <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="group" aria-label="Ring of 35 words">
            <circle cx={CENTER} cy={CENTER} r={NODE_R} fill="none" stroke="#2a3550" strokeWidth="1" />
            <text x={CENTER} y={CENTER - 6} textAnchor="middle" fill="#e9c46a" style={{ font: '700 18px Inter, sans-serif' }}>f85r2</text>
            <text x={CENTER} y={CENTER + 14} textAnchor="middle" className="ax">outer ring · 35 words</text>
            <text x={CENTER} y={CENTER + 32} textAnchor="middle" className="ax">physician to the east</text>
            {nodes.map(({ word, position, angle, nx, ny, lx, ly, flip }) => {
              const r = roleOf(position, reading);
              const rotate = flip ? angle + 90 : angle - 90;
              return (
                <g
                  key={position}
                  className={`node ${r}${selected === position ? ' sel' : ''}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`Word ${position}, ${word}`}
                  onClick={() => setSelected(position)}
                  onFocus={() => setSelected(position)}
                  onMouseEnter={() => setSelected(position)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelected(position); } }}
                >
                  <circle cx={nx} cy={ny} r="13" />
                  <text className="num" x={nx} y={ny + 3.5}>{position}</text>
                  <text
                    className="ringlab"
                    x={lx}
                    y={ly}
                    textAnchor={flip ? 'end' : 'start'}
                    dominantBaseline="middle"
                    transform={`rotate(${rotate} ${lx} ${ly})`}
                  >
                    {word}
                  </text>
                </g>
              );
            })}
          </svg>
          <div className="legend" aria-hidden="true">
            <span><i style={{ background: '#e9c46a' }} />phrase</span>
            <span><i style={{ background: '#26334f', borderColor: '#8fa9d6' }} />predicted slot</span>
            <span><i style={{ background: '#6fb08b' }} />hit</span>
            <span><i style={{ background: '#26334f', borderColor: '#e9776c' }} />near miss</span>
          </div>
        </div>

        <div className="side">
          <div className={`verdict ${reading.verdict === 'hit' ? 'good' : 'bad'}`}>
            <p><b>{reading.label}: {reading.headline}.</b> {reading.text}</p>
          </div>
          <div className="inspect" aria-live="polite">
            <WordParts word={selectedWord} />
            <dl>
              <dt>Position</dt><dd>{selected} of {COUNT}</dd>
              <dt>German under it</dt>
              <dd>
                {german || 'Not aligned in this direction'}
                {german && german.split(' ').some((g) => glosses[g]) && (
                  <> ({german.split(' ').filter((g) => glosses[g]).map((g) => `${g} = ${glosses[g]}`).join(', ')})</>
                )}
              </dd>
              <dt>In the test</dt><dd>{roleText[role]}</dd>
            </dl>
          </div>
        </div>
      </div>
    </ExhibitPanel>
  );
};

export default RingExplorer;
