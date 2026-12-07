# Moto Specs — project handoff

Checkpoint: December 6, 2026
Development branch: core-refinement
Repository: https://github.com/mossymatrix/moto-specs

## Vision

Become the premium worldwide motorcycle specification and comparison resource, with the long-term ambition of ranking first for "motorcycle specs". MotorcycleSpecs.co.za is an established competitor and research reference. Prioritize accuracy, comprehensive coverage, simple search, useful comparisons, accessibility, fast pages and premium design.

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

## Last verification

User reported everything looks good after the latest functional changes. Earlier user-reported local tests and publication validation passed. The latest documentation-only updates do not change runtime behavior. Exact latest individual test output was not supplied; rerun when resuming.

## Next session — immediate priority

1. Pull core-refinement and run:
   - npm run validate:data -- src/data/bikes.verified.json --publish
   - npm test
   - npm run lint
   - npm run build
2. Review the existing 18 records using the broader international-source policy. Improve sparse coverage (especially Panigale V2, RC 390 and GSX250R). Check every populated field against accessible exact-year/variant sources; resolve conflicting values and remove unsupported ones. Current verification flags are not proof of factual accuracy. Do not expand indiscriminately before review.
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
