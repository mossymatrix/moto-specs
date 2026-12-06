import { bikeIdentity, categoryLabel, comparisonRows, formatComparisonValue } from "../lib/bike-display.mjs";

export default function ComparisonTable({ selectedBikes, preset = "us" }) {
  if (!selectedBikes.length) return null;
  return (
    <section className="mb-10">
      <h2 className="text-xl font-semibold mb-4">Comparison</h2>
      <p className="text-sm text-gray-600 mb-3">N/A indicates an unavailable specification. Power-to-weight uses wet weight only.</p>
      <div className="overflow-x-auto border rounded-xl" tabIndex={0} role="region" aria-label="Motorcycle specification comparison">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th scope="col" className="text-left p-3 border-b">Spec</th>
              {selectedBikes.map(bike => (
                <th scope="col" key={bike.id} className="text-left p-3 border-b min-w-[180px]">
                  <div className="font-semibold">{bike.make} {bike.model}</div>
                  <div className="text-gray-600 font-normal">{bikeIdentity(bike)} · {categoryLabel(bike.category)}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map(row => (
              <tr key={row.label}>
                <th scope="row" className="text-left p-3 border-b font-medium">{row.label}</th>
                {selectedBikes.map(bike => (
                  <td key={bike.id} className="p-3 border-b">{formatComparisonValue(bike, row, preset)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer font-medium">Data sources and limitations</summary>
        <p className="my-2 text-gray-600">Replacement dataset for development. Source references are recorded, but factual review is still in progress.</p>
        {selectedBikes.map(bike => (
          <div key={bike.id} className="mb-3">
            <h3 className="font-medium">{bike.make} {bike.model} — {bikeIdentity(bike)}</h3>
            <ul className="list-disc pl-5">
              {bike.verification.sources.map(source => (
                <li key={source.id}>
                  {source.url ? <a className="underline break-words" href={source.url} target="_blank" rel="noreferrer">{source.title}</a> : source.title}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </details>
    </section>
  );
}
