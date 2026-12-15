import { comparisonRows, readSpec } from "../lib/bike-display.mjs";
import { getChartValue } from "../lib/units.mjs";

const metrics = ["Power", "Torque", "Displacement"].map(label => comparisonRows.find(row => row.label === label));
export default function ComparisonCharts({ selectedBikes, preset }) {
  return <section>
    <div className="line"><h2>At a glance</h2></div>
    <div className="charts">
      {metrics.map(({ label, path, group }) => {
        const entries = selectedBikes.map(bike => getChartValue(readSpec(bike, path), group, { preset }));
        const max = Math.max(...entries.map(entry => entry.value ?? 0));
        if (max <= 0) return null;
        return <figure key={path}>
          <figcaption>{label}</figcaption>
          <div className="bars">
            {entries.map(({ value, unit }, i) =>
              <div key={selectedBikes[i].id} className="bar" data-slot={i}>
                <span>{selectedBikes[i].model}</span>
                <div className="track">{value != null && <div style={{ width: value / max * 100 + "%" }} />}</div>
                <strong>{value == null ? "—" : Number(value.toFixed(1)) + " " + unit}</strong>
              </div>)}
          </div>
        </figure>;
      })}
    </div>
  </section>;
}
