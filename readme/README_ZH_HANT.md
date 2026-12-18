# 當個創世神基岩版皮膚包製作器

[English](../README.md) | [简体中文](README_ZH_HANS.md) | [梗体中文](README_ZH_MEME.md) | **繁體中文** | [粵語](README_YUE.md) | [日本語](README_JA.md) | [한국어](README_KO.md) | [Русский](README_RU.md) | [Bahasa Indonesia](README_ID.md) | [Deutsch](README_DE.md)

**線上使用**：<https://www.mcneko.com/tools/skinpack/>

一個純前端的《當個創世神》基岩版皮膚包製作工具：在瀏覽器中預覽皮膚、管理皮膚列表，一鍵匯出為遊戲可直接匯入的 `.mcpack` 皮膚包，無需安裝任何程式。

## 功能特色

- **3D 皮膚預覽** — 基於 skinview3d 即時渲染，支援內外雙層皮膚，可拖曳旋轉、滾輪縮放，附帶行走動畫。
- **多皮膚管理** — 支援一次多選新增 PNG，上方展示區一次展示一張，左右箭頭切換。
- **玩家名稱匯入** — 輸入 Java 版玩家名稱即可線上下載皮膚並加入皮膚包，皮膚名稱自動填入玩家名稱。
- **細手臂模型自動辨識** — 新增皮膚時自動偵測手臂寬度（細手臂 / 經典），辨識結果可手動修正。
- **逐皮膚設定** — 每張皮膚可自訂顯示名稱與模型類型。
- **一鍵匯出** — 產生包含 `manifest.json`、`skins.json`、皮膚 PNG、中英文語言檔案與專案固定的 `static/pack_icon.png` 封面圖的 `.mcpack`，匯入遊戲即用。

## 使用方法

1. 用瀏覽器開啟頁面（需 https 或 localhost 環境）。
2. 點擊「匯入皮膚」選擇一張或多張 64x64 / 128x128 的皮膚 PNG。
3. 在下方輸入皮膚包名稱（即匯出的檔案名稱）。
4. 點擊「匯出 .mcpack」，將下載的檔案匯入《當個創世神》基岩版即可。

## 本地開發

```powershell
node serve.mjs   # 啟動 https://localhost:5177（HTTP http://localhost:5176 按主機名稱跳轉，需本地 SSL 憑證）
node test-zip.mjs # 執行 zip 產生器自檢測
```

## 技術棧

- [MDUI 2](https://www.mdui.org/) — Material Design 3 元件庫
- [skinview3d](https://github.com/bs-community/skinview3d) — Minecraft 皮膚 3D 渲染
- 自帶零依賴 zip 產生器（`static/js/zip.js`），無建置步驟、無 npm 依賴

## 授權條款

本專案基於 [MIT License](../LICENSE) 開源。
