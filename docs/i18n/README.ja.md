# Geo Data Atlas

<!-- atlas-repro-20261209:start -->

任意の7日間再現フィードバック：下記の合成サンプルを生成した後、件名に `[atlas-repro-20261209]` を付けて Issue を作成してください。ガイド言語、OS・Node バージョン、入口（Profile・ディレクトリ・リポジトリ）、ゼロと欠損の区別、同年比較の一致、停止した手順を記載します。匿名化した短い抜粋だけを共有し、顧客情報・非公開資料・トークン・ローカルパスを送らないでください。参加は任意で、Star や導入数は求めません。UI は英語と中国語のみです。期間は公開確認から7日間で、その後は通常サポートとなります。

[Issues](https://github.com/PDBen-Auto/geo-data-atlas-skill/issues/new?title=%5Batlas-repro-20261209%5D)

<!-- atlas-repro-20261209:end -->


[English](../../README.md) · [简体中文](../../docs/i18n/README.zh-CN.md) · [日本語](../../docs/i18n/README.ja.md) · [한국어](../../docs/i18n/README.ko.md) · [Deutsch](../../docs/i18n/README.de.md) · [Français](../../docs/i18n/README.fr.md) · [Español](../../docs/i18n/README.es.md) · [Português](../../docs/i18n/README.pt.md)

**国別の稼働ストックと年間数量を、オフラインHTML地球儀で比較。**

利用許可のある国別集計を持つ保守、販売チャネル、導入支援、調査チーム向け。国×対象×年のJSONから、位置を選べる地球儀、出典付き詳細、同年比較を作成します。

[英語ケースと操作結果](https://pdben-auto.github.io/geo-data-atlas-skill/en/index.html) · [中国語ケース](https://pdben-auto.github.io/geo-data-atlas-skill/zh-CN/index.html)

`geo-data-atlas` · `1.0.0-public`

## 選ぶ理由

稼働台数と年間設置件数を混同せず、同じ選択条件で確認できます。架空例では米国2025年のストック13,200・年間1,580、インド1,910・1,220です。実市場の機会を示す数値ではありません。

- データ・地図・コードを単一HTMLに内包。サーバー、APIキー、オンライン地図タイル、npm導入は不要。
- 既知のゼロと不明を区別。カナダは0/不明、日本は不明/不明。範囲、日付、出典を確認可能。
- 同じ対象・年で両指標がある行だけを比較。2025年コンプレッサー8か国中5か国がペアになります。

## 同一タスク比較

比較対象は同じ架空入力を表計算で結合し、静的棒グラフ2枚にする手作業です。本製品は対象・年・指標・国の選択を連動。数式や大量編集には表計算、精密地理分析にはGISが適します。速度・費用・精度の実測優位は主張しません。

## 導入と実行

必要な権利がある場合のみ、完全なリポジトリをSkillフォルダーとして使用。別の場所にcloneし、全体をAgentの技能ディレクトリへコピーします。Codexでは通常~/.codex/skills/geo-data-atlasです。同名版を上書きしないでください。新規セッションが必要な場合があり、コピーだけで認識・互換性が証明されるわけではありません。

```shell
git clone https://github.com/PDBen-Auto/geo-data-atlas-skill.git
cd geo-data-atlas-skill
node scripts/build.mjs --sample service-equipment --lang en --out atlas.html
node scripts/build.mjs --input references/examples/charging-network.json --lang en --out charging.html
node --test tests/*.test.mjs
```

## 依存関係

Node.js18.17以上、標準モジュールのみ。JavaScript/Canvas対応ブラウザー。生成器はnpm導入・アカウント・APIを必要とせず、モデルも呼びません。Agent/モデル費用は利用者負担。UIは英語/簡体字中国語のみ。入力文章は翻訳されず、一部CLI検証エラーは中国語です。

## 入力

UTF-8のschemaVersion1 JSON。タイトル/asOf、指標名と単位、対象、宣言済み出典、重複しない国/対象/年の記録。stockは数値またはnull、年間flowは任意。0は確認済みゼロ、nullは不明。数値にはsourceIdsが必要。CSV/Excelは統計範囲を確認して先に変換します。

[JSON schema](../../references/input-schema.md) · [Synthetic input](../../references/examples/service-equipment.json)

## 出力

全入力・地形・コードを含むHTML1個。共有前に機密を確認してください。不正入力は書き込み前に失敗。既存出力は--forceなしで拒否し、入力/資産の上書きは禁止。底図はNatural Earth177単位で、小地域を網羅しません。

## 操作と確認

Agentへの例：「$geo-data-atlasで、利用権限のある国別ストック/年間設置JSONをオフライン地球儀にし、ゼロ・不明・出典を保持」。2か国、年/対象切替、欠損、範囲、出典、同年ペアを確認して納品します。

結果：8か国中5ペア。米国13,200/1,580、インド1,910/1,220、カナダ0/不明、日本不明/不明。因果・商業結論なし。年間量のみの例は年間地図を開きます。

[Reproducible case and same-task comparison](../../references/case-guide.md)

## 機能変更と制限

公開版1.0.0-publicには元のR65車種HTML、研究CSV、埋め込み画像/データ、動画は含まれません。--demoはエラー。--sampleは架空例でありR65を復元しません。調査、欠損推計、成長/ROI推論、実利用の証明は行いません。

## 権利と署名

新しいソフトウェアライセンスは選定していません。公開閲覧は再利用・再配布の許諾ではありません。RIGHTS.mdを読み必要な許可を取得してください。Natural Earthには別のパブリックドメイン条件があります。PDBen-Autoの署名を保持。例は新規の架空教材です。

[RIGHTS.md](../../RIGHTS.md) · [Natural Earth provenance](../../THIRD_PARTY_NOTICES.md)

[Skill entry](../../SKILL.md) · [Issues: report a redacted input and exact failing step](https://github.com/PDBen-Auto/geo-data-atlas-skill/issues)

[Product claim evidence](../../references/product-evidence.md)


## 対象ユーザーと選ぶ理由

This guide is for research teams that need an offline, source-aware country-level atlas. Choose it when zero, missing and same-year comparisons must remain explicit. Inputs are authorized country-level JSON with source, year and unit fields. Outputs are a reproducible offline HTML atlas and validation notes. Public samples are synthetic, original R65 assets are excluded, and redistribution rights for third-party data must be verified.


## 選ぶ理由・ケース・境界

ゼロ、欠損、同一年比較を明確に分けたい調査チーム向けです。公開ケースでは合成データで入力から検証までを確認できます。R65の原素材と再配布権を確認できない第三者データは含みません。
