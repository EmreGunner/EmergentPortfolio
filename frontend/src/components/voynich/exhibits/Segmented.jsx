import React from 'react';

/** Small segmented toggle. options: [{ value, label }] */
const Segmented = ({ label, options, value, onChange }) => (
  <div className="ex-seg" role="group" aria-label={label}>
    {options.map((option) => (
      <button
        key={option.value}
        type="button"
        aria-pressed={value === option.value}
        className={value === option.value ? 'on' : undefined}
        onClick={() => onChange(option.value)}
      >
        {option.label}
      </button>
    ))}
  </div>
);

export default Segmented;
