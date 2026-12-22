# Comparison scalability proof — Dec 22, 2026

Status: experimental branch, not release-ready. The live portfolio, source data, and deployment settings were not changed.

## Why the static export stops scaling

A comparison is an unordered set of two, three, or four different motorcycles; the count is C(n,2)+C(n,3)+C(n,4). 

| Motorcycles | Possible comparisons |
|---:|---:|
| 18 | 4,029 |
| 30 | 31,900 |
| 40 | 102,050 |
| 1,000 | 41,583,791,250 |

The prior integration checkpoint recorded about 630 MiB for the 18-bike export. Enumerating 1,000 bikes is not viable. On-demand generation only creates content people request. An indexed lookup resolves up to four unique, known, sorted slugs without creating the universe of combinations.

## Options

- **Keep Pages, curated static paths + a query-string comparison shell:** low cost, easy static hosting. Arbitrary links would need a new format or hosted fallback, and a legacy 404-page redirect would not give reliable 200 responses or SEO. Existing readable paths can be retained as special static entries, but repeating the expanded catalog in thousands of HTML documents becomes a larger payload problem. Not implemented.
- **Opt-in Next.js server mode (this proof):** retain readable /compare/<slug>/ paths and resolve comparisons on demand, keep the current portfolio static by default. The Node host needs its own budget, deployment and monitoring decisions. The three existing examples are the editorial discovery seed; do not publish or submit a sitemap of all combinations. Next caches on-demand static pages, so a bounded cache, abuse/rate controls, and invalid-route handling need load testing before release. No host chosen.
- **Always dynamic server render with bounded caching:** gives further control over cache growth but needs more rendering/caching design, and load tests. A conditional connection() call in the existing SSG route returned 500 in the first local server test, so it was removed; this proof uses ordinary Next on-demand static generation instead of claiming uncached SSR.

## What changed

- Added separate server build mode, with a distinct build directory. Default GitHub Pages export and workflow remain unchanged.
- Added a reusable indexed group resolver and a static combination budget. Reject the reserved `-vs-` separator in individual motorcycle slugs to prevent ambiguous future routes. All existing canonical groups resolve, including their canonical order.
- Shared the existing homepage example links with the server sitemap/noindex policy.
- Added regression tests and a dependency-free synthetic benchmark. All test fixtures are identities only, never actual motorcycle specifications.
- Kept the demo catalog count and photo file checks unchanged. Passing them is not a license or source verification. The 18 real records are unchanged, and source review and image licensing remain release blockers.

## Measurements

Run `node scripts/benchmark-comparison-routing.mjs` to reproduce the algorithm/payload measurements. Local Node 24.24.0, 1,000 synthetic identities, 100,000 deterministic four-bike lookups; one run indexed and planned in 0.75 ms and resolved the lookups in 168 ms. This is an in-process test, not 100,000 HTTP requests and not a 1,000-bike UI test.

The existing 18-bike sanitized catalog JSON is 38,180 bytes (6,770 gzip); extrapolating the mean to 1,000 records gives about 2.12 MB before compression, excluding HTML, JS and images. Actual expanded data size and mobile transfer/render performance will vary. The prototype still sends the full public catalog as React props; route planning alone does not solve that. Next step: compact search results (identity, model, year and essentials), fetch full specs for selected records on demand, paginate/virtualize Browse All, preserve the selection limit and keyboard/mobile behavior, and benchmark a 1,000-record synthetic fixture without shipping it.

## Local verification results

- Baseline: 48 existing tests passed. Final: 54/54 tests passed, including every one of the 4,029 legacy groups, the 1,000 synthetic identities, invalid links and reserved separator. Lint and publication structural validation passed (18 unchanged records). The independent reviewer also reproduced the earlier 53-test pass and audited the route approach and manifests.
- Mounted `/moto-specs` server build: 16 seconds cold; about 5–6 seconds on warm rebuilds; 30 MiB build directory before installing temporary browser tools (not a direct equivalent of an exported site, excludes runtime dependencies/public assets). The production manifest prebuilds zero comparison pages. Mounted static export: 81.8 seconds, 644 MiB `out/`, 4,029 comparison index.html files. Static and server runs happened in the same environment, not instrumented controlled benchmarks; static time overlapped a test-tool installation.
- Preview HTTP: home and direct two/three/four-bike comparisons returned 200; unknown and duplicate groups returned 404; all checked pages noindex; sitemap empty. Current comparison HTML samples were about 59.7–65.8 KB; these are 18-record uncompressed response bodies, not 1,000-record or network performance measurements.
- Chromium at 320 and 1,280 CSS pixels: example selection, canonical link/reload for 2, 3 and 4 bikes, images, no page-width overflow, Metric, remove/clear, no matches and valid search, zero JavaScript page errors. See optional `scripts/smoke-comparison-server.py` (requires separately installed Python Playwright/Chromium). No physical device, screen reader or 1,000-bike UI load test was performed.
- A local build with reserved origin `https://example.invalid` verified the mounted home and three curated links only in the sitemap, correct absolute canonicals, and noindex on an uncurated comparison. This was an offline metadata test, not a deployment or indexing request.

## Review and release boundaries

No merge, DNS changes, paid hosting or deployment. Compare actual static and server builds on the same base path. Always report verification separately from data accuracy and imagery rights. Before a real expansion, choose hosting and cache/rate controls; address payload and Browse All; complete the source and photo gates; check actual accessibility, mobile experience, SEO canonical and statuses. No ranking or traffic promise.
