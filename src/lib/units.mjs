import units from "../data/units.json" with { type: "json" };
import presets from "../data/unit-presets.json" with { type: "json" };

const groups = {
  displacement: "displacement", power: "power", torque: "torque",
  engine_dimensions: "length", chassis_dimensions: "length",
  trail: "length", suspension_travel: "length", weight: "weight",
  fuel_capacity: "capacity", speed: "speed", service_distance: "distance",
  rim: "rim", angle: "angle", rpm: "rpm", energy: "energy",
};

const decimals = {
  cc: 0, cu_in: 1, kW: 1, hp: 1, PS: 1, Nm: 1, "lb-ft": 1,
  mm: 1, in: 2, kg: 1, lb: 1, L: 2, "US gal": 2, "Imp gal": 2,
  "km/h": 1, mph: 1, km: 0, mi: 0, deg: 1, rpm: 0, kWh: 2,
};

const finite = value => typeof value === "number" && Number.isFinite(value);
const own = (object, key) => Object.hasOwn(object, key);

function definition(quantity) {
  if (!own(units, quantity)) throw new RangeError("Unknown quantity: " + quantity);
  return units[quantity];
}

function factor(quantity, unit) {
  const options = definition(quantity).units;
  if (!own(options, unit)) throw new RangeError("Unsupported unit for " + quantity + ": " + unit);
  return options[unit];
}

/** Convert within a physical quantity, without rounding or coercion. */
export function convertUnit(value, quantity, from, to) {
  const multiplier = factor(quantity, from) / factor(quantity, to);
  if (!finite(value)) return null;
  const result = value * multiplier;
  return finite(result) ? result : null;
}

export function toCanonical(value, quantity, from) {
  return convertUnit(value, quantity, from, definition(quantity).canonical);
}

export function fromCanonical(value, quantity, to) {
  return convertUnit(value, quantity, definition(quantity).canonical, to);
}

/** Resolve ordered units for a display group; overrides are explicit arrays. */
export function getDisplayUnits(group, { preset = "us", overrides = {} } = {}) {
  if (!own(groups, group)) throw new RangeError("Unknown display group: " + group);
  if (!own(presets, preset)) throw new RangeError("Unknown preset: " + preset);
  const selected = own(overrides, group) ? overrides[group] : presets[preset][group];
  if (!Array.isArray(selected) || !selected.length || new Set(selected).size !== selected.length) {
    throw new TypeError("Display units must be a nonempty array of distinct units");
  }
  selected.forEach(unit => factor(groups[group], unit));
  return [...selected];
}

/** Return unrounded numeric values for tables or charts. */
export function getDisplayValues(value, group, options) {
  return getDisplayUnits(group, options).map(unit => ({
    unit, value: fromCanonical(value, groups[group], unit),
  }));
}

/** Chart values always use the first configured display unit. */
export function getChartValue(value, group, options) {
  return getDisplayValues(value, group, options)[0];
}

function numberText(value, precision, locale) {
  return new Intl.NumberFormat(locale, { maximumFractionDigits: precision }).format(value);
}

export function formatSpec(value, group, { preset = "us", overrides = {}, locale = "en-US", precision } = {}) {
  const values = getDisplayValues(value, group, { preset, overrides });
  if (precision !== undefined && (!Number.isInteger(precision) || precision < 0 || precision > 12)) {
    throw new RangeError("Precision must be an integer from 0 to 12");
  }
  if (values.some(item => item.value === null)) return "N/A";
  return values.map(item => {
    const label = item.unit === "deg" ? "°" : item.unit === "cu_in" ? "cu in" : item.unit;
    return numberText(item.value, precision ?? decimals[item.unit], locale) + (label === "°" ? "" : " ") + label;
  }).join(" / ");
}

/** Canonical ratio in kW/kg. Unknown, nonpositive or nonfinite inputs are not comparable. */
export function powerToWeight(powerKw, wetWeightKg) {
  if (!finite(powerKw) || !finite(wetWeightKg) || powerKw <= 0 || wetWeightKg <= 0) return null;
  const ratio = powerKw / wetWeightKg;
  return finite(ratio) ? ratio : null;
}

/** Caller must establish comparable power basis/location and wet-weight definitions. */
export function getPowerToWeight(powerKw, wetWeightKg, options) {
  const powerUnit = getDisplayUnits("power", options)[0];
  const weightUnit = getDisplayUnits("weight", options)[0];
  const ratio = powerToWeight(powerKw, wetWeightKg);
  const converted = ratio === null ? null : ratio * factor("weight", weightUnit) / factor("power", powerUnit);
  return { value: finite(converted) ? converted : null, unit: powerUnit + "/" + weightUnit };
}

export function formatPowerToWeight(powerKw, wetWeightKg, options = {}) {
  const result = getPowerToWeight(powerKw, wetWeightKg, options);
  return result.value === null ? "N/A" : numberText(result.value, 3, options.locale ?? "en-US") + " " + result.unit;
}
