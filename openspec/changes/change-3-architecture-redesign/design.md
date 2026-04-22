## Context

Change 1 建立了大盤體溫計與骨架；Change 2 建立了族群溫度、追蹤清單、獨立 Checklist 頁。與直雲作者討論後，確立三大儀表板定位（大盤/股票/ETF），族群功能移除，Checklist 整合進個股詳情頁（半自動 C 方案）。本 Change 是一次整體架構重構，所有頁面仍使用 Mock Data。

## Goals / Non-Goals

**Goals:**
- 重構 BottomNav 與路由為新 5 tabs：大盤/股票/ETF/追蹤/設定
- 移除族群溫度頁與獨立 Checklist 頁
- 新增股票列表頁（含搜尋入口與追蹤股票列表）
- 新增個股詳情頁（法人/量能/EPS/風險/半自動進場評分 7 條）
- 新增 ETF 列表頁與 ETF 詳情頁
- 升級追蹤清單為股票+ETF 混合，點擊導向詳情頁
- 大盤頁底部補上今日最強/最弱族群簡要信號

**Non-Goals:**
- API 串接（下一個 Change）
- 真實搜尋功能（搜尋框 UI 有，但不實作邏輯）
- 設定頁實作
- 動畫效果

## Decisions

### D1：路由採用巢狀結構（Nested Routes）
**決定**：`/stocks` 列表頁、`/stocks/:code` 詳情頁；`/etf` 列表頁、`/etf/:code` 詳情頁
**原因**：React Router v6 nested routes，URL 語意清楚；BottomNav 依 pathname startsWith 判斷 active tab

### D2：個股詳情頁由 stock code 決定渲染內容
**決定**：`/stocks/3017` → 從 `MOCK_STOCK_DETAILS` 找 code 對應資料渲染
**原因**：Mock 階段以 code 為 key；API 串接後改為 fetch call，元件不動

### D3：進場評分半自動設計（C方案）
**決定**：7 條中，條件 1~6 由系統從個股 mock data 自動計算燈號（唯讀顯示），條件 7「買紅不買綠」為 `useState<boolean>` 手動 toggle
**原因**：1~6 條的資料（法人/量能/族群地位/EPS趨勢/處置）已在詳情頁上方顯示，自動帶入避免重複操作；第 7 條需要用戶看盤判斷，無法自動

### D4：追蹤清單統一以 `type: 'stock' | 'etf'` 區分
**決定**：`WatchlistItem { type, code, name }` 簡單結構，點擊時依 type 導向 `/stocks/:code` 或 `/etf/:code`
**原因**：追蹤清單只需快速燈號，詳情交由對應詳情頁處理

### D5：ETF 詳情頁的資金輪動信號直接從 MOCK_MARKET_DATA 引用
**決定**：ETF 詳情頁的「00981A vs 0050」直接引用大盤 mock data 的 `etfComparison`
**原因**：資料源相同；API 串接後統一從 market endpoint 取

### D6：BottomNav active 判斷改用 `useMatch` / `startsWith`
**決定**：`/stocks` 和 `/stocks/:code` 都讓「股票」tab active；`/etf` 和 `/etf/:code` 都讓「ETF」tab active
**原因**：確保在詳情頁時 BottomNav 仍正確高亮父 tab

## Risks / Trade-offs

- **刪除 SectorCard/SubStockRow**：Change 2 建立的元件將被移除 → 在 archive 後清理，不影響 spec history
- **個股詳情頁資訊密度高**：7 個區塊可能過長 → 設計時用緊湊 spacing，重要區塊置頂
- **EPS mock 資料設計**：需設計近 3 個月月度自結資料結構，確保 interface 與後端 API 易對齊

## Migration Plan

1. 更新 types + mock data（新增 StockDetail / EtfDetail interfaces 與 constants）
2. 重構 App.tsx 路由（移除 sector/signal，新增 stocks/etf 巢狀路由）
3. 更新 BottomNav（新 5 tabs，active 邏輯改用 startsWith）
4. 刪除 SectorTemperaturePage / SignalPage / SectorCard / SubStockRow
5. 建立股票列表頁 + 個股詳情頁（含半自動 Checklist）
6. 建立 ETF 列表頁 + ETF 詳情頁
7. 升級追蹤清單頁
8. 大盤頁微調（加族群概覽列）
9. Build 驗證
