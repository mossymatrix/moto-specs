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

See [Endurance](ENDURANCE.md). The example homepage, one to four bikes, charts, unit switching, grouped specs and comparable highlights are implemented. All 18 candidate images are available for private review. The December 15 delivery set uses 15 WebP files and three unchanged JPEGs. Eight images have light margin trims. The original archive remains intact. See ENDURANCE.md for regeneration instructions. Allow proportional resizing, light cropping of excess margins for consistent framing, and format conversion. Preserve the original files and keep the entire motorcycle visible. Do not alter the bike, colors, shadows or background. Only real, licensed photographs are eligible for public release. The public launch is on hold until all 18 have been matched, licensed, processed and credited. Keep master unchanged. See [photo sourcing](PHOTO_SOURCING.md) for model-level leads. No outreach sent.

## Release review, December 15

- Compared 447 numeric entries and four sets of transmission ratios against the recorded original measurements. Publication validation covers 18 records. Automated agreement does not establish that the original claim is correct.
- Added 44 factory corroborations across Street Triple S and Tiger 900 GT without changing user-facing values. Rechecked BMW USA package language and the 125 mph secondary source. Rechecked Multistrada MY21 brochure dimensions and engine figures via the indexed brochure. Keep the later Panigale 890, Bayliss and Final Edition distinct from the 955 base. Exact-year manufacturer verification of all remaining secondary claims is still pending.
- 44 tests, lint, production build and private export passed. Automated axe checks on the private build at 320, 390 and 1210 CSS pixels found no violations in tested states. Run again with photographs and physical devices before launch. Full screen reader and device testing remains open.
- Internal evidence is excluded from browser data. Do not publish the private build. See [Endurance](ENDURANCE.md) for the public static build requirements.

## Resume prompt

Continue Moto Specs on core-refinement. Work through PHOTO_SOURCING.md and the outstanding evidence review. Do not publish until all 18 photographs are cleared.
