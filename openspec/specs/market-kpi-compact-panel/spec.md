# market-kpi-compact-panel Specification

## Purpose
`MarketKpiPanel` 元件以單一緊湊卡片同時呈現綜合多空訊號與 4 個核心 KPI 指標，取代原有的大卡片 + 2 欄 Grid 佈局，在行動裝置上保持視覺精簡。

## Requirements

### Requirement: 緊湊 KPI 面板元件
系統 SHALL 提供 `MarketKpiPanel` 元件，接受 4 個 KPI 信號資料，在單一卡片中同時呈現綜合結果列與各指標細項列。

#### Scenario: 顯示綜合結果列
- **WHEN** 元件渲染
- **THEN** 卡片頂部顯示：綜合燈號色塊（大）+ 多頭/觀望/空頭文字 + `N/4 指標看多`

#### Scenario: 顯示 4 個指標細項
- **WHEN** 元件渲染
- **THEN** 卡片中以分隔線隔開，依序顯示 4 個指標列（外資空單、外資現貨、台指期夜盤、主動式 ETF），每列格式：icon + 名稱 + 關鍵數值 + SignalDot

#### Scenario: 指標燈號正確反映信號狀態
- **WHEN** 某指標計算結果為 green / yellow / red
- **THEN** 對應列的 SignalDot 顯示正確顏色，關鍵數值以適當顏色標示

### Requirement: 指標列關鍵數值格式
每個指標列 SHALL 在有限空間內顯示最關鍵的 1~2 個數值。

#### Scenario: 外資空單列格式
- **WHEN** 渲染外資空單列
- **THEN** 顯示口數（如 `34,403口`）與水位標籤（`低水位` / `中性` / `高水位`），右側 SignalDot

#### Scenario: 外資現貨列格式
- **WHEN** 渲染外資現貨列
- **THEN** 顯示金額（如 `+288億`）與方向（`買超` / `賣超`），右側 SignalDot

#### Scenario: 夜盤列格式
- **WHEN** 渲染台指期夜盤列
- **THEN** 顯示漲跌幅（如 `+0.85%`）與點數（如 `+152點`），右側 SignalDot

#### Scenario: 主動式 ETF 列格式
- **WHEN** 渲染主動式 ETF 列
- **THEN** 顯示平均漲跌（如 `均+1.2%`）與主動式 ETF 名稱串（如 `00981A / 00982A`），右側 SignalDot
