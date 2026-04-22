## Why

直雲（FB 投資達人）的選股邏輯已從 ~95 篇貼文中系統化萃取完成，需將其轉化為可視化儀表板 APP，讓使用者能即時掌握大盤體溫與個股進場訊號，取代手動追蹤多個數據源的繁瑣流程。

## What Changes

- 建立全新獨立專案 `chihyun-dashboard`（Vite + React + TypeScript + Tailwind v4）
- 初始化 5 頁面路由架構（大盤體溫計 / 族群溫度 / 個股追蹤清單 / 買進 Checklist / 設定）
- 實作底部導覽列（BottomNav）與全域 Dark Theme Layout
- 完整建構「大盤體溫計」頁面，含 5 個 KPI 指標卡片、綜合燈號判斷、台光電信號列
- 所有資料使用 Mock Data，並定義 TypeScript interfaces 預留 API 替換介面

## Capabilities

### New Capabilities
- `project-scaffold`: Vite + React + TypeScript + Tailwind v4 專案骨架、路由配置、BottomNav、全域 Layout
- `market-temperature`: 大盤體溫計頁面——油價/台指期夜盤/外資空單/比特幣/00981A vs 0050 五大 KPI 卡片、綜合燈號、台光電信號列
- `mock-data-layer`: TypeScript interfaces + mock data constants，模擬後端 API 回應結構

### Modified Capabilities
（無，全新專案）

## Impact

- 新建專案目錄 `D:/Claude/chihyun-dashboard/`
- 新增依賴：react-router-dom、tailwindcss v4、vite、typescript
- 無現有系統受影響（獨立專案）
