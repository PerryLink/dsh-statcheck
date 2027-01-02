# dsh-statcheck

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**零執行時期依賴的離線 APA 統計核驗外掛：自動重算 `t`、`F`、`χ²`、`r`、`z` 與 95% 信賴區間，輸出可追溯的 REP v1 證據記錄。**

- **相容性**：DSH `>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式）· Node `^24.22.3 || >=26.13.1`
- **授權條款**：Apache-2.0 · **執行時期依賴**：0

![dsh-statcheck 工具卡片](docs/assets/dsh-statcheck-tool-card-2026-12-13.png)

## 概覽

`dsh-statcheck` 從論文草稿或結果段落中擷取 APA 格式的統計檢定陳述，使用內建零依賴機率分佈函式重算精確 p 值與可選 95% 信賴區間，並依據公開舍入規則標記數值不一致與決策邊界偏差。每筆發現皆附精確字元區間與 REP v1 證據記錄，適用於投稿前自查、同儕審查與編輯部品質核驗。

## 快速開始

與 `dsh-research-core` 一併安裝：

```bash
dsh plugin --profile <name> add dsh-research-core dsh-statcheck
```

基本使用流程：

1. 呼叫 `stat_check` 傳入文字或工作區檔案路徑，擷取 APA 統計量（`t(df)`、`F(df1, df2)`、`χ²(df)`、`r(df)`、`z` 與可選 95% CI）。
2. 檢視標記的偏差項目與精確字元偏移，或呼叫 `stat_recompute` 單獨重算特定統計量。
3. 呼叫 `stat_report` 產生 Markdown 摘要表與 SARIF 2.1.0 報告，供審稿記錄或自動化流程使用。

## 核心能力

- **零依賴分佈計算引擎**：內建 Student `t`、Snedecor `F`、卡方 `χ²`、Pearson `r` 與標準常態 `z` 分佈，無需外部數值套件。
- **公開透明的舍入規則**：採用 `|recomputed - x| <= 0.5 * 10^-decimals + 0.001`，準確區分正常四捨五入與實質算術錯誤。
- **可追溯證據記錄**：保留精確字元起迄位置，並輸出與 `dsh-research-core` 相容的 REP v1 記錄。
- **基準測試驗證**：在 `dsh-research-bench` stats v0.1.0（透過 `pnpm run bench:stats` 執行 30 例）上達成 precision `1.00`、recall `1.00`、F1 `1.00`、clean FPR `0.00`。

## 工作原理

![dsh-statcheck 流程圖](docs/assets/dsh-statcheck-flow-v5-light.svg)

1. **擷取**：解析 APA 格式的 `t(df)`、`F(df1, df2)`、`χ²(df)`、`r(df)`、`z`、報告 `p` 運算子（`=`、`<`、`>`）與可選 95% 信賴區間，同時記錄字元範圍。
2. **重算**：對 `t`、`r`、`z` 計算雙尾 p 值，對 `F` 與 `χ²` 計算上尾 p 值。
3. **規則判定與報告**：套用 `|recomputed - x| <= 0.5 * 10^-decimals + 0.001` 判斷一致性，依設定將 REP v1 證據寫入 `.statcheck`，並輸出 Markdown 或 SARIF 2.1.0 報告。

## 命令、工具與介面

| 工具 | 用途 | 主要輸出 |
| :--- | :--- | :--- |
| `stat_check` | 掃描文字或手稿中的 APA 統計量（`t`、`F`、`χ²`、`r`、`z` 與可選 95% CI） | 含精確字元範圍、一致性判定與 REP v1 記錄的發現清單 |
| `stat_recompute` | 單獨重算一筆統計量的精確 p 值（`t`/`r`/`z` 雙尾，`F`/`χ²` 上尾） | 精確重算 p 值與舍入容差比對結果 |
| `stat_report` | 將 `stat_check` 結果格式化為審閱或自動化報告 | Markdown 摘要表 + SARIF 2.1.0 JSON |

## 設定

完整結構說明請見 [docs/configuration.md](docs/configuration.md)。

| 設定鍵 | 預設值 | 說明 |
| :--- | :--- | :--- |
| `enabled` | `true` | 是否啟用 `dsh-statcheck` 工具註冊 |
| `root` | `.statcheck` | 工作區內持久化 REP v1 記錄與報告的相對目錄 |
| `workspaceRoot` | `process.cwd()` | 檔案讀取與持久化輸出的工作區根目錄邊界 |
| `maxChars` | `2000000` | 單次 `stat_check` 呼叫允許的最大輸入字元數 |
| `maxFindings` | `500` | 單次掃描回傳的最大發現筆數 |
| `persist` | `true` | 是否將 REP v1 證據記錄持久化至 `root` |

## 安全邊界、權限與已知限制

- **純離線零網路**：所有解析與數值計算均在本機執行，無對外網路請求且零執行時期依賴。
- **工作區邊界**：檔案讀寫受限於 `workspaceRoot` 與 `root`（`.statcheck`），並受 `maxChars` 與 `maxFindings` 上限保護。
- **已知限制**：僅針對標準 APA 報告格式（`t`、`F`、`χ²`、`r`、`z`）；非標準表格、未明確標註的單尾檢定或貝氏／無母數檢定不會自動核驗。算術一致性不等同於原始資料真實性或研究設計正確性。

## 相容性

- **DSH 主程式**：`>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式）
- **Node.js**：`^24.22.3 || >=26.13.1`
- **同級依賴（Peer dependencies）**：`dsh-research-core ^0.1.0`、`@deepseek-ai/cordis`、`@deepseek-ai/schemastery`、`@perrylink/dsh-core`

## 擴充與進階用法

- **CI 與編審管線**：透過 `stat_report` 匯出 SARIF 2.1.0，整合至拉取請求或自動化編審檢核。
- **本機基準重現**：執行 `pnpm run bench:stats` 重現 `dsh-research-bench` stats v0.1.0 的 30 例評測。
- **自訂上限與暫態模式**：視長篇草稿調整 `maxChars`、`maxFindings`，或設 `persist: false` 進行無寫檔記憶體核驗。

## 常見問題

- **為何微小差異的 p 值仍判定為一致？** 論文中的統計量通常經過四捨五入，外掛採用 `|recomputed - x| <= 0.5 * 10^-decimals + 0.001` 以避免正常舍入造成的誤報。
- **`stat_recompute` 採用雙尾還是單尾？** `t`、`r`、`z` 採雙尾檢定，`F` 與 `χ²` 採上尾檢定。
- **手稿內容會上傳到外部伺服器嗎？** 不會。所有運算與報告均在本機離線完成。

## 生態與互通

屬於 DSH Research 研究外掛家族（詳見 [docs/family.md](docs/family.md)）。輸出之 REP v1 證據記錄可直接與 `dsh-research-core` 及文獻台帳、審稿回覆函、撤稿核查等外掛協作。

## 開發與授權

```bash
pnpm install
pnpm test
pnpm run bench:stats
pnpm run build
```

採用 [Apache-2.0](LICENSE) 授權條款。第三方聲明與安全回報請參閱 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) 與 [SECURITY.md](SECURITY.md)。
