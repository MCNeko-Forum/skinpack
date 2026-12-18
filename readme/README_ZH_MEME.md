# 我的世界基岩版皮肤包整活器

[English](../README.md) | [简体中文](README_ZH_HANS.md) | **梗体中文** | [繁體中文](README_ZH_HANT.md) | [粵語](README_YUE.md) | [日本語](README_JA.md) | [한국어](README_KO.md) | [Русский](README_RU.md) | [Bahasa Indonesia](README_ID.md) | [Deutsch](README_DE.md)

**在线使用**：<https://www.mcneko.com/tools/skinpack/>

在浏览器里就能整出《我的世界》基岩版皮肤包：预览皮肤、管理皮肤列表，一键导出成能直接丢进游戏导入的 `.mcpack` 皮肤包，啥都不用装。

## 功能特性

- **3D 皮肤预览** — 用 skinview3d 实时渲染，内外双层皮肤都支持，能拖着转、滚轮缩放，还带走动动画。
- **多皮肤管理** — 一次能选好几张 PNG，上面展示区一次展示一张，左右箭头切换。
- **玩家名导入** — 输个 Java 版玩家名就能在线把皮肤薅下来塞进皮肤包，皮肤名自动填玩家名。
- **细手臂自动识别** — 加皮肤时自动看手臂宽度（细手臂 / 经典），认错了还能手动纠正。
- **每张皮肤单独设置** — 每张皮肤都能自定义显示名和模型类型。
- **一键导出** — 生成包含 `manifest.json`、`skins.json`、皮肤 PNG、中英文语言文件和固定封面图 `static/pack_icon.png` 的 `.mcpack`，导入游戏就能用。

## 使用方法

1. 用浏览器打开页面（得是 https 或者 localhost 环境）。
2. 点「导入皮肤」，挑一张或多张 64x64 / 128x128 的皮肤 PNG。
3. 在下面填皮肤包名字（也就是导出的文件名）。
4. 点「导出 .mcpack」，把下载的文件丢进《我的世界》基岩版就完事了。

## 本地开发

```powershell
node serve.mjs   # 启动 https://localhost:5177（HTTP http://localhost:5176 按主机名跳转，得有本地 SSL 证书）
node test-zip.mjs # 跑一下 zip 生成器自检测试
```

## 技术栈

- [MDUI 2](https://www.mdui.org/) — Material Design 3 组件库
- [skinview3d](https://github.com/bs-community/skinview3d) — Minecraft 皮肤 3D 渲染
- 自带零依赖 zip 生成器（`static/js/zip.js`），不用构建、不用 npm

## 许可证

本项目基于 [MIT License](../LICENSE) 开源。
