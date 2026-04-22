# Tasks

## 1. 研究與分析
- [x] 1.1 爬取直雲 FB 粉專 2025-10 至 2026-04 貼文（raw-posts.txt）
- [x] 1.2 撰寫指標分析報告（indicator-analysis.md）

## 2. 型別與訊號邏輯
- [x] 2.1 `types/market.ts`：移除 `OilPriceData`、`BitcoinData`、`TwIndexData`、`EtfComparisonData`；新增 `ForeignCashData`、`KeyEtfItem`、`KeyEtfsData`；簡化 `ForeignShortData`
- [x] 2.2 `utils/signals.ts`：移除 `calcOilSignal`、`calcBitcoinSignal`、`calcEtfComparisonSignal`；新增 `calcForeignCashSignal`、`calcKeyEtfsSignal`；修正 `calcForeignShortSignal` 改用絕對口數；調整 `calcCompositeSignal` 閾值為 ≥3/4 / 2/4 / <2

## 3. Mock 資料
- [x] 3.1 `data/mockData.ts`：更新 `MOCK_MARKET_DATA` 為新 schema（foreignShort、foreignCash、keyEtfs）

## 4. UI 元件
- [x] 4.1 `components/MarketKpiPanel.tsx`：由 5 列改為 4 列（外資空單、外資現貨、台指期夜盤、主動式 ETF）
- [x] 4.2 綜合結果列改為 "N/4 指標看多"
- [x] 4.3 加入 `fmtBillion` 輔助函式

## 5. 連動頁面修正
- [x] 5.1 `pages/EtfListPage.tsx`：資金輪動信號改用 `keyEtfs.etfs` 查找 00981A / 0050
- [x] 5.2 `pages/EtfDetailPage.tsx`：同上

## 6. 驗證
- [x] 6.1 `npm run build` 通過、0 TypeScript errors
- [ ] 6.2 `npm run dev` 開啟視覺驗證新 4 列面板呈現正確
