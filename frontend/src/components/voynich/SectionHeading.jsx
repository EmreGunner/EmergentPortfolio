import React from 'react';
import { sections } from './data/sections';

/** Numbered section heading; the id doubles as the anchor used by the contents list. */
const SectionHeading = ({ id }) => {
  const section = sections.find((s) => s.id === id);
  if (!section) return null;
  return (
    <h2 id={section.id}>
      <span className="num">Section {section.number}</span>
      {section.title}
    </h2>
  );
};

export default SectionHeading;
