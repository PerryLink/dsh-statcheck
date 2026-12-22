# Configuration & Tool Reference (`dsh-statcheck`)

## Plugin Configuration

| Key | Type | Default | Description |
|---|---|---|---|
| `enabled` | `boolean` | `true` | Set to `false` to disable mounting all tools. |
| `root` | `string` | `.statcheck` | Output root for REP snapshots and records. |
| `workspaceRoot` | `string` | `process.cwd()` | Manuscript paths must resolve strictly inside this directory. |
| `maxChars` | `number` | `2000000` | Analyzed-character cap (exceeding fails loudly rather than truncating). |
| `maxFindings` | `number` | `500` | Maximum findings returned per call. |
| `persist` | `boolean` | `true` | Store analyzed text snapshot and REP v1 record. |

## Tools

| Tool | Inputs | Outputs |
|---|---|---|
| `stat_check` | `{ text?, path?, persist?, maxFindings? }` | `{ ok, summary, findings[], source, evidenceId?, recordPath? }` — parses APA `t(df)`, `F(df1, df2)`, `χ²(df)`, `r(df)`, `z`, recomputes p-values, checks optional `95% CI [lo, hi]`, and emits exact character ranges. |
| `stat_recompute` | `{ statistic: 't'\|'F'\|'chi2'\|'r'\|'z', value, df[], p? }` | `{ ok, p, judgment? }` — two-tailed for `t`/`r`/`z`, upper-tail for `F`/`χ²`. |
| `stat_report` | `{ findings, text? }` | `{ ok, markdown, sarif, summary }` — Markdown summary and SARIF 2.1.0 (maps `charStart` to real line/column when `text` is provided). |

## Rounding Rule & Error Codes

- Consistency rule: reported `p = x` is consistent when `|recomputed - x| <= 0.5 * 10^(-decimals) + 0.001`; `p < X` requires `recomputed < X`; `p > X` requires `recomputed > X`.
- Issue codes: `p-value`, `p-threshold`, `ci`, `format`, `df`.
- Error codes: `INVALID_INPUT`, `NOT_FOUND`, `PATH_ESCAPE`, `NOT_A_FILE`, `TOO_LARGE`, `OUT_OF_DOMAIN`, `STORE_ERROR`.
