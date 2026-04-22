## 1. 擴充型別與 Mock 資料

- [x] 1.1 在 `prototype/src/types/market.ts` 新增：`SubStock`、`SectorData`、`WatchlistIndicators`、`WatchlistStock` interfaces
- [x] 1.2 在 `prototype/src/data/mockData.ts` 新增 `MOCK_SECTORS`：8 個族群，各含 leader + 2~3 sub-stocks（漲跌幅設計讓電源管理最強 +3.2%，航運最弱 -0.8%）
- [x] 1.3 在 `prototype/src/data/mockData.ts` 新增 `MOCK_WATCHLIST`：5 支股票（奇鋐/廣達/台達電/台光電/尖點），各有完整 indicators

## 2. 擴充 Signal 工具函數

- [x] 2.1 在 `prototype/src/utils/signals.ts` 新增 `calcSectorSignal(changePercent: number): SignalStatus`（>2%=green / 0~2%=yellow / <0%=red）
- [x] 2.2 新增 `calcItrustSignal(days: number): SignalStatus`（>3=green / 1~3=yellow / ≤0=red）
- [x] 2.3 新增 `calcVolumeSignal(ratio: number): SignalStatus`（>1.2=green / 0.8~1.2=yellow / <0.8=red）
- [x] 2.4 新增 `calcWatchlistComposite(indicators: WatchlistIndicators): SignalStatus`（≥3 green=green / 2=yellow / <2=red）

## 3. 族群溫度頁元件

- [x] 3.1 建立 `prototype/src/components/SectorCard.tsx`：橫向卡片，props `sector: SectorData`、`isExpanded: boolean`、`onToggle: () => void`；顯示族群名稱、代表股名+代號、漲跌幅、signal dot；展開時顯示 sub-stocks 列表
- [x] 3.2 建立 `prototype/src/components/SubStockRow.tsx`：子股一行，props `stock: SubStock`；顯示名稱+代號、漲跌幅、signal dot

## 4. 族群溫度頁面

- [x] 4.1 重寫 `prototype/src/pages/SectorTemperaturePage.tsx`：引入 `MOCK_SECTORS`
- [x] 4.2 實作 `expandedId: string | null` state，控制 accordion 展開
- [x] 4.3 頁頂 banner：計算 MOCK_SECTORS 中漲幅最高的族群，顯示「今日領漲：{name} +{%}」
- [x] 4.4 渲染 SectorCard 列表，按漲幅降序排列

## 5. 個股追蹤清單頁元件

- [x] 5.1 建立 `prototype/src/components/IndicatorRow.tsx`：一行指標，props `icon: string`、`label: string`、`status: SignalStatus`；顯示 icon + label + signal dot
- [x] 5.2 建立 `prototype/src/components/WatchlistCard.tsx`：props `stock: WatchlistStock`；顯示股票名稱+代號、價格+漲跌、4個 IndicatorRow、族群地位 badge、右上角綜合進場燈

## 6. 個股追蹤清單頁面

- [x] 6.1 重寫 `prototype/src/pages/WatchlistPage.tsx`：引入 `MOCK_WATCHLIST`
- [x] 6.2 渲染 WatchlistCard 列表
- [x] 6.3 右下角 FAB 按鈕（`fixed bottom-24 right-4`），點擊 `alert('輸入股票代號（功能開發中）')`

## 7. 買進 Checklist 頁面

- [x] 7.1 重寫 `prototype/src/pages/SignalPage.tsx`：引入 `MOCK_MARKET_DATA`
- [x] 7.2 實作大盤環境 3 項確認區塊：從 mock data 計算燈號，使用小型 signal row 樣式（非可勾選）
- [x] 7.3 實作個股條件 7 項 Checklist：`useState<boolean[]>(Array(7).fill(false))`，點擊 toggle
- [x] 7.4 實作進場評分底欄：計算 green count，顯示「X/7 條件符合」+ composite signal dot + 「重置」button
- [x] 7.5 「重置」button onClick 設回 `Array(7).fill(false)`

## 8. 收尾

- [x] 8.1 確認 3 個頁面在 BottomNav 切換正確（路由不變）
- [x] 8.2 確認顏色規範：所有新元件沿用 `#202020` card、`#A0A0A0` 次文字、`#707070` 說明
- [x] 8.3 執行 `npm run build`，確認 TypeScript 無型別錯誤
