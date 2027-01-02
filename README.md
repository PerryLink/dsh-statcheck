# dsh-statcheck

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-339933?style=flat-square&labelColor=2B3245)](package.json) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

**Recompute p-values from APA-reported t, F, χ², r, and z statistics, flag rounding or decision inconsistencies, and emit REP evidence plus SARIF 2.1.0 reports.**

![dsh-statcheck tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-statcheck-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Zero runtime dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**3,887**（2026-11-08 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-statcheck)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->


### Try This First

> Run `stat_check` on `t(48) = 2.15, p = .012` to verify whether the reported p-value is consistent.

## Overview

`dsh-statcheck` scans manuscripts for APA-style statistical reports (`t(df)`, `F(df1, df2)`, `χ²(df)`, `r(df)`, and `z`), recomputes the exact p-values locally with zero external dependencies, checks optional 95% confidence intervals against reported significance, and highlights inconsistencies with exact character ranges and REP v1 evidence. On the `dsh-research-bench` stats v0.1.0 benchmark (30 cases via `pnpm run bench:stats`), it achieves 1.00 precision, 1.00 recall, 1.00 F1, and 0.00 clean false-positive rate.

## Quick Start

Install the plugin alongside `dsh-research-core`:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-statcheck
```

Enable it in your DeepSeek Harness configuration:

```yaml
plugins:
  "dsh-statcheck":
    enabled: true
    root: ".statcheck"
    maxFindings: 500
    persist: true
```

Run `stat_check` on manuscript text or a workspace file, `stat_recompute` on an individual test statistic, and `stat_report` to export Markdown or SARIF 2.1.0 output — for example, ask in chat: *"Run `stat_check` on `t(48) = 2.15, p = .012` to verify whether the reported p-value is consistent."*

## Core Capabilities

- **APA statistical audit (`stat_check`)**: Parses `t(df)`, `F(df1, df2)`, `χ²(df)`, `r(df)`, and `z` expressions, recomputes p-values, checks optional 95% CIs against significance, and returns exact character ranges with REP v1 evidence.
- **Direct p-value calculator (`stat_recompute`)**: Computes two-tailed p-values for `t`, `r`, and `z` and upper-tail p-values for `F` and `χ²` directly from degrees of freedom and test values.
- **Rounding-aware consistency rule**: Applies `|recomputed - x| <= 0.5 * 10^-decimals + 0.001` to avoid false alarms caused by standard APA decimal rounding.
- **Markdown & SARIF 2.1.0 export (`stat_report`)**: Formats findings as a readable Markdown table or a SARIF 2.1.0 report ready for CI preflight gates.

## How It Works

![dsh-statcheck statistical parsing and p-value verification workflow](docs/assets/dsh-statcheck-flow-v5-light.svg)

`stat_check` extracts APA-formatted statistical tuples and character spans from local text, delegates exact tail-probability computation to the same numerical routines used by `stat_recompute` (two-tailed for `t`/`r`/`z`, upper-tail for `F`/`χ²`), compares recomputed values against reported p-values using the rounding tolerance formula, checks optional 95% CI alignment, and optionally persists REP v1 evidence under `.statcheck`.

## Commands, Tools & UI

| Tool | Purpose | Key Output |
|---|---|---|
| `stat_check` | Scan text for APA `t`, `F`, `χ²`, `r`, `z` reports and verify p-values / 95% CIs | Findings with exact character ranges, inconsistency flags, REP v1 evidence |
| `stat_recompute` | Recompute exact p-value for a single test statistic | Two-tailed (`t`/`r`/`z`) or upper-tail (`F`/`χ²`) p-value |
| `stat_report` | Format statistical audit findings for review or CI | Markdown summary table + SARIF 2.1.0 report |

## Configuration

Configurable options include `enabled` (`true`), `root` (`.statcheck`), `workspaceRoot` (`process.cwd()`), `maxChars` (`2000000`), `maxFindings` (`500`), and `persist` (`true`). See [docs/configuration.md](docs/configuration.md) for full details.

## Security Boundaries, Permissions & Known Limitations

- **Zero network access**: All parsing, numerical computation, and reporting run locally in-process with zero runtime dependencies.
- **Input and findings limits**: Rejects inputs larger than `maxChars` (`2,000,000`) and caps findings at `maxFindings` (`500`).
- **Workspace-scoped persistence**: Writes artifacts only under `root` inside `workspaceRoot` when `persist` is enabled.
- **Scope of statistical tests**: Evaluates APA-formatted `t`, `F`, `χ²`, `r`, and `z` expressions; one-tailed tests, adjusted/corrected p-values (e.g. Bonferroni/FDR), or non-APA tables should be reviewed in context.

## Compatibility

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **Peer dependencies**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`
- **Runtime dependencies**: None (zero dependencies)

## Extensions & Advanced Usage

- **Reproduce the benchmark**: Run `pnpm run bench:stats` against `dsh-research-bench` stats v0.1.0 (30 cases: precision 1.00, recall 1.00, F1 1.00, clean FPR 0.00).
- **Pair with `dsh-research-skills`**: Include `stat_check` in the `manuscript-preflight` SOP to catch reporting errors before journal submission.

## FAQ

**How does `dsh-statcheck` handle rounded p-values in APA manuscripts?**
It applies the tolerance rule `|recomputed - x| <= 0.5 * 10^-decimals + 0.001` so properly rounded values are not flagged as errors.

**Which tail conventions are used by `stat_recompute`?**
Two-tailed for `t`, `r`, and `z`; upper-tail for `F` and `χ²`.

**Does `dsh-statcheck` require R or Python?**
No. All statistical distribution calculations are implemented in TypeScript with zero runtime dependencies.

## Ecosystem & Interoperability

`dsh-statcheck` emits REP v1 evidence interoperable with `dsh-research-core`, `dsh-research-skills` (`manuscript-preflight`), and `dsh-research-report`. Browse the full catalog in [docs/family.md](docs/family.md).

## Development & License

```bash
pnpm install
pnpm test
pnpm run bench:stats
pnpm run build
```

Licensed under the [Apache-2.0](LICENSE) license.

<!-- automd:footer -->
<!-- /automd:footer -->

### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。
