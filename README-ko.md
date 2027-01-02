# dsh-statcheck

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**런타임 의존성 없이 오프라인에서 APA 보고 통계량(`t`, `F`, `χ²`, `r`, `z` 및 선택적 95% 신뢰구간)을 재계산하고 추적 가능한 REP v1 증거 레코드를 생성합니다.**

- **호환성**: DSH `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC 기본 모드 지원) · Node `^24.22.3 || >=26.13.1`
- **라이선스**: Apache-2.0 · **런타임 의존성**: 0

![dsh-statcheck 도구 카드](docs/assets/dsh-statcheck-tool-card-2026-12-13.png)

## 개요

`dsh-statcheck`은 논문 원고에서 APA 형식의 통계 검정 결과를 추출하고, 내장된 제로 의존성 확률분포 엔진으로 정확한 p-값과 선택적 95% 신뢰구간을 재계산합니다. 명시된 반올림 허용 규칙에 따라 수치 불일치와 유의수준 경계 오류를 식별하며, 정확한 문자 위치와 REP v1 증거 레코드를 출력합니다.

## 빠른 시작

`dsh-research-core`와 함께 설치합니다:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-statcheck
```

기본 사용 흐름:

1. 텍스트 또는 워크스페이스 파일 경로로 `stat_check`를 호출하여 APA 통계량(`t(df)`, `F(df1, df2)`, `χ²(df)`, `r(df)`, `z`, 선택적 95% CI)을 추출합니다.
2. 불일치 항목과 정확한 문자 오프셋을 확인하거나, `stat_recompute`로 단일 통계량을 독립적으로 재계산합니다.
3. `stat_report`를 호출해 Markdown 요약표와 SARIF 2.1.0 보고서를 생성합니다.

## 핵심 기능

- **제로 의존성 분포 엔진**: 외부 수학 라이브러리 없이 Student `t`, Snedecor `F`, 카이제곱(`χ²`), Pearson `r`, 표준정규 `z` 분포를 계산합니다.
- **명시적 반올림 규칙**: `|recomputed - x| <= 0.5 * 10^-decimals + 0.001` 기준을 적용해 정상적인 반올림 차이와 실제 산술 오류를 구분합니다.
- **추적 가능한 증거 레코드**: 정확한 문자 시작/끝 범위를 기록하고 `dsh-research-core`와 호환되는 REP v1 레코드를 생성합니다.
- **벤치마크 검증**: `dsh-research-bench` stats v0.1.0(`pnpm run bench:stats`, 30개 케이스)에서 precision `1.00`, recall `1.00`, F1 `1.00`, clean FPR `0.00`을 기록했습니다.

## 작동 방식

![dsh-statcheck 흐름도](docs/assets/dsh-statcheck-flow-v5-light.svg)

1. **추출**: APA 형식의 `t(df)`, `F(df1, df2)`, `χ²(df)`, `r(df)`, `z`, 보고된 `p` 연산자(`=`, `<`, `>`), 선택적 95% CI를 문자 오프셋과 함께 파싱합니다.
2. **재계산**: `t`, `r`, `z`는 양측 p-값을, `F`와 `χ²`는 상측 p-값을 계산합니다.
3. **판정 및 보고**: `|recomputed - x| <= 0.5 * 10^-decimals + 0.001`로 일관성을 판정하고, 설정에 따라 `.statcheck`에 REP v1 기록을 저장한 뒤 Markdown 또는 SARIF 2.1.0 보고서를 생성합니다.

## 명령, 도구 및 UI

| 도구 | 용도 | 주요 출력 |
| :--- | :--- | :--- |
| `stat_check` | 텍스트 또는 원고에서 APA 통계량(`t`, `F`, `χ²`, `r`, `z`, 선택적 95% CI) 검사 | 정확한 문자 범위, 일관성 상태, REP v1 레코드 |
| `stat_recompute` | 단일 통계량의 정확한 p-값 재계산(`t`/`r`/`z` 양측, `F`/`χ²` 상측) | 재계산 p-값 및 반올림 허용 오차 비교 결과 |
| `stat_report` | `stat_check` 결과를 검토 또는 자동화 형식으로 출력 | Markdown 요약표 + SARIF 2.1.0 JSON |

