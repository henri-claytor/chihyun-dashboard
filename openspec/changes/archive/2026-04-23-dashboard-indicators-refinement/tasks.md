## 1. 修正外資空單閾值（35,000 → 38,000）

- [x] 1.1 修改 `prototype/src/utils/signals.ts`：將 `calcForeignShortSignal`（或等效邏輯）中的 `< 35000` 改為 `< 38000`
- [x] 1.2 修改 `prototype/src/components/MarketKpiPanel.tsx`：將 secondary label 邏輯中的 `< 35000` 改為 `< 38000`
- [x] 1.3 更新 `prototype/src/data/mockData.ts` 中 `netShortContracts` 的行內註解，從「< 35,000」改為「< 38,000」

## 2. 新增那斯達克期貨型別與 mock 資料

- [x] 2.1 在 `prototype/src/types/market.ts` 的 `MarketData`（或等效型別）中新增 `nasdaqFutures: { changePercent: number }` 欄位
- [x] 2.2 在 `prototype/src/data/mockData.ts` 的 `MOCK_MARKET_DATA` 中補充 `nasdaqFutures: { changePercent: 1.2 }` mock 數據（+1.2% 代表強勢夜盤）

## 3. 新增那斯達克期貨 signal row 至大盤頁面

- [x] 3.1 在 `prototype/src/pages/MarketTemperaturePage.tsx` 中，仿照台光電 signal row 的結構，新增那斯達克期貨 signal row：顯示漲跌幅（如 `+1.2%`）、燈號、以及說明文字「那斯達克期貨漲跌 = 次日亞洲盤開盤方向參考」
- [x] 3.2 確認那斯達克 signal row **不影響** 綜合 KPI 計分（「X/4 指標看多」數字不變）
- [x] 3.3 那斯達克 signal row 燈號邏輯：> +0.5% = 🟢；-0.5% ~ +0.5% = 🟡；< -0.5% = 🔴
