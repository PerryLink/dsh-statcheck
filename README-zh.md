# dsh-statcheck

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]() [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[English](README.md) | 简体中文

**本地重算 APA 报告中的 t、F、χ²、r、z 统计量 p 值，定位舍入或显著性决策不一致，并输出 REP 证据与 SARIF 2.1.0 报告。**

![dsh-statcheck 在 DeepSeek Harness Web UI 中的工具结果卡片](docs/assets/dsh-statcheck-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-alpha.1 <0.5.0-0` · Node `^22.19.0 || >=24.9.0` · Apache-2.0 · 零运行时依赖
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**3,887**（2026-11-08 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-statcheck)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 简介

`dsh-statcheck` 扫描稿件中的 APA 格式统计报告（`t(df)`、`F(df1, df2)`、`χ²(df)`、`r(df)` 与 `z`），以零外部依赖在本地精确重算 p 值，校验可选 95% 置信区间与显著性结论的一致性，并返回精确字符范围与 REP v1 证据。在 `dsh-research-bench` stats v0.1.0 基准（30 条用例，运行 `pnpm run bench:stats`）上，精确率、召回率与 F1 均为 1.00，干净样本误报率为 0.00。

## 快速上手

安装插件及 `dsh-research-core`：

```bash
dsh plugin --profile <name> add dsh-research-core dsh-statcheck
```

在 DeepSeek Harness 中配置插件：

```yaml
plugins:
  "dsh-statcheck":
    enabled: true
    root: ".statcheck"
    maxFindings: 500
    persist: true
```

对稿件文本或工作区文件运行 `stat_check`，对单个统计量运行 `stat_recompute`，并通过 `stat_report` 导出 Markdown 或 SARIF 2.1.0 报告。

## 核心能力

- **APA 统计一致性核查（`stat_check`）**：提取 `t(df)`、`F(df1, df2)`、`χ²(df)`、`r(df)` 与 `z` 报告，重算 p 值并核对可选 95% 置信区间与显著性结论，给出精确字符偏移与 REP v1 证据。
- **单点 p 值重算（`stat_recompute`）**：根据自由度与统计量值直接计算 `t`/`r`/`z` 的双尾 p 值及 `F`/`χ²` 的上尾 p 值。
- **舍入容差判定规则**：采用 `|recomputed - x| <= 0.5 * 10^-decimals + 0.001`，避免将合规的 APA 小数位舍入误报为错误。
- **Markdown 与 SARIF 2.1.0 导出（`stat_report`）**：输出审阅友好的 Markdown 表格或可直接接入 CI 流水线的 SARIF 2.1.0 报告。

## 工作原理

![dsh-statcheck 统计解析与 p 值重算流程图](docs/assets/dsh-statcheck-flow-v5-light.svg)

`stat_check` 从本地文本中解析 APA 统计表达式及字符区间，调用与 `stat_recompute` 一致的分布尾概率算法（`t`/`r`/`z` 为双尾，`F`/`χ²` 为上尾），按舍入容差规则比对报告值与重算值，并检查可选 95% 置信区间一致性；开启 `persist` 时将 REP v1 证据落盘至 `.statcheck`。

## 命令、工具与界面

| 工具 | 用途 | 核心输出 |
|---|---|---|
| `stat_check` | 扫描 APA 格式 `t`/`F`/`χ²`/`r`/`z` 报告并核验 p 值与 95% CI | 精确字符区间、不一致标记、REP v1 证据 |
| `stat_recompute` | 对单个统计量与自由度重算精确 p 值 | 双尾（`t`/`r`/`z`）或上尾（`F`/`χ²`）p 值 |
| `stat_report` | 面向人工复核或 CI 流水线格式化核查结果 | Markdown 汇总表 + SARIF 2.1.0 报告 |

## 配置

支持 `enabled`（`true`）、`root`（`.statcheck`）、`workspaceRoot`（`process.cwd()`）、`maxChars`（`2000000`）、`maxFindings`（`500`）和 `persist`（`true`）。完整配置说明见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **纯本地零外联**：零网络请求、零运行时依赖，所有解析与数值计算均在本地进程内完成。
- **输入与结果上限**：单次输入超过 `maxChars`（`2,000,000`）会被拒绝，发现条目上限为 `maxFindings`（`500`）。
- **工作区目录隔离**：启用 `persist` 时仅写入 `workspaceRoot` 下的 `root` 目录。
- **统计适用范围**：针对 APA 规范的 `t`、`F`、`χ²`、`r`、`z` 报告；单尾检验、多重比较校正 p 值（如 Bonferroni/FDR）或非 APA 表格需结合上下文人工复核。

## 兼容性

- **DeepSeek Harness**：`>=0.4.0-alpha.1 <0.5.0-0`
- **Node.js**：`^22.19.0 || >=24.9.0`
- **对等依赖**：`dsh-research-core ^0.1.0`、`@deepseek-ai/cordis`、`@deepseek-ai/schemastery`
- **运行时依赖**：无（零依赖）

## 扩展与进阶

- **复现基准评测**：执行 `pnpm run bench:stats` 可在 `dsh-research-bench` stats v0.1.0（30 条用例）上复现 1.00 精确率、1.00 召回率、1.00 F1 与 0.00 干净样本误报率。
- **搭配 `dsh-research-skills`**：在 `manuscript-preflight` 技能中联动 `stat_check`，在投稿前自动拦截统计报告笔误。

## FAQ

**`dsh-statcheck` 如何避免因保留小数导致的误报？**
插件使用容差规则 `|recomputed - x| <= 0.5 * 10^-decimals + 0.001`，正常四舍五入不会被误判为统计不一致。

**`stat_recompute` 默认采用哪种尾部检验？**
`t`、`r`、`z` 采用双尾检验，`F` 与 `χ²` 采用上尾检验。

**运行本插件需要安装 R 或 Python 吗？**
不需要。全部统计分布计算均以纯 TypeScript 实现，零运行时依赖。

## 生态与互操作

`dsh-statcheck` 产出的 REP v1 证据与 `dsh-research-core`、`dsh-research-skills`（`manuscript-preflight`）及 `dsh-research-report` 原生兼容。完整 PerryLink 插件家族见 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
pnpm install
pnpm test
pnpm run bench:stats
pnpm run build
```

基于 [Apache-2.0](LICENSE) 许可证开源。

<!-- automd:footer -->
<!-- /automd:footer -->
