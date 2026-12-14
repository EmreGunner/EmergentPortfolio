import React, { useState } from 'react';
import Segmented from './Segmented';
import { useInView } from './useInView';
import {
  entropy, spaces, lineEnd, rigidity, wordParts, endingEffects, recipes,
} from '../data/charts';

const VB_W = 560;
const LABEL_W = 120;
const PLOT_R = 540;

/** Horizontal range bars (e.g. 1.96–2.56 bits) on a shared axis. */
export const RangeBars = ({ config, ariaLabel, format }) => {
  const { axis, rows } = config;
  const x = (v) => LABEL_W + ((v - axis.min) / (axis.max - axis.min)) * (PLOT_R - LABEL_W);
  const rowH = 58;
  const height = rows.length * rowH + 40;
  return (
    <svg viewBox={`0 0 ${VB_W} ${height}`} role="img" aria-label={ariaLabel}>
      <g className="grid">
        {axis.ticks.map((t) => <line key={t} x1={x(t)} x2={x(t)} y1="8" y2={rows.length * rowH + 4} />)}
      </g>
      {rows.map((row, i) => {
        const y = 14 + i * rowH;
        const width = x(row.hi) - x(row.lo);
        return (
          <g key={row.id}>
            <text className="lab" x="0" y={y + 17}>{row.label}</text>
            {row.sub && <text className="ax" x="0" y={y + 33}>{row.sub}</text>}
            <rect x={x(row.lo)} y={y} width={width} height="30" rx="5" fill={row.color}>
              <title>{`${row.label}: ${format(row.lo)}–${format(row.hi)}`}</title>
            </rect>
            <text className="val" x={x(row.lo) + width / 2} y={y + 20} textAnchor="middle" fill={row.ink}>
              {format(row.lo)}–{format(row.hi)}
            </text>
          </g>
        );
      })}
      <g className="ax" textAnchor="middle">
        {axis.ticks.map((t) => <text key={t} x={x(t)} y={rows.length * rowH + 22}>{format(t)}</text>)}
      </g>
    </svg>
  );
};

export const EntropyChart = () => (
  <RangeBars
    config={entropy}
    format={(v) => (Number.isInteger(v) ? `${v}.0` : `${v}`)}
    ariaLabel="Voynich text in 48 versions scores 1.96 to 2.56 bits. 22 historical texts in six languages score 3.11 to 3.87 bits. The ranges do not overlap."
  />
);

export const SpacesChart = () => (
  <RangeBars
    config={spaces}
    format={(v) => `${v}%`}
    ariaLabel="Neighbouring signs explain 74 to 81 percent of the uncertainty about spaces in the Voynich, 49 to 62 percent in German, 33 to 50 percent in Latin."
  />
);

/** Line-final lift of three endings; toggles between the two transcriptions. */
export const LineEndChart = ({ transcription }) => {
  const x = (v) => 100 + (v / lineEnd.max) * 420;
  return (
    <svg viewBox="0 0 560 190" role="img" aria-label="Words ending in -am, -im and -om sit last in their line four to five times more often than average. Chance would be one times.">
      <g className="grid">
        {[0, 2, 4, 6].map((t) => <line key={t} x1={x(t)} x2={x(t)} y1="10" y2="150" />)}
      </g>
      {lineEnd.rows.map((row, i) => {
        const value = row[transcription];
        const y = 20 + i * 42;
        return (
          <g key={row.ending}>
            <text className="lab mono" x="86" y={y + 19} textAnchor="end">{row.ending}</text>
            <rect className="ex-bar" x={x(0)} y={y} width={x(value) - x(0)} height="30" rx="4" fill="#e9c46a" />
            <text className="val" x={x(value) + 8} y={y + 20} fill="#e9c46a">×{value.toFixed(1)}</text>
          </g>
        );
      })}
      <line x1={x(1)} x2={x(1)} y1="8" y2="152" stroke="#a9c8ff" strokeWidth="2" strokeDasharray="4 3" />
      <text className="ax" x={x(1) + 5} y="172" fill="#a9c8ff">chance = ×1</text>
      <g className="ax" textAnchor="middle">
        {[0, 2, 4, 6].map((t) => <text key={t} x={x(t)} y="186">{t === 0 ? '0' : `×${t}`}</text>)}
      </g>
    </svg>
  );
};

