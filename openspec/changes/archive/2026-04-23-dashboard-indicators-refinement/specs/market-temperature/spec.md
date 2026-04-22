## MODIFIED Requirements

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

#### Scenario: Short positions above high-water threshold
- **WHEN** netShortContracts is 48,000
- **THEN** signal shows 🔴 with "高水位"

---

## ADDED Requirements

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
