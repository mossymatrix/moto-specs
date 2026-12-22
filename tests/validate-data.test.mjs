import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { validateDataset } from "../scripts/lib/validate-data.mjs";
const read = path => JSON.parse(readFileSync(new URL("../src/data/" + path, import.meta.url), "utf8"));
const schema = read("bike.schema.json");
const categories = read("categories.json");
const template = read("bike.template.json");
const draft = () => structuredClone(template);
const validate = (records, options) => validateDataset(records, schema, categories, options);
const rejects = (records, pattern, options) => assert.match(validate(records, options).join("\n"), pattern);
function verified() {
  const bike = draft();
  bike.id = "12345678-1234-4234-8234-123456789abc";
  bike.slug = "2023-test-make-test-model";
  bike.market = "US";
  bike.make = "Test Make";
  bike.model = "Test Model";
  bike.engine.displacement_cc = 650;
  bike.brakes.abs = false;
  bike.verification = {
    status: "verified", verified_on: "2026-01-02",
    sources: [{id:"s1",kind:"manufacturer",title:"Synthetic test source",url:"https://example.invalid/spec",locator:null,accessed_on:"2026-01-01"}],
    evidence: ["/make","/model","/market","/year_start","/year_end","/category","/engine/displacement_cc","/brakes/abs"].map(field=>({field,source_ids:["s1"],original_value:null,original_unit:null,notes:null})),
    notes:"Synthetic test only"
  };
  return bike;
}
test("valid draft; unknown null and confirmed false supported",()=>assert.deepEqual(validate([draft()]),[]));
test("verified structure and evidence coverage",()=>assert.deepEqual(validate([verified()],{publish:true}),[]));
test("publication rejects draft and empty dataset",()=>{rejects([draft()],/draft cannot be published/,{publish:true});rejects([],/must not be empty/,{publish:true});});
test("malformed records and missing fields",()=>{rejects({},/expected an array/);rejects([null],/expected object/);const b=draft();delete b.engine.cooling;rejects([b],/required field missing/);});
test("duplicate UUID and slug",()=>{const errors=validate([draft(),draft()]).join("\n");assert.match(errors,/id: duplicate/);assert.match(errors,/slug: duplicate/);});
test("comparison separator is reserved in motorcycle slugs",()=>{const b=draft();b.slug="2023-test-vs-1400";rejects([b],/comparison separator is reserved/);});
test("invalid UUID and unknown property",()=>{const b=draft();b.id="1";b.unexpected=true;rejects([b],/invalid UUID/);rejects([b],/unexpected field/);});
test("category and subcategory membership",()=>{const b=draft();b.category="off_road";b.subcategory="enduro";assert.deepEqual(validate([b]),[]);b.subcategory="bobber";rejects([b],/not allowed/);b.category="unknown";rejects([b],/unknown category/);});
test("numeric type and positive physical values",()=>{const b=draft();b.engine.displacement_cc="650";rejects([b],/expected number/);b.engine.displacement_cc=650;b.weight_capacity.wet_weight_kg=0;rejects([b],/must be positive/);});
test("year order, overlap and market distinction",()=>{const b=draft();b.year_end=2022;rejects([b],/year_end/);b.year_end=2024;b.id="12345678-1234-4234-8234-123456789abc";b.slug="different-slug";rejects([draft(),b],/overlaps/);b.market="CA";const us=draft();us.market="US";assert.deepEqual(validate([us,b]),[]);b.market="ZZ";rejects([b],/country code/);});
test("seat height, weight and gear consistency",()=>{const b=draft();b.dimensions.seat_height_mm=900;b.dimensions.seat_height_max_mm=800;b.weight_capacity.dry_weight_kg=200;b.weight_capacity.wet_weight_kg=180;b.transmission.gears=6;b.transmission.gear_ratios=[1];const errors=validate([b]).join("\n");for(const key of ["seat_height_max_mm","wet_weight_kg","gear_ratios"]) assert.ok(errors.includes(key));});
test("verified evidence includes false and all populated fields",()=>{const b=verified();b.verification.evidence.pop();rejects([b],/brakes\/abs: verified value requires source evidence/);});
test("source IDs, missing source locators and invalid pointers",()=>{const b=verified();b.verification.sources[0].url=null;b.verification.evidence[0].source_ids=["s9"];b.verification.evidence[1].field="/made_up";const errors=validate([b]).join("\n");for(const message of ["requires a URL or document locator","unknown source s9","must reference a populated"]) assert.ok(errors.includes(message));});
test("invalid dates",()=>{const b=verified();b.verification.verified_on="2026-02-30";rejects([b],/invalid calendar date/);});
test("verified power, torque and wet weight require evidence but no extra measurement metadata",()=>{const b=verified();b.performance.power_kw=50;b.performance.torque_nm=60;b.weight_capacity.wet_weight_kg=200;for(const field of ["/performance/power_kw","/performance/torque_nm","/weight_capacity/wet_weight_kg"])b.verification.evidence.push({field,source_ids:["s1"],original_value:null,original_unit:null,notes:null});assert.deepEqual(validate([b],{publish:true}),[]);});
test("all five removed measurement metadata fields are rejected",()=>{for(const [group,fields] of [["performance",["power_basis","torque_basis","power_location","torque_location"]],["weight_capacity",["wet_weight_definition"]]])for(const field of fields){const b=draft();b[group][field]=null;rejects([b],/unexpected field/);}});
test("peak RPM still requires a corresponding power or torque measurement",()=>{const b=draft();b.performance.power_rpm=5000;rejects([b],/peak RPM requires a corresponding measurement/);});

test("international record can be verified without a market code",()=>{const b=verified();b.market=null;b.verification.evidence=b.verification.evidence.filter(e=>e.field!=="/market");assert.deepEqual(validate([b],{publish:true}),[]);});

test("weight without fuel must be positive, consistent and sourced", () => {
  const b = verified();
  b.weight_capacity.weight_without_fuel_kg = 0;
  rejects([b], /weight_without_fuel_kg/);
  b.weight_capacity.weight_without_fuel_kg = 158;
  rejects([b], /weight_without_fuel_kg/);
  b.weight_capacity.wet_weight_kg = 150;
  rejects([b], /exceeds wet weight/);
});
