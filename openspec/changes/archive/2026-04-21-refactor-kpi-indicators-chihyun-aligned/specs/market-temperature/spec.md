## MODIFIED Requirements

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

### Requirement: Foreign Institutional Short Positions KPI card
The system SHALL display a KPI card for foreign institutional (外資) Taiwan futures net short positions showing: net short contracts count and a descriptive label.

Signal logic (absolute contract count, per 直雲's stated 38,000 threshold):
- 🟢 → netShortContracts < 35,000（低水位）
- 🟡 → 35,000 ≤ netShortContracts ≤ 45,000（中性）
- 🔴 → netShortContracts > 45,000（高水位）

#### Scenario: Short positions below low-water threshold
- **WHEN** netShortContracts is 34,403
- **THEN** signal shows 🟢 with "低水位"

#### Scenario: Short positions at neutral band
- **WHEN** netShortContracts is 40,000
- **THEN** signal shows 🟡 with "中性"

#### Scenario: Short positions above high-water threshold
- **WHEN** netShortContracts is 48,000
- **THEN** signal shows 🔴 with "高水位"

## ADDED Requirements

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

## REMOVED Requirements

### Requirement: ~~Oil Price (WTI) KPI card~~
**Reason:** 直雲 2025-10 至 2026-04 的貼文中，油價僅在美伊戰爭情境被提及，非日常指標，且原有訊號邏輯（分位數高=紅）與直雲實際邏輯（油價飆到前波高點 = 股市進場時機）相反。

### Requirement: ~~Bitcoin KPI card~~
**Reason:** 同期內共 0 篇貼文提及比特幣，完全沒有文本支持。

### Requirement: ~~00981A vs 0050 KPI card~~
**Reason:** 被「Key Market ETFs KPI card」取代。直雲強調的是 00981A 的絕對強勢而非與 0050 的精確差值。相對比較保留於 ETF 頁的「資金輪動信號」區塊。

### Requirement: ~~KPI cards layout as 2-column grid~~
**Reason:** 已於前次 `market-dashboard-compact` change 以單卡片緊湊列取代，本次保留該緊湊佈局，僅將列數由 5 改為 4。
