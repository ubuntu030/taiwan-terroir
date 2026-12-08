# 島嶼風土誌｜台灣二十二縣市特色與特產視覺圖鑑

以「台灣當代藝文誌風」設計語言打造的互動式台灣地圖網站，收錄全台灣 22 縣市（含澎湖、金門、馬祖離島）的風土特色、代表地標與 88 項精選地方特產。

## 功能特色

- **全臺 22 縣市真實行政區地圖**：使用內政部地理資料（`taiwan-atlas/counties-mercator-10t.json`）與 `d3-geo` 建構，並以獨立圖框呈現連江縣（馬祖）、金門縣與澎湖縣。
- **滑鼠上浮放大互動**：游標移至任一縣市時，該行政區於 SVG 層級自動置頂、向上浮起並放大（依縣市面積智慧調整放大倍率），同步顯示浮動特產預覽卡與右側雜誌專欄。
- **點擊鎖定與雙向探索**：點擊地圖可鎖定該縣市細讀四項代表特產、產季與風味筆記，並支援「北 / 中 / 南 / 東 / 離島」分區篩選與 `台` / `臺` 相容即時搜尋。
- **設計系統規範**：透過 `nextlevelbuilder/ui-ux-pro-max-skill` 生成與驗證設計規範（見 `design-system/taiwan-terroir/MASTER.md`）。

## 技術架構

- React 19 + TypeScript + Vite 7
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Framer Motion（彈簧浮動微動效與 `prefers-reduced-motion` 支援）
- `topojson-client` + `d3-geo` + `taiwan-atlas`
- Lucide React + 客製化 SVG 印章與分類圖標

## 本地開發

```bash
npm install
npm run dev
```

## 建置與部屬至 GitHub Pages

本專案已同時設定好 **GitHub Actions 自動部屬**（`.github/workflows/deploy.yml`）與 **`gh-pages` 套件**：

1. 在 GitHub 建立對應的 Repository：`ubuntu030/taiwan-terroir`。
2. 推送程式碼至 `main` 分支：
   ```bash
   git push -u origin main
   ```
3. 或於本機直接建置並發佈至 `gh-pages` 分支：
   ```bash
   npm run deploy
   ```
4. 於 GitHub Repository 的 **Settings → Pages** 中選擇 **GitHub Actions**（或 `gh-pages` 分支），即可於 `https://ubuntu030.github.io/taiwan-terroir/` 瀏覽。
