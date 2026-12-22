# Moto Specs data contract — v1.0.0

Status: v1.0.0 integrated into the development application; factual source auditing remains incomplete.

## Record identity

A record represents one make/model/meaningful trim, optional market scope and inclusive model-year range with the same tracked specifications. Use a randomly generated UUID v4 (Node: crypto.randomUUID()); never reuse or regenerate an assigned ID merely because a name or slug changes. Slugs are unique, lowercase, hyphenated and readable: start year, make, model, optional meaningful trim (include end year when useful); add a regional suffix only to distinguish a necessary regional variant. Reserve the literal separator `-vs-` for comparison URLs; individual record slugs must not contain it. Retain redirects or aliases when public slugs change. Market is a required key with a nullable value: an ISO 3166-1 alpha-2 country code when useful, or null for international/unspecified scope. The catalog is worldwide; market and source details are internal, not public labels. Identical regional variants should not be duplicated. Null trim means base or unspecified; distinguish these in notes and resolve ambiguity before publication. Never group years merely because bikes look similar. Split on relevant specification changes; preserve existing ID for the retained record and assign new IDs to new records, with migration notes for saved comparisons.

## Fields and units

The authoritative field/type list is bike.schema.json; bike.template.json illustrates every required key. Every group and key is required except the optional weight_without_fuel_kg extension for existing v1 records; unknown specification values are null. No empty strings, invented values or unit suffixes in numeric values. False means confirmed absent. Standard equipment only unless notes explicitly specify options.

| Group | Meaning |
| --- | --- |
| Identity | UUID, slug, name, year range, optional internal market, category |
| engine | Architecture, displacement (cc), bore/stroke (mm), compression (numeric X in X:1), induction, cooling and related details |
| performance | Power (kW), torque (Nm), RPM, top speed (km/h) |
| transmission | Gearbox, clutch, ratios, drive, quickshifter |
| chassis | Frame, wheelbase/trail (mm), rake (degrees) |
| suspension | Front/rear systems, wheel travel (mm), adjustments |
| brakes | Front/rear descriptions and standard ABS |
| wheels | Tire designations verbatim, nominal rim diameter (inches, industry convention) |
| dimensions | Standard seat height and adjustment range, clearance and overall dimensions (mm) |
| weight_capacity | Wet, without-fuel and dry weights and payload (kg), fuel (L), battery (kWh) |
| features | Standard electronics and riding modes |
| maintenance | Reported oil, plug and service intervals (km/months); not a substitute for the manual |
| verification | Status, dates, sources, field-level evidence and notes |

Store one normalized value. Display conversions: mechanical hp = kW / 0.7456998716; lb-ft = Nm / 1.3558179483; lb = kg / 0.45359237; in = mm / 25.4; US gal = L / 3.785411784; mph = km/h / 1.609344. Metric horsepower (PS) is distinct: kW = PS * 0.73549875. Preserve reported precision, unit and any readily available measurement context in evidence; round for display only. Do not equate dry, curb, wet or partially fueled weights without comparable definitions. Power-to-weight is derived, never stored; only calculate from positive compatible measurements and label the units.

## Reported weight

Store each supported measurement in kilograms under `weight_capacity`. Preserve the source wording and fuel condition in evidence. Never estimate fuel mass.

| Source measurement | Field | Comparison use |
| --- | --- | --- |
| Wet or curb weight | `wet_weight_kg` | First choice for reported weight |
| Weight without fuel | `weight_without_fuel_kg` | Use when wet or curb weight is unavailable. Mark “without fuel” |
| Dry weight | `dry_weight_kg` | Separate dry-weight row only |

Use the same selected measurement and label for the table, chart and power-to-weight ratio. If only dry weight is known, show it separately and leave reported weight and the ratio unavailable. When multiple measurements exist, check that dry weight ≤ weight without fuel ≤ wet weight for the same variant.

## Display presets

