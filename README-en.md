# dsh-statcheck

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Verify APA reported statistics (`t`, `F`, `χ²`, `r`, `z`, and optional 95% CIs) offline with zero runtime dependencies and traceable REP v1 evidence records.**

- **Compatibility**: DSH `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node `^24.22.3 || >=26.13.1`
- **License**: Apache-2.0 · **Runtime dependencies**: 0

![dsh-statcheck tool card](docs/assets/dsh-statcheck-tool-card-2026-12-13.png)

## Overview

`dsh-statcheck` extracts APA-style statistical claims from manuscripts, recomputes exact p-values and optional 95% confidence intervals using built-in zero-dependency probability distributions, and flags arithmetic or decision-boundary discrepancies under an explicit rounding rule. Every finding records exact character offsets and emits a verifiable REP v1 evidence record for peer review, pre-submission checks, and editorial QA.

## Quick Start

Install alongside `dsh-research-core`:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-statcheck
```

Run a check against a manuscript or pasted results paragraph:

1. Call `stat_check` with `text` or a workspace file path to extract APA test statistics (`t(df)`, `F(df1, df2)`, `χ²(df)`, `r(df)`, `z`, and optional 95% CIs).
2. Inspect flagged discrepancies and exact character offsets, or call `stat_recompute` to independently recompute a single test statistic.
3. Call `stat_report` to export a Markdown summary table and a SARIF 2.1.0 report for CI or review logs.

## Core Capabilities

- **Zero-dependency distribution engine**: Built-in implementations for Student's `t`, Snedecor's `F`, Chi-square (`χ²`), Pearson `r`, and standard normal `z` distributions without external math packages.
- **Explicit rounding rule**: Evaluates reported p-values against `|recomputed - x| <= 0.5 * 10^-decimals + 0.001`, separating benign rounding differences from arithmetic or decision-threshold errors.
- **Traceable evidence records**: Captures exact character start/end spans and outputs REP v1 records compatible with `dsh-research-core`.
- **Benchmarked accuracy**: Evaluated on `dsh-research-bench` stats v0.1.0 (30 cases via `pnpm run bench:stats`: precision `1.00`, recall `1.00`, F1 `1.00`, clean FPR `0.00`).

## How It Works

![dsh-statcheck flow diagram](docs/assets/dsh-statcheck-flow-v5-light.svg)

1. **Extraction**: Parses APA-formatted `t(df)`, `F(df1, df2)`, `χ²(df)`, `r(df)`, `z`, reported `p` operators (`=`, `<`, `>`), and optional 95% confidence intervals while tracking character offsets.
2. **Recomputation**: Computes two-tailed p-values for `t`, `r`, and `z`, and upper-tail p-values for `F` and `χ²`.
3. **Rule evaluation & reporting**: Applies `|recomputed - x| <= 0.5 * 10^-decimals + 0.001`, classifies consistent vs. inconsistent claims, persists optional REP v1 artifacts under `.statcheck`, and renders Markdown or SARIF 2.1.0 reports.

## Commands, Tools & UI

| Tool | Purpose | Key Output |
| :--- | :--- | :--- |
| `stat_check` | Scan text or manuscript files for APA statistics (`t`, `F`, `χ²`, `r`, `z`, optional 95% CIs) | Findings with exact char ranges, consistency status, and REP v1 records |
| `stat_recompute` | Recompute exact p-value for a single statistic (`t`/`r`/`z` two-tailed, `F`/`χ²` upper-tail) | Exact recomputed p-value and rounding-tolerance comparison |
| `stat_report` | Format prior `stat_check` results for review or automation | Markdown summary table + SARIF 2.1.0 JSON |

## Configuration

See [docs/configuration.md](docs/configuration.md) for full schema details.

| Key | Default | Description |
| :--- | :--- | :--- |
| `enabled` | `true` | Enable or disable `dsh-statcheck` tool registration |
| `root` | `.statcheck` | Workspace-relative directory for persisted REP v1 records and reports |
| `workspaceRoot` | `process.cwd()` | Root directory boundary for file reads and persisted outputs |
| `maxChars` | `2000000` | Maximum input character length accepted per `stat_check` call |
| `maxFindings` | `500` | Maximum number of findings returned per scan |
| `persist` | `true` | Whether to persist REP v1 evidence records under `root` |

## Security Boundary, Permissions & Known Limitations

- **Offline & zero network**: Performs pure local computation with no outbound network requests and zero runtime npm dependencies.
- **Workspace boundary**: File reads and persistence are confined to `workspaceRoot` and `root` (`.statcheck`), bounded by `maxChars` and `maxFindings`.
- **Known limitations**: Targets standard APA reporting formats (`t`, `F`, `χ²`, `r`, `z`); non-standard tables, one-tailed tests not explicitly marked, or Bayesian/non-parametric statistics outside these families are not automatically checked. Arithmetic consistency checks do not prove raw data integrity or design validity.

## Compatibility

- **DSH Host**: `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **Peer dependencies**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`, `@perrylink/dsh-core`

## Extensions & Advanced Usage

- **CI / editorial pipelines**: Export SARIF 2.1.0 via `stat_report` to annotate manuscript checks in pull requests or automated editorial reviews.
- **Local benchmark reproduction**: Run `pnpm run bench:stats` to reproduce the 30-case `dsh-research-bench` stats v0.1.0 evaluation locally.
- **Custom limits**: Adjust `maxChars`, `maxFindings`, or set `persist: false` for ephemeral in-memory checks on large drafts.

## FAQ

- **Why is a slightly different p-value still marked consistent?** Because reported values are rounded in manuscripts; `dsh-statcheck` applies `|recomputed - x| <= 0.5 * 10^-decimals + 0.001` to avoid false positives from normal rounding.
- **Does `stat_recompute` use two-tailed or one-tailed p-values?** Two-tailed for `t`, `r`, and `z`, and upper-tail for `F` and `χ²`.
- **Does this plugin upload manuscript text to any external server?** No. All parsing, distribution math, and reporting run locally offline with zero runtime dependencies.

## Ecosystem & Interoperability

Part of the DSH Research plugin family (see [docs/family.md](docs/family.md)). Emits REP v1 evidence records directly compatible with `dsh-research-core`, enabling downstream composition with literature ledgers, peer-review response letters, and retraction checks.

## Development & License

```bash
pnpm install
pnpm test
pnpm run bench:stats
pnpm run build
```

Licensed under the [Apache-2.0](LICENSE) License. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and [SECURITY.md](SECURITY.md) for notices and security reporting.
