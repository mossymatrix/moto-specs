import { comparisonRows, readSpec } from "../lib/bike-display.mjs";
import { getChartValue } from "../lib/units.mjs";
import { leaders, ratiosFor } from "../lib/comparison.mjs";

export default function ComparisonCharts({ selectedBikes, preset }) {
  const ratios = ratiosFor(selectedBikes, preset);
  const chartRatio = ratios.filter(r => r.value != null).length >= 2;
  const best = leaders(selectedBikes, { derived: true });
  const metrics = ["Power", "Torque", chartRatio ? "Power / Weight" : "Displacement"];
  return <section>
    <div className="line"><h2>At a glance</h2></div>
    <div className="charts">
      {metrics.map(label => {
        const spec = label === "Power / Weight" ? null : comparisonRows.find(row => row.label === label);
        const entries = spec ? selectedBikes.map(bike =>
          getChartValue(readSpec(bike, spec.path), spec.group, { preset })) : ratios;
        const max = Math.max(...entries.map(entry => entry.value ?? 0));
        if (max <= 0) return null;
        return <figure key={label}>
          <figcaption>{label}</figcaption>
          <div className="bars">
            {entries.map(({ value, unit, fuelFree }, i) =>
              <div key={selectedBikes[i].id} className="bar" data-slot={i}>
                <span>{selectedBikes[i].model}{fuelFree && value != null ? " *" : ""}</span>
                <div className="track">{value != null && <div style={{ width: value / max * 100 + "%" }} />}</div>
                <strong className={!spec && best[i] ? "leader" : undefined}>{!spec && best[i] && <span aria-label="Highest">↑ </span>}{value == null ? "—" : Number(value.toFixed(spec ? 1 : 3)) + " " + unit}</strong>
              </div>)}
          </div>
          {!spec && entries.some(r => r.fuelFree && r.value != null) &&
            <p className="basis">* Wet Without Fuel. {entries.some(r => !r.fuelFree && r.value != null) && "Other weights include fuel."}</p>}
        </figure>;
      })}
    </div>
  </section>;
}
