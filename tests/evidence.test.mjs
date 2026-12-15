import test from "node:test";
import assert from "node:assert/strict";
import records from "../src/data/bikes.verified.json" with {type:"json"};
import units from "../src/data/units.json" with {type:"json"};
import {toCanonical} from "../src/lib/units.mjs";

function canonical({field, original_value: value, original_unit: unit, notes}) {
  if (field.endsWith("/compression_ratio")) return Number(String(value).replace(/:1$/, ""));
  if (field.endsWith("/rake_deg") && /from horizontal/i.test(notes)) return 90 - value;
  if (field.endsWith("/service_interval_months") && unit === "year") return value * 12;
  if (!unit || unit === "months" || unit === "year") return value;
  const quantity = field.endsWith("_rim_in") ? "rim" :
    Object.keys(units).find(key => Object.hasOwn(units[key].units, unit));
  return toCanonical(value, quantity, unit);
}

test("stored figures and gear reductions agree with original evidence across the catalog", () => {
  for (const bike of records) for (const entry of bike.verification.evidence) {
    const value = entry.field.slice(1).split("/").reduce((node, key) => node[key], bike);
    const context = bike.slug + entry.field;
    if (typeof value === "number") {
      assert.ok(Math.abs(value - canonical(entry)) < 1e-6, context);
    }
    if (entry.original_unit === "tooth pairs") {
      const ratios = entry.original_value.split(" ").map(pair => {
        const [a, b] = pair.split(":").map(Number);
        return entry.notes.startsWith("Input:output") ? b/a : a/b;
      });
      assert.deepEqual(value, ratios, context);
    }
  }
});
