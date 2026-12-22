import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { allSlugs, comparisonSlug, createGroupResolver, pathFor } from "../src/lib/comparison-routes.mjs";
import { comparisonCount, curatedSlugs, discoverableSlugs, prebuiltSlugs } from "../src/lib/route-planning.mjs";
const bikes = JSON.parse(readFileSync("src/data/bikes.verified.json", "utf8"));
// Test-only identities, not data or specifications for real motorcycles.
const synthetic = Array.from({ length: 1000 }, (_, i) => ({ slug: "fixture-" + String(i).padStart(4, "0"), id: i }));

test("combination growth is exact, not enumerated", () => {
  assert.equal(comparisonCount(0), 0n);
  assert.equal(comparisonCount(1), 0n);
  assert.equal(comparisonCount(18), 4029n);
  assert.equal(comparisonCount(30), 31900n);
  assert.equal(comparisonCount(40), 102050n);
  assert.equal(comparisonCount(1000), 41583791250n);
});
test("server mode has zero prebuilt combinations at either catalog size", () => {
  assert.deepEqual(prebuiltSlugs(bikes, "server"), []);
  assert.deepEqual(prebuiltSlugs(synthetic, "server"), []);
  assert.throws(() => prebuiltSlugs(synthetic, "static"), /budget exceeded/);
  assert.deepEqual(prebuiltSlugs(bikes, "static"), allSlugs(bikes));
});
test("every existing canonical URL still resolves with identical identity order", () => {
  const resolve = createGroupResolver(bikes);
  for (const key of allSlugs(bikes)) {
    const group = resolve(key);
    assert.equal(comparisonSlug(group), key);
    assert.ok(pathFor(key).endsWith("/compare/" + key + "/"));
    assert.deepEqual(group.map(b => b.slug), key.split("-vs-"));
  }
});
test("reject unknown, missing, duplicate, unsorted and out-of-range groups", () => {
  const resolve = createGroupResolver(synthetic);
  assert.equal(comparisonSlug([{ slug: "2023-test-vs-1400" }, synthetic[0]]), "");
  for (const key of [undefined, "", "fixture-0000", "fixture-0000-vs-unknown",
    "fixture-0000-vs-fixture-0000", "fixture-0001-vs-fixture-0000",
    "fixture-0000-vs-fixture-0001-vs-fixture-0002-vs-fixture-0003-vs-fixture-0004"]) {
    assert.equal(resolve(key), null);
  }
  const group = synthetic.filter((_, i) => [0, 123, 456, 999].includes(i));
  assert.deepEqual(resolve(comparisonSlug(group)), group);
});
test("server sitemap includes only existing editorial examples, not all permutations", () => {
  const keys = discoverableSlugs(bikes, "server");
  assert.equal(keys.length, 3);
  const resolve = createGroupResolver(bikes);
  assert.ok(keys.every(key => resolve(key)));
  assert.deepEqual(keys, curatedSlugs(bikes));
  assert.equal(discoverableSlugs(synthetic, "server").length, 0);
  assert.equal(discoverableSlugs(bikes, "static").length, 4029);
});
