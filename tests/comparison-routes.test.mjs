import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { allSlugs, comparisonSlug, label, pathFor } from "../src/lib/comparison-routes.mjs";

const bikes = JSON.parse(readFileSync("src/data/bikes.verified.json", "utf8"));

test("each unordered set has one readable URL", () => {
  const group = bikes.slice(1, 3);
  const key = comparisonSlug(group);
  assert.equal(key, "2023-kawasaki-ninja-400-non-abs-vs-2023-yamaha-tenere-700");
  assert.equal(key, comparisonSlug(group.reverse()));
  assert.ok(pathFor(key).endsWith("/compare/" + key + "/"));
  assert.equal(label(group[1]), "2023 Yamaha Ténéré 700");
});

test("single, duplicate and over-limit selections do not get comparison URLs", () => {
  for (const group of [[], [bikes[0]], [bikes[0], bikes[0]], bikes.slice(0, 5)]) {
    assert.equal(comparisonSlug(group), "");
  }
});

test("catalog generates distinct, reversible static paths", () => {
  const keys = allSlugs(bikes);
  const n = bikes.length;
  const pairs = n * (n - 1) / 2;
  const triples = pairs * (n - 2) / 3;
  assert.equal(keys.length, pairs + triples + triples * (n - 3) / 4);
  assert.equal(new Set(keys).size, keys.length);
  const catalog = new Map(bikes.map(b => [b.slug, b]));
  for (const key of keys) {
    assert.ok(key.length < 256);
    assert.equal(comparisonSlug(key.split("-vs-").map(slug => catalog.get(slug))), key);
  }
});
