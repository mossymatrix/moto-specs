import test from "node:test";
import assert from "node:assert/strict";
import bikes from "../src/data/bikes.verified.json" with { type: "json" };
import { keyRows, leaders, detailsFor } from "../src/lib/comparison.mjs";
import { formatComparisonValue } from "../src/lib/bike-display.mjs";

const [klr, yamaha, , honda, , ktm] = bikes;
const row = label => keyRows(bikes).find(r => r.label === label);
test("rank only complete comparable groups, including ties", () => {
  assert.deepEqual(leaders([yamaha], row("Power")), []);
  assert.deepEqual(leaders([klr, yamaha], row("Power")), []);
  assert.deepEqual(leaders([yamaha, honda, honda], row("Power")), [null, "Highest", "Highest"]);
  assert.deepEqual(leaders([yamaha, honda], row("Wet / curb weight")), ["Lowest", null]);
  for (const label of ["Seat height", "Wet / curb weight", "Power / weight", "Without fuel"]) {
    assert.deepEqual(leaders([yamaha, ktm], row(label)), []);
  }
});
test("separate fuel definitions, preserve every populated detail and convert both presets", () => {
  assert.equal(formatComparisonValue(ktm, row("Without fuel"), "metric"), "203 kg");
  assert.equal(formatComparisonValue(ktm, row("Wet / curb weight")), "N/A");
  for (const bike of bikes) {
    const rows = detailsFor([bike]).flatMap(section => section.rows);
    for (const detail of rows) for (const preset of ["us", "metric"]) {
      assert.doesNotMatch(formatComparisonValue(bike, detail, preset), /NaN|undefined|Infinity|object Object|N\/A/);
    }
  }
});

test("highlight clearance and tank capacity independently in the example", () => {
  const pair = [yamaha, ktm];
  assert.deepEqual(leaders(pair, row("Ground clearance")), ["Highest", null]);
  assert.deepEqual(leaders(pair, row("Fuel capacity")), [null, "Highest"]);
  assert.deepEqual(leaders([yamaha, yamaha], row("Fuel capacity")), ["Highest", "Highest"]);
  const missing = { ...ktm, dimensions: { ground_clearance_mm: null } };
  assert.deepEqual(leaders([yamaha, missing], row("Ground clearance")), []);
});

test("compare only matching weight definitions", () => {
  const find = model => bikes.find(b => b.model === model);
  assert.deepEqual(leaders([ktm, find("701 Enduro"), find("RC 390")], row("Without fuel")),
    [null, "Lowest", null]);
  assert.deepEqual(leaders([find("Tiger 900"), find("Panigale V2")], row("Dry weight")),
    [null, "Lowest"]);
  assert.deepEqual(leaders([ktm, find("701 Enduro"), yamaha], row("Without fuel")), []);
});

test("rank power ratios within a shared weight definition only", () => {
  const ratio = row("Power / weight");
  const rc = bikes.find(b => b.model === "RC 390");
  assert.deepEqual(leaders([ktm, rc], ratio), ["Highest", null]);
  assert.deepEqual(leaders([yamaha, honda], ratio), [null, "Highest"]);
  assert.deepEqual(leaders([yamaha, ktm], ratio), []);
  assert.deepEqual(leaders([yamaha, klr], ratio), []);
});
