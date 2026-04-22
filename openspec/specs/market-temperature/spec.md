# market-temperature Specification

## Purpose
大盤體溫計頁面，依直雲投資筆記的實際追蹤邏輯，以緊湊 KPI 面板呈現 4 個核心指標並計算綜合多空訊號。

## Requirements

### Requirement: Page displays a composite market signal at the top
The system SHALL display a composite signal at the top of `MarketKpiPanel` showing one of three states:
- 🟢 多頭（Bullish）— when 3 or more of 4 KPI indicators are green
- 🟡 觀望（Neutral）— when exactly 2 KPI indicators are green
- 🔴 空頭（Bearish）— when fewer than 2 KPI indicators are green

The row SHALL display "X/4 指標看多" text.

#### Scenario: 3 or more indicators are bullish
- **WHEN** 3 or more KPI indicators have green status
- **THEN** composite signal shows 🟢 多頭 and text "3/4 指標看多"

#### Scenario: Exactly 2 indicators are bullish
- **WHEN** exactly 2 KPI indicators have green status
- **THEN** composite signal shows 🟡 觀望 and text "2/4 指標看多"

#### Scenario: Fewer than 2 indicators are bullish
- **WHEN** fewer than 2 KPI indicators have green status
- **THEN** composite signal shows 🔴 空頭

---

### Requirement: Taiwan Futures Night Session KPI card
The system SHALL display a KPI card for the Taiwan futures night session showing: change percentage, point change, status indicator, and description "夜盤噴漲 = 次日盤勢信心充足".

Signal logic:
- 🟢 → change > +0.5%
- 🟡 → -0.5% ≤ change ≤ +0.5%
- 🔴 → change < -0.5%

#### Scenario: Night session up more than 0.5%
- **WHEN** night session change is +0.8%
- **THEN** signal shows 🟢

#### Scenario: Night session flat
- **WHEN** night session change is +0.1%
- **THEN** signal shows 🟡

#### Scenario: Night session down more than 0.5%
- **WHEN** night session change is -1.2%
- **THEN** signal shows 🔴

---

### Requirement: Foreign Institutional Short Positions KPI card
The system SHALL display a KPI card for foreign institutional (外資) Taiwan futures net short positions showing: net short contracts count and a descriptive label.

Signal logic (absolute contract count, aligned to 直雲's directly stated 38,000 threshold):
- 🟢 → netShortContracts < 38,000（低水位）
- 🟡 → 38,000 ≤ netShortContracts ≤ 45,000（中性）
- 🔴 → netShortContracts > 45,000（高水位）

#### Scenario: Short positions below low-water threshold
- **WHEN** netShortContracts is 34,403
- **THEN** signal shows 🟢 with "低水位"

#### Scenario: Short positions in the 35,000–37,999 range
- **WHEN** netShortContracts is 36,000
- **THEN** signal shows 🟢 with "低水位" (previously showed 🟡 under old 35,000 threshold)

#### Scenario: Short positions at the updated yellow boundary
- **WHEN** netShortContracts is 38,000
- **THEN** signal shows 🟡 with "中性"

#### Scenario: Short positions at neutral band
- **WHEN** netShortContracts is 40,000
- **THEN** signal shows 🟡 with "中性"

#### Scenario: Short positions above high-water threshold
- **WHEN** netShortContracts is 48,000
- **THEN** signal shows 🔴 with "高水位"

---

### Requirement: Foreign Cash Net Buy/Sell KPI card
The system SHALL display a KPI card for foreign institutional net buy/sell in the Taiwan cash market, measured in 億 (hundred millions TWD), showing the signed amount and a 買超/賣超 label.

Signal logic:
- 🟢 → netBuySellBillion > +100 億
- 🟡 → -100 億 ≤ netBuySellBillion ≤ +100 億
- 🔴 → netBuySellBillion < -100 億

#### Scenario: Large net buy
- **WHEN** netBuySellBillion is +288
- **THEN** signal shows 🟢 with "買超" label and green amount text

#### Scenario: Balanced flow
- **WHEN** netBuySellBillion is +40
- **THEN** signal shows 🟡

#### Scenario: Large net sell
- **WHEN** netBuySellBillion is -352
- **THEN** signal shows 🔴 with "賣超" label and red amount text

---

### Requirement: Key Market ETFs KPI card
The system SHALL display a KPI card summarizing performance of the key tracked ETFs (主動式 ETFs like 00981A、00982A plus 0050). The card SHALL display the average daily change and the names of active (主動式) ETFs.

Signal logic (average across all ETFs in `keyEtfs.etfs`):
- 🟢 → average > +1%
- 🟡 → 0% ≤ average ≤ +1%
- 🔴 → average < 0%

#### Scenario: Active ETFs leading the market
- **WHEN** ETFs are [00981A +1.3%, 00982A +1.5%, 0050 +0.9%]
- **THEN** card shows "均+1.2%" with 🟢 and displays "00981A / 00982A"

#### Scenario: Neutral average
- **WHEN** average change is +0.4%
- **THEN** card shows 🟡

#### Scenario: Negative average
- **WHEN** average change is -0.7%
- **THEN** card shows 🔴 with red amount text

---

### Requirement: 台光電 signal row
The system SHALL display a horizontal signal row for 台光電 showing: today's change percentage, whether it's making a new high (近高), and description "台光電創高 = 投信有資金拱台股的標誌".

#### Scenario: 台光電 making new high
- **WHEN** `isNearHigh` is true
- **THEN** row shows 🟢 indicator and "創近高" badge

#### Scenario: 台光電 not at new high
- **WHEN** `isNearHigh` is false
- **THEN** row shows neutral indicator without "創近高" badge

---

### Requirement: NASDAQ Futures signal row
The system SHALL display a horizontal signal row for NASDAQ Futures (那斯達克期貨) showing: today's change percentage and description "那斯達克期貨漲跌 = 次日亞洲盤開盤方向參考". This row SHALL NOT be counted in the composite "X/4 指標看多" score.

Signal logic:
- 🟢 → change > +0.5%
- 🟡 → -0.5% ≤ change ≤ +0.5%
- 🔴 → change < -0.5%

#### Scenario: NASDAQ futures up strongly
- **WHEN** nasdaqFutures.changePercent is +1.2%
- **THEN** row shows 🟢 indicator and "+1.2%" in green text

#### Scenario: NASDAQ futures flat
- **WHEN** nasdaqFutures.changePercent is +0.1%
- **THEN** row shows 🟡 indicator

#### Scenario: NASDAQ futures down
- **WHEN** nasdaqFutures.changePercent is -0.8%
- **THEN** row shows 🔴 indicator and "-0.8%" in red text

#### Scenario: NASDAQ row does not affect composite score
- **WHEN** 3 of the 4 KPI indicators are green and NASDAQ futures is 🔴
- **THEN** composite signal still shows 🟢 多頭 with "3/4 指標看多"

---

### Requirement: Data timestamp display
The system SHALL display the data update time in the format "資料時間：HH:MM" in the bottom-right area of the page.

#### Scenario: Timestamp renders with mock data
- **WHEN** page renders with mock data
- **THEN** timestamp shows the mocked time string
