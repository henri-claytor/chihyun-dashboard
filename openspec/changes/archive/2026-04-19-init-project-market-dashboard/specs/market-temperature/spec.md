## ADDED Requirements

### Requirement: Page displays a composite market signal at the top
The system SHALL display a large signal card at the top of the page showing one of three states:
- 🟢 多頭（Bullish）— when 3 or more of 5 KPI indicators are green
- 🟡 觀望（Neutral）— when exactly 2 KPI indicators are green
- 🔴 空頭（Bearish）— when fewer than 2 KPI indicators are green

The card SHALL display "X/5 指標看多" text.

#### Scenario: 3 or more indicators are bullish
- **WHEN** 3 or more KPI cards have green status
- **THEN** composite signal shows 🟢 多頭 and text "3/5 指標看多"

#### Scenario: Fewer than 2 indicators are bullish
- **WHEN** fewer than 2 KPI cards have green status
- **THEN** composite signal shows 🔴 空頭

---

### Requirement: Oil Price (WTI) KPI card
The system SHALL display a KPI card for WTI crude oil showing: current price (e.g., `$82.50`), daily change percentage (e.g., `+1.2%`), a status indicator (🟢/🔴), and description text "油價到頂 = 台股低點 = 加碼時機".

Signal logic:
- 🔴 → 油價接近3個月高點（> 85th percentile）= 可加碼大盤訊號
- 🟢 → 油價正常水位

#### Scenario: Oil price near 3-month high
- **WHEN** oil price percentile is > 85
- **THEN** signal shows 🔴 with label "接近高點，可加碼大盤"

#### Scenario: Oil price at normal level
- **WHEN** oil price percentile is ≤ 85
- **THEN** signal shows 🟢 with label "正常水位"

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
The system SHALL display a KPI card for foreign institutional (外資) Taiwan futures net short positions showing: net short contracts count, historical percentile (e.g., "25th分位"), status indicator, and description "外資空單低水位 = 不看空 = 多頭環境".

Signal logic:
- 🟢 → percentile < 30%（低水位 = 多頭）
- 🟡 → 30% ≤ percentile ≤ 60%
- 🔴 → percentile > 60%

#### Scenario: Short positions at low percentile
- **WHEN** percentile is 20%
- **THEN** signal shows 🟢

#### Scenario: Short positions at high percentile
- **WHEN** percentile is 75%
- **THEN** signal shows 🔴

---

### Requirement: Bitcoin KPI card
The system SHALL display a KPI card for Bitcoin showing: current price (e.g., `$94,200`), daily change percentage, status indicator, and description "大跌後比特幣守穩 = 市場不恐慌".

Signal logic:
- 🔴 → Bitcoin daily change < -5% AND Taiwan index also falling (twIndexChange < -1%)
- 🟢 → otherwise

#### Scenario: Bitcoin drops sharply with Taiwan index also falling
- **WHEN** Bitcoin change is -6% and Taiwan index change is -1.5%
- **THEN** signal shows 🔴 with label "市場恐慌"

#### Scenario: Bitcoin drops but Taiwan index holds
- **WHEN** Bitcoin change is -6% and Taiwan index change is +0.5%
- **THEN** signal shows 🟢

---

### Requirement: 00981A vs 0050 KPI card
The system SHALL display a KPI card comparing 00981A (mid/small cap ETF) and 0050 (large cap ETF) showing: today's change for each ETF, difference value, status indicator, and description "00981A 強 = 中小型股資金充裕 = 盤面健康".

Signal logic:
- 🟢 → 00981A change > 0050 change（中小型股資金充裕）
- 🔴 → 00981A change ≤ 0050 change

#### Scenario: 00981A outperforms 0050
- **WHEN** 00981A change is +1.5% and 0050 change is +0.8%
- **THEN** signal shows 🟢

#### Scenario: 0050 outperforms 00981A
- **WHEN** 00981A change is +0.3% and 0050 change is +1.1%
- **THEN** signal shows 🔴

---

### Requirement: KPI cards layout as 2-column grid
The system SHALL display the 5 KPI cards in a 2-column grid (last card spans full width or is centered).

#### Scenario: 5 cards in 2-column layout
- **WHEN** the page renders
- **THEN** first 4 cards are displayed in 2×2 grid, 5th card spans full width or is centered below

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

### Requirement: Data timestamp display
The system SHALL display the data update time in the format "資料時間：HH:MM" in the bottom-right area of the page.

#### Scenario: Timestamp renders with mock data
- **WHEN** page renders with mock data
- **THEN** timestamp shows the mocked time string
