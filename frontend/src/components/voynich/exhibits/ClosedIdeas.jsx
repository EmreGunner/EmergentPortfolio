import React, { useMemo, useState } from 'react';
import ExhibitPanel from './ExhibitPanel';
import { closedCategories } from '../data/closed';

const COLORS = ['#8fa9d6', '#e9c46a', '#6fb08b', '#e9776c', '#b6a0e0'];

const allItems = closedCategories.flatMap((c, ci) => c.items.map((item) => ({ ...item, category: c.name, color: COLORS[ci % COLORS.length] })));

/** Searchable list of the 36 ideas that were tested and closed, with the result of each test. */
const ClosedIdeas = () => {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return allItems.filter((item) => {
      if (filter !== 'all' && item.category !== filter) return false;
      if (!needle) return true;
      return `${item.idea} ${item.method} ${item.result} ${item.ref}`.toLowerCase().includes(needle);
    });
  }, [filter, query]);

  return (
    <ExhibitPanel
      label="Chart 6"
      title={`${allItems.length} ideas tested and closed`}
      question="Each entry is a proposed cipher, language, picture clue or published solution. A failed test closes the idea and records why, so no one has to repeat the work."
      source="Experiment codes (T-…) point to write-ups in the research notebook."
    >
      <div className="ex-stackbar" role="img" aria-label="Closed ideas by group">
        {closedCategories.map((c, i) => (
          <i key={c.name} style={{ width: `${(c.items.length / allItems.length) * 100}%`, background: COLORS[i % COLORS.length] }} title={`${c.name}: ${c.items.length}`} />
        ))}
      </div>

      <div className="ex-tabs" role="group" aria-label="Filter by group">
        <button type="button" className={filter === 'all' ? 'on' : undefined} aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
          All<span className="n">{allItems.length}</span>
        </button>
        {closedCategories.map((c, i) => (
          <button key={c.name} type="button" className={filter === c.name ? 'on' : undefined} aria-pressed={filter === c.name} onClick={() => setFilter(c.name)}>
            <span aria-hidden="true" style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 2, background: COLORS[i % COLORS.length], marginRight: 6 }} />
            {c.name}<span className="n">{c.items.length}</span>
          </button>
        ))}
      </div>

      <input
        className="ex-search"
        type="search"
        placeholder="Search the closed ideas (try “Latin” or “plant”)"
        aria-label="Search the closed ideas"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {visible.length === 0 ? (
        <p className="ex-readout">No closed idea matches that search.</p>
      ) : (
        <ul className="ex-list">
          {visible.map((item) => (
            <li key={`${item.category}-${item.idea}`}>
              <details>
                <summary>
                  <span>{item.idea}</span>
                  <span className="cat">{item.category}</span>
                </summary>
                <div className="body">
                  <dl>
                    <dt>Test</dt><dd>{item.method}</dd>
                    <dt>Result</dt><dd>{item.result}</dd>
                    <dt>Record</dt><dd>{item.ref}</dd>
                  </dl>
                </div>
              </details>
            </li>
          ))}
        </ul>
      )}
    </ExhibitPanel>
  );
};

export default ClosedIdeas;
