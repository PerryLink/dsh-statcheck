# Changelog

## [Unreleased]

## [0.1.20] - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## [0.1.19] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.1.18] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.1.17] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.16] - 2026-12-22

- Migrate peer/dev dependency from scoped `@perrylink/dsh-research-core` to bare `dsh-research-core`.

## [0.1.15] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.14] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.

## [0.1.13] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.12] - 2026-12-15

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies aligned to the 0.3 line.

### Fixed

- Docs: fix the version line in `README.md` — the English edition carried the Chinese sentence — and add the version line to the Chinese, Spanish, Portuguese and Hindi READMEs (`0.1.11`). No code/API change.

## [0.1.11] - 2026-12-13

### Changed

- Docs: the five-language README hero is now a **real tool-result-card screenshot** instead of an illustrative banner — `docs/assets/dsh-statcheck-tool-card-2026-12-13.png`, captured with Playwright from the live DeepSeek Harness `dsh-v0.3.0-rc.1` Web UI rendering a fixture session whose tool result is this plugin's genuine `stat_check` output on a constructed APA-style results paragraph (4 statistics: 2 consistent, 2 inconsistent; each inconsistent report carries the reported p, the recomputed p 0.0500 / 0.0406, the exact character range and the REP evidence id). The same turn renders the Markdown/SARIF report with `stat_report`. `capture.json` / `screenshots.json` (new) record the capture as `real: true` together with the session fixture, generation command, selectors, assertions, sha256 and how the input was constructed (`input_constructed: true`). README version line synced to 0.1.11; `src/version.ts` bumped with `package.json`. Generated banner/flow/demo images stay in docs/assets as illustrative mockups. No code/API change.

## [0.1.10] - 2026-12-13

### Changed

- Docs structure: added the canonical PerryLink family table where missing, made relative image URLs absolute (raw.githubusercontent.com), and added a compatibility section where absent. No code/API change.

## [0.1.9] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.1.8] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.1.7] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.6] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.5] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.1.4] - 2026-11-22

### Changed

- Marketplace display metadata: icon, localized title/description, author.

## [0.1.3] - 2026-11-22

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.1 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.1] - 2026-11-08

### Changed

- Release-engineering refresh: CHANGELOG accuracy, package metadata and authors; no runtime changes.

## [0.1.0] - 2026-11-08

### Fixed

- Re-checking unchanged text no longer fails with `STORE_ERROR`: evidence
  identity is the immutable snapshot plus the findings, and retrieval times
  come from the snapshot, so unchanged analysis dedupes while a different
  findings cap produces distinct evidence.
- `stat_report` no longer throws when a finding's recomputed p is `null` (the
  JSON form of the NaN emitted for an impossible df); Markdown shows `n/a` and
  SARIF records `recomputedP: null`.
- A per-call `maxFindings` is clamped to the configured hard cap instead of
  overriding it.
- Negative F and χ² values are rejected as out of domain instead of being
  mapped to p = 1.
- `stat_report` accepts an optional `text` and maps each finding's `charStart`
  to a real SARIF line/column; without it the old line-1 fallback remains.

First release: statistical consistency checking.

### Added

- `stat_check`: APA-style parsing of t/F/χ²/r/z with p values and 95% CIs,
  recomputation of p (two-tailed t/r/z, upper-tail F/χ²) from zero-dependency
  distributions, and self-consistency findings with exact character locators.
- `stat_recompute`: single-statistic recomputation with the same documented
  rounding rule.
- `stat_report`: Markdown table and SARIF 2.1.0 output.
- REP v1 integration: the analyzed text becomes an immutable snapshot, findings
  become evidence checks (pass/fail/skipped), and a sealed-able record is written.
- Distribution implementations validated against published critical values
  (t, F, χ², r, z) in the test suite.
- 42 tests; benchmark on `dsh-research-bench` stats v0.1.0 (30 cases): precision
  1.00, recall 1.00, clean false-positive rate 0.00, exact accuracy 1.00.

### Notes

- Findings mean "the reported p does not follow from the reported statistic";
  they are not misconduct claims and are not a substitute for a statistician.
- One-sided tests, Welch fractional df and table-embedded statistics are out of
  scope in v0.1.
