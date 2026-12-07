import { formatSpec, formatPowerToWeight, getChartValue } from "./units.mjs";

export function bikeIdentity(bike) {
  const year = bike.year_start === bike.year_end ? String(bike.year_start) : bike.year_start + "–" + bike.year_end;
  return [year, bike.trim === "Standard" ? null : bike.trim].filter(Boolean).join(" · ");
}

export function categoryLabel(category) {
  if (!category) return "N/A";
  return category.split("_").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}

export function formatText(value) {
  if (value === null || value === undefined || value === "") return "N/A";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "number" && !Number.isFinite(value)) return "N/A";
  return String(value);
}

export const comparisonRows = [
  { label: "Displacement", path: "engine.displacement_cc", group: "displacement" },
  { label: "Power", path: "performance.power_kw", group: "power" },
  { label: "Torque", path: "performance.torque_nm", group: "torque" },
  { label: "Power / wet weight", derived: true },
  { label: "Gears", path: "transmission.gears" },
  { label: "Drive", path: "transmission.drive" },
  { label: "Seat height", path: "dimensions.seat_height_mm", group: "chassis_dimensions", maxPath: "dimensions.seat_height_max_mm" },
  { label: "Wet weight", path: "weight_capacity.wet_weight_kg", group: "weight" },
  { label: "Dry weight", path: "weight_capacity.dry_weight_kg", group: "weight" },
  { label: "Fuel capacity", path: "weight_capacity.fuel_capacity_l", group: "fuel_capacity" },
  { label: "Cooling", path: "engine.cooling" },
];

export function readSpec(bike, path) {
  return path.split(".").reduce((value, key) => value?.[key], bike);
}

export function formatComparisonValue(bike, row, preset = "us") {
  if (row.derived) return formatPowerToWeight(bike.performance.power_kw, bike.weight_capacity.wet_weight_kg, { preset });
  const value = readSpec(bike, row.path);
  if (!row.group) return formatText(value);
  const formatted = formatSpec(value, row.group, { preset });
  const max = row.maxPath ? readSpec(bike, row.maxPath) : null;
  if (formatted !== "N/A" && typeof max === "number" && max > value) {
    return formatted + " – " + formatSpec(max, row.group, { preset });
  }
  return formatted;
}

export const chartSpecs = [
  { label: "Power", path: "performance.power_kw", group: "power" },
  { label: "Torque", path: "performance.torque_nm", group: "torque" },
  { label: "Wet weight", path: "weight_capacity.wet_weight_kg", group: "weight" },
];

export function buildChartData(bikes, spec, preset = "us") {
  const unit = getChartValue(null, spec.group, { preset }).unit;
  const entries = bikes.map((bike, index) => ({
    name: String(index + 1) + ". " + bike.make + " " + bike.model,
    fullName: bike.make + " " + bike.model + " — " + bikeIdentity(bike),
    value: getChartValue(readSpec(bike, spec.path), spec.group, { preset }).value,
  }));
  return { unit, data: entries.filter(entry => entry.value !== null), missing: entries.filter(entry => entry.value === null).map(entry => entry.fullName) };
}
