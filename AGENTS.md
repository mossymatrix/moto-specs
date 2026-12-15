<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Moto Specs project instructions

## Scope and product decisions

- Build a reliable motorcycle specification comparison website using the existing Next.js App Router, React, JavaScript, Tailwind CSS and Recharts stack.
- Keep the search-first homepage with a dismissible example as described in ENDURANCE.md. Retain selections across searches.
- Limit active comparisons to four motorcycles. Do not add filters or change the limit without approval.
- Show charts above key specs for two or more bikes. Show key specs and expandable details for one or more. Follow ENDURANCE.md for highlights and images.
- Prioritize accuracy, accessibility, responsiveness, simplicity and neutral comparisons. A lower or higher specification is not universally better.

## Implementation

- Preserve the existing src/app, src/components, src/data and src/lib organization. Prefer small, focused components and reusable pure helpers.
- Keep state updater functions pure; avoid unnecessary effects and renders. Maintain the existing debounced, normalized make/model search unless a change is agreed.
- Use clear accessible labels, keyboard operability, visible focus states, sufficient contrast and semantic table markup. Keep horizontal table scrolling contained on narrow screens; ensure chart labels are legible.
- Handle empty results, missing fields, invalid numbers, ties and selection limits explicitly. Do not show NaN, Infinity, misleading zeroes or winner highlights for a single bike.
- Keep changes scoped; avoid unrelated refactors, new dependencies or framework upgrades without a justified need and user approval. Follow the generated Next.js instructions above.
- Do not introduce secrets, credentials, or generated dependency/build directories into Git.

## Motorcycle data

Follow [the collection guide](src/data/DATA_COLLECTION.md) for every addition and correction. Apply the [reported weight rules](src/data/DATA_DICTIONARY.md#reported-weight) consistently across the table, charts and ratios. Preserve a published weight without fuel in `weight_capacity.weight_without_fuel_kg` and label its use. Check the source and update evidence whenever a value changes.

- Legacy bikes.json records are retired unverified prototype fixtures. The active development dataset is bikes.verified.json; its source audit is incomplete. Do not fall back to legacy values. Do not publish them as authoritative or silently fill missing values.
- Before expanding data, agree on the schema, stable identity, model years, meaningful trims, optional market, units, source provenance and validation rules.
- Prefer manufacturer specifications and official manuals; distinguish manufacturer claims from measured results. Record sources and uncertainty. Never fabricate specifications.
- Treat missing numeric values as unknown (use null in the v1 schema); exclude unknown or invalid values from calculations, extrema and charts. Only calculate power-to-weight using valid positive weight and compatible units.

## Workflow and verification

- Keep master stable; work on core-refinement for current stabilization. Use focused branches and descriptive commits for later work. Do not merge or deploy without user approval.
- Inspect relevant files and installed framework documentation before implementation. Use the lockfile and npm ci for reproducible installs.
- Run npm run lint and npm run build when available; review npm audit findings for dependency changes. Avoid npm audit fix --force without explicit review.
- Test initial page, search/no results, selection/removal, four-bike limit, missing specifications, one-bike and multi-bike states, mobile layouts and keyboard navigation as relevant.
- Report actual checks performed, failures, untested behavior and assumptions. Do not claim tests passed when they were not run.
- Keep README.md and these project instructions aligned with agreed product decisions. Preserve generated Next.js instruction blocks.

## Data contract and display units

- Review src/data/bike.schema.json, bike.template.json, categories.json, units.json, unit-presets.json, DATA_DICTIONARY.md and DATA_COLLECTION.md before modifying motorcycle data. The initial v1.0.0 contract is integrated into the development UI; do not publish drafts or import the synthetic template.
- Assign permanent UUID v4 IDs using Node's crypto.randomUUID() and separate unique slugs. Never regenerate an existing record's ID. Validate dataset uniqueness, model-year ranges, sources and category membership in addition to structural JSON Schema validation.
- categories.json is the single source of truth; do not duplicate category enums in the structural schema. Add reviewed categories/subcategories as needed, preserve stable IDs and validate parent-child membership. Enduro and hard enduro belong under off_road by default; classify road-legal dual-purpose models by intended use.
- Store canonical units once and retain source units in evidence. Use units.json and unit-presets.json for display conversions. Default to mixed US display: cc, engine dimensions and trail in mm, hp/kW, Nm/lb-ft, other dimensions/travel in inches, lb, US gal, mph and service miles. Support metric as a separate preset; future per-group overrides must not mutate records. Keep tire notation and nominal rim inches conventional. Use a single primary unit per chart and label it; calculations use unrounded canonical values. Distinguish US gallons from Imperial gallons and hp from PS.
- Preserve the Next.js-generated blocks above. Update documentation with configuration changes. The project-specific validator and initial UI migration are implemented.

## Data validation commands

Run `npm run test:data` when data rules change. Validate v1 JSON arrays with `npm run validate:data -- path/to/records.json`; add `--publish` for publication checks. Never treat a passing result as proof of source accuracy. Keep regression tests aligned with schema changes; the dependency-free checker supports the current schema keyword subset only. Do not validate the legacy flat bikes.json as if it were v1 or publish synthetic fixtures.

## Measurement utility

Use src/lib/units.mjs for conversion, formatting and chart values; do not repeat conversion constants in UI components. Run `npm run test:units` after changes to measurement configuration or helpers, and `npm test` for all regression tests. Keep display group mapping aligned with unit-presets.json. Use unrounded values for numerical comparisons and the primary configured unit for charts. Missing/nonfinite numbers must not become zero. Power-to-weight requires positive inputs and caller-reviewed compatible measurements; consult evidence notes when relevant. The UI uses the unit helpers via src/lib/bike-display.mjs. US/Metric preferences are session state; persistence and per-group controls are pending.

Do not reintroduce the removed power_basis, torque_basis, power_location, torque_location or wet_weight_definition fields without approval. Measurement context may be recorded in evidence notes when readily available; missing context is not a verification failure. Preserve source evidence and human review requirements.

Keep source references and market metadata internal; do not list them in the comparison interface. Never imply that incomplete source review is complete. Use npm test to exercise nested presentation, missing values and unit conversion; validate the active dataset separately. Never imply that passing structural validation proves factual accuracy.

## International catalog and product vision

Moto Specs aims to become the premium worldwide motorcycle specification and comparison resource, with a long-term goal of ranking for 'motorcycle specs'. Cover international production motorcycles regardless of US availability. Use the actual model year, prefer credible year-specific manufacturer documentation, and use MotorcycleSpecs.co.za as a competitor and cross-reference, not as an authority or a bulk-copy source. Market is a required key whose value may be null; keep known market distinctions internally when useful and create regional variants only for meaningful specification differences. Do not silently mix incompatible variants. Use country-neutral slugs by default. Hide market and generic Standard trim in public labels; retain meaningful trims. Do not display per-record source listings. Default to mixed US measurement units. See PROJECT_STATUS.md for the current handoff.

## Photography and release

Only real, licensed photos of the exact year and trim. Follow ENDURANCE.md and PHOTO_SOURCING.md. Keep the site owner-only until all 18 are approved. Run node scripts/check-photos.mjs before a public build. Never use MOTO_PRIVATE_REVIEW for public deployment.

Allow proportional resizing, light cropping of excess margins for consistent framing, and format conversion. Preserve the original files and keep the entire motorcycle visible. Do not alter the bike, colors, shadows or background. Apply [the photography standard](ENDURANCE.md#photography) to private and public builds.

Keep All Specs below the key specs and open the additional sections underneath.
