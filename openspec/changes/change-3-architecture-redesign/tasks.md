## 1. 擴充型別與 Mock 資料

- [x] 1.1 在 `prototype/src/types/market.ts` 新增：`MonthlyEps`、`StockDetail`、`EtfHolding`、`EtfDetail` interfaces
- [x] 1.2 在 `prototype/src/data/mockData.ts` 新增 `MOCK_STOCK_DETAILS: Record<string, StockDetail>`，含 5 支股票（3017/2382/2308/2383/6016），各有 monthlyEps 近3月、pricePosition
- [x] 1.3 新增 `MOCK_ETF_LIST: EtfDetail[]`（0050/006208/00981A/00933B）
- [x] 1.4 新增 `MOCK_ETF_DETAILS: Record<string, EtfDetail>`，各含 topHoldings 5筆

## 2. 路由與導覽重構

- [x] 2.1 重寫 `prototype/src/App.tsx`：移除 `/sector`、`/signal`；新增 `/stocks`、`/stocks/:code`、`/etf`、`/etf/:code`
- [x] 2.2 重寫 `prototype/src/components/BottomNav.tsx`：更換 5 tabs 為 大盤/股票/ETF/追蹤/設定；active 判斷改用 `useLocation().pathname.startsWith(tab.path)`

## 3. 清理舊元件與頁面

- [x] 3.1 刪除 `prototype/src/pages/SectorTemperaturePage.tsx`
- [x] 3.2 刪除 `prototype/src/pages/SignalPage.tsx`
- [x] 3.3 刪除 `prototype/src/components/SectorCard.tsx`
- [x] 3.4 刪除 `prototype/src/components/SubStockRow.tsx`

## 4. 股票列表頁

- [x] 4.1 建立 `prototype/src/pages/StockListPage.tsx`：頁面標題「股票」
- [x] 4.2 實作搜尋框 UI（`<input>`），onClick 觸發 `alert('搜尋功能開發中')`
- [x] 4.3 渲染 MOCK_WATCHLIST 股票列表，每列：名稱+代號、現價+漲跌幅、進場燈、點擊導向 `/stocks/:code`

## 5. 個股詳情頁子元件

- [x] 5.1 建立 `prototype/src/components/DetailSection.tsx`：通用區塊容器，props `title: string`、`children`；深色卡片 + 小標題
- [x] 5.2 建立 `prototype/src/components/EpsChart.tsx`：簡易橫向 EPS 顯示，3個月 EPS + 月增率 + 趨勢燈

## 6. 個股詳情頁

- [x] 6.1 建立 `prototype/src/pages/StockDetailPage.tsx`：用 `useParams<{ code: string }>()` 取得 code，從 MOCK_STOCK_DETAILS 取資料
- [x] 6.2 實作頭部：股票名稱+代號、現價+漲跌幅、族群名稱、一哥/二線 badge、← 返回按鈕
- [x] 6.3 實作「法人動向」區塊：投信（連買N日）/ 外資 / 自營商，各一行 IndicatorRow
- [x] 6.4 實作「量能狀態」區塊：volume.ratio 顯示 + calcVolumeSignal 燈號
- [x] 6.5 實作「自結 EPS」區塊：引入 EpsChart，顯示近3月 EPS 趨勢
- [x] 6.6 實作「風險提示」區塊：處置狀態 + 股價位置（pricePosition 轉中文）
- [x] 6.7 實作「進場評分」區塊（半自動 Checklist）：
  - 條件 1~6 自動計算：投信連買>3日 / 外資買超 / 量放大 / 非處置 / EPS成長 / 非近高點
  - 條件 7 手動 `useState<boolean>`：買紅不買綠 toggle checkbox
  - 底部顯示 X/7 條件符合 + calcChecklistSignal 燈號

## 7. ETF 列表頁

- [x] 7.1 建立 `prototype/src/pages/EtfListPage.tsx`：頁面標題「ETF」
- [x] 7.2 頁頂資金輪動 banner：從 MOCK_MARKET_DATA.etfComparison 計算，顯示 00981A vs 0050 信號
- [x] 7.3 渲染 MOCK_ETF_LIST 列表，每列：代號+全名、現價+漲跌幅、折溢價、適合度燈、點擊導向 `/etf/:code`

## 8. ETF 詳情頁

- [x] 8.1 建立 `prototype/src/pages/EtfDetailPage.tsx`：用 `useParams<{ code: string }>()` 取得 code，從 MOCK_ETF_DETAILS 取資料
- [x] 8.2 實作頭部：代號+全名、現價+漲跌幅、折溢價 badge、← 返回按鈕
- [x] 8.3 實作「追蹤表現」區塊：本月 ETF 報酬 vs 指數報酬 + 追蹤誤差
- [x] 8.4 實作「資金輪動信號」區塊：引用 MOCK_MARKET_DATA.etfComparison，顯示 00981A vs 0050
- [x] 8.5 實作「前5大成份股」區塊：持股名稱+代號+權重%+今日漲跌+燈號
- [x] 8.6 實作「整體適合度」燈號：依 premiumDiscount / 成份股整體 / 00981A vs 0050 計算，顯示 🟢🟡🔴

## 9. 追蹤清單升級

- [x] 9.1 重寫 `prototype/src/pages/WatchlistPage.tsx`：改為股票+ETF 兩個 section
- [x] 9.2 股票 section：渲染 MOCK_WATCHLIST，點擊導向 `/stocks/:code`
- [x] 9.3 ETF section：渲染 MOCK_ETF_LIST 中的 00981A + 0050（mock 追蹤），點擊導向 `/etf/:code`
- [x] 9.4 FAB (+) 保留，onClick `alert('輸入股票代號或 ETF 代號（功能開發中）')`

## 10. 大盤頁微調

- [x] 10.1 在 `MarketTemperaturePage.tsx` 的台光電信號列下方，新增「今日族群概覽」2 行：最強族群（🔥）+ 最弱族群（❄️），從 MOCK_SECTORS 計算

## 11. 收尾

- [x] 11.1 確認所有路由切換正確（5 tabs + 詳情頁返回）
- [x] 11.2 確認 BottomNav active 高亮在詳情頁仍正確（startsWith 邏輯）
- [x] 11.3 執行 `npm run build`，確認 TypeScript 無型別錯誤
