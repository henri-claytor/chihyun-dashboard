## 1. 建立 MarketKpiPanel 元件

- [x] 1.1 建立 `prototype/src/components/MarketKpiPanel.tsx`，接受 `data: MarketDashboardData` 作為 prop
- [x] 1.2 實作頂部綜合結果列：大 SignalDot + 多頭/觀望/空頭文字 + `N/5 指標看多` 副標
- [x] 1.3 實作分隔線，下方依序渲染 5 個指標列
- [x] 1.4 實作油價列：🛢️ + 「油價 WTI」+ `$82.5 ／ 第72分位` + SignalDot
- [x] 1.5 實作台指期夜盤列：🌙 + 「台指期夜盤」+ `+0.85% ／ +152點` + SignalDot
- [x] 1.6 實作外資空單列：🏦 + 「外資空單」+ `45,000口 ／ 第28分位` + SignalDot
- [x] 1.7 實作比特幣列：₿ + 「比特幣」+ `$94,200 ／ -0.8%` + SignalDot
- [x] 1.8 實作 ETF 比較列：📈 + 「00981A vs 0050」+ `+1.3% vs +0.9%` + SignalDot

## 2. 更新 MarketTemperaturePage

- [x] 2.1 移除 `CompositeSignalCard` import 與渲染
- [x] 2.2 移除 `KpiCard` import 與 2 欄 Grid 渲染（5 個方塊全部移除）
- [x] 2.3 引入並渲染 `MarketKpiPanel`，傳入 `MOCK_MARKET_DATA`

## 3. 收尾

- [x] 3.1 執行 `npm run build`，確認 TypeScript 無錯誤
