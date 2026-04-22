## Why

Change 1 完成了大盤體溫計頁面與專案骨架。在 API 串接之前，需要先把剩餘 3 個頁面的完整視覺建立起來，讓作者（直雲）能看到全貌、討論指標邏輯是否與選股思維一致，再決定後續調整方向。

## What Changes

- 將族群溫度頁（`/sector`）從 placeholder 升級為完整視覺，含 8 個族群卡片、展開子股、今日領漲 banner
- 將個股追蹤清單頁（`/watchlist`）從 placeholder 升級，含 5 支 mock 股票、4 指標燈號、綜合進場燈、FAB 新增按鈕
- 將買進 Checklist 頁（`/signal`）從 placeholder 升級，含大盤環境確認 3 項 + 個股進場條件 7 項可勾選、進場評分
- 新增 TypeScript types：`SectorData`、`WatchlistStock`、`ChecklistItem`
- 新增對應 mock data constants

## Capabilities

### New Capabilities
- `sector-temperature-page`: 族群溫度頁——族群排行卡片列表（含展開子股）、今日強勢族群 banner
- `watchlist-page`: 個股追蹤清單頁——股票卡片（4 指標燈號 + 綜合進場燈）、FAB 新增按鈕
- `signal-checklist-page`: 買進 Checklist 頁——大盤環境 3 項確認、個股條件 7 項可勾選、進場評分與重置

### Modified Capabilities
- `mock-data-layer`: 新增 `SectorData[]`、`WatchlistStock[]` mock constants；`ChecklistItem[]` 以 hardcode 定義於頁面 state

## Impact

- 修改：`prototype/src/data/mockData.ts`（新增族群、個股 mock）
- 修改：`prototype/src/types/market.ts`（新增 3 個 interface）
- 替換：`SectorTemperaturePage.tsx`、`WatchlistPage.tsx`、`SignalPage.tsx`（由 placeholder 升級為完整頁面）
- 新增：族群/個股相關子元件
