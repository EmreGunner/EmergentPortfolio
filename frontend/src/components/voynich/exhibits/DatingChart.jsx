import React, { useState } from 'react';
import ExhibitPanel from './ExhibitPanel';
import { radiocarbon } from '../data/charts';

const W = 760;
const LEFT = 150;
const RIGHT = 30;
const [DOMAIN_MIN, DOMAIN_MAX] = radiocarbon.domain;
const x = (year) => LEFT + ((year - DOMAIN_MIN) / (DOMAIN_MAX - DOMAIN_MIN)) * (W - LEFT - RIGHT);
const ticks = [1380, 1390, 1400, 1410, 1420, 1430, 1440, 1450, 1460, 1470];

const SAMPLE_Y = (index) => 46 + index * 32;
const COMBINED_Y = 188;
const BOOK_Y = (index) => 262 + index * 26;
const AXIS_Y = 262 + radiocarbon.books.length * 26 + 6;

const DEFAULT_READOUT = {
  tag: 'Hover, tap or tab to a mark',
  text: 'Each bar is the 95% range of one parchment sample. The shaded window is where all four agree. Dots are dated books that carry the matching pictures.',
};

/** Interactive timeline: four radiocarbon ranges, their overlap, and the dated books. */
const DatingChart = () => {
  const [active, setActive] = useState(null);
  const readout = active || DEFAULT_READOUT;
  const { window: win, samples, books } = radiocarbon;

  const mark = (id, tag, text) => ({
    onMouseEnter: () => setActive({ id, tag, text }),
    onFocus: () => setActive({ id, tag, text }),
    onMouseLeave: () => setActive(null),
    onBlur: () => setActive(null),
    onClick: () => setActive({ id, tag, text }),
    tabIndex: 0,
  });

  return (
    <ExhibitPanel
      label="Chart 1"
      title="The parchment date, and the books that match it"
      question="Four samples of the parchment were dated by radiocarbon in 2009. The books that carry the matching pictures were made a few decades later."
      takeaway="The parchment is older than every illustrated book it can be compared with. If the Voynich page copies Laufenberg’s picture cycle, it was made in 1429 or later, and the earliest surviving copies are younger still. The date covers the skins, not the ink."
      source={radiocarbon.source}
    >
      <svg viewBox={`0 0 ${W} ${AXIS_Y + 28}`} role="img" aria-label="Timeline from 1380 to 1470 with four radiocarbon ranges for the parchment, their overlap 1404 to 1438, and five dated books">
        <g className="grid">
          {ticks.map((t) => <line key={t} x1={x(t)} x2={x(t)} y1="18" y2={AXIS_Y} />)}
        </g>

        <rect x={x(win.from)} y="18" width={x(win.to) - x(win.from)} height={AXIS_Y - 18} fill="#e9c46a" opacity="0.1" />

        {samples.map((s, i) => (
          <g key={s.id} {...mark(s.id, `${s.label} · ${s.from}–${s.to}`, `Radiocarbon range of this parchment sample, ${s.to - s.from} years wide at 95.4% confidence.`)} style={{ cursor: 'pointer' }}>
            <text className="lab" x="0" y={SAMPLE_Y(i) + 14}>{s.label}</text>
            <rect x={x(s.from)} y={SAMPLE_Y(i)} width={x(s.to) - x(s.from)} height="20" rx="4" fill="#8fa9d6" opacity={active && active.id !== s.id ? 0.35 : 0.9} />
            <text className="val" x={x(s.from) + 8} y={SAMPLE_Y(i) + 14} fill="#0f1522">{s.from}</text>
            <text className="val" x={x(s.to) - 8} y={SAMPLE_Y(i) + 14} textAnchor="end" fill="#0f1522">{s.to}</text>
          </g>
        ))}

        <g {...mark('all', `All four together · ${win.from}–${win.to}`, 'Where the four ranges overlap. This is the window for when the animal skins were made.')} style={{ cursor: 'pointer' }}>
          <text className="lab" x="0" y={COMBINED_Y + 17}>All four</text>
          <rect x={x(win.from)} y={COMBINED_Y} width={x(win.to) - x(win.from)} height="26" rx="5" fill="#e9c46a" />
          <text className="val" x={(x(win.from) + x(win.to)) / 2} y={COMBINED_Y + 18} textAnchor="middle" fill="#1a1405">{win.from}–{win.to}</text>
        </g>

        <text className="ax" x="0" y="248">Dated books with the matching pictures</text>
        {books.map((b, i) => {
          const left = b.year > 1440;
          return (
            <g key={b.id} {...mark(b.id, `${b.text} · ${b.approx ? 'c. ' : ''}${b.year}`, b.detail)} style={{ cursor: 'pointer' }}>
              <line x1={x(b.year)} x2={x(b.year)} y1={BOOK_Y(i) + 8} y2={AXIS_Y} stroke="#e9c46a" strokeDasharray="2 4" opacity="0.35" />
              <circle cx={x(b.year)} cy={BOOK_Y(i) + 8} r={active && active.id === b.id ? 8 : 6} fill={b.id === 'lauber' ? '#6fb08b' : '#e9c46a'} />
              <text className="lab" x={left ? x(b.year) - 14 : x(b.year) + 14} y={BOOK_Y(i) + 12} textAnchor={left ? 'end' : 'start'}>
                {b.approx ? 'c. ' : ''}{b.year} · {b.text}
              </text>
            </g>
          );
        })}

        <g className="ax" textAnchor="middle">
          {ticks.map((t) => <text key={t} x={x(t)} y={AXIS_Y + 18}>{t}</text>)}
        </g>
      </svg>

      <p className="ex-readout" aria-live="polite"><span className="tag">{readout.tag}.</span> {readout.text}</p>
    </ExhibitPanel>
  );
};

export default DatingChart;
