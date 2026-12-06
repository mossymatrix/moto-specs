import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts";
import { chartSpecs, buildChartData } from "../lib/bike-display.mjs";

export default function ComparisonCharts({ selectedBikes, preset = "us" }) {
  if (selectedBikes.length < 2) return null;
  return (
    <section className="mb-10 space-y-6">
      <h2 className="text-xl font-semibold">Charts</h2>
      {chartSpecs.map(spec => {
        const { unit, data, missing } = buildChartData(selectedBikes, spec, preset);
        return (
          <div key={spec.path} className="border rounded-xl p-4">
            <h3 className="text-lg font-semibold mb-4">{spec.label} ({unit})</h3>
            {data.length >= 2 ? (
              <div className="w-full h-80 min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data} layout="vertical" margin={{ right: 24, left: 8 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" domain={[0, "auto"]} unit={" " + unit} tickFormatter={value => Number(value).toLocaleString("en-US", { maximumFractionDigits: 1 })} />
                    <YAxis type="category" dataKey="name" width={130} tick={{ fontSize: 11 }} />
                    <Tooltip labelFormatter={(_, entries) => entries?.[0]?.payload?.fullName ?? ""} formatter={value => [Number(value).toLocaleString("en-US", { maximumFractionDigits: 2 }) + " " + unit, spec.label]} />
                    <Bar dataKey="value" fill="#2563eb" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="text-gray-600 text-sm">At least two motorcycles with known values are needed for this chart.</p>
            )}
            {missing.length > 0 && <p className="text-gray-600 text-sm mt-3">Unavailable: {missing.join("; ")}.</p>}
          </div>
        );
      })}
    </section>
  );
}
