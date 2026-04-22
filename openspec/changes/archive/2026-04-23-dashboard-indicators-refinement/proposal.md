## Why

完整爬取直雲的投資筆記貼文後，發現現有 dashboard spec 有兩處與直雲實際邏輯不符，並遺漏了一個他明確使用的輔助訊號（那斯達克期貨），需依研究結果對齊修正。

## What Changes

- **修正外資空單閾值**：直雲親述「38,000口以內都是低水位」，現行 spec 的 green 邊界為 35,000口，偏保守；調整 green/yellow 邊界至 38,000口，使數字與直雲原意一致
- **新增那斯達克期貨輔助訊號列**：直雲明確使用那斯達克期貨漲跌判斷「次日亞洲盤開盤方向」，並作為空手觸發條件之一；依台光電 signal row 相同模式新增一列
- **更新各 KPI 說明文字**：補充直雲原話作為說明依據，使 dashboard 說明與貼文邏輯直接對應

## Capabilities

### New Capabilities

（無新 capability，皆為既有頁面的規格修正）

### Modified Capabilities

- `market-temperature`: 調整外資空單閾值（35,000 → 38,000 green boundary）、新增那斯達克期貨 signal row、更新 KPI 說明文字

## Impact

- `openspec/specs/market-temperature/spec.md`：閾值與 signal row 規格變更
- `prototype/src/pages/MarketTemperaturePage.tsx`（或等效頁面）：閾值邏輯更新、新增那斯達克期貨列渲染
- `prototype/src/data/mockData.ts`：補充 nasdaqFutures 欄位 mock 數據
- `prototype/src/types/market.ts`：補充 nasdaqFutures 型別欄位
