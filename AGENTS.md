﻿# AGENTS.md — 我的世界基岩版皮肤包创建器

## 项目目标

一个纯前端单页应用：在浏览器里制作《我的世界》基岩版皮肤包并导出为 `.mcpack` 文件。

## 功能需求

- **上方：皮肤展示区** — 一次只展示一张皮肤的 3D 预览（支持内外双层皮肤），通过左右箭头按钮切换上一张/下一张，并显示"当前 / 总数"，可拖拽旋转、滚轮缩放。
- 每张皮肤可设置：皮肤显示名（写入语言文件）、模型类型（经典 / 纤细）。
- 纤细模型自动识别：检查右臂顶面区域 (50,16)-(52,20) 透明度（纤细手臂宽 3px 此处留空），识别结果写入开关，用户可手动纠正。
- 图片尺寸校验：接受正方形或 2:1 图片，明确拒绝 128x64；非 64x64 / 128x128 的已接受图片只在选中该皮肤时显示“该皮肤可能无法正常显示”。
- 添加（支持一次多选 PNG）、删除皮肤（删除需经对话框二次确认）。
- **用户名导入（Java / 基岩版，输入框左侧下拉切换）** — 皮肤名自动填用户名。Java 版走 MineTools（`api.minetools.eu/uuid/{name}` 查 UUID，再用 `/profile/{uuid}` 取纹理地址）；基岩版走 GeyserMC（`api.geysermc.org/v2/xbox/xuid/{gamertag}` 查 xuid，再用 `/v2/skin/{xuid}` 取 texture_id）。两者最终都从 Mojang 纹理 CDN（`textures.minecraft.net/texture/{id}`，返回 ACAO `*`）下载 PNG，均允许跨域。用户名查询前做 NFKC 规范化（全角→半角）。
  - 基岩版限制：GeyserMC 只存有曾通过 Geyser/Floodgate 服务器出现过的玩家的皮肤，查不到时提示该玩家暂无可用皮肤。
- **导入皮肤包** — 解析已有 `.mcpack`/`.zip` 重建编辑状态（`static/js/zip.js` 的 `parseZip`，支持 STORE/DEFLATE），包名、描述（去除署名行）、皮肤名（取自 zh_CN.lang）、纤细标记（取自 skins.json geometry）均自动回填。
- **下方：皮肤包名称区** — 输入皮肤包名称与包描述（可选），导出时的 `.mcpack` 文件名与包内显示名称均使用名称；manifest 简介为"用户描述 \n 皮肤由 www.mcneko.com/tools/skinpack 生成"（无描述时只有署名行）。
- 一键导出 `.mcpack`（本质为 zip），包含：
  - `manifest.json`（format_version 2，`skin_pack` 模块，随机 UUID，简介末行固定为"皮肤由 www.mcneko.com/tools/skinpack 生成"）
  - `skins.json`（skins 数组、serialize_name、localization_name）
  - 各皮肤 PNG（`skin_N.png`）
  - `texts/en_US.lang`、`texts/zh_CN.lang`
  - `pack_icon.png`（使用 `static/pack_icon.png` 作为固定封面图）

## 技术约定

- 纯静态页面，无构建步骤、无 npm 依赖。
- UI 使用 **MDUI 2**（CDN：`https://cdn.jsdmirror.com/npm/mdui@2`，Web Components 用法）。
- 3D 预览使用 **skinview3d**（CDN：`https://cdn.jsdmirror.com/npm/skinview3d@3/bundles/skinview3d.bundle.js`），自动渲染双层皮肤。
- zip 生成不引入 JSZip，使用自带的 `static/js/zip.js`（STORE 不压缩，纯函数 `createZip(files)`）。
- 自有 JS 文件统一放 `static/js/`。

## 本地运行 / 测试

按用户规则，本地测试必须启用 SSL，证书位于：

