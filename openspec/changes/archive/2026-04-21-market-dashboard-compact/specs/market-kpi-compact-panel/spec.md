## ADDED Requirements

### Requirement: 緊湊 KPI 面板元件
系統 SHALL 提供 `MarketKpiPanel` 元件，接受 5 個 KPI 信號資料，在單一卡片中同時呈現綜合結果列與各指標細項列。

#### Scenario: 顯示綜合結果列
- **WHEN** 元件渲染
- **THEN** 卡片頂部顯示：綜合燈號色塊（大）+ 多頭/觀望/空頭文字 + `N/5 指標看多`

#### Scenario: 顯示 5 個指標細項
- **WHEN** 元件渲染
- **THEN** 卡片中以分隔線隔開，依序顯示 5 個指標列（油價、夜盤、外資空單、比特幣、00981A vs 0050），每列格式：icon + 名稱 + 關鍵數值 + SignalDot

#### Scenario: 指標燈號正確反映信號狀態
- **WHEN** 某指標計算結果為 green / yellow / red
- **THEN** 對應列的 SignalDot 顯示正確顏色，關鍵數值以適當顏色標示

### Requirement: 指標列關鍵數值格式
每個指標列 SHALL 在有限空間內顯示最關鍵的 1~2 個數值，不顯示說明文字。

#### Scenario: 油價列格式
- **WHEN** 渲染油價列
- **THEN** 顯示 `$82.5` 與 `第72分位`，右側 SignalDot

#### Scenario: 夜盤列格式
- **WHEN** 渲染台指期夜盤列
- **THEN** 顯示漲跌幅（如 `+0.85%`）與點數（如 `+152點`），右側 SignalDot

#### Scenario: 外資空單列格式
- **WHEN** 渲染外資空單列
- **THEN** 顯示口數（如 `45,000口`）與歷史分位（如 `第28分位`），右側 SignalDot

#### Scenario: 比特幣列格式
- **WHEN** 渲染比特幣列
- **THEN** 顯示價格（如 `$94,200`）與今日漲跌（如 `-0.8%`），右側 SignalDot

#### Scenario: ETF 比較列格式
- **WHEN** 渲染 00981A vs 0050 列
- **THEN** 顯示 `00981A +1.3% vs 0050 +0.9%`，右側 SignalDot
