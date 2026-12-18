# Minecraft 基岩版皮膚包製作器

[English](../README.md) | [简体中文](README_ZH_HANS.md) | [梗体中文](README_ZH_MEME.md) | [繁體中文](README_ZH_HANT.md) | **粵語** | [日本語](README_JA.md) | [한국어](README_KO.md) | [Русский](README_RU.md) | [Bahasa Indonesia](README_ID.md) | [Deutsch](README_DE.md)

**線上使用**：<https://www.mcneko.com/tools/skinpack/>

一個純前端嘅《Minecraft》基岩版皮膚包製作工具：喺瀏覽器入面預覽皮膚、管理皮膚列表，一鍵匯出做遊戲可以直接匯入嘅 `.mcpack` 皮膚包，唔使裝任何程式。

## 功能

- **3D 皮膚預覽** — 用 skinview3d 即時渲染，支援內外雙層皮膚，可以拖住轉、滾輪縮放，仲有行路動畫。
- **多皮膚管理** — 一次可以揀多張 PNG，上面展示區一次只顯示一張，左右箭頭切換。
- **玩家名匯入** — 輸入 Java 版玩家名就可以線上下載皮膚再加入皮膚包，皮膚名自動填玩家名。
- **幼手臂自動辨識** — 加皮膚時自動睇手臂闊度（幼手臂／經典），認錯咗可以手動改返。
- **逐張皮膚設定** — 每張皮膚都可以自訂顯示名同模型類型。
- **一鍵匯出** — 生成包含 `manifest.json`、`skins.json`、皮膚 PNG、中英文語言檔案同固定封面圖 `static/pack_icon.png` 嘅 `.mcpack`，匯入遊戲即刻用。

## 使用方法

1. 用瀏覽器打開頁面（要 https 或者 localhost 環境）。
2. 撳「匯入皮膚」揀一張或者多張 64x64 / 128x128 嘅皮膚 PNG。
3. 喺下面填皮膚包名（即係匯出嘅檔名）。
4. 撳「匯出 .mcpack」，將下載嘅檔案匯入《Minecraft》基岩版就搞掂。

## 本地開發

```powershell
node serve.mjs   # 啟動 https://localhost:5177（HTTP http://localhost:5176 按主機名跳轉，要有本地 SSL 證書）
node test-zip.mjs # 執行 zip 生成器自檢測
```

## 技術棧

- [MDUI 2](https://www.mdui.org/) — Material Design 3 組件庫
- [skinview3d](https://github.com/bs-community/skinview3d) — Minecraft 皮膚 3D 渲染
- 自帶零依賴 zip 生成器（`static/js/zip.js`），唔使構建、唔使 npm 依賴

## 授權條款

呢個專案基於 [MIT License](../LICENSE) 開源。
