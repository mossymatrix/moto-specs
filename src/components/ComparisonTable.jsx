import { useState } from "react";
import { formatComparisonValue } from "../lib/bike-display.mjs";
import { keyRows, detailsFor, leaders } from "../lib/comparison.mjs";

function SpecTable({ bikes, rows, title, preset }) {
  return <div className="scroll" role="region" aria-label={title} tabIndex={0}>
    <table>
      <thead><tr><th scope="col">{title}</th>{bikes.map((b, i) =>
        <th key={b.id} data-slot={i} scope="col"><i />{b.model}</th>)}</tr></thead>
      <tbody>{rows.map(row => {
        const marks = leaders(bikes, row);
        return <tr key={row.label}>
          <th scope="row">{row.label}</th>
          {bikes.map((bike, i) => {
            const value = formatComparisonValue(bike, row, preset);
            return <td key={bike.id}>
              {marks[i] ? <span className="leader">
                <span className="sr-only">{marks[i]} </span>
                <span aria-hidden="true">{marks[i] === "Lowest" ? "↓ " : "↑ "}</span>{value}
              </span> : value === "N/A" ? "—" : value}
            </td>;
          })}
        </tr>;
      })}</tbody>
    </table>
  </div>;
}

export default function ComparisonTable({ selectedBikes: bikes, preset }) {
  const [expanded, setExpanded] = useState(false);
  return <section>
    <div className="line">
      <h2>Key specs</h2>
      <button aria-expanded={expanded} aria-controls="details" onClick={() => setExpanded(!expanded)}>
        {expanded ? "Key specs only −" : "All specs +"}
      </button>
    </div>
    <SpecTable bikes={bikes} rows={keyRows(bikes)} title="Specification" preset={preset} />
    <p className="note">— Unreported · ↑ Highest · ↓ Lowest · Power / weight uses wet or curb weight unless marked without fuel.</p>
    <div id="details" hidden={!expanded}>
      {expanded && detailsFor(bikes).map(({ title, rows }) =>
        <details key={title} open>
          <summary>{title}</summary>
          <SpecTable bikes={bikes} rows={rows} title={title} preset={preset} />
        </details>)}
    </div>
  </section>;
}
