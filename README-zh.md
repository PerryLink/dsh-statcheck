<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-statcheck/main/docs/assets/dsh-statcheck-tool-card-2026-12-13.png" width="100%" alt="dsh-statcheck 真实工具结果卡片：DeepSeek Harness Web UI 中 stat_check 工具调用展开后的输入参数与工具真实返回的复算结果（4 个统计量：2 consistent、2 inconsistent，逐条给出报告值、复算 p=0.0500 / 0.0406、精确字符区间与 evidence id）以及同轮生成的 Markdown/SARIF 报告">

<sub>真实截图（2026-12-13，DSH <code>dsh-v0.3.0-rc.1</code>）：Web UI 对 <code>stat_check</code> 工具结果的真实渲染——输入为按 README 的 APA 报告格式构造的结果段（t / F / r / χ² 各一条，其中两条的 p 值故意与统计量不符），输出是工具真实返回的复算结果（4 个统计量：2 consistent、2 inconsistent，逐条给出报告值、复算 p=0.0500 / 0.0406、精确字符区间与 evidence id）以及同轮生成的 Markdown/SARIF 报告。会话由真实工具输出构造成 fixture 再交给宿主读取并渲染，非示意图。</sub>

# dsh-statcheck

当前版本 `0.1.12`。

**重算稿件报告的统计数据 —— 并把对不上的那些标出来。**

*这是算术，不是指控：每条 finding 都会给出报告的统计量、它实际蕴含的 p 值，以及它所依据的精确字符位置。*

