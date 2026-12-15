# Adding or updating motorcycle specifications

Use this guide for new records and individual corrections. The [data dictionary](DATA_DICTIONARY.md) defines the fields and units. Keep drafts separate from [the active catalog](bikes.verified.json).

## 1. Confirm the motorcycle

- Check existing records for the same make, model, trim and overlapping years across all markets. Preserve the UUID when correcting an existing record.
- Use the actual model year anywhere in the world. Start with one year and extend the range only when sources confirm equivalent specifications for every year.
- Check equipment that changes the figures, such as ABS, transmission, suspension packages and wheel options. Keep regional variants separate when specifications materially differ. Use `market: null` for international or unspecified scope.
- For a new motorcycle, copy [bike.template.json](bike.template.json), generate a permanent ID with `node -p "require('node:crypto').randomUUID()"`, and assign a unique country-neutral slug. Select a valid category and subcategory from [categories.json](categories.json).

## 2. Choose sources for each field

1. Start with the manufacturer's exact-year specification sheet, brochure, manual or launch release. Check that the page still describes the intended generation.
2. Use international sources for shared specifications when the variant matches. A US sales date does not determine the model year.
3. If primary documentation is incomplete, use a credible year-specific technical publication and record its provenance. Use MotorcycleSpecs.co.za only as a cross-check. Never copy descriptions wholesale or backfill from the retired `bikes.json`.

When sources disagree, compare trim, market, units, measurement conditions and rounding. Prefer the figure that directly describes the record. Document conflicting figures and the reason for the choice. If the conflict remains unresolved, leave that field null and explain why in `verification.notes`.

## 3. Enter the value and its evidence together

- Store canonical values once. Use [units.json](units.json) for conversions and round only for display. Prefer explicit manufacturer kW. Distinguish hp from PS, US from Imperial gallons, and claimed output from measured rear-wheel results.
- Use `null` for unknowns and `false` only for confirmed absence. Record standard equipment for the selected trim.
- Add each source to `verification.sources` with a local ID, kind, title, access date and URL or document locator. Include the page, section or trim column when it helps locate the figure.
- Add evidence for make, model, year bounds, category, populated trim, market and subcategory, and every populated specification, including false values. Use JSON Pointer paths and preserve original values, units and relevant conditions. Explain editorial classifications in notes.
- On correction, update the evidence alongside the field. Remove evidence for a field returned to null. Keep source and market details internal.

### Example — weight reported without fuel

KTM lists the 2023 RC 390 at 158 kg without fuel. Enter `158` in `weight_capacity.weight_without_fuel_kg` and leave the wet and dry fields null unless separately supported. The [weight rules](DATA_DICTIONARY.md#reported-weight) cover display and calculations.

This evidence entry uses the RC 390 record's local source ID for KTM's technical sheet.

```json
{
  "field": "/weight_capacity/weight_without_fuel_kg",
  "source_ids": ["s2"],
  "original_value": 158,
  "original_unit": "kg",
  "notes": "KTM lists this weight without fuel."
}
```

## 4. Review and validate

1. Validate a draft array with `npm run validate:data -- path/to/drafts.json`.
2. Compare each populated field against its cited source. Check conversions, year coverage, equipment and conflicts. Set `verification.status` to `verified` and update `verified_on` after review. The verification date must cover the latest source access date.
3. Add the reviewed record to the active array or update it in place. Run the following from the repository root.

```bash
npm run validate:data -- src/data/bikes.verified.json --publish
npm test
npm run lint
npm run build
```

Check the affected comparisons in both unit presets. Confirm labels, missing values and chart inclusion. Publication validation checks structure and evidence coverage. It cannot establish source accuracy or detect every cross-market duplicate.
