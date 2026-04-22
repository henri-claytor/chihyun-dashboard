# 設計：KPI 指標重構

## Context
直雲的投資筆記 FB 粉專是本 App 指標設計的真實來源。經 2025-10 至 2026-04 全量爬文後，現行 5 指標有 2 個完全沒有文本支持（比特幣 0 篇、油價僅戰爭期情境性提及），1 個使用的數學模型與他實際追蹤邏輯不符（外資空單分位數 vs 絕對口數）。

## Goals
- 讓每個指標都可追溯到直雲的實際貼文或明確邏輯。
- 保持 UI 緊湊（單卡片 4 列 + 綜合結果列）。
- 替換而非增加：總指標數 5 → 4，以避免視覺擁擠。

## Decisions

### 指標集：4 項
| # | 指標 | 訊號邏輯 | 來源 |
|---|------|---------|------|
| 1 | 🏦 外資空單 | <35,000 口 🟢 / 35k–45k 🟡 / >45k 🔴 | 直雲：「38,000 以內都是低水位」 |
| 2 | 💰 外資現貨 | >+100 億 🟢 / ±100 億 🟡 / <-100 億 🔴 | 幾乎每篇貼文提及 |
| 3 | 🌙 台指期夜盤 | >+0.5% 🟢 / ±0.5% 🟡 / <-0.5% 🔴 | 戰事/特殊事件時使用 |
| 4 | 📈 主動式 ETF | 平均 >+1% 🟢 / 0~+1% 🟡 / <0% 🔴 | 直雲力推 00981A/00982A |

### 綜合訊號閾值
4 指標制：
- ≥3 green → 🟢 多頭
- 2 green → 🟡 觀望
- <2 green → 🔴 空頭

### 型別結構
```ts
interface ForeignShortData { netShortContracts: number; }  // 簡化
interface ForeignCashData { netBuySellBillion: number; }   // 新增
interface KeyEtfItem { name: string; changePercent: number; isActive: boolean; }
interface KeyEtfsData { etfs: KeyEtfItem[]; }
```

### 00981A vs 0050 的命運
雖然此比較在 ETF 頁作為「資金輪動信號」保留，但不再是主面板指標。計算來源從獨立的 `etfComparison` 改為在 `keyEtfs.etfs` 陣列中以 `name` 查找，避免資料重複。

## Alternatives Considered
- **保留 5 指標**：會使面板擁擠，且缺乏 FB 文本支持的指標拉低整體可信度。
- **新增而不移除**：指標數增到 6+ 後，行動裝置視覺負擔過重。
- **將「00981A 強於 0050」做為第 4 指標**：用戶明確指示「第四個項目應該是重要的市場 ETF」而非單純比較。

## Risks
- 若日後加入更多主動式 ETF，`KeyEtfsData.etfs` 陣列的平均值會被個別 ETF 拖累；可考慮加權或按 `isActive` 過濾。本次暫不處理。
