import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function ComparisonCharts({ selectedBikes }) {
  if (selectedBikes.length < 2) {
    return (
        <section>
        <h2 className="text-xl font-semibold mb-4">Charts</h2>
        <p className="text-gray-600">
            Select at least 2 bikes to see comparison charts.
        </p>
        </section>
    );
  } 

  const chartData = selectedBikes.map((bike) => ({
    name: `${bike.make} ${bike.model}`,
    horsepower: bike.horsepower,
    torque: bike.torque,
    weight_wet: bike.weight_wet,
  }));

  return (
    <section className="mb-10 space-y-6">
      <h2 className="text-xl font-semibold">Charts</h2>

      <div className="border rounded-xl p-4">
        <h3 className="text-lg font-semibold mb-4">Horsepower</h3>
        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="horsepower" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="border rounded-xl p-4">
        <h3 className="text-lg font-semibold mb-4">Torque</h3>
        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="torque" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="border rounded-xl p-4">
        <h3 className="text-lg font-semibold mb-4">Wet Weight</h3>
        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="weight_wet" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}