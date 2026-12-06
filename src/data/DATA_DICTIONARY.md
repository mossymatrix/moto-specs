# Moto Specs data contract — v1.0.0

Status: initial version for review; do not migrate the prototype until approved.

## Record identity

A record represents one make/model/trim, market and inclusive model-year range with the same tracked specifications. Use a randomly generated UUID v4 (Node: crypto.randomUUID()); never reuse or regenerate an assigned ID merely because a name or slug changes. Slugs are unique, lowercase, hyphenated and readable: start year, make, model, optional trim, market (include end year when useful). Retain redirects or aliases when public slugs change. Market is an ISO 3166-1 alpha-2 country code. Null trim means base or unspecified; distinguish these in notes and resolve ambiguity before publication. Never group years merely because bikes look similar. Split on relevant specification changes; preserve existing ID for the retained record and assign new IDs to new records, with migration notes for saved comparisons.

## Fields and units

The authoritative field/type list is bike.schema.json; bike.template.json illustrates every required key. Every group and key is required; unknown specification values are null. No empty strings, invented values or unit suffixes in numeric values. False means confirmed absent. Standard equipment only unless notes explicitly specify options.

| Group | Meaning |
| --- | --- |
| Identity | UUID, slug, name, year range, market, category |
| engine | Architecture, displacement (cc), bore/stroke (mm), compression (numeric X in X:1), induction, cooling and related details |
| performance | Power (kW), torque (Nm), RPM, top speed (km/h), claim/test basis and measurement location |
| transmission | Gearbox, clutch, ratios, drive, quickshifter |
| chassis | Frame, wheelbase/trail (mm), rake (degrees) |
| suspension | Front/rear systems, wheel travel (mm), adjustments |
| brakes | Front/rear descriptions and standard ABS |
| wheels | Tire designations verbatim, nominal rim diameter (inches, industry convention) |
| dimensions | Standard seat height and adjustment range, clearance and overall dimensions (mm) |
| weight_capacity | Dry/wet weights and payload (kg), wet-weight definition, fuel (L), battery (kWh) |
| features | Standard electronics and riding modes |
| maintenance | Reported oil, plug and service intervals (km/months); not a substitute for the manual |
| verification | Status, dates, sources, field-level evidence and notes |

Store one normalized value. Display conversions: mechanical hp = kW / 0.7456998716; lb-ft = Nm / 1.3558179483; lb = kg / 0.45359237; in = mm / 25.4; US gal = L / 3.785411784; mph = km/h / 1.609344. Metric horsepower (PS) is distinct: kW = PS * 0.73549875. Preserve reported precision, unit and basis in evidence; round for display only. Do not equate dry, curb, wet or partially fueled weights without comparable definitions. Power-to-weight is derived, never stored; only calculate from positive compatible measurements and label the units and basis.

## Classification

Use categories.json and the matching schema enums. Choose a primary category based on intended use, not engine size; subcategory may be null if unclear. This is an initial taxonomy, subject to review before bulk collection. Keep schema and taxonomy synchronized. Do not use 'middleweight' as a use-based subcategory; displacement classes can be derived later if desired.

## Validation and release gate

JSON Schema draft 2020-12 validates individual structure. Enable format validation for UUIDs, dates and URIs. A separate dataset validator must enforce unique IDs and slugs, year_start <= year_end, nonoverlapping ranges for the same normalized make/model/trim/market, valid country codes, unique source IDs, valid evidence pointers and source references, positive physical values where applicable, seat height range ordering, and consistency of reported measurement basis. For verified records require field-level evidence for identity and each non-null specification, verification date, resolved conflicts and source coverage of the entire year range. Unknown values may remain null; never guess. Only publish verified records. The schema alone does not enforce all these cross-field rules.

## Versioning

schema_version is the contract version, not model year. Document changes, update schema/template/taxonomy together, and migrate explicitly. Keep the existing bikes.json untouched until a tested migration replaces the legacy flat structure.
