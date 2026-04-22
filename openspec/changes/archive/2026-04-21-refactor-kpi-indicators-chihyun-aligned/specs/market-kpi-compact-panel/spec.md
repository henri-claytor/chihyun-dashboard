## MODIFIED Requirements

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

## REMOVED Requirements

### Requirement: ~~油價列格式~~
**Reason:** 油價僅在戰爭情境被提及，非日常指標，且原有邏輯（油價越高越紅）與直雲實際說法（油價飆高 = 股市進場時機）相反。

### Requirement: ~~比特幣列格式~~
**Reason:** 直雲 FB 粉專 2025-10 至 2026-04 共 0 篇提及比特幣，無文本支持。

### Requirement: ~~ETF 比較列格式~~
**Reason:** 以「00981A vs 0050 差 X%」為訊號並非直雲的用法。替換為「重要市場 ETF」列，顯示多檔 ETF 的平均強度。
