# dsh-statcheck

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**ランタイム依存ゼロで APA 形式の統計報告値（`t`・`F`・`χ²`・`r`・`z` および 95% 信頼区間）をオフライン検算し、追跡可能な REP v1 証跡レコードを生成します。**

- **互換性**: DSH `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応）· Node `^24.22.3 || >=26.13.1`
- **ライセンス**: Apache-2.0 · **ランタイム依存**: 0

![dsh-statcheck ツールカード](docs/assets/dsh-statcheck-tool-card-2026-12-13.png)

## 概要

`dsh-statcheck` は論文原稿から APA 形式の統計検定記述を抽出し、内蔵のゼロ依存確率分布エンジンで正確な p 値と任意の 95% 信頼区間を再計算します。明示された丸め許容ルールに基づき計算不整合や有意水準境界のズレを検出し、正確な文字位置と REP v1 証跡レコードを出力します。

## クイックスタート

`dsh-research-core` とあわせてインストールします：

```bash
dsh plugin --profile <name> add dsh-research-core dsh-statcheck
```

基本的な手順：

1. テキストまたはワークスペース内のファイルパスを指定して `stat_check` を実行し、`t(df)`、`F(df1, df2)`、`χ²(df)`、`r(df)`、`z` および任意の 95% CI を抽出します。
2. 検出された不整合と文字範囲を確認するか、`stat_recompute` で単一の統計量を個別に再計算します。
3. `stat_report` で Markdown 集計表と SARIF 2.1.0 レポートを出力します。

## 主な機能

- **ゼロ依存の確率分布エンジン**: 外部数値パッケージなしで Student `t`、Snedecor `F`、カイ二乗 `χ²`、Pearson `r`、標準正規 `z` 分布を計算します。
- **明示的な丸めルール**: `|recomputed - x| <= 0.5 * 10^-decimals + 0.001` を適用し、通常の丸め誤差と実際の計算不整合を切り分けます。
- **追跡可能な証跡レコード**: 正確な文字開始・終了オフセットを保持し、`dsh-research-core` 互換の REP v1 レコードを生成します。
- **ベンチマーク検証済み**: `dsh-research-bench` stats v0.1.0（`pnpm run bench:stats` の 30 ケース）で precision `1.00`、recall `1.00`、F1 `1.00`、clean FPR `0.00` を達成しています。

## 動作の仕組み

![dsh-statcheck フロー図](docs/assets/dsh-statcheck-flow-v5-light.svg)

1. **抽出**: APA 形式の `t(df)`、`F(df1, df2)`、`χ²(df)`、`r(df)`、`z`、報告された `p` 演算子（`=`、`<`、`>`）、および任意の 95% CI を文字位置付きで解析します。
2. **再計算**: `t`・`r`・`z` は両側 p 値、`F`・`χ²` は上側 p 値を算出します。
3. **判定とレポート**: `|recomputed - x| <= 0.5 * 10^-decimals + 0.001` で整合性を判定し、必要に応じて `.statcheck` に REP v1 証跡を保存して Markdown / SARIF 2.1.0 形式で出力します。

## コマンド・ツール・UI

| ツール | 用途 | 主な出力 |
| :--- | :--- | :--- |
| `stat_check` | テキストや原稿から APA 統計量（`t`・`F`・`χ²`・`r`・`z`・任意 95% CI）を検査 | 正確な文字範囲、整合性ステータス、REP v1 レコード |
| `stat_recompute` | 単一統計量の正確な p 値を再計算（`t`/`r`/`z` 両側、`F`/`χ²` 上側） | 再計算 p 値と丸め許容範囲の比較結果 |
| `stat_report` | `stat_check` の結果をレビューや自動化向けに整形 | Markdown サマリー表 + SARIF 2.1.0 JSON |

## 設定

完全なスキーマは [docs/configuration.md](docs/configuration.md) を参照してください。

| キー | デフォルト | 説明 |
| :--- | :--- | :--- |
| `enabled` | `true` | `dsh-statcheck` ツール登録の有効／無効 |
| `root` | `.statcheck` | REP v1 証跡およびレポートの保存先（ワークスペース相対） |
| `workspaceRoot` | `process.cwd()` | ファイル読み込み・保存の境界となるルートディレクトリ |
| `maxChars` | `2000000` | `stat_check` 1 回あたりの最大入力文字数 |
| `maxFindings` | `500` | 1 回のスキャンで返す最大検出件数 |
| `persist` | `true` | `root` 配下に REP v1 証跡を永続化するかどうか |

## セキュリティ境界・権限・既知の制限

- **完全オフライン・依存ゼロ**: 外部通信を一切行わず、ランタイム npm 依存ゼロでローカル計算します。
- **ワークスペース境界**: ファイルアクセスと出力は `workspaceRoot` と `root`（`.statcheck`）内に制限され、`maxChars` と `maxFindings` で上限管理されます。
- **既知の制限**: 標準的な APA 表記（`t`、`F`、`χ²`、`r`、`z`）が対象です。非標準表、明記のない片側検定、ベイズ統計やノンパラメトリック検定は自動検算の対象外です。また算術的整合性は生データの妥当性や研究設計の正しさを保証するものではありません。

## 互換性

- **DSH ホスト**: `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応）
- **Node.js**: `^24.22.3 || >=26.13.1`
- **ピア依存（Peer dependencies）**: `dsh-research-core ^0.1.0`、`@deepseek-ai/cordis`、`@deepseek-ai/schemastery`、`@perrylink/dsh-core`

## 拡張と高度な使い方

- **CI・編集ワークフロー統合**: `stat_report` の SARIF 2.1.0 出力を用いてプルリクエストや自動査読チェックに組み込めます。
- **ローカルベンチマーク再現**: `pnpm run bench:stats` で `dsh-research-bench` stats v0.1.0（30 ケース）をローカル再実行できます。
- **上限調整とメモリ内実行**: 大規模原稿向けに `maxChars` / `maxFindings` を調整し、`persist: false` でファイル出力なしの一時検算が可能です。

## よくある質問

- **わずかに異なる p 値が整合と判定されるのはなぜですか？** 原稿上の丸め桁数を考慮し、`|recomputed - x| <= 0.5 * 10^-decimals + 0.001` を適用して誤検出を防いでいるためです。
- **`stat_recompute` は両側・片側のどちらですか？** `t`・`r`・`z` は両側、`F`・`χ²` は上側 p 値を計算します。
- **原稿テキストは外部サーバーに送信されますか？** いいえ。解析からレポート生成まですべてローカルでオフライン実行されます。

## エコシステムと相互運用性

DSH Research プラグインファミリーの一部です（詳細は [docs/family.md](docs/family.md)）。`dsh-research-core` 互換の REP v1 証跡を出力するため、文献台帳・査読回答書・撤回チェック系プラグインと連携できます。

## 開発とライセンス

```bash
pnpm install
pnpm test
pnpm run bench:stats
pnpm run build
```

[Apache-2.0](LICENSE) ライセンスの下で公開されています。詳細は [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) および [SECURITY.md](SECURITY.md) を参照してください。