/** Four example words split into front, root and ending; hovering a legend item lights its parts. */
export const WordAnatomy = () => {
  const [lit, setLit] = useState(null);
  const names = { pre: 'front', root: 'root', end: 'ending' };
  const [lo, hi] = rigidity.languages;
  return (
    <div>
      <div className={`ex-words${lit ? ' dim' : ''}`}>
        {wordParts.map((word) => (
          <span key={word.id} className="ex-word">
            {word.parts.map(([kind, text]) => (
              <span key={kind} className={`${kind}${lit === kind ? ' lit' : ''}`}>{text}</span>
            ))}
          </span>
        ))}
      </div>
      <ul className="ex-legend">
        {[['pre', '#e3ecf8'], ['root', '#f6dcd6'], ['end', '#e3f1e8']].map(([kind, color]) => (
          <li
            key={kind}
            onMouseEnter={() => setLit(kind)}
            onMouseLeave={() => setLit(null)}
            onFocus={() => setLit(kind)}
            onBlur={() => setLit(null)}
            tabIndex={0}
          >
            <i style={{ background: color }} />{names[kind]}
          </li>
        ))}
      </ul>
      <p style={{ fontSize: '0.8rem', color: '#93a0b8', margin: 0 }}>How rigid is the order inside words? (0 = free, 1 = fixed)</p>
      <div className="ex-meter" role="img" aria-label={`Order rigidity: real languages ${lo} to ${hi}, Voynich ${rigidity.voynich}`}>
        <div className="rng" style={{ left: `${lo * 100}%`, width: `${(hi - lo) * 100}%` }} />
        <div className="pt" style={{ left: `${rigidity.voynich * 100}%` }} />
        <label style={{ left: `${hi * 100}%`, top: '1.1rem', transform: 'translateX(-100%)', color: '#a9c8ff' }}>languages {lo}–{hi}</label>
        <label style={{ left: `${rigidity.voynich * 100}%`, top: '-1.5rem', transform: 'translateX(-30%)', color: '#e9c46a' }}>Voynich {rigidity.voynich}</label>
      </div>
    </div>
  );
};

/** Diverging bars around the ×1 line: how the next word starts after each ending. */
export const EndingsChart = () => {
  const x = (v) => 20 + (v / 2.2) * 520;
  return (
    <svg viewBox="0 0 560 190" role="img" aria-label="After a word ending in -edy, the next word starts with qo- 1.8 times as often as average. After -dy, 1.4 to 1.5 times. After -ain, -aiin, -ar or -or, only 0.4 to 0.6 times.">
      <g className="grid">
        {[0, 1, 2].map((t) => <line key={t} x1={x(t)} x2={x(t)} y1="8" y2="150" />)}
      </g>
      {endingEffects.map((row, i) => {
        const y = 16 + i * 46;
        const up = row.shown >= 1;
        const x0 = x(1);
        const x1 = x(row.shown);
        return (
          <g key={row.id}>
            <text className="lab mono" x={x(1) + 6} y={y - 3} style={{ fontSize: 11 }}>{row.label}</text>
            <rect className="ex-bar" x={Math.min(x0, x1)} y={y} width={Math.abs(x1 - x0)} height="24" rx="4" fill={up ? '#6fb08b' : '#e9776c'} />
            <text className="val" x={up ? x1 + 8 : x1 - 8} y={y + 17} textAnchor={up ? 'start' : 'end'} fill={up ? '#6fb08b' : '#e9776c'}>{row.text}</text>
          </g>
        );
      })}
      <line x1={x(1)} x2={x(1)} y1="4" y2="154" stroke="#a9c8ff" strokeWidth="2" />
      <text className="ax" x={x(1) + 5} y="172" fill="#a9c8ff">×1 average</text>
      <g className="ax" textAnchor="middle">
        <text x={x(0)} y="186">×0</text><text x={x(2)} y="186">×2</text>
      </g>
    </svg>
  );
};

/** 292 dots, 153 filled: how many recipe paragraphs open with the sign p. */
export const RecipeDots = () => {
  const [ref, inView] = useInView(0.3);
  const cols = 26;
  const dots = Array.from({ length: recipes.total }, (_, i) => ({
    i,
    cx: 8.5 + (i % cols) * 13,
    cy: 8.5 + Math.floor(i / cols) * 13,
    on: i < recipes.withP,
  }));
  const rows = Math.ceil(recipes.total / cols);
  return (
    <div ref={ref}>
      <svg
        className={`ex-dots ${inView ? 'in' : 'pre'}`}
        viewBox={`0 0 ${cols * 13} ${rows * 13}`}
        role="img"
        aria-label={`${recipes.withP} of ${recipes.total} recipe paragraphs open with the sign p`}
      >
        {dots.map((d) => (
          <circle key={d.i} className={d.on ? 'gold' : 'off'} cx={d.cx} cy={d.cy} r="4.2" style={{ '--i': d.i }} />
        ))}
      </svg>
      <div className="ex-kpis">
        <div><div className="big">{recipes.withP} / {recipes.total}</div><span>open with <code>p</code></span></div>
        <div><div className="big">{recipes.lift}</div><span>times the expected rate</span></div>
        <div><div className="big">{recipes.pValue}</div><span>p-value: not a fluke</span></div>
      </div>
      <p className="sub-src" style={{ margin: 0 }}>Each dot is one recipe paragraph. Dots are grouped by outcome, not by their place in the book.</p>
    </div>
  );
};

export const TranscriptionToggle = ({ value, onChange }) => (
  <Segmented
    label="Transcription"
    value={value}
    onChange={onChange}
    options={[{ value: 'zl3b', label: 'Transcription ZL3b' }, { value: 'it2a', label: 'Transcription IT2a' }]}
  />
);
