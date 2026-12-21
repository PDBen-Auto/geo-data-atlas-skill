# Geo Data Atlas

<!-- atlas-repro-20261209:start -->

Optional seven-day reproduction feedback: after generating the bundled synthetic sample, open an Issue titled `[atlas-repro-20261209]` and state your guide language, OS and Node version, entry source (Profile, directory or repository), whether zero remains zero and missing remains unknown, whether the same-year comparison agrees with the sample, and any blocking step. Share only a short redacted excerpt; never submit customer data, private sources, tokens or local paths. Read the sample instructions below first. Participation is voluntary; no Stars or installations are requested as proof. UI languages remain English and Chinese. The feedback window ends seven days after the verified public launch; reports may be submitted later as ordinary support.

[Issues](https://github.com/PDBen-Auto/geo-data-atlas-skill/issues/new?title=%5Batlas-repro-20261209%5D)

<!-- atlas-repro-20261209:end -->


[English](README.md) · [简体中文](docs/i18n/README.zh-CN.md) · [日本語](docs/i18n/README.ja.md) · [한국어](docs/i18n/README.ko.md) · [Deutsch](docs/i18n/README.de.md) · [Français](docs/i18n/README.fr.md) · [Español](docs/i18n/README.es.md) · [Português](docs/i18n/README.pt.md)

**Compare country-level installed bases and annual activity in one offline HTML globe.**

For service, channel, deployment and market-research teams with authorized country-level aggregates. Turn country × entity × year JSON into a portable globe, source-linked details and a same-year comparison.

[Open the English case and interactive result](https://pdben-auto.github.io/geo-data-atlas-skill/en/index.html) · [Chinese case](https://pdben-auto.github.io/geo-data-atlas-skill/zh-CN/index.html)

`geo-data-atlas` · `1.0.0-public`

## Why use this

Keep installed-base workload and annual installations separate while exploring them in the same selection. USA 2025 has fictional stock 13,200 and annual installations 1,580; India has 1,910 and 1,220. These are teaching numbers, not market opportunities.

- Share one self-contained HTML: no server, API key, map tiles or npm install at runtime.
- Treat known zero and missing as different: Canada is 0/unknown; Japan is unknown/unknown. Inspect ranges, dates and source labels.
- Compare only paired rows of the same entity and year. Five of eight compressor2025 country records enter the paired plot; missing rows are counted explicitly.

## Same-task comparison

Compared task: the same fictional input manually joined in a spreadsheet and shown in two static bar charts. The atlas synchronizes entity/year/metric and country focus. A spreadsheet is preferable for formulas or bulk editing; GIS for precision geometry. No measured time, cost or accuracy advantage is claimed.

## Install and run

Use the repository as a complete Skill folder only when you have the necessary rights. Clone to a separate location, then copy the complete folder into your Agent skill directory (for Codex, typically ~/.codex/skills/geo-data-atlas). Avoid overwriting an existing skill. A fresh Agent session may be needed; copying files does not prove discovery or runtime compatibility.

```shell
git clone https://github.com/PDBen-Auto/geo-data-atlas-skill.git
cd geo-data-atlas-skill
node scripts/build.mjs --sample service-equipment --lang en --out atlas.html
node scripts/build.mjs --input references/examples/charging-network.json --lang en --out charging.html
node --test tests/*.test.mjs
```

## Dependencies

Node.js >=18.17; built-in modules only. JavaScript/Canvas browser. No npm install, account or API required by the generator. Agent/model fees are your own; the generator itself invokes no model. UI is English or Simplified Chinese; eight guides do not imply eight UI languages. CLI validation errors may contain Chinese. Input text is preserved.

## Inputs

UTF-8 schemaVersion1 JSON: title/asOf, metric labels and units, entities, declared sources and unique country/entity/year records. stock is numeric or null; annual flow is optional. 0 means confirmed zero; null means unknown. Numeric values need sourceIds. CSV/Excel must first be mapped deliberately to this contract.

[JSON schema](references/input-schema.md) · [Synthetic input](references/examples/service-equipment.json)

## Outputs

One HTML embeds all supplied data, geometry and code; sharing it shares those inputs. Check confidentiality before distribution. Invalid input fails before output write. Existing output is refused unless --force; never overwrite input/assets. Geography coverage is limited to 177 Natural Earth features.

## Use and verify

Example Agent request: “Use $geo-data-atlas to turn my authorized country-level installed-base and annual-installation JSON into an offline atlas; retain zero, missing values and sources.” Inspect two countries, one year/entity change, zero, missing, interval, source and same-year pairs before delivery.

Case result: five paired countries out of eight; USA13,200/1,580 and IND1,910/1,220, CAN0/unknown, JPNunknown/unknown. No causal or commercial conclusion. Annual-only sample opens the annual map.

[Reproducible case and same-task comparison](references/case-guide.md)

## Capability changes and limits

Public edition 1.0.0-public does not bundle the original R65 vehicle HTML, research CSV, embedded images/data or video. --demo fails explicitly; --sample generates fictional cases, not R65 reproduction. It does not research markets, estimate unknowns, infer growth/ROI or prove real use.

## Rights and attribution

No new software license has been selected. Public visibility is not a reuse or redistribution grant. Read RIGHTS.md and obtain required permission. Natural Earth geometry has its own public-domain terms. Retained attribution: PDBen-Auto. Examples are newly authored synthetic teaching data.

[RIGHTS.md](RIGHTS.md) · [Natural Earth provenance](THIRD_PARTY_NOTICES.md)

[Skill entry](SKILL.md) · [Issues: report a redacted input and exact failing step](https://github.com/PDBen-Auto/geo-data-atlas-skill/issues)

[Product claim evidence](references/product-evidence.md)


## Product fit

**Target users**  Research teams comparing country-level data with provenance.

**Why choose this workflow**  Choose this when zero, missing and same-year comparisons must remain distinct in an offline map.

**Inputs**  Authorized country-level JSON with source, year and unit fields. Outputs an offline HTML atlas, validation report and bilingual interface.

**Case**  [Open the verified public case](https://pdben-auto.github.io/geo-data-atlas-skill/en/index.html)

**Boundaries**  Public examples are synthetic. Original R65 assets and third-party data are excluded unless redistribution rights are confirmed.
