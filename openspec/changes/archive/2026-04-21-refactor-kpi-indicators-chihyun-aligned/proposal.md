# 重構大盤 KPI 指標：對齊直雲實際追蹤邏輯

## Why
目前 `MarketKpiPanel` 的 5 個指標（油價、夜盤、外資空單、比特幣、00981A vs 0050）是根據早期推測設計的。經爬取直雲 FB 粉專 2025-10 至 2026-04 所有貼文後發現：

- **比特幣**：0 篇提及，完全無文本支持。
- **油價 WTI**：僅在 2026 年美伊戰爭期間出現，非日常指標，且直雲的邏輯（「油價飆到前波高點 = 股市進場時機」）與現行分位數顯示相反。
- **外資空單**：最高頻指標（極高），但現行用「歷史分位數」，直雲實際使用「絕對口數 + 38,000 口閾值」。
- **00981A vs 0050**：直雲強調「00981A 強勢 = 本土資金主導」的概念正確，但沒有用「差 X%」的精確訊號。
- **外資現貨買超/賣超**：直雲幾乎每篇貼文都提及，與外資空單並列，目前完全未納入。

因此需要重構指標集與訊號邏輯，讓面板真正反映直雲追蹤的市場脈絡。

## What Changes
- **移除**：比特幣指標、油價 WTI 指標。
- **保留且修正**：外資空單改用絕對口數閾值（<35,000 口=🟢、35k–45k=🟡、>45k=🔴）。
- **保留**：台指期夜盤（邏輯正確）。
- **替換**：將「00981A vs 0050 差值」替換為「重要市場 ETF」指標，顯示多檔 ETF（主動式 00981A、00982A…加 0050）的平均當日漲幅。
- **新增**：外資現貨買超/賣超（億元）指標。
- **UI 調整**：`MarketKpiPanel` 由 5 列改為 4 列；綜合訊號由 N/5 改為 N/4；綜合燈號閾值改為 ≥3 green → 🟢、2 → 🟡、<2 → 🔴。
- **型別調整**：`MarketDashboardData` 移除 `oilPrice`、`bitcoin`、`twIndex`、`etfComparison`，新增 `foreignCash: ForeignCashData`、`keyEtfs: KeyEtfsData`；`foreignShort` 簡化為只含 `netShortContracts`。
- **連動修正**：`EtfListPage`、`EtfDetailPage` 改用 `keyEtfs.etfs` 查找 00981A / 0050 來計算資金輪動信號。

## Impact
- Affected specs: `market-temperature`（MODIFIED — KPI 組成、綜合訊號閾值、佈局）、`market-kpi-compact-panel`（MODIFIED — 列數與內容）。
- Affected code: `prototype/src/types/market.ts`、`prototype/src/utils/signals.ts`、`prototype/src/data/mockData.ts`、`prototype/src/components/MarketKpiPanel.tsx`、`prototype/src/pages/EtfListPage.tsx`、`prototype/src/pages/EtfDetailPage.tsx`。
- Evidence: `data/raw-posts.txt`（FB 爬文原始資料）、`data/indicator-analysis.md`（分析報告）。
