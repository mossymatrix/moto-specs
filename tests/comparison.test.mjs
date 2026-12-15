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
