# 地理数据图谱

<!-- atlas-repro-20261209:start -->

自愿参加七日复现反馈：按下文生成随包合成样例后，提交标题含 `[atlas-repro-20261209]` 的 Issue，说明指南语言、OS 与 Node 版本、入口来源（Profile、目录或仓库）、零值是否仍为零、缺失是否仍为未知、同年比较是否符合样例及具体卡点。仅提交脱敏短片段，不要上传客户数据、私有来源、令牌或本机路径。请先阅读下文样例步骤。参与自愿，不要求 Star 或安装量作证明。界面语言仍只有中英文。窗口在公开核验上线七日后结束，之后可按普通支持提交。

[Issues](https://github.com/PDBen-Auto/geo-data-atlas-skill/issues/new?title=%5Batlas-repro-20261209%5D)

<!-- atlas-repro-20261209:end -->


[English](../../README.md) · [简体中文](../../docs/i18n/README.zh-CN.md) · [日本語](../../docs/i18n/README.ja.md) · [한국어](../../docs/i18n/README.ko.md) · [Deutsch](../../docs/i18n/README.de.md) · [Français](../../docs/i18n/README.fr.md) · [Español](../../docs/i18n/README.es.md) · [Português](../../docs/i18n/README.pt.md)

**把国家级存量与年度量做成一个可离线分享的交互地球。**

适合已持有获准汇总数据的售后、渠道、客户部署和市场研究团队。输入国家×对象×年份 JSON，输出可定位的地球、来源详情和同年配对图。

[打开中文案例与交互结果](https://pdben-auto.github.io/geo-data-atlas-skill/zh-CN/index.html) · [英文案例](https://pdben-auto.github.io/geo-data-atlas-skill/en/index.html)

`geo-data-atlas` · `1.0.0-public`

## 为什么选择

在同一选择状态下，区分在役规模与年度安装工作量。合成数据中，美国2025存量13,200、年度安装1,580；印度1,910和1,220。这些数值仅用于教学，不代表真实市场机会。

- 单个HTML内嵌数据与地图，无需服务器、API密钥、在线瓦片或npm安装。
- 已知零与未知分开：加拿大0/未知，日本未知/未知；区间、日期和来源可查。
- 只有同对象、同年、两项都存在的记录进入散点图；2025空压机8个国家中5个配对，缺项数量明确。

## 同任务对照

同任务对照：相同合成输入，人工在表格中合并，再制作两张静态柱图。图谱把对象、年份、指标和定位联动。公式或批量单元格编辑优先用表格，精密地理分析优先用GIS；没有实测的速度、成本或准确率优势声明。

## 安装与运行

在具备必要使用权利时，将完整仓库作为Skill目录使用。先克隆到独立位置，再复制整个目录至Agent技能路径；Codex常见路径为~/.codex/skills/geo-data-atlas。不要覆盖同名旧版。新会话可能才会识别；文件复制不等于已发现或兼容性已实测。

```shell
git clone https://github.com/PDBen-Auto/geo-data-atlas-skill.git
cd geo-data-atlas-skill
node scripts/build.mjs --sample service-equipment --lang zh-CN --out atlas.html
node scripts/build.mjs --input references/examples/charging-network.json --lang en --out charging.html
node --test tests/*.test.mjs
```

## 依赖

Node.js≥18.17，仅内置模块；浏览器支持JavaScript/Canvas。生成器无需npm安装、账号或API，不调用模型。Agent/模型费用由使用者承担。界面支持英文/简体中文；八语文档不代表八语界面。CLI部分校验错误仍为中文，输入文本不自动翻译。

## 输入

UTF-8 schemaVersion1 JSON：标题/整理日期、指标标签与单位、对象、声明的来源、唯一国家/对象/年份记录。stock为数值或null，年度flow可选。0是核实零，null是未知；数值必须有sourceIds。Excel/CSV须先按统计口径整理为JSON。

[JSON schema](../../references/input-schema.md) · [Synthetic input](../../references/examples/service-equipment.json)

## 输出

一个HTML内嵌全部输入、几何与代码；分享文件也会分享输入资料，先检查保密性。无效输入在写入前失败。已有输出默认拒绝，明确--force才覆盖；不能覆盖输入/资产。底图只覆盖177个Natural Earth地理单元。

## 使用与核验

Agent调用示例：“用$geo-data-atlas把我有权使用的国家级存量与年度安装JSON做成离线图谱，保留零、缺失和来源。”交付前抽查两国、切换年份/对象、检查零与缺失、区间、来源及同年配对。

案例结果：8国记录中5国配对；美国13,200/1,580、印度1,910/1,220，加拿大0/未知，日本未知/未知。无因果或商业结论。仅年度量样例默认打开年度量地图。

[Reproducible case and same-task comparison](../../references/case-guide.md)

## 能力变化与限制

公开版1.0.0-public不含原R65车型HTML、研究CSV、嵌入图像/数据和视频。--demo明确失败；--sample生成合成案例，不能原样复现R65。此工具不调研市场、不估填未知、不推导增长或ROI，也不证明真实采用。

## 权利与署名

未擅自选择新软件许可证；公开可见不等于授予复用或再分发权。先读RIGHTS.md并取得必要许可。Natural Earth底图有独立公有领域条款。保留PDBen-Auto署名；本版样例为新写的合成教学数据。

[RIGHTS.md](../../RIGHTS.md) · [Natural Earth provenance](../../THIRD_PARTY_NOTICES.md)

[Skill entry](../../SKILL.md) · [Issues: report a redacted input and exact failing step](https://github.com/PDBen-Auto/geo-data-atlas-skill/issues)

[Product claim evidence](../../references/product-evidence.md)


## 目标用户与选择理由

This guide is for research teams that need an offline, source-aware country-level atlas. Choose it when zero, missing and same-year comparisons must remain explicit. Inputs are authorized country-level JSON with source, year and unit fields. Outputs are a reproducible offline HTML atlas and validation notes. Public samples are synthetic, original R65 assets are excluded, and redistribution rights for third-party data must be verified.


## 选择理由、案例与边界

当你需要明确区分 0、缺失和同年度比较时选择此流程。公开案例使用合成数据展示从输入到验证的完整路径。R65 原始素材和未确认再分发权的第三方数据不包含在公开版本中。
