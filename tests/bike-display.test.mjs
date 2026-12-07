import { test } from "node:test";
import assert from "node:assert/strict";
import bikes from "../src/data/bikes.verified.json" with { type: "json" };
import { bikeIdentity, categoryLabel, comparisonRows, formatComparisonValue, chartSpecs, buildChartData, formatText } from "../src/lib/bike-display.mjs";

const klr = bikes.find(bike => bike.model === "KLR 650");
const tenere = bikes.find(bike => bike.model === "Ténéré 700");
const row = label => comparisonRows.find(item => item.label === label);
test("replacement catalog contains all 18 unique motorcycle records", () => {
  assert.equal(bikes.length, 18);
  assert.equal(new Set(bikes.map(bike => bike.id)).size, 18);
});
test("KLR values come from replacement canonical fields", () => {
  assert.equal(formatComparisonValue(klr, row("Displacement")), "652 cc");
  assert.equal(formatComparisonValue(klr, row("Wet weight")), "456.2 lb");
  assert.equal(formatComparisonValue(klr, row("Fuel capacity")), "6.1 US gal");
  assert.equal(formatComparisonValue(klr, row("Power")), "N/A");
  assert.equal(formatComparisonValue(klr, row("Power / wet weight")), "N/A");
});
test("preset changes convert canonical values without modifying the record", () => {
  assert.equal(formatComparisonValue(klr, row("Wet weight"), "metric"), "206.9 kg");
  assert.equal(formatComparisonValue(klr, row("Fuel capacity"), "metric"), "23.09 L");
  assert.equal(formatComparisonValue(klr, row("Wet weight")), "456.2 lb");
});
test("identity hides market and generic trim", () => {
  assert.equal(bikeIdentity(klr), "2023 · Non-ABS");
  assert.equal(categoryLabel("dual_sport"), "Dual Sport");
  assert.equal(bikeIdentity(tenere), "2023");
});
test("charts omit unknown values, preserve order and label units", () => {
  const weight = chartSpecs.find(spec => spec.group === "weight");
  const power = chartSpecs.find(spec => spec.group === "power");
  const result = buildChartData([tenere, klr], weight);
  assert.equal(result.unit, "lb");
  assert.equal(result.data.length, 2);
  assert.ok(Math.abs(result.data[0].value - 452) < 1e-9);
  assert.ok(Math.abs(result.data[1].value - 456.2) < 1e-9);
  const missing = buildChartData([tenere, klr], power);
  assert.equal(missing.data.length, 0);
  assert.equal(missing.missing.length, 2);
  assert.equal(buildChartData([klr], weight, "metric").unit, "kg");
});
test("all records format without undefined, NaN or Infinity", () => {
  for (const bike of bikes) for (const spec of comparisonRows) for (const preset of ["us", "metric"]) {
    const value = formatComparisonValue(bike, spec, preset);
    assert.equal(typeof value, "string");
    assert.doesNotMatch(value, /undefined|NaN|Infinity/);
  }
  assert.equal(formatText(false), "No");
  assert.equal(formatText(0), "0");
});

test("2023 international KTM replaces the 2024 record", () => {
  const ktm = bikes.filter(bike => bike.make === "KTM" && bike.model === "790 Adventure");
  assert.equal(ktm.length, 1);
  assert.equal(ktm[0].year_start, 2023);
  assert.equal(ktm[0].market, null);
  assert.equal(ktm[0].slug, "2023-ktm-790-adventure");
  assert.equal(ktm[0].performance.power_kw, 69.9);
  assert.equal(ktm[0].performance.torque_nm, 88);
});
