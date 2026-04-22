## MODIFIED Requirements

### Requirement: 大盤體溫計頁面佈局
大盤體溫計頁面 SHALL 以單一緊湊 KPI 面板取代原有的 CompositeSignalCard + KpiCard Grid，頁面其餘區塊（台光電信號列、今日族群概覽）維持不變。

#### Scenario: 頁面結構
- **WHEN** 使用者進入大盤體溫計頁面
- **THEN** 頁面由上至下依序顯示：頁面標題列、MarketKpiPanel（含綜合結果 + 5 個指標細項）、台光電信號列、今日族群概覽

#### Scenario: 不再顯示舊 CompositeSignalCard
- **WHEN** 使用者進入大盤體溫計頁面
- **THEN** 頁面中不出現舊有的獨立綜合信號大卡片

#### Scenario: 不再顯示舊 KpiCard Grid
- **WHEN** 使用者進入大盤體溫計頁面
- **THEN** 頁面中不出現 2 欄 Grid 的大方塊，所有 5 個指標改以 MarketKpiPanel 內的緊湊列顯示
