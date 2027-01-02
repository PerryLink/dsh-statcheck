# dsh-statcheck (APA Statistical Consistency Verification)

An offline, zero-runtime-dependency plugin for verifying APA-reported statistics (`t`, `F`, `χ²`, `r`, `z`, and optional 95% confidence intervals) under an explicit rounding rule, emitting traceable REP v1 evidence records.

![dsh-statcheck tool card](assets/dsh-statcheck-tool-card-2026-12-13.png)

## Who It Is For

- **Pre-submission checks**: Scan manuscript drafts and results sections to catch arithmetic or decision-boundary discrepancies before journal submission.
- **Peer review & editorial QA**: Export exact character-offset findings as Markdown summary tables and SARIF 2.1.0 reports for review logs or automated gates.
- **Traceable research workflows**: Emit REP v1 records compatible with `dsh-research-core` for downstream use with literature ledgers and response letters.

## Key Capabilities

- **`stat_check`**: Parses APA-style `t(df)`, `F(df1, df2)`, `χ²(df)`, `r(df)`, `z`, and optional 95% CIs with exact character spans, consistency flags, and REP v1 records.
- **`stat_recompute`**: Independently recomputes exact p-values (two-tailed for `t`/`r`/`z`, upper-tail for `F`/`χ²`) and evaluates `|recomputed - x| <= 0.5 * 10^-decimals + 0.001`.
- **`stat_report`**: Generates structured Markdown summary tables and SARIF 2.1.0 JSON output.
- **Verified benchmark**: On `dsh-research-bench` stats v0.1.0 (30 cases via `pnpm run bench:stats`): precision `1.00`, recall `1.00`, F1 `1.00`, clean FPR `0.00`.

## Workflow

![dsh-statcheck flow diagram](assets/dsh-statcheck-flow-v5-light.svg)

## Installation & Configuration

```bash
dsh plugin --profile <name> add dsh-research-core dsh-statcheck
```

Key configuration options (see `docs/configuration.md` for full schema):

- `enabled` (default `true`): Toggle tool registration.
- `root` (default `.statcheck`): Workspace-relative directory for REP v1 records and reports.
- `workspaceRoot` (default `process.cwd()`): Root boundary for file reads and persistence.
- `maxChars` (default `2000000`) & `maxFindings` (default `500`): Per-scan input and output bounds.
- `persist` (default `true`): Persist REP v1 artifacts to disk.

## Security Boundary & Compatibility

- **Offline & zero runtime dependencies**: Pure local computation; manuscript text is never transmitted externally.
- **Scope**: Confined to `workspaceRoot` and `root`; arithmetic verification checks reported numbers against distributions and does not validate raw data or experimental design.
- **Compatibility**: DSH `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node `^24.22.3 || >=26.13.1` · Apache-2.0.
