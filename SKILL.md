---
name: geo-data-atlas
description: Generate a self-contained offline HTML globe from user-provided country-by-entity-by-year stock or annual-flow JSON. Use for cross-market installed-base, active deployment, registrations or shipment comparisons with source tracking, zero/missing distinction and same-year pairing. This public edition does not include or reproduce the original R65 vehicle atlas or research data.
---

# Geo Data Atlas · public edition 1.0.0

Use authorized country-level aggregates to explore service capacity, deployment and annual activity. Read [input schema](references/input-schema.md) and [case guide](references/case-guide.md) before transforming data.

## Implementation Basis and Dependencies

- Node.js >=18.17 and its built-in modules; no npm install, API key, account or runtime network request. Browser needs JavaScript and Canvas. The generator/UI errors preserve some Chinese messages; map UI supports `en` and `zh-CN`. Input text is not machine-translated.
- Public-domain Natural Earth 1:110m geometry is bundled with provenance in THIRD_PARTY_NOTICES.md. It is generalized, omits small territories, and is not a sovereignty/fitment or exact geospatial tool. Supported codes are in assets/world.json (177 features).
- Software ownership remains with its authors. No new software license is selected; see RIGHTS.md before reuse. User/model runtime costs and input-data rights remain the user's responsibility.
- Original R65 HTML, vehicle research, CSV, images and video are excluded for unresolved redistribution rights. `--demo` fails explicitly. Do not retrieve the excluded files or imply 50-vehicle reproduction is available here.

## Inputs

- `--input`: optional UTF-8 schemaVersion 1 JSON, required unless `--sample` is used. Title/asOf, metric units, entities/sources and unique country×entity×year records. All published numeric data needs a declared source. Zero=known zero; null=unknown. CSV/Excel must first be intentionally mapped, with units, snapshot and country rule checked.
- `--sample`: one of service-equipment, charging-network, customer-deployments, annual-shipments. Fictional teaching data, never market evidence.
- `--out`: required writable independent .html path. Existing output is rejected unless `--force` is explicitly given. Never overwrite the input or package assets.
- `--lang`: en (default) or zh-CN, controls UI and bundled sample language, not user data translation. Unsupported language fails.
- Inputs are fully embedded in the output. Remove confidential/customer/credential fields before external sharing. Keep source URLs credential-free.

## Outputs

A single HTML with embedded data, geometry, CSS and JS; no server. Globe rotate/zoom/focus, entity/year/metric selection, zero and unknown details, ranges/dates/source labels, same-record-year paired scatter/table. No paired view for stock-only or annual-only input. Validation failure returns nonzero without creating/replacing output. No collection, estimates, conversions, ROI, causal claims or live updates are supplied.

## Run and inspect

```shell
node scripts/build.mjs --sample service-equipment --lang en --out atlas.html
node scripts/build.mjs --input references/examples/charging-network.json --lang en --out charging.html
node scripts/build.mjs --input your-data.json --lang zh-CN --out your-atlas.html
node --test tests/*.test.mjs
```

Confirm country identity and statistical scope, map to schema, validate, generate, then inspect USA/IND values, CAN zero, JPN missing, USA range/date, year and entity changes, source labels and same-year pair count. Verify keyboard/pointer globe controls and narrow-screen layout before delivery. Recommend operational follow-up only from the supplied evidence, not the visual rank alone. Do not silently install services, fetch research, share or publish user data.
