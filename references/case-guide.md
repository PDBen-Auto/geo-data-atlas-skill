# Reproducible synthetic workflow

Task: compare installed-base service workload and annual installation workload using the same country×entity×year data. Alternative used for this comparison: manually join a spreadsheet, then prepare two separate static bar charts. This is a workflow comparison, not a benchmark of a particular spreadsheet product or a speed/accuracy/cost claim.

1. Read references/examples/service-equipment.json (fictional). USA2025 stock13200, annual1580; IND1910/1220. Canada stock0/flowunknown; Japan bothunknown. USA range11700–14750, snapshot2025-12-31.
2. Build using `node scripts/build.mjs --sample service-equipment --out atlas.html`. Open without a server or account.
3. Compare countries while keeping entity/year fixed. Select another year/entity, switch stock/annual metric, inspect source labels. Pair view includes five of eight compressor2025 country records; Canada, Japan, France are excluded because at least one metric is missing. Both values always come from the same country/entity/year record.
4. In the fictional input, USA has a larger installed base than India, while India's annual quantity is substantial relative to its own stock. This prompts a review of service and installation needs; no real country opportunity, growth rate or purchase decision follows.
5. Test zero, null, intervals and annual-only mode; run `node --test tests/*.test.mjs`. Exact values and expected pair membership are tested separately from browser interaction.

|Same task, same input|Manual joined sheet + static charts|This atlas|
|---|---|---|
|Exact values / audit|Cell table and raw source columns|Country list/details + sourceIds; still inspect source JSON|
|Cross-country context|Two manually synchronized charts|Entity/year/metric state shared by globe/details|
|Zero / missing|Must deliberately preserve cell meaning|0 rendered numerically; null stays unknown; missing not paired|
|Same-year pair comparison|Manually filter join before plotting|Only the same row with both values becomes a scatter/table pair|
|Offline sharing|Depends on chosen export|Single HTML embeds geometry/data/logic; no runtime network dependencies|
|Better alternative when needed|Spreadsheet for formulas/bulk cell editing; GIS for precision|Atlas for country aggregates and visual review; no formulas editor or precision GIS|

The browser UI is English or Simplified Chinese. Other-language guides link to these labeled cases. Country labels depend on Natural Earth; text supplied in datasets is preserved. No automatic research, sales forecast, ROI, customer adoption or real vehicle reproduction.
