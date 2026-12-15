import test from "node:test";
import assert from "node:assert/strict";
import { reviewIssues, checkPhotos } from "../scripts/lib/photo-review.mjs";
const record = {
  approved:true, kind:"photograph", variantConfirmed:true, creator:"Test photographer",
  license:"Written permission", permissionEvidence:"Private record", source:"Original",
  reviewedOn:"2026-01-01", portfolioWebUse:true, sha256:"a".repeat(64), creditRequired:false,
};

test("require a reviewed photograph with explicit portfolio use and credit decision", () => {
  assert.deepEqual(reviewIssues(record), []);
  for (const change of [{approved:false}, {kind:"illustration"}, {variantConfirmed:false},
    {portfolioWebUse:false}, {creditRequired:true}, {permissionEvidence:""}, {reviewedOn:"2025-02-30"}]) {
    assert.ok(reviewIssues({...record,...change}).length);
  }
});

test("metadata alone cannot satisfy release checks", async () => {
  const problems = await checkPhotos([{slug:"test-bike"}], {"test-bike":record}, "tests/no-photos");
  assert.match(problems[0], /missing photograph/);
});