Storage and display are independent. units.json defines canonical units and conversion factors (multiply by the factor to normalize, divide to display). unit-presets.json defines ordered display units by specification group. The default US preset is deliberately mixed: cc, bore/stroke and trail in mm, power in hp and kW, torque in Nm and lb-ft, other chassis dimensions and suspension travel in inches, weight in lb, fuel in US gallons, speed in mph and service distance in miles. The metric preset uses kW, Nm, mm, kg, L, km/h and km, retaining cc and nominal rim inches. Both retain conventional tire notation, degrees, RPM and kWh. Tables may show both power/torque units; charts should use the primary unit consistently. Future per-group overrides may select hp, kW, PS, Nm, lb-ft and other supported units without changing stored records. Never confuse US and Imperial gallons. Round only at display time; use unrounded canonical values for calculations.

## Classification

categories.json is the single source of truth for category IDs and allowed subcategories. The structural schema checks identifier syntax only; dataset validation must check membership and parent-child compatibility. Extend the taxonomy as needed through reviewed changes; do not rename existing IDs without a migration. Enduro, hard_enduro and cross_country are subcategories of off_road; road-legal mixed-use models may fit dual_sport instead, depending on intended use. Choose a primary category based on intended use, not engine size; subcategory may be null if unclear. Do not use 'middleweight' as a use-based subcategory; displacement classes can be derived later if desired.

## Validation and release gate

JSON Schema draft 2020-12 validates individual structure. Enable format validation for UUIDs, dates and URIs. A separate dataset validator must enforce category/subcategory membership against categories.json, unique IDs and slugs, year_start <= year_end, nonoverlapping ranges for the same normalized make/model/trim/market, valid country codes when non-null, unique source IDs, valid evidence pointers and source references, positive physical values where applicable, seat height range ordering, and consistency of peak RPM with the corresponding measurement. For verified records require field-level evidence for identity and each non-null specification, verification date, resolved conflicts and source coverage of the entire year range. Unknown values may remain null; never guess. Only publish verified records. The schema alone does not enforce all these cross-field rules.

## Versioning

schema_version is the contract version, not model year. Document changes, update affected schema, template, taxonomy, unit configuration and documentation together; compatible taxonomy additions need not change the record schema version, and migrate explicitly. The legacy bikes.json is a retired fixture.

## Implemented validator

Run `npm run test:data` and `npm run validate:data -- path/to/records.json [--publish]`. The checker covers the current schema's keyword subset plus dataset rules; it is not a general JSON Schema 2020-12 engine. Source accuracy, source coverage across years, measurement compatibility and unresolved conflicts still require manual review. The legacy flat dataset remains outside this validation workflow.

## Implemented measurement helpers

Use src/lib/units.mjs: toCanonical/fromCanonical and convertUnit for numeric conversion; getDisplayUnits/getDisplayValues for preset or override resolution; formatSpec for locale-aware display; getChartValue for the first configured unit; powerToWeight for canonical kW/kg and getPowerToWeight/formatPowerToWeight for display ratios. Null and nonfinite inputs remain missing; zero is preserved where physically meaningful. Unsupported units/groups throw instead of silently falling back. The caller is responsible for semantic measurement compatibility. Run npm run test:units to exercise conversion and display rules.

## Simplified verification and ID generation

The initial v1.0.0 contract excludes power_basis, torque_basis, power_location, torque_location and wet_weight_definition. Record helpful context in existing evidence notes when available; it is not a publication prerequisite. Verified values still require credible sources, correct identity, units and human review. Never invent measurement details. Generate permanent IDs using `node -p "require('node:crypto').randomUUID()"` once per new record; keep existing IDs and validate uniqueness across the full dataset.

## International catalog policy

Use actual model years regardless of US availability. Prefer a country-neutral record and slug; retain existing known market codes when they help identify the sourced variant. Distinguish regional records only when tracked specifications meaningfully differ, and review overlaps across market codes manually (the current validator enforces overlaps within the same market key, not across all market scopes). Do not assume international and US specifications are interchangeable. Public labels omit market and generic Standard trim; source evidence remains internal. Default display is mixed US units independent of market.
