# Input contract · schemaVersion 1

UTF-8 JSON object. Unknown fields fail. All quantities are finite nonnegative numbers up to Number.MAX_SAFE_INTEGER. Duplicate country/entity/year combinations fail. Country coverage: assets/world.json. Unsupported codes fail rather than silently dropping rows. No automatic ISO alias mapping.

|Field|Required and meaning|
|---|---|
|schemaVersion|Required integer 1|
|title / subtitle|Required nonempty title, optional subtitle (max 2,000 chars each)|
|asOf|Required valid YYYY-MM-DD data compilation date|
|sample|Optional boolean; true visibly marks synthetic data|
|stock|Required object: nonempty label and unit; stock may be all null for an annual-only input|
|flow|Optional annual quantity definition: label and unit; required when record flow exists|
|entities|Nonempty [{id,name,color?}]; unique IDs; optional #RRGGBB color|
|sources|Nonempty [{id,label,url?}]; unique IDs; credential-free http(s) URLs only|
|records|Nonempty records as below|

Record: country (supported three-letter code), entity (declared ID), year (integer 1000–9999), stock (required number or null), flow (optional number/null), stockRange (optional [low,high] containing stock), stockDate (optional real YYYY-MM-DD matching record year, requires numeric stock), sourceIds (required unique declared IDs; at least one when either metric is numeric), note (optional nonempty text). IDs match `[A-Za-z0-9][A-Za-z0-9_-]{0,63}`. True zero is 0; missing is null. Intervals describe supplied assumptions and are not automatically statistical confidence intervals.

Use [synthetic input](examples/service-equipment.json). Before converting CSV/Excel, define country attribution (deployed, registered, shipped-to), snapshot, calendar period, unit, entity and deduplication. Same-year pairing checks the record year, not comparability of independently defined metrics or snapshots. `stock + flow` does not determine next-year stock: retirements, churn and transfers may matter.

HTML embeds all input strings and values. Share only authorized aggregates. Source labels can be local text; optional links are opened only when clicked. The generator escapes JSON and uses textContent for text. It does not scrape source URLs, estimate unknowns, validate factual truth or publish the result.
