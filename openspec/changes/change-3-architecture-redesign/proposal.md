## Why

與直雲作者討論後，確立了產品核心定位：提供投資人一個能快速判斷「現在適不適合操作」的儀表板，分成大盤、個股（股票）、個股（ETF）三個維度。現有架構（族群溫度、獨立 Checklist）不符合此定位，需要整體重構導覽架構與頁面分工，確保每個 tab 的問題意識清晰。

## What Changes

- **移除**：族群溫度頁（`/sector`）、獨立 Checklist 頁（`/signal`）
- **重構 BottomNav**：體溫計/族群/追蹤/信號/設定 → **大盤/股票/ETF/追蹤/設定**
- **重構路由**：新增 `/stocks`、`/stocks/:code`、`/etf`、`/etf/:code`
- **新增 股票列表頁**（`/stocks`）：搜尋入口 + 追蹤中股票快速燈號列表
- **新增 個股詳情頁**（`/stocks/:code`）：法人動向 + 量能 + 自結EPS + 風險 + 半自動進場評分（7條，1~6自動、第7手動）
- **新增 ETF 列表頁**（`/etf`）：熱門 ETF 列表含快速燈號
- **新增 ETF 詳情頁**（`/etf/:code`）：追蹤表現 + 前5大成份股 + 00981A vs 0050 資金輪動信號
- **升級 追蹤清單**（`/watchlist`）：股票＋ETF 混合列表，點擊進入各別詳情頁
- 大盤頁（`/`）微調：新增今日最強/最弱族群簡要信號列
- 全部使用 Mock Data（API 串接為下一個 Change）

## Capabilities

### New Capabilities
- `stock-list-page`：股票列表頁（搜尋 + 追蹤股票概覽）
- `stock-detail-page`：個股詳情頁（法人/量能/EPS/風險/半自動進場評分）
- `etf-list-page`：ETF 列表頁（熱門 ETF + 快速燈號）
- `etf-detail-page`：ETF 詳情頁（追蹤表現/成份股/資金輪動）

### Modified Capabilities
- `project-scaffold`：路由重構、BottomNav 更換 5 tabs、移除 sector/signal 路由
- `market-temperature-page`：新增今日最強/最弱族群信號列（簡要 2 行）
- `watchlist-page`：升級為股票+ETF 混合清單，點擊導向個別詳情頁
- `mock-data-layer`：新增 StockDetail、EtfDetail、EtfHolding 相關 interfaces 與 mock constants

## Impact

- 刪除：`SectorTemperaturePage.tsx`、`SignalPage.tsx`（路由改走 stock detail）
- 刪除：`SectorCard.tsx`、`SubStockRow.tsx`（族群元件不再使用）
- 修改：`App.tsx`（路由）、`BottomNav.tsx`（5 tabs 更換）
- 新增：`StockListPage.tsx`、`StockDetailPage.tsx`、`EtfListPage.tsx`、`EtfDetailPage.tsx`
- 新增：個股/ETF 相關子元件
- 修改：`types/market.ts`（新增 interface）、`data/mockData.ts`（新增 constants）
