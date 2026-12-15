# Moto Specs — project handoff

Checkpoint: December 15, 2026
Development branch: core-refinement
Repository: https://github.com/mossymatrix/moto-specs

## Vision

Become the premium worldwide motorcycle specification and comparison resource, with the long-term ambition of ranking first for "motorcycle specs". MotorcycleSpecs.co.za is an established competitor and research reference. Prioritize accuracy, comprehensive coverage, simple search, useful comparisons, accessibility, fast pages and premium design.

## Catalog standards

Start each data pass with the [collection guide](src/data/DATA_COLLECTION.md) and [data dictionary](src/data/DATA_DICTIONARY.md). The guide includes an RC 390 evidence example and the checks for adding or correcting records.

## Completed

- Next.js / React prototype; local development moved outside OneDrive.
- Versioned nested JSON contract, stable UUID v4 identities, country-neutral slugs, extensible categories, source evidence, validation and regression tests.
- Canonical units and mixed US / Metric display presets.
- Rebuilt 18 prototype records in src/data/bikes.verified.json; migrated the UI to that dataset. Legacy bikes.json is retained only as an unused historical fixture.
- Four-bike limit, debounced normalized make/model search, selection order, comparison tables, missing-data handling and charts with known values only.
- Session-state US/Metric selector; source listings removed, market and generic Standard trim hidden.
- International catalog policy: actual model years regardless of US release; market key nullable, internal only; separate regional variants only for material specification differences. Retain internal sources and field-level evidence.
- Replaced the 2024 US KTM 790 Adventure with a 2023 international record (69.9 kW, 88 Nm), new UUID; 18 active records remain.
- Removed dedicated power/torque basis/location and wet-weight-definition fields; optional context belongs in notes.
- README, AGENTS, DATA_DICTIONARY and DATA_COLLECTION aligned with the agreed policy.

## December 15 source review

- 0f267e4 adds 113 previously missing values across Panigale V2 (40), GSX250R ABS (31), RC 390 (19), Multistrada 950 (13), 701 Enduro (5) and 790 Adventure (5). Ninja 400 rear tire corroborated by exact model parts fiche. No identity changes.
- Use KTM Nordic launch power and torque, manual tire markings and Ducati MY21 base-model trail in mm. Use the published weight without fuel when wet or curb weight is unavailable. The 790 Adventure uses 203 kg, RC 390 uses 158 kg and 701 Enduro uses 146 kg. Label these values in comparisons, ratios and charts.
- Reviewed sources across all 18 at varying depth. Field-by-field sign-off remains open. Prioritize remaining secondary evidence, especially the US Tiger 900 GT table, Street Triple S precision, BMW package and speed claims, and the new Panigale figures against a factory archive. Keep unresolved figures unknown.

## Catalog audit follow-up

See the [18-bike audit](src/data/CATALOG_AUDIT.md) for coverage, evidence and unresolved conflicts. Power now covers 16 motorcycles, torque 17 and power-to-weight 14. The chart regression test uses explicit missing data so it remains valid when more ratings become available.

## Last verification

GitHub connector file checkout (direct clone unavailable). npm ci, publication validation (18), 37 tests across three retrieved suites, lint and production build passed. Checked comparison formatting for all records in both presets and weight fallback labels on the three affected bikes. Browser interaction and full repository file inventory unverified.

## Next session — immediate priority

1. Pull core-refinement and run:
   - npm run validate:data -- src/data/bikes.verified.json --publish
   - npm test
   - npm run lint
   - npm run build
2. Follow up on the unresolved entries in the catalog audit. Check every populated field against accessible exact-year/variant sources; resolve conflicting values and remove unsupported ones. Current verification flags are not proof of factual accuracy. Do not expand indiscriminately before review.
3. Refine the comparison table to expose more of the existing nested specifications in sensible groups without crowding the homepage. Discuss design with user first.
4. Improve charts, unit preferences (persistence and optional per-group choices), search, responsive behavior, accessibility and theme contrast.
5. Plan individual motorcycle detail pages and SEO-friendly routes, then expand coverage around useful comparison groups and search demand. Branding, launch and monetization later.

## Important limitations

- Existing source audit is incomplete; some references may be inaccessible or mismatched. Automated structural checks do not prove accuracy. Review the 2023 KTM evidence and other records before public release.
- Some records deliberately contain many nulls; never backfill from the old prototype.
- Validator detects overlapping year ranges within the same market key; cross-market overlap and equivalent variants require manual review.
- Public region/source listings intentionally omitted. No source metadata removal from stored data.
- Preferences are not persisted. Individual bike pages, final visual design and SEO are not implemented.
- No approval to merge or deploy. Keep master unchanged.
- Review installed Next.js guidance and run local tests when making application changes.

## Resume prompt

"Continue Moto Specs from PROJECT_STATUS.md on core-refinement. Review and improve the 18 existing motorcycle records under our international catalog policy, then discuss the next comparison UI improvements."
