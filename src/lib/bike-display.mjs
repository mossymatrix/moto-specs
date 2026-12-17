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
  { label: "Power / weight", derived: true },
  { label: "Gears", path: "transmission.gears" },
  { label: "Drive", path: "transmission.drive" },
  { label: "Seat height", path: "dimensions.seat_height_mm", group: "chassis_dimensions", maxPath: "dimensions.seat_height_max_mm" },
  { label: "Reported weight", path: "weight_capacity.wet_weight_kg", reportedWeight: true, group: "weight" },
  { label: "Dry weight", path: "weight_capacity.dry_weight_kg", group: "weight" },
  { label: "Fuel capacity", path: "weight_capacity.fuel_capacity_l", group: "fuel_capacity" },
  { label: "Cooling", path: "engine.cooling" },
];

export function readSpec(bike, path) {
  return path.split(".").reduce((value, key) => value?.[key], bike);
}

export function reportedWeight(bike) {
  const { wet_weight_kg: wet, weight_without_fuel_kg: withoutFuel } = bike.weight_capacity;
  if (Number.isFinite(wet) && wet > 0) return { kg: wet, suffix: "" };
  if (Number.isFinite(withoutFuel) && withoutFuel > 0) {
    return { kg: withoutFuel, suffix: " (without fuel)" };
  }
  return { kg: null, suffix: "" };
}

export function formatComparisonValue(bike, row, preset = "us") {
  if (row.derived || row.reportedWeight) {
    const { kg, suffix } = reportedWeight(bike);
    const value = row.derived
      ? formatPowerToWeight(bike.performance.power_kw, kg, { preset })
      : formatSpec(kg, row.group, { preset });
    return value === "N/A" ? value : value + suffix;
  }
  const value = readSpec(bike, row.path);
  if (Array.isArray(value)) return value.map(item => typeof item === "number" ? Number(item.toFixed(3)) : item).join(", ") || "N/A";
  if (!row.group) return formatText(value).replaceAll("_", " ");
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
  { label: "Reported weight", path: "weight_capacity.wet_weight_kg", reportedWeight: true, group: "weight" },
];

export function buildChartData(bikes, spec, preset = "us") {
  const unit = getChartValue(null, spec.group, { preset }).unit;
  const entries = bikes.map((bike, index) => {
    const weight = spec.reportedWeight ? reportedWeight(bike) : null;
    const suffix = weight?.suffix ?? "";
    const value = weight ? weight.kg : readSpec(bike, spec.path);
    return {
      name: String(index + 1) + ". " + bike.make + " " + bike.model + suffix,
      fullName: bike.make + " " + bike.model + " — " + bikeIdentity(bike) + suffix,
      value: getChartValue(value, spec.group, { preset }).value,
    };
  });
  return { unit, data: entries.filter(entry => entry.value !== null), missing: entries.filter(entry => entry.value === null).map(entry => entry.fullName) };
}
