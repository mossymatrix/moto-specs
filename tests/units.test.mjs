import { test } from "node:test";
import assert from "node:assert/strict";
import { convertUnit, toCanonical, fromCanonical, getDisplayUnits, getDisplayValues, getChartValue, formatSpec, powerToWeight, getPowerToWeight, formatPowerToWeight } from "../src/lib/units.mjs";
import units from "../src/data/units.json" with { type: "json" };
import presets from "../src/data/unit-presets.json" with { type: "json" };

const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-9 * Math.max(1, Math.abs(expected)), actual + " != " + expected);
test("known conversion factors", () => {
  near(toCanonical(1,"power","hp"),0.7456998716);
  near(toCanonical(1,"power","PS"),0.73549875);
  near(toCanonical(1,"torque","lb-ft"),1.3558179483);
  near(toCanonical(1,"weight","lb"),0.45359237);
  near(toCanonical(1,"length","in"),25.4);
  near(toCanonical(1,"capacity","US gal"),3.785411784);
  near(toCanonical(1,"capacity","Imp gal"),4.54609);
  near(toCanonical(1,"displacement","cu_in"),16.387064);
  near(toCanonical(1,"speed","mph"),1.609344);
  near(toCanonical(1,"distance","mi"),1.609344);
});
test("all configured units round trip without display rounding", () => {
  for (const [quantity, definition] of Object.entries(units)) {
    for (const unit of Object.keys(definition.units)) {
      near(fromCanonical(toCanonical(12.3456789,quantity,unit),quantity,unit),12.3456789);
    }
  }
});
test("all configured presets resolve", () => {
  for (const [preset, groups] of Object.entries(presets)) {
    for (const group of Object.keys(groups).filter(key=>key!=="label")) {
      assert.deepEqual(getDisplayUnits(group,{preset}),groups[group]);
    }
  }
});
test("mixed US defaults", () => {
  assert.equal(formatSpec(650,"displacement"),"650 cc");
  assert.equal(formatSpec(25.4,"chassis_dimensions"),"1 in");
  assert.equal(formatSpec(25.4,"engine_dimensions"),"25.4 mm");
  assert.equal(formatSpec(25.4,"trail"),"25.4 mm");
  assert.equal(formatSpec(3.785411784,"fuel_capacity"),"1 US gal");
  assert.equal(formatSpec(1.3558179483,"torque"),"1.4 Nm / 1 lb-ft");
});
test("metric defaults", () => {
  assert.equal(formatSpec(820,"chassis_dimensions",{preset:"metric"}),"820 mm");
  assert.equal(formatSpec(188,"weight",{preset:"metric"}),"188 kg");
  assert.equal(formatSpec(17,"rim",{preset:"metric"}),"17 in");
});
test("overrides are group-specific and do not mutate presets", () => {
  assert.deepEqual(getDisplayUnits("power",{overrides:{power:["PS"]}}),["PS"]);
  const chosen = getDisplayUnits("power"); chosen.pop();
  assert.deepEqual(getDisplayUnits("power"),["hp","kW"]);
});
test("missing or invalid numbers are not coerced", () => {
  for (const value of [null,undefined,"650",false,NaN,Infinity]) {
    assert.equal(formatSpec(value,"power"),"N/A");
    assert.equal(getChartValue(value,"weight").value,null);
  }
  assert.equal(formatSpec(0,"suspension_travel"),"0 in");
});
test("unknown units and invalid options fail explicitly", () => {
  assert.throws(()=>convertUnit(5,"weight","kg","mm"),RangeError);
  assert.throws(()=>getDisplayUnits("power",{preset:"unknown"}),RangeError);
  assert.throws(()=>getDisplayUnits("power",{overrides:{power:["hp","hp"]}}),TypeError);
  assert.throws(()=>getDisplayUnits("toString"),RangeError);
  assert.throws(()=>formatSpec(5,"power",{precision:-1}),RangeError);
});
test("chart values are unrounded and use primary units", () => {
  const chart = getChartValue(50,"power");
  assert.equal(chart.unit,"hp"); near(chart.value,50/0.7456998716);
  assert.equal(getDisplayValues(50,"power").length,2);
});
test("power-to-weight is canonical and rejects invalid weights", () => {
  near(powerToWeight(50,200),0.25);
  for (const weight of [0,-1,null,NaN,Infinity,"200"]) assert.equal(powerToWeight(50,weight),null);
  assert.equal(powerToWeight(null,200),null);
  const us = getPowerToWeight(50,200);
  assert.equal(us.unit,"hp/lb"); near(us.value,0.25*0.45359237/0.7456998716);
  assert.equal(formatPowerToWeight(50,200,{preset:"metric"}),"0.25 kW/kg");
  assert.equal(formatPowerToWeight(50,0),"N/A");
});
test("locale and display precision are presentation only", () => {
  assert.equal(formatSpec(1234.567,"weight",{preset:"metric",locale:"de-DE",precision:2}),"1.234,57 kg");
  near(getChartValue(1234.567,"weight",{preset:"metric"}).value,1234.567);
});
