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

## Endurance implementation

See [Endurance](ENDURANCE.md). The example homepage, one to four bikes, charts, unit switching, grouped specs and comparable highlights are implemented. The private design preview can use labeled illustrative artwork. The default build uses silhouettes pending licensed photos.

Next, finish the field review above, secure exact-model photo permissions, check actual mobile devices and review the private preview before a public launch.

## Important limitations

- Existing source audit is incomplete; some references may be inaccessible or mismatched. Automated structural checks do not prove accuracy. Review the 2023 KTM evidence and other records before public release.
- Some records deliberately contain many nulls; never backfill from the old prototype.
- Validator detects overlapping year ranges within the same market key; cross-market overlap and equivalent variants require manual review.
- Public region/source listings intentionally omitted. No source metadata removal from stored data.
- Preferences are not persisted. Individual bike pages and full SEO are not implemented.
- Keep master unchanged. Private preview only until public launch is approved.
- Review installed Next.js guidance and run local tests when making application changes.

## Resume prompt

"Continue Moto Specs from PROJECT_STATUS.md on core-refinement. Review and improve the 18 existing motorcycle records under our international catalog policy, then review licensed photo coverage and mobile usability."
