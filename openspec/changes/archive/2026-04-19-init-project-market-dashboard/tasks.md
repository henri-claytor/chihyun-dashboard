## 1. 專案初始化

- [x] 1.1 在 `D:/Claude/chihyun-dashboard/` 執行 `npm create vite@latest prototype -- --template react-ts`
- [x] 1.2 進入 `prototype/`，安裝依賴：`npm install`
- [x] 1.3 安裝 Tailwind v4 及 vite plugin：`npm install tailwindcss @tailwindcss/vite`
- [x] 1.4 安裝 React Router：`npm install react-router-dom`
- [x] 1.5 設定 `vite.config.ts`，加入 `@tailwindcss/vite` plugin
- [x] 1.6 建立 `prototype/src/index.css`，加入 `@import "tailwindcss";` 及 Dark Theme CSS variables
- [x] 1.7 確認 `npm run dev` 無錯誤啟動

## 2. 型別與 Mock 資料層

- [x] 2.1 建立 `prototype/src/types/market.ts`，定義所有 interfaces：`OilPriceData`, `TaifexNightData`, `ForeignShortData`, `BitcoinData`, `EtfComparisonData`, `TaiguangSignalData`, `MarketDashboardData`
- [x] 2.2 建立 `prototype/src/data/mockData.ts`，定義 `MOCK_MARKET_DATA` 常數（5/5 綠燈 mock 值）
- [x] 2.3 建立 `prototype/src/utils/signals.ts`，實作純函數：`calcOilSignal`, `calcFuturesNightSignal`, `calcForeignShortSignal`, `calcBitcoinSignal`, `calcEtfComparisonSignal`, `calcCompositeSignal`

## 3. 全域 Layout 與路由

- [x] 3.1 清空 `prototype/src/App.tsx`，建立 `<BrowserRouter>` + `<Routes>` 5 路由結構
- [x] 3.2 建立 `prototype/src/components/Layout.tsx`：背景 `#0F0F0F`、`min-h-screen`、`pb-20`（避免 BottomNav 遮擋）
- [x] 3.3 建立 `prototype/src/components/BottomNav.tsx`：5 tabs（體溫計/族群/追蹤/信號/設定），fixed bottom，active tab `border-b-[3px] border-blue-400`
- [x] 3.4 建立 4 個 placeholder 頁面：`SectorTemperaturePage`, `WatchlistPage`, `SignalPage`, `SettingsPage`（各顯示頁面名稱文字即可）
- [x] 3.5 確認路由切換與 BottomNav active 高亮正確

## 4. 大盤體溫計頁面 — 共用子元件

- [x] 4.1 建立 `prototype/src/components/SignalDot.tsx`：props `status: 'green' | 'yellow' | 'red'`，渲染對應顏色圓點
- [x] 4.2 建立 `prototype/src/components/KpiCard.tsx`：props `icon`, `title`, `value`, `subValue?`, `status`, `description`；卡片背景 `#202020`，圓角 `rounded-2xl`，含 `SignalDot`
- [x] 4.3 建立 `prototype/src/components/CompositeSignalCard.tsx`：大型燈號卡，顯示 emoji + 狀態文字 + "X/5 指標看多"

## 5. 大盤體溫計頁面 — 主頁面

- [x] 5.1 建立 `prototype/src/pages/MarketTemperaturePage.tsx`，引入 `MOCK_MARKET_DATA` 及所有 signal 計算函數
- [x] 5.2 實作頁首：`CompositeSignalCard`，依據 5 個 KPI signal 結果計算並渲染
- [x] 5.3 實作 2-column KPI 卡片 Grid（5 張卡，第 5 張全寬）：
  - 油價（WTI）卡片：顯示 `$price`, `dailyChangePercent`, `calcOilSignal` 結果
  - 台指期夜盤卡片：顯示 `changePercent`, `pointChange`, `calcFuturesNightSignal` 結果
  - 外資台指期空單卡片：顯示 `netShortContracts`, `historicalPercentile`, `calcForeignShortSignal` 結果
  - 比特幣卡片：顯示 `$price`, `dailyChangePercent`, `calcBitcoinSignal` 結果
  - 00981A vs 0050 卡片：顯示兩 ETF 漲跌幅與差值，`calcEtfComparisonSignal` 結果
- [x] 5.4 實作台光電信號橫列：顯示漲跌幅、`isNearHigh` badge（🟢/創近高）、說明文字
- [x] 5.5 實作右下角資料時間戳：`資料時間：{updatedAt}`
- [x] 5.6 頁面整體 padding、間距符合 Dark Theme 設計規範（`px-4`, `py-4`, `gap-3` 等）

## 6. 視覺細節與收尾

- [x] 6.1 確認所有卡片顏色符合規範：Card `#202020`、次文字 `#A0A0A0`、指標說明文字 `#707070`
- [x] 6.2 確認 SignalDot 顏色：green=`#22c55e`（green-500）、yellow=`#eab308`（yellow-500）、red=`#ef4444`（red-500）
- [x] 6.3 確認 BottomNav 高度、icon 字型大小、tab label 視覺符合規範
- [x] 6.4 手機尺寸（375px 寬）截圖驗證版面無破版
- [x] 6.5 執行 `npm run build` 確認 TypeScript 無型別錯誤、build 成功
