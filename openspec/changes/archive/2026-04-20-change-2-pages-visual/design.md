## Context

Change 1 已建立完整的專案骨架與大盤體溫計頁面，Dark Theme token、SignalDot、KpiCard、CompositeSignalCard 元件均已就緒。本 change 在此基礎上實作剩餘 3 個頁面，全部使用 Mock Data，不做 API 串接。目的是讓作者可以看到完整畫面並討論指標邏輯。

## Goals / Non-Goals

**Goals:**
- 族群溫度頁：8 族群卡片列表、點擊展開子股、頁頂強勢族群 banner
- 個股追蹤清單頁：5 支 mock 股票卡片，每張含 4 指標燈號 + 綜合進場燈 + 族群地位、FAB 按鈕
- 買進 Checklist 頁：大盤環境 3 項（from MOCK_MARKET_DATA）+ 個股條件 7 項可勾選 + 進場評分
- 沿用 Change 1 建立的所有 component、type、design token

**Non-Goals:**
- API 串接
- 真實搜尋股票（FAB 只 show alert）
- 設定頁實作
- 動畫效果

## Decisions

### D1：族群展開使用 `expandedId: string | null` state
**決定**：點擊族群卡片 toggle `expandedId`，展開時顯示子股列表  
**原因**：手機行為符合 accordion 模式，不需要額外路由；同一時間只展開一個族群

### D2：族群子股複用 `SignalDot` 顯示個股漲跌燈號
**決定**：子股列表直接用 `SignalDot` + 漲跌數字，不做完整 KpiCard  
**原因**：展開區域空間有限，保持緊湊；主要資訊是族群代表股

### D3：Watchlist 綜合進場燈邏輯 = 4 指標中 ≥ 3 個 green
**決定**：`calcWatchlistSignal()` 計算 4 指標 green 數量，≥3 → 🟢 / 2 → 🟡 / <2 → 🔴  
**原因**：與直雲選股框架一致（多數指標看多才值得關注）

### D4：Checklist 大盤環境 3 項直接從 `MOCK_MARKET_DATA` 衍生，不另設 state
**決定**：即時計算 `foreignShort.historicalPercentile < 30`、`taifexNight.changePercent > 0`、`taiguang.isNearHigh`  
**原因**：數據源已存在，避免重複維護；API 串接後自動生效

### D5：Checklist 個股條件勾選狀態用 `useState<boolean[]>`
**決定**：7 個 boolean 的陣列，index 對應每個條件  
**原因**：簡單直接，不需要 global state；頁面刷新後重置符合使用情境

### D6：族群卡片排序按今日漲幅降序
**決定**：mock data 預設照漲幅排列（不加動態排序）  
**原因**：mock 階段排序固定即可；視覺效果最直觀

## Risks / Trade-offs

- **族群子股展開高度**：若子股過多，展開區域可能過長 → 限制 mock 每族群 2~3 支即可
- **Checklist 頁面過長**：10 個項目可能超出一屏 → 使用緊湊 spacing，大盤 3 項較小卡、個股條件為列表行樣式

## Migration Plan

1. 擴充 `src/types/market.ts`（SectorData、WatchlistStock）
2. 擴充 `src/data/mockData.ts`（MOCK_SECTORS、MOCK_WATCHLIST）
3. 擴充 `src/utils/signals.ts`（calcWatchlistSignal）
4. 建立族群、個股相關子元件
5. 實作 3 個頁面（替換 placeholder）
6. build 驗證
