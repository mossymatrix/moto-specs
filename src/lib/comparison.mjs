import { comparisonRows, readSpec, reportedWeight } from "./bike-display.mjs";
import { powerToWeight, getPowerToWeight } from "./units.mjs";

export function keyRows(bikes) {
  const rows = comparisonRows.filter(row => !row.reportedWeight);
  const position = rows.findIndex(row => row.label === "Dry weight");
  rows.splice(position, 0, { label: "Wet / curb weight", path: "weight_capacity.wet_weight_kg", group: "weight" });
  if (bikes.some(b => b.weight_capacity.weight_without_fuel_kg != null)) {
    rows.splice(position + 2, 0, { label: "Without fuel", path: "weight_capacity.weight_without_fuel_kg", group: "weight" });
  }
  rows.push({ label: "Transmission", path: "transmission.type" },
    { label: "Final drive", path: "transmission.final_drive" },
    { label: "Ground clearance", path: "dimensions.ground_clearance_mm", group: "chassis_dimensions" });
  return rows;
}

export function ratiosFor(bikes, preset) {
  return bikes.map(bike => {
    const { kg, suffix } = reportedWeight(bike);
    return { ...getPowerToWeight(bike.performance.power_kw, kg, { preset }), fuelFree: Boolean(suffix) };
  });
}

export function leaders(bikes, row) {
  if (bikes.length < 2) return [];
  const low = [
    "weight_capacity.wet_weight_kg",
    "weight_capacity.dry_weight_kg",
    "weight_capacity.weight_without_fuel_kg",
  ].includes(row.path);
  const high = row.derived || [
    "performance.power_kw",
    "performance.torque_nm",
    "dimensions.ground_clearance_mm",
    "weight_capacity.fuel_capacity_l",
  ].includes(row.path);
  if (!low && !high) return [];
  const weights = bikes.map(reportedWeight);
  if (row.derived && weights.some(w => w.suffix !== weights[0].suffix)) return [];
  const values = bikes.map((b, i) => row.derived
    ? powerToWeight(b.performance.power_kw, weights[i].kg)
    : readSpec(b, row.path));
  if (values.some(v => !Number.isFinite(v) || v <= 0)) return [];
  const target = low ? Math.min(...values) : Math.max(...values);
  return values.map(v => v === target ? (low ? "Lowest" : "Highest") : null);
}

const sections = {
  engine: "Engine", performance: "Performance", transmission: "Transmission",
  chassis: "Chassis", suspension: "Suspension", brakes: "Brakes", wheels: "Wheels and tires",
  dimensions: "Dimensions", weight_capacity: "Capacity", features: "Features", maintenance: "Maintenance",
};

const groups = {
  bore_mm: "engine_dimensions", stroke_mm: "engine_dimensions", trail_mm: "trail",
  power_rpm: "rpm", torque_rpm: "rpm", top_speed_kph: "speed", rake_deg: "angle",
  front_travel_mm: "suspension_travel", rear_travel_mm: "suspension_travel",
  front_rim_in: "rim", rear_rim_in: "rim", payload_kg: "weight", battery_capacity_kwh: "energy",
  service_interval_km: "service_distance",
};

export function detailsFor(bikes) {
  const used = new Set(keyRows(bikes).flatMap(row => [row.path, row.maxPath]));
  return Object.entries(sections).map(([section, title]) => {
    const fields = new Set(bikes.flatMap(b => Object.keys(b[section] ?? {})));
    const rows = [];
    for (const field of fields) {
      const path = section + "." + field;
      if (used.has(path) || !bikes.some(b => readSpec(b, path) != null)) continue;
      const group = groups[field] ?? (field.endsWith("_mm") ? "chassis_dimensions" : undefined);
      const label = field.replace(/_(mm|kph|deg|in|kg|kwh|km)$/, "").replaceAll("_", " ")
        .replace(/^./, c => c.toUpperCase()).replace("Abs", "ABS").replace(" rpm", " RPM");
      rows.push({ label, path, group });
    }
    return { title, rows };
  }).filter(section => section.rows.length);
}
