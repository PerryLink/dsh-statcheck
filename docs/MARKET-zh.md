# dsh-statcheck（APA 统计一致性核验）

离线、零运行时依赖的学术统计核验插件：自动提取论文中的 APA 统计量（`t`、`F`、`χ²`、`r`、`z` 及可选 95% 置信区间），依据公开舍入规则重算精确 p 值并生成可追溯的 REP v1 证据记录。

![dsh-statcheck 工具卡片](assets/dsh-statcheck-tool-card-2026-12-13.png)

## 适用场景

- **投稿前自查**：快速扫描结果段落与手稿文件，定位报告 p 值与检验统计量之间的算术或显著性阈值偏差。
- **同行评审与编辑核验**：输出含精确字符定位的 Markdown 摘要表与 SARIF 2.1.0 报告，便于审稿意见归档与自动化质检。
- **研究证据链沉淀**：生成符合 `dsh-research-core` 规范的 REP v1 证据记录，与文献台账、审稿回复函等研究插件衔接。

## 核心能力

- **`stat_check`**：批量解析 APA 格式的 `t(df)`、`F(df1, df2)`、`χ²(df)`、`r(df)`、`z` 及可选 95% 置信区间，返回字符起止位置、一致性判定与 REP v1 记录。
- **`stat_recompute`**：针对单条统计量独立重算精确 p 值（`t`/`r`/`z` 为双尾，`F`/`χ²` 为上尾），并用公开公式 `|recomputed - x| <= 0.5 * 10^-decimals + 0.001` 比对舍入容差。
- **`stat_report`**：将核验结果导出为可读的 Markdown 汇总表与标准 SARIF 2.1.0 JSON。
- **实测基准**：在 `dsh-research-bench` stats v0.1.0（30 例，`pnpm run bench:stats`）上达到 precision `1.00`、recall `1.00`、F1 `1.00`、clean FPR `0.00`。

## 工作流程

![dsh-statcheck 流程图](assets/dsh-statcheck-flow-v5-light.svg)

## 安装与配置

```bash
dsh plugin --profile <name> add dsh-research-core dsh-statcheck
```

关键配置项（完整说明见 `docs/configuration.md`）：

- `enabled`（默认 `true`）：控制工具注册开关。
- `root`（默认 `.statcheck`）：工作区内 REP v1 证据与报告的存储目录。
- `workspaceRoot`（默认 `process.cwd()`）：文件读取与落盘的根目录边界。
- `maxChars`（默认 `2000000`）与 `maxFindings`（默认 `500`）：单次扫描输入与结果上限。
- `persist`（默认 `true`）：是否将 REP v1 证据持久化写入磁盘。

## 安全边界与兼容性

- **纯本地零网络**：零运行时 npm 依赖，不向任何外部服务上传手稿内容。
- **边界约束**：仅在 `workspaceRoot` 与 `root` 范围内读写，算术核验不替代原始数据审计或研究设计审查。
- **兼容环境**：DSH `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式）· Node `^24.22.3 || >=26.13.1` · Apache-2.0。
