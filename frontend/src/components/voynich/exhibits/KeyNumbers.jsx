import React from 'react';
import { keyNumbers } from '../data/charts';
import './exhibits.css';

/** Six headline numbers under the summary box. */
const KeyNumbers = () => (
  <div className="vx-band" role="list" aria-label="Key numbers">
    {keyNumbers.map((item) => (
      <div key={item.id} role="listitem">
        <b>{item.big}</b>
        <span>{item.label}</span>
      </div>
    ))}
  </div>
);

export default KeyNumbers;