- `D:\mkcert\localhost.pem`
- `D:\mkcert\localhost-key.pem`

```powershell
node serve.mjs   # HTTPS https://localhost:5177 + HTTP http://localhost:5176（按主机名跳转，HTTPS 不可用时保留 HTTP）
```

`test-zip.mjs` 是 zip.js 的自检测试：

```powershell
node test-zip.mjs
```

## 注意事项

- 界面支持 12 种语言（`zh_hans` / `zh_meme` / `zh_hant` / `yue` / `lzh` / `lzh_hans` / `ja` / `ko` / `en_us` / `ru` / `id` / `de`），词典在 `static/js/i18n/<语言>.json`，语言逻辑在 `static/js/i18n/i18n.js`（ES module，提供 `t` / `setLanguage` / `bindStaticText` / `setupPageLanguage`）；新增语言需同时改 `i18n.js` 的 `locales`、顶栏语言菜单和词典文件，并保持各词典键一致。
- 静态文案用 `data-i18n` / `data-i18n-label` / `data-i18n-placeholder` 等属性绑定，脚本里的动态文案一律走 `t(key, params)`；语言选择会写入同域名共享的 `mcnekoLanguage` cookie（`Path=/`、`SameSite=Lax`、`Secure`，兼容读取历史 `skinpackLanguage` 等旧 Cookie），首屏按浏览器语言自动匹配。
- 支持 URL 参数 `?lang=<语言>` 指定首屏语言，优先级高于 cookie（不写入 cookie）；既接受词典代码（`en_us` / `zh_hant` / `ja`），也接受常见标签（`en` / `en-US` / `zh-CN` / `zh-Hans`），无法识别的值回退 cookie / 浏览器语言。首屏自动识别后会把实际生效的语言写回 `lang` 参数，切换语言时同样用 `history.replaceState` 同步，复制地址即可分享同一语言。
- 译文术语与措辞对齐参考项目 `D:\repos\mc-skin-wallpapers-creator`（如 Java版、基岩版/統合版、细手臂/スリム、玩家名/プレイヤー名、文言「Minecraft/戲者/纖臂」），不要直接照搬简体中文。
- 界面字体使用 fusion-pixel 像素字体（CDN），`html[data-font-lang]` 决定区域字形：ja 用 JA 字形，zh_hant / yue / lzh 用 Hant 字形，ko 用简体字形 + Malgun Gothic，其余（含 lzh_hans）用 Hans 字形。字体由 `index.html` 的 `<head>` 脚本用 `fetch` + `FontFace` 手动加载（CSS 里没有 `@font-face`）：请求失败自动重试，最多请求 10 次；加载成功后不再重复请求。
- 主色为橙色：在 `index.html` 的 `:root` 覆盖 MDUI 的 `--mdui-color-primary-*`、`--mdui-color-secondary-*`、`--mdui-color-tertiary-*`（浅色/深色各一套），并把 `a` 的颜色指向 primary；只改 primary 时风格按钮（tonal，用 secondary-container）和链接仍会是紫色/浏览器蓝。
- 皮肤包 `localization_name` 不能含空格，导出时需把包名清洗成标识符；显示名照原样写入 `.lang`。
- UUID 用 `crypto.randomUUID()`，不可用时退回 `crypto.getRandomValues` 手工拼 v4（仅 https/localhost 环境可用，serve.mjs 已保证）。
- 浏览器下限 **Chrome 85 / Firefox 79 / Safari 14**（实际由 CDN 依赖决定：MDUI 2 用了逻辑赋值、可选链与 ResizeObserver，Safari 12 跑不起来）。自有代码里 `crypto.randomUUID`、`Blob.arrayBuffer`、`createImageBitmap`、`DecompressionStream('deflate-raw')`、CSS `aspect-ratio` 都有旧内核兜底（见 `index.html` 的兼容函数与 `zip.js` 的纯 JS inflate），改动时不要退化成只写现代 API。
