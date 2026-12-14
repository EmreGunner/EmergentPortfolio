import React from 'react';
import './exhibits.css';

/** Dark panel that frames one interactive chart. */
const ExhibitPanel = ({ label, title, question, controls, takeaway, source, children }) => (
  <div className="ex" role="group" aria-label={`${label}: ${title}`}>
    <div className="ex-head">
      <div>
        <p className="ex-label">{label}</p>
        <h4 className="ex-title">{title}</h4>
        {question && <p className="ex-q">{question}</p>}
      </div>
      {controls}
    </div>
    {children}
    {takeaway && (
      <p className="ex-take">
        <strong>What it means.</strong> {takeaway}
      </p>
    )}
    {source && <p className="ex-src">{source}</p>}
  </div>
);

/** Smaller card inside a dashboard panel. */
export const SubPanel = ({ title, question, takeaway, source, children }) => (
  <div className="ex-sub">
    <h5>{title}</h5>
    {question && <p className="sub-q">{question}</p>}
    {children}
    {takeaway && (
      <p className="sub-take">
        <strong>What it means.</strong> {takeaway}
      </p>
    )}
    {source && <p className="sub-src">{source}</p>}
  </div>
);

export default ExhibitPanel;
