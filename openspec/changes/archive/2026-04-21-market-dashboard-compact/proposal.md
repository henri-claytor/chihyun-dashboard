## Why

大盤體溫計頁面的綜合信號卡只顯示最終結果（多頭/空頭），無法讓使用者一眼看出各指標狀態；下方 5 個 KPI 大方塊版面過重、資訊密度低，整頁需要大量滾動才能看完所有內容。

## What Changes

- 移除現有的 `CompositeSignalCard` 大卡片（純結果顯示）
- 移除現有的 5 個 `KpiCard` 大方塊（2 欄 Grid）
- 新增「大盤指標」緊湊卡片：頂部一行顯示綜合結果（多頭/觀望/空頭 + N/5 分數），下方 5 個 compact 列各顯示 icon + 指標名稱 + 關鍵數值 + 燈號
- `CompositeSignalCard` 與 `KpiCard` 元件可保留但不再於此頁使用（供未來其他頁面參考）

## Capabilities

### New Capabilities
- `market-kpi-compact-panel`: 大盤 5 大指標合併為單一緊湊卡片，同時呈現綜合結果與各指標細項

### Modified Capabilities
- `market-temperature`: 大盤頁移除舊有大卡片與 KPI Grid，改用緊湊卡片呈現相同資訊

## Impact

- 修改 `prototype/src/pages/MarketTemperaturePage.tsx`（主要改動）
- 新增 `prototype/src/components/MarketKpiPanel.tsx`（緊湊卡片元件）
- `CompositeSignalCard`、`KpiCard` 元件檔案保留，頁面不再引入
