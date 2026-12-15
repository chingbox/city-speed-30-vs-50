# 30 或 50 km/h？慢速城市的時間真相

一頁式互動資料敘事網站，以威爾斯官方監測報告與 Cities Forum 彙整的歐洲城市案例，說明降低城市速限對行程時間、安全、環境與公共接受度的影響。

## 本機預覽

需要 Node.js 20 以上版本。

```bash
npm run build
python3 -m http.server 4173 -d dist
```

瀏覽器開啟 `http://localhost:4173`。

## 部署到 GitHub Pages

1. 在 GitHub 建立新的 repository。
2. 將本專案所有檔案推送到 `main` 分支。
3. 進入 repository 的 **Settings → Pages**。
4. 在 **Build and deployment → Source** 選擇 **GitHub Actions**。
5. 推送後，`.github/workflows/pages.yml` 會自動建置並部署網站。

## 專案結構

- `index.html`：敘事內容與語意結構
- `styles.css`：視覺系統、響應式版面與動畫
- `script.js`：計算器、篩選器、滾動進度與互動
- `assets/`：研究來源 PDF
- `assets/*.webp`：五種道路設計方法的 AI 生成概念影像
- `scripts/build.mjs`：建立 `dist/` 靜態輸出
- `.github/workflows/pages.yml`：GitHub Pages 自動部署

## 資料判讀

威爾斯數據已對照 Transport for Wales 2025 官方監測報告；其他城市案例依據 Cities Forum 文章整理，尚未逐筆回溯所有原始研究。網站已在來源區清楚標示這項限制。

第07節的五張街道影像是用於解釋設計原理的 AI 生成概念圖，不是真實地點紀錄，也不能取代道路工程設計與現地安全評估。

## 授權提醒

網站程式碼可依您的教學或研究需求修改。隨附 PDF 為原始研究來源，著作權仍屬原出版單位；公開 repository 前，可改為只保留官方連結，或確認其再散布條款。
