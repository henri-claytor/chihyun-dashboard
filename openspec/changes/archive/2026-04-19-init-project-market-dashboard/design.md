## Context

本專案以直雲 FB 投資貼文分析框架為基礎，建立量化投資儀表板 APP。技術棧與嫺人退休規劃 APP 完全一致（React + TypeScript + Tailwind v4 + Vite），確保開發慣例統一。Change 1 聚焦於專案骨架初始化與「大盤體溫計」頁面的完整視覺實作（Mock Data 階段）。

## Goals / Non-Goals

**Goals:**
- 建立可運行的 Vite + React + TypeScript + Tailwind v4 專案
- 實作 5 頁面路由（僅大盤體溫計頁有完整內容，其餘為 placeholder）
- 底部導覽列（BottomNav）5 個頁籤
- 大盤體溫計頁：5 KPI 卡片、綜合燈號、台光電信號列，全部 mock data
- 定義 TypeScript interfaces 預留 API 替換介面

**Non-Goals:**
- 真實 API 串接（下一個 Change）
- 族群溫度、個股追蹤清單、買進 Checklist、設定頁實作
- 後端服務或資料庫
- Android / React Native 版本

## Decisions

### D1：沿用嫺人相同 Dark Theme Token
**決定**：背景 `#0F0F0F`、Card `#202020`、主色 `blue-400`、次文字 `#A0A0A0`  
**原因**：維持設計一致性，避免重新定義 design system；Tailwind v4 使用 CSS custom properties 注入

### D2：路由使用 React Router v6
**決定**：`react-router-dom` v6，`<BrowserRouter>` + `<Routes>`  
**原因**：與嫺人 APP 相同，SPA 適用，hash mode 不需要 server config

### D3：Mock Data 集中管理
**決定**：`src/data/mockData.ts` 單一檔案存放所有 mock constants，搭配 `src/types/market.ts` 定義 interfaces  
**原因**：後續替換為 API 呼叫時只需修改 data layer，不動 components

### D4：KPI 燈號邏輯封裝為 utility function
**決定**：`src/utils/signals.ts` 內建 `calcOilSignal()`, `calcFuturesSignal()` 等純函數  
**原因**：燈號判斷邏輯複雜（含閾值比較），獨立 utility 方便測試與後續調整

### D5：BottomNav 固定底部，頁面內容加 `pb-16` padding
**決定**：`fixed bottom-0` BottomNav，main content 加 `pb-20`  
**原因**：行動優先設計，固定導覽列不隨 scroll 消失；與嫺人 APP 相同策略

## Risks / Trade-offs

- **Tailwind v4 CSS import 方式**：v4 改為 `@import "tailwindcss"`，不再使用 `@tailwind` directives → 確認 vite plugin 版本正確（`@tailwindcss/vite`）
- **Mock data 與真實 API schema 落差**：若 API 回傳格式與預設 interfaces 不同，需調整 → 在 interfaces 設計時保持寬鬆，加上 optional fields
- **台光電信號判斷**：「是否創近高」在 mock 階段為 boolean flag，真實需比較 N 日高點 → mock 時直接 hardcode `isNearHigh: true`

## Migration Plan

1. 在 `D:/Claude/chihyun-dashboard/` 初始化 Vite 專案
2. 安裝依賴（react-router-dom, @tailwindcss/vite）
3. 建立 Tailwind v4 config（CSS-based）
4. 建立 types + mock data
5. 實作 Layout + BottomNav + 5 routes
6. 實作 大盤體溫計 頁面所有 components
7. 本地 `npm run dev` 驗證

## Open Questions

- Q1：大盤體溫計「比特幣+台股同跌」燈號中，台股同跌的定義（台指跌幅門檻為何？）→ mock 階段暫定 `twIndexChange < -1%` 為同跌
- Q2：外資台指期空單「歷史分位」計算視窗 → mock 暫定顯示靜態分位數值，不計算