## 설정

전체 스키마는 [docs/configuration.md](docs/configuration.md)를 참고하세요.

| 키 | 기본값 | 설명 |
| :--- | :--- | :--- |
| `enabled` | `true` | `dsh-statcheck` 도구 등록 활성화 여부 |
| `root` | `.statcheck` | REP v1 레코드와 보고서를 저장할 워크스페이스 상대 경로 |
| `workspaceRoot` | `process.cwd()` | 파일 읽기 및 저장 경계가 되는 루트 디렉터리 |
| `maxChars` | `2000000` | `stat_check` 1회 호출당 허용되는 최대 입력 문자 수 |
| `maxFindings` | `500` | 단일 스캔당 반환되는 최대 탐지 항목 수 |
| `persist` | `true` | `root` 경로에 REP v1 증거 레코드를 영구 저장할지 여부 |

## 보안 경계, 권한 및 알려진 제한 사항

- **오프라인 및 네트워크 무사용**: 외부 네트워크 요청 없이 런타임 npm 의존성 0으로 로컬에서 계산합니다.
- **워크스페이스 경계**: 파일 읽기와 저장은 `workspaceRoot`와 `root`(`.statcheck`) 내부로 제한되며 `maxChars`, `maxFindings` 상한이 적용됩니다.
- **알려진 제한 사항**: 표준 APA 보고 형식(`t`, `F`, `χ²`, `r`, `z`)을 대상으로 합니다. 비표준 표, 명시되지 않은 단측 검정, 베이지안/비모수 통계는 자동 검증하지 않으며, 산술적 일관성이 원자료 무결성이나 연구 설계의 타당성을 보장하지는 않습니다.

## 호환성

- **DSH 호스트**: `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC 기본 모드 지원)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **피어 의존성(Peer dependencies)**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`, `@perrylink/dsh-core`

## 확장 및 고급 사용법

- **CI 및 편집 파이프라인**: `stat_report`의 SARIF 2.1.0 출력을 활용해 PR 또는 자동 원고 검토에 연동할 수 있습니다.
- **로컬 벤치마크 재현**: `pnpm run bench:stats`로 `dsh-research-bench` stats v0.1.0(30개 케이스)을 로컬에서 재현할 수 있습니다.
- **제한 조정 및 비영구 검사**: 긴 원고에 맞춰 `maxChars`/`maxFindings`를 조정하거나 `persist: false`로 파일 저장 없이 메모리 내 검사를 수행할 수 있습니다.

## 자주 묻는 질문

- **p-값이 미세하게 다른데도 일관성 있음으로 표시되는 이유는 무엇인가요?** 원고의 반올림 자릿수를 반영해 `|recomputed - x| <= 0.5 * 10^-decimals + 0.001` 규칙을 적용하여 오탐을 방지하기 때문입니다.
- **`stat_recompute`는 양측과 단측 중 무엇을 사용하나요?** `t`, `r`, `z`는 양측, `F`와 `χ²`는 상측 p-값을 계산합니다.
- **원고 텍스트가 외부 서버로 전송되나요?** 아니요. 모든 파싱, 분포 계산, 보고서 생성이 로컬 오프라인에서 실행됩니다.

## 생태계 및 상호 운용성

DSH Research 플러그인 제품군의 일부입니다([docs/family.md](docs/family.md) 참고). `dsh-research-core`와 호환되는 REP v1 증거 레코드를 생성하여 문헌 원장, 심사 답변서, 철회 확인 플러그인과 연계할 수 있습니다.

## 개발 및 라이선스

```bash
pnpm install
pnpm test
pnpm run bench:stats
pnpm run build
```

[Apache-2.0](LICENSE) 라이선스로 배포됩니다. 제3자 고지 및 보안 제보는 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)와 [SECURITY.md](SECURITY.md)를 참고하세요.
