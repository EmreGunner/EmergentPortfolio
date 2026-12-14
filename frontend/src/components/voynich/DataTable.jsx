import React from 'react';

/**
 * Plain, ruled table in the style of a printed journal.
 *
 * columns: [{ key, label, className? }]
 * rows:    array of objects keyed by column key; values may be text or nodes.
 */
const DataTable = ({ number, title, columns, rows, note }) => (
  <div className="vx-tablewrap" id={`table-${number}`}>
    <p className="vx-tablecap">
      <strong>Table {number}.</strong> {title}
    </p>
    <table className="vx-table">
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col.key} scope="col">{col.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          <tr key={row.id ?? index}>
            {columns.map((col) => (
              <td key={col.key} className={col.className}>{row[col.key]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    {note && <p className="vx-tablenote">{note}</p>}
  </div>
);

export default DataTable;