[English](README.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## 它做什么

- 解析 APA 风格的报告：`t(df)`、`F(df1, df2)`、`χ²(df)`、`r(df)`、`z`，每一项都带邻近的 `p = …`、`p < …` 或 `p > …`，以及可选的 `95% CI [lo, hi]`。
- 用零依赖的分布函数，从报告的统计量重算 p 值（t/r/z 双尾，F/χ² 上尾）。
- 用报告值、重算值、字符区间与稳定的 issue code 标出自相矛盾之处。
- 校验 CI 与显著性是否一致（p 显著，但 CI 包含 0，就是矛盾）。
- 输出 Markdown 与 **SARIF 2.1.0**，并把被分析的文本注册为一条 REP v1 证据，其检查项就是这些 findings。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-statcheck/main/docs/assets/dsh-statcheck-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-statcheck/main/docs/assets/dsh-statcheck-flow-v5-light.svg" width="100%" alt="dsh-statcheck 结构图：APA 风格的报告被解析为统计量与报告 p 值，由统计量重算 p，再逐条判定 consistent / inconsistent 并给出精确字符区间；findings 汇总为 summary、一条 REP v1 证据，以及 Markdown/SARIF 输出；图内标签就是真实的工具名、检查名与 issue code">
</picture>

*结构：解析 → 重算 → 判定；`findings[]` 与 `summary` 是两条输出，`stat_report` 把它们渲染成 Markdown 与 SARIF 2.1.0。图内只有工具名、检查名与 issue code，五语共用同一张结构图。*

README 的 hero 已换成**真实工具结果截图** `docs/assets/dsh-statcheck-tool-card-2026-12-13.png`：`stat_check` 在按 README 的 APA 报告格式构造的结果段（t / F / r / χ² 各一条，其中两条的 p 值故意与统计量不符）上真实运行（本地执行 `tool.execute()` + `tool.output.render()`；输入是按工具 schema 构造的最小合法输入（`input_constructed: true`），构造说明记在同目录 `capture.json`），其输出经 `make-session.mjs` 构造成宿主校验通过的 v4 会话 fixture，再由隔离 `DSH_HOME` 中的 DSH dsh-v0.3.0-rc.1 Web UI 渲染并用 Playwright 截图（2026-12-13；采集管线见 [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)）。程序生成的旧 hero、流程图与演示图保留在 `docs/assets/` 供外链使用，均为示意图。

## 它不做什么

- **不重新分析数据。** 它无从判断报告的统计量是否适合该研究设计。
- **不做学术不端指控。** 一条 finding 的含义只是“报告的 p 无法由报告的统计量推出”。它是供人工复核的候选，绝不是对作者的定论。
- **不读 PDF/OCR。** 请先用 `dsh-doc-anchor` 抽取文本，再传入 `text` 或 `.txt/.md/.tex/.html` 路径。
- **不做模型/假设检查**，不做多重比较校正，也不做样本量推断。
- **不静默放宽容差。** 舍入规则固定且已写明；被标出的值始终是标出的。

## 兼容性

| | |
|---|---|
| DeepSeek Harness | **`dsh-v0.3.0-rc.1`**（2026-12-12 实测）；peer 区间 `>=0.1.2-rc.1 <0.2.0 \|\| >=0.1.5-alpha.1 <0.2.0 \|\| >=0.1.6-0 <0.2.0 \|\| >=0.1.7-0 <0.2.0 \|\| >=0.2.0-0 <0.4.0-0 \|\| >=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0 \|\| >=0.3.0-0 <0.4.0-0` |
| Node | `^22.19.0 \|\| >=24.9.0`（实测 `24.22.1`），仅 ESM |
| Peer | `@perrylink/dsh-research-core ^0.1.0`、`@deepseek-ai/cordis ^4.0.5-alpha.1 \|\| ~4.2.0-alpha.3`、`@deepseek-ai/dsh-tools`、`@deepseek-ai/schemastery ^3.18.5-alpha.1 \|\| ~3.20.0-alpha.3` |
| 运行时依赖 | **零** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-statcheck
dsh --profile <name> --dump-config | grep dsh-statcheck
dsh plugin --profile <name> remove dsh-statcheck
```

## 工具

### `stat_check`

`{ text?, path?, persist?, maxFindings? }` → `{ ok, summary, findings[], source, evidenceId?, recordPath? }`。

每条 finding：`statistic`、`df`、`text`、`charStart`、`charEnd`、`reported { statistic, p, pKind, pValue, ci? }`、`recomputed { p }`、`status`（`consistent`/`inconsistent`/`unparsed`）、`issue?`（`p-value`/`p-threshold`/`ci`/`format`/`df`）、`severity`、`detail`。

### `stat_recompute`

`{ statistic: 't'|'F'|'chi2'|'r'|'z', value, df[], p? }` → `{ ok, p, judgment? }`。
t/r/z 为双尾，F/χ² 为上尾。`p` 使用与 `stat_check` 相同的舍入规则。

### `stat_report`

`{ findings, text? }` → `{ ok, markdown, sarif, summary }`。SARIF 中每条不一致的 finding 对应一个 error 结果。传入原始稿件文本，才能把每条 finding 的 `charStart` 映射为真实的 SARIF `startLine`/`startColumn`；不传 `text` 时，区域退化为第 1 行加字符列（`properties.charStart`/`charEnd` 始终精确）。

### 错误码

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `TOO_LARGE` · `OUT_OF_DOMAIN` · `STORE_ERROR`

## 舍入规则（写明，不是调出来的）

报告的 `p = x` 视为一致，当且仅当 `|recomputed − x| ≤ 0.5 × 10^-decimals + 0.001`。
多出的 `0.001` 用来吸收一个事实：统计量本身也经常是四舍五入后报告的（例如 `t = 2.50` 蕴含 p ≈ .01855，通常写作 `.019`）。`p < X` 在重算值低于 `X` 时一致；`p > X` 在重算值高于 `X` 时一致。

## 配置

| 键 | 默认 | 含义 |
|---|---|---|
| `enabled` | `true` | `false` 时不挂载任何内容 |
| `root` | `.statcheck` | 存储与记录的根目录 |
| `workspaceRoot` | `process.cwd()` | 稿件路径必须解析到该目录内 |
| `maxChars` | `2000000` | 分析字符数上限（超出即失败，绝不截断） |
| `maxFindings` | `500` | 单次调用的 findings 上限 |
| `persist` | `true` | 写入快照与 REP 记录 |

## 评测

![dsh-statcheck 基准评测：30 条冻结统计用例的真实运行 —— 不一致 precision / recall / F1 均为 1，干净样本误报率为 0，整案完全一致率为 1](https://raw.githubusercontent.com/PerryLink/dsh-statcheck/main/docs/assets/dsh-statcheck-demo.gif)

*示意渲染（Illustrative mockup）：由真实命令输出渲染的示意帧，不是真实截图。*

*动图是基准适配器的真实 stdout：30 条冻结统计用例（`node bench/run-stats.mjs`，`BENCH_DIR` 指向冻结的 `dsh-research-bench` 检出，不联网；2026-11-21 复跑）。满分只描述这些构造好的临界值用例 —— 下面的范围警告依然适用。*

### 基准评测 —— `dsh-research-bench` stats v0.1.0（30 条用例）

```sh
pnpm run bench:stats
```

| 指标 | 值 |
|---|---:|
| 不一致 precision | **1.00** |
| 不一致 recall | **1.00** |
| 不一致 F1 | **1.00** |
| 干净样本误报率 | **0.00** |
| 标出时 issue 的准确率 | **1.00** |
| 整案完全一致率 | **1.00** |

逐案原始预测：[`bench/results-stats.json`](bench/results-stats.json)。

**范围警告**：数据集规模小、是合成的且干净（围绕已发表的临界值构造的 10 条一致句子 + 20 条不一致句子）。满分只说明解析器与重算逻辑在这些构造上与临界值标签一致；它**并不**估计真实稿件上的准确率。舍入规则与 issue code 都已写明，因此读者可以具体地不同意某条 finding。

### 测试

- **43 个测试，分布在 6 个文件**：对照已发表的临界值检验分布尾概率（t/F/χ²/r/z）；解析（所有统计族、偏移、阈值、CI、多统计量、无法解析）；判定（p 值、阈值、格式、CI、df、负的 F/χ² 定义域）；运行时（证据 + 合法 REP 记录、不产生证据冲突的重复检查、findings 上限的截断、文件与媒体类型、persist=false、路径逃逸、大小上限）；工具（schema、成功/失败、含重算 p 为 null 的 SARIF，以及由可选 text 提供的行列映射）；包契约。

## 已知限制（v0.1）

- 不建模单侧检验、Welch 分数自由度、多模型表格，以及“见 Table 2”这类正文内引用。
- 只解析 APA 风格的行内报告；表格中的 `p` 值不在范围内。
- CI 与 p 的一致性检查假设对同一效应做双侧检验，α = .05。
- 不做多重比较校正。
- SARIF 的行列映射需要可选的 `stat_report` `text`；不提供时，区域为第 1 行加字符列（精确的 `charStart`/`charEnd` 属性始终存在）。

## 许可

Apache-2.0。运行时不含任何第三方代码。

## 家族与致谢

<details>
<summary>展开全部插件</summary>

| 插件 | 状态 |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 已退役 — 见仓库 README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 已退役 — 见仓库 README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 已退役 — 见仓库 README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
