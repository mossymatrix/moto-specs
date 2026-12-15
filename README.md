# Moto Specs

A search-first motorcycle specification comparison application. The goal is to make reliable technical information easy to find, understand and compare across manufacturers, model years and trims.

## Current features

- Search by make, model or year, with normalized matching and a 300 ms debounce.
- Compare up to four motorcycles in a side-by-side specification table.
- View horsepower, torque and displacement charts for multiple selections.
- Retain selected motorcycles when changing or clearing the search.

The application is an early prototype using 18 replacement v1 records in src/data/bikes.verified.json. The filename and verification flags do not establish factual accuracy; independent source review is incomplete. Missing specifications remain null. The original flat bikes.json is retired from the UI and retained as a historical fixture.

## Technology

Next.js 16 (App Router), React 19, JavaScript, Tailwind CSS 4, Recharts, ESLint and local JSON data. Use the dependency versions in package.json and package-lock.json.

## Local development

Install a compatible Node.js LTS release and npm. From the repository root:

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Stop the server with Ctrl+C.

```bash
npm run lint
npm run build
npm audit
```

Use npm run start to serve a successful production build. On Windows, consider keeping the checkout outside synced OneDrive folders to avoid dependency file locks.

## Project structure

```text
src/
  app/          App Router pages, layout and global styles
  components/   Search, selection, comparison table and charts
  data/         Replacement motorcycle records and schema
  lib/          Search and measurement utilities
AGENTS.md       Development instructions for AI coding agents
```

## Product principles

Accuracy first; simple search-driven interactions; neutral comparisons rather than universal winners; accessible, responsive interfaces; maintainable code and scalable data.

See [Endurance](ENDURANCE.md) for the homepage example, four-bike comparison flow, accessible highlights, expanded specifications, photo standards and static export.

## Adding or correcting specifications

Follow the [collection guide](src/data/DATA_COLLECTION.md) for identity checks, source selection, field evidence and validation. The [weight rules](src/data/DATA_DICTIONARY.md#reported-weight) explain how the comparison uses a published weight without fuel when wet or curb weight is unavailable.

## Data policy

Treat the legacy records as unverified fixtures. The replacement data uses the v1 contract, with explicit units, model-year and trim identity, optional internal market information, missing-value handling and source provenance. Prefer manufacturer documentation and clearly distinguish claimed and measured specifications. Never invent missing values or silently equate unknown values with zero.

## Data contract v1.0.0

The initial schema is available in [bike.schema.json](src/data/bike.schema.json), with a [synthetic template](src/data/bike.template.json), [category taxonomy](src/data/categories.json), [data dictionary](src/data/DATA_DICTIONARY.md) and [collection guide](src/data/DATA_COLLECTION.md). The application consumes bikes.verified.json directly. Dataset validation, unit utilities and presentation regression tests are implemented. Source auditing remains incomplete.

## Categories and display units

[categories.json](src/data/categories.json) is the extensible source of truth for motorcycle classifications, including off-road enduro, hard enduro and cross-country. Structural schema validation and category membership validation are separate.

Records store canonical units. [units.json](src/data/units.json) defines conversions and [unit-presets.json](src/data/unit-presets.json) defines the planned default mixed US display (cc, mm for engine dimensions and trail, hp/kW, Nm/lb-ft, inches for other dimensions, pounds, US gallons and mph) and metric display. Future individual preferences can override display groups without duplicating data. The comparison UI and search cards use these configurations; the US/Metric selector is session state only.

## Development roadmap

1. Review the versioned data contract, implement validation and collect verified sample records.
2. Migrate the data and stabilize missing data, search, accessibility, responsive layout and theme contrast.
3. Improve comparisons, chart presentation and unit handling.
4. Expand verified data and add individual motorcycle pages.
5. Establish branding, SEO, testing and deployment for a public beta.

## Workflow

Keep master stable. Use core-refinement for the current stabilization work and focused branches for subsequent changes. Review changes and run lint and build checks before merging. Review audit findings rather than applying forced dependency updates blindly. See AGENTS.md for coding guidance.

## Data validation

Run `npm run test:data` for synthetic regression tests. Run `npm run validate:data -- path/to/records.json` for a JSON array of v1 records, or add `--publish` to require verified, nonempty data. Both return a nonzero exit code on failure. The legacy bikes.json is not a v1 dataset. The dependency-free checker implements the current schema's keywords, not the full JSON Schema standard. Passing checks does not prove source accuracy; human review remains required.

## Measurement utilities

`src/lib/units.mjs` implements bidirectional conversions, mixed US and metric presets, per-group overrides, formatted specifications, chart values and derived power-to-weight ratios. Run `npm run test:units` for conversion tests or `npm test` for all data and unit tests. Use a current Node.js LTS release supporting JSON import attributes. The comparison interface consumes these helpers via src/lib/bike-display.mjs. Missing numeric values format as N/A and display as a dash in tables; preserve unrounded canonical numbers for comparisons and calculate power-to-weight only after confirming comparable source definitions.

## Record identity and verification

Generate each new record's permanent UUID v4 with `node -p "require('node:crypto').randomUUID()"`; retain it when editing the record. Slugs remain separate and unique. The initial schema omits dedicated power/torque basis, power/torque location and wet-weight definition fields. Helpful measurement context belongs in source evidence notes, not mandatory metadata. Source evidence and factual review remain required for publication.

## Migration checks

Run `npm run validate:data -- src/data/bikes.verified.json --publish`, `npm test`, `npm run lint` and `npm run build`. The publication validator is a structural gate, not factual verification. The UI excludes unknown chart measurements, displays a dash for unavailable table values, retains internal source references, and retains up to four selections in selection order. Do not use the legacy bikes.json as a fallback.

## International catalog policy

Moto Specs covers motorcycles worldwide, with mixed US display units by default. Use the actual model year, not the first US release year. Market is a required JSON key with an optional value (null for international or unspecified scope); retain country codes when useful for source accuracy. Do not create regional duplicates unless meaningful specifications differ. Prefer country-neutral slugs, adding a distinguishing suffix only when needed. Public labels show model year and meaningful trim, not country or generic Standard trim. Source evidence remains internal, not listed in comparisons. The 2023 international KTM 790 Adventure replaces the 2024 US development record.

## Photography

Allow proportional resizing, light cropping of excess margins for consistent framing, and format conversion. Preserve the original files and keep the entire motorcycle visible. Do not alter the bike, colors, shadows or background. See [photography standards](ENDURANCE.md#photography).

The portfolio release is waiting for real licensed photos of every motorcycle. See [photo sourcing](PHOTO_SOURCING.md) for leads and [Endurance](ENDURANCE.md) for the release checklist. Run `node scripts/check-photos.mjs` to see missing files or approvals.
