# dsh-statcheck Screenshot Storyboard

Purpose: Guide real-environment UI/CLI screenshot captures for the DSH Plugin Market listing (`docs/MARKET-zh.md`, `docs/MARKET-en.md`) and social previews without fabricating outputs.

## Existing Verified Assets (Retained)

- `docs/assets/dsh-statcheck-tool-card-2026-12-13.png` — Tool overview card
- `docs/assets/dsh-statcheck-flow-v5-light.svg` — Extraction -> recomputation -> rounding-rule -> REP v1 flow diagram
- `docs/social-preview.png` — Repository social preview banner

## Planned Real-Environment Shots (1440×900, Light/Dark Sanitized)

1. **Shot 1 — Manuscript Scan (`stat_check`)**
   - **Scene**: DSH Console running `stat_check` on a sanitized sample results paragraph containing 1 consistent `t(df)`, 1 rounding-boundary `F(df1, df2)`, and 1 decision-inconsistent `χ²(df)`.
   - **Callouts**: Exact character offsets, recomputed p-value, rounding rule verdict, and persisted `.statcheck` REP v1 record path.
2. **Shot 2 — Single Statistic Verification (`stat_recompute`)**
   - **Scene**: Focused tool invocation of `stat_recompute` showing exact two-tailed (`t`/`r`/`z`) vs. upper-tail (`F`/`χ²`) computation and `|recomputed - x| <= 0.5 * 10^-decimals + 0.001` margin breakdown.
   - **Callouts**: Zero external network calls and zero runtime dependencies.
3. **Shot 3 — Review & CI Export (`stat_report` + Benchmark)**
   - **Scene**: Split view of rendered Markdown summary table and SARIF 2.1.0 snippet alongside `pnpm run bench:stats` output (`30 cases: precision 1.00, recall 1.00, F1 1.00, clean FPR 0.00`).
   - **Sanitization checklist**: No real author names, unpublished manuscript titles, local usernames, or tokens visible.
