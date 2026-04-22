## MODIFIED Requirements

### Requirement: 大盤頁新增今日族群概覽列
The system SHALL add a compact "今日族群概覽" section below the 台光電 signal row, showing the top-performing and worst-performing sectors (2 rows), derived from MOCK_SECTORS data.

Each row shows: sector name, representative stock change%, signal dot.

#### Scenario: 最強族群顯示
- **WHEN** market temperature page renders
- **THEN** section shows "🔥 最強：電源管理 +3.2%" with green signal

#### Scenario: 最弱族群顯示
- **WHEN** market temperature page renders
- **THEN** section shows "❄️ 最弱：航運 -0.8%" with red signal
