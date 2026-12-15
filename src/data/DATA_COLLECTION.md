# Motorcycle data collection

1. Identify the actual model year and meaningful trim. Include motorcycles worldwide regardless of US availability. Record market internally only when useful to identify the specification set. Prefer manufacturer specifications, official brochures and manuals for that identity.
2. Create a draft from bike.template.json, generating a new UUID with `node -p "require('node:crypto').randomUUID()"` and a unique country-neutral slug; check existing records first. Default market to null, and create regional variants only for meaningful differences.
3. Record sources with local IDs (s1, s2...), title, URL or document/page locator, and access date. A URL alone is not proof of model identity.
4. Enter only supported specifications. Normalize units using DATA_DICTIONARY.md; preserve original reported value/unit and measurement conditions in evidence. Evidence field paths use JSON Pointer, e.g. /performance/power_kw, with source_ids referencing the sources list. For complex fields use notes to preserve context. Record evidence for identity and each populated specification.
5. Resolve conflicting sources by market, trim, year and measurement method; document unresolved conflicts and leave affected values null. Do not mix manufacturer crankshaft output with dyno rear-wheel output as if equivalent. Independent tests are useful if clearly identified.
6. Verify every grouped model year. Use single-year records if equivalence is uncertain. Review source coverage and validation before setting verified status and date.
7. Run structural and dataset checks before publishing. Keep draft records separate from public data. Do not scrape or reproduce copyrighted descriptions verbatim beyond necessary factual specs; respect source terms.

The existing 18 bikes.json records are unverified fixtures. Do not promote them automatically. The template is synthetic and must never appear in search results. Automated validation is implemented; the application now consumes bikes.verified.json, not the legacy fixture.

Validate draft arrays with `npm run validate:data -- path/to/records.json`; add `--publish` before approving publication. Run `npm run test:data` after validator or schema changes. Passing checks do not establish factual accuracy or replace manual source review.

Do not require separate measurement-method metadata. Preserve useful reported conditions in evidence notes when available, without inventing missing information. Keep assigned UUIDs unchanged on subsequent edits.

Use MotorcycleSpecs.co.za as a competitor and secondary cross-check, not as a sole authority or bulk-copy source. Preserve internal source evidence; do not display source listings or market labels in the public comparison UI. Generic Standard trim is hidden. Verify that source values match the year and variant even when using international sources. Prefer a manufacturer's explicit canonical kW figure over ambiguous hp/PS conversions. Passing automated checks does not establish factual accuracy.

Use reported wet or curb weight first. When unavailable, use the published weight without fuel (weight_capacity.weight_without_fuel_kg) in the table, weight chart and power-to-weight calculation. Label this basis “without fuel”. Keep dry weight separate and never estimate fuel mass.
