# Geo Data Atlas

<!-- atlas-repro-20261209:start -->

선택적인 7일 재현 피드백: 아래 합성 샘플을 생성한 뒤 제목에 `[atlas-repro-20261209]` 를 넣어 Issue를 제출하세요. 가이드 언어, OS·Node 버전, 유입 경로(Profile·디렉터리·저장소), 0과 결측 구분, 동일 연도 비교 일치 여부, 막힌 단계를 적습니다. 비식별 짧은 발췌만 공유하고 고객 데이터·비공개 자료·토큰·로컬 경로는 보내지 마세요. 참여는 자발적이며 Star나 설치 수를 요구하지 않습니다. UI는 영어와 중국어뿐입니다. 공개 확인 후 7일간 진행하며 이후에는 일반 지원으로 접수합니다.

[Issues](https://github.com/PDBen-Auto/geo-data-atlas-skill/issues/new?title=%5Batlas-repro-20261209%5D)

<!-- atlas-repro-20261209:end -->


[English](../../README.md) · [简体中文](../../docs/i18n/README.zh-CN.md) · [日本語](../../docs/i18n/README.ja.md) · [한국어](../../docs/i18n/README.ko.md) · [Deutsch](../../docs/i18n/README.de.md) · [Français](../../docs/i18n/README.fr.md) · [Español](../../docs/i18n/README.es.md) · [Português](../../docs/i18n/README.pt.md)

**국가별 운영 규모와 연간 수량을 하나의 오프라인 HTML 지구본에서 비교합니다.**

허가된 국가 집계 자료를 보유한 서비스·채널·배포·시장 조사 팀용입니다. 국가×대상×연도 JSON을 위치 선택 지구본, 출처 상세, 동일 연도 비교로 만듭니다.

[영어사례와인터랙티브결과](https://pdben-auto.github.io/geo-data-atlas-skill/en/index.html) · [중국어사례](https://pdben-auto.github.io/geo-data-atlas-skill/zh-CN/index.html)

`geo-data-atlas` · `1.0.0-public`

## 선택이유

운영 중 규모와 연간 설치 업무를 같은 선택 조건에서 구분합니다. 가상 사례의 미국2025는13,200/1,580, 인도는1,910/1,220입니다. 실제 시장 기회가 아닙니다.

- 데이터·지도·코드를 단일HTML에 포함. 서버·API키·온라인 타일·npm설치 불필요.
- 확인된0과 미상을 구별. 캐나다0/미상, 일본미상/미상. 범위·날짜·출처 표시.
- 같은 대상·연도의 두 지표가 모두 있는 행만 비교. 2025압축기8개국 중5개국만 쌍으로 표시.

## 동일작업비교

비교 작업은 동일 가상 입력을 스프레드시트에서 결합하고 정적 막대 그래프2개를 만드는 수작업입니다. 이 도구는 대상·연도·지표·국가 선택을 연결합니다. 수식/대량편집은 스프레드시트, 정밀 지리는GIS가 적합합니다. 속도·비용·정확도 우위를 측정했다고 주장하지 않습니다.

## 설치와실행

필요한 권리가 있을 때 전체 저장소를Skill폴더로 사용하세요. 별도 위치에clone하고 전체를Agent스킬 경로로 복사합니다. Codex의 일반 경로는~/.codex/skills/geo-data-atlas입니다. 동명 버전을 덮어쓰지 마세요. 새 세션이 필요할 수 있으며 파일 복사만으로 검색·호환성이 입증되지는 않습니다.

```shell
git clone https://github.com/PDBen-Auto/geo-data-atlas-skill.git
cd geo-data-atlas-skill
node scripts/build.mjs --sample service-equipment --lang en --out atlas.html
node scripts/build.mjs --input references/examples/charging-network.json --lang en --out charging.html
node --test tests/*.test.mjs
```

## 의존성

Node.js18.17이상, 내장모듈만 사용. JavaScript/Canvas브라우저. 생성기는npm설치·계정·API나 모델 호출이 필요 없습니다. Agent/모델 요금은 사용자 부담. UI는영어/간체중국어이며8개언어 안내가8개언어UI를 뜻하지 않습니다. 일부CLI오류는중국어, 입력은자동번역하지 않습니다.

## 입력

UTF-8 schemaVersion1 JSON: 제목/asOf, 지표·단위, 대상, 선언된출처, 중복없는국가/대상/연도행. stock은숫자또는null, 연간flow는선택. 0은확인된0, null은미상. 숫자에는sourceIds필수. CSV/Excel은통계범위를확인하고먼저변환합니다.

[JSON schema](../../references/input-schema.md) · [Synthetic input](../../references/examples/service-equipment.json)

## 출력

모든입력·지형·코드를포함한HTML하나. 공유전기밀을확인하세요. 잘못된입력은쓰기전실패. 기존출력은--force없으면거부하며입력/자산덮어쓰기금지. Natural Earth177지리단위만지원합니다.

## 사용및검사

Agent요청예: “$geo-data-atlas로허가된국가별운영/연간설치JSON을오프라인지구본으로만들고0·미상·출처를유지해줘.” 두국가, 연도/대상전환, 누락, 범위, 출처, 동일연도쌍을검사하세요.

결과:8개국중5쌍. 미국13,200/1,580, 인도1,910/1,220, 캐나다0/미상, 일본미상/미상. 인과/상업결론없음. 연간량전용예제는연간지도를엽니다.

[Reproducible case and same-task comparison](../../references/case-guide.md)

## 기능변경과한계

공개판1.0.0-public에는원본R65차량HTML, 연구CSV, 내장이미지/데이터, 영상이없습니다. --demo는명시적으로실패. --sample은가상예제로R65를복원하지않습니다. 시장조사·결측추정·성장/ROI추론·실사용증명은제공하지않습니다.

## 권리와표기

새소프트웨어라이선스를선택하지않았습니다. 공개열람은재사용/재배포허가가아닙니다. RIGHTS.md를읽고필요한허가를받으세요. Natural Earth에는별도퍼블릭도메인조건이있습니다. PDBen-Auto표기를유지하며예제는새가상교육자료입니다.

[RIGHTS.md](../../RIGHTS.md) · [Natural Earth provenance](../../THIRD_PARTY_NOTICES.md)

[Skill entry](../../SKILL.md) · [Issues: report a redacted input and exact failing step](https://github.com/PDBen-Auto/geo-data-atlas-skill/issues)

[Product claim evidence](../../references/product-evidence.md)


## 대상 사용자와 선택 이유

This guide is for research teams that need an offline, source-aware country-level atlas. Choose it when zero, missing and same-year comparisons must remain explicit. Inputs are authorized country-level JSON with source, year and unit fields. Outputs are a reproducible offline HTML atlas and validation notes. Public samples are synthetic, original R65 assets are excluded, and redistribution rights for third-party data must be verified.


## 선택 이유·사례·범위

0, 누락, 동일 연도 비교를 분리해 보여야 하는 연구팀을 위한 흐름입니다. 공개 사례에서 합성 데이터로 입력부터 검증까지 확인할 수 있습니다. R65 원본 자료와 재배포 권한이 확인되지 않은 제3자 데이터는 포함하지 않습니다.
